"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface BullHero3DProps {
  /** Subtle mouse parallax & metallic sheen intensity */
  interactive?: boolean;
}

export function BullHero3D({ interactive = true }: BullHero3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0a0a0b");

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 12.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(16, 9, 96, 54);
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1a1d22"),
      metalness: 0.88,
      roughness: 0.48,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let normalTexture: THREE.CanvasTexture | null = null;
    let roughnessTexture: THREE.CanvasTexture | null = null;
    let disposed = false;

    const loader = new THREE.TextureLoader();
    const heightTexture = loader.load("/images/bull-relief-height.png", (loaded) => {
      if (disposed) return;

      const img = loaded.image as HTMLImageElement;
      const maxDim = 1024;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const srcCanvas = document.createElement("canvas");
      srcCanvas.width = w;
      srcCanvas.height = h;
      const srcCtx = srcCanvas.getContext("2d");
      if (!srcCtx) return;

      srcCtx.drawImage(img, 0, 0, w, h);
      const srcData = srcCtx.getImageData(0, 0, w, h).data;
      const heightMap = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) {
        heightMap[i] = srcData[i * 4] / 255;
      }

      // Build tangent-space normalMap
      const normalCanvas = document.createElement("canvas");
      normalCanvas.width = w;
      normalCanvas.height = h;
      const normalCtx = normalCanvas.getContext("2d");

      // Build roughnessMap
      const roughCanvas = document.createElement("canvas");
      roughCanvas.width = w;
      roughCanvas.height = h;
      const roughCtx = roughCanvas.getContext("2d");

      if (!normalCtx || !roughCtx) return;

      const normalImg = normalCtx.createImageData(w, h);
      const nData = normalImg.data;
      const roughImg = roughCtx.createImageData(w, h);
      const rData = roughImg.data;

      for (let y = 0; y < h; y++) {
        const ym = y > 0 ? y - 1 : 0;
        const yp = y < h - 1 ? y + 1 : h - 1;
        for (let x = 0; x < w; x++) {
          const xm = x > 0 ? x - 1 : 0;
          const xp = x < w - 1 ? x + 1 : w - 1;
          const idx = y * w + x;
          const hVal = heightMap[idx];

          // Height relief gradient (only the bull)
          const dhdx = (heightMap[y * w + xp] - heightMap[y * w + xm]) * 3.8;
          const dhdy = (heightMap[yp * w + x] - heightMap[ym * w + x]) * 3.8;

          const nx = -dhdx;
          const ny = dhdy;
          const nz = 1.0;
          const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);

          const p = idx * 4;
          nData[p] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
          nData[p + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
          nData[p + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
          nData[p + 3] = 255;

          // Roughness: smooth matte background (~0.56), raised satin ribbons ~0.24, crease ~0.60
          let rough = 0.56 * (1 - hVal) + 0.24 * hVal;
          if (hVal > 0.03 && hVal < 0.28) {
            const creaseT = Math.sin(((hVal - 0.03) / 0.25) * Math.PI);
            rough = rough * (1 - creaseT * 0.55) + 0.6 * (creaseT * 0.55);
          }
          const rByte = Math.round(Math.max(0.15, Math.min(0.85, rough)) * 255);
          rData[p] = rByte;
          rData[p + 1] = rByte;
          rData[p + 2] = rByte;
          rData[p + 3] = 255;
        }
      }

      normalCtx.putImageData(normalImg, 0, 0);
      roughCtx.putImageData(roughImg, 0, 0);

      const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      normalTexture = new THREE.CanvasTexture(normalCanvas);
      normalTexture.colorSpace = THREE.NoColorSpace;
      normalTexture.anisotropy = maxAniso;

      roughnessTexture = new THREE.CanvasTexture(roughCanvas);
      roughnessTexture.colorSpace = THREE.NoColorSpace;
      roughnessTexture.anisotropy = maxAniso;

      material.normalMap = normalTexture;
      material.normalScale.set(1.1, 1.1);
      material.roughnessMap = roughnessTexture;
      material.roughness = 1.0;
      material.displacementMap = heightTexture;
      material.displacementScale = 0.24;
      material.displacementBias = 0;
      material.needsUpdate = true;
    });
    heightTexture.colorSpace = THREE.NoColorSpace;
    heightTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    // Restrained architectural metallic lighting
    const ambientLight = new THREE.AmbientLight("#cfd6de", 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#f2f4f7", 2.15);
    keyLight.position.set(5.8, 3.2, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#dde5ee", 0, 3.8, 2.4);
    rimLight.position.set(2.6, 0.4, 1.35);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight("#6d7986", 0.42);
    fillLight.position.set(-5.5, -2.0, 3.8);
    scene.add(fillLight);

    let visibleWidth = 16;
    let visibleHeight = 9;
    let currentScale = 1;

    // Full-bleed overscan scaling so the metallic plate never shows rectangular edges
    const updateCoverScale = (w: number, h: number) => {
      const aspect = w / h;
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      visibleWidth = visibleHeight * aspect;

      const scaleX = visibleWidth / 16;
      const scaleY = visibleHeight / 9;
      currentScale = Math.max(scaleX, scaleY) * 1.16;
      mesh.scale.set(currentScale, currentScale, 1);

      mesh.position.x = aspect < 0.85 ? -2.2 : -1.05;
      mesh.position.y = 0;
    };
    updateCoverScale(width, height);

    const targetPointer = { x: 0, y: 0, active: false };
    const currentPointer = { x: 0, y: 0 };
    let currentGlow = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      targetPointer.active = true;
    };

    const handlePointerLeave = () => {
      targetPointer.active = false;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateCoverScale(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isVisible = true;

    const animate = () => {
      if (disposed || !isVisible || document.hidden) {
        frameId = 0;
        return;
      }
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.08;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.08;

      const idleRotY = Math.sin(elapsed * 0.3) * 0.012;
      const idleRotX = Math.cos(elapsed * 0.22) * 0.008;

      mesh.rotation.y = idleRotY + currentPointer.x * 0.025;
      mesh.rotation.x = idleRotX - currentPointer.y * 0.016;

      // Project cursor onto z=0 plane and only activate tight subtle glow when over the bull
      const cursorWorldX = currentPointer.x * (visibleWidth * 0.5);
      const cursorWorldY = currentPointer.y * (visibleHeight * 0.5);
      const bullCenterX = mesh.position.x + 3.36 * currentScale;
      const bullCenterY = mesh.position.y - 0.09 * currentScale;
      const bullRadius = 2.4 * currentScale;
      const dist = Math.hypot(cursorWorldX - bullCenterX, cursorWorldY - bullCenterY);

      const hoverFactor = targetPointer.active
        ? Math.max(0, Math.min(1, 1 - (dist - bullRadius * 0.65) / (bullRadius * 0.55)))
        : 0;
      const targetGlow = hoverFactor * 5.5;
      currentGlow += (targetGlow - currentGlow) * 0.09;

      rimLight.position.set(cursorWorldX, cursorWorldY, 1.35);
      rimLight.intensity = currentGlow;

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!frameId && isVisible && !document.hidden && !disposed) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { threshold: 0 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startLoop();

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      heightTexture.dispose();
      normalTexture?.dispose();
      roughnessTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
