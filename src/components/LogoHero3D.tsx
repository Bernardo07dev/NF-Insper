"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface LogoHero3DProps {
  /** Subtle mouse parallax & metallic sheen intensity */
  interactive?: boolean;
}

export function LogoHero3D({ interactive = true }: LogoHero3DProps) {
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
      antialias: true,
      alpha: false,
      depth: true,
      stencil: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Dense subdivision so real 3D vertex displacement carves crisp stepped ridges
    const geometry = new THREE.PlaneGeometry(16, 9, 256, 144);
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1a1d22"),
      metalness: 0.88,
      roughness: 0.56,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let colorTexture: THREE.CanvasTexture | null = null;
    let normalTexture: THREE.CanvasTexture | null = null;
    let roughnessTexture: THREE.CanvasTexture | null = null;
    let disposed = false;

    const loader = new THREE.TextureLoader();
    // Packed lossless relief PNG: R = 3D heightfield, G = sculpted forged-metal cavity/patina, B = emblem mask
    const reliefTexture = loader.load("/images/nf-logo-relief.png", (loaded) => {
      if (disposed) return;

      const img = loaded.image as HTMLImageElement;
      const maxDim = 1600;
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
      const total = w * h;

      const heightMap = new Float32Array(total);
      const tonalMap = new Float32Array(total);
      const maskMap = new Float32Array(total);

      for (let i = 0; i < total; i++) {
        const p = i * 4;
        heightMap[i] = srcData[p] / 255;
        tonalMap[i] = srcData[p + 1] / 255;
        maskMap[i] = srcData[p + 2] / 255;
      }

      const colorCanvas = document.createElement("canvas");
      colorCanvas.width = w;
      colorCanvas.height = h;
      const colorCtx = colorCanvas.getContext("2d");

      const normalCanvas = document.createElement("canvas");
      normalCanvas.width = w;
      normalCanvas.height = h;
      const normalCtx = normalCanvas.getContext("2d");

      const roughCanvas = document.createElement("canvas");
      roughCanvas.width = w;
      roughCanvas.height = h;
      const roughCtx = roughCanvas.getContext("2d");

      if (!colorCtx || !normalCtx || !roughCtx) return;

      const colorImg = colorCtx.createImageData(w, h);
      const cData = colorImg.data;
      const normalImg = normalCtx.createImageData(w, h);
      const nData = normalImg.data;
      const roughImg = roughCtx.createImageData(w, h);
      const rData = roughImg.data;

      // Precompute soft feathered drop-shadow mask (offset slightly down-left, opposite keyLight)
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = w;
      shadowCanvas.height = h;
      const shadowCtx = shadowCanvas.getContext("2d");
      let shadowData: Uint8ClampedArray | null = null;
      if (shadowCtx) {
        const maskCanvas = document.createElement("canvas");
        maskCanvas.width = w;
        maskCanvas.height = h;
        const maskCtx = maskCanvas.getContext("2d");
        if (maskCtx) {
          const mImg = maskCtx.createImageData(w, h);
          for (let i = 0; i < total; i++) {
            const a = srcData[i * 4 + 2];
            mImg.data[i * 4] = 0;
            mImg.data[i * 4 + 1] = 0;
            mImg.data[i * 4 + 2] = 0;
            mImg.data[i * 4 + 3] = a;
          }
          maskCtx.putImageData(mImg, 0, 0);
          shadowCtx.filter = "blur(18px)";
          shadowCtx.drawImage(maskCanvas, -10, 12);
          shadowData = shadowCtx.getImageData(0, 0, w, h).data;
        }
      }

      // Base background plate RGB (#1a1d22) — identical to BullHero3D flat plate
      const bgR = 26;
      const bgG = 29;
      const bgB = 34;

      for (let y = 0; y < h; y++) {
        const ym = y > 0 ? y - 1 : 0;
        const yp = y < h - 1 ? y + 1 : h - 1;
        const yOff = y * w;
        const ymOff = ym * w;
        const ypOff = yp * w;

        for (let x = 0; x < w; x++) {
          const idx = yOff + x;
          const p = idx * 4;
          const mVal = maskMap[idx];
          const sVal = shadowData ? shadowData[p + 3] / 255 : 0;

          // Very subtle cast shadow on the flat plate around/under the emblem
          const plateShadow = 1 - sVal * 0.34;
          const pBgR = bgR * plateShadow;
          const pBgG = bgG * plateShadow;
          const pBgB = bgB * plateShadow;

          // Fast path for flat metallic background plate (100% clean, zero noise)
          if (mVal < 0.004) {
            const xm = x > 0 ? x - 1 : 0;
            const xp = x < w - 1 ? x + 1 : w - 1;
            const neighborMask =
              maskMap[yOff + xm] +
              maskMap[yOff + xp] +
              maskMap[ymOff + x] +
              maskMap[ypOff + x];

            if (neighborMask < 0.004) {
              cData[p] = Math.round(pBgR);
              cData[p + 1] = Math.round(pBgG);
              cData[p + 2] = Math.round(pBgB);
              cData[p + 3] = 255;

              nData[p] = 128;
              nData[p + 1] = 128;
              nData[p + 2] = 255;
              nData[p + 3] = 255;

              const rFlat = Math.round((0.56 + sVal * 0.08) * 255);
              rData[p] = rFlat;
              rData[p + 1] = rFlat;
              rData[p + 2] = rFlat;
              rData[p + 3] = 255;
              continue;
            }
          }

          const xm = x > 0 ? x - 1 : 0;
          const xp = x < w - 1 ? x + 1 : w - 1;
          const hVal = heightMap[idx];
          const tVal = tonalMap[idx];

          // 3x3 Sobel height gradient (macro 3D bevels) + fine forged chisel detail gradient
          const hTL = heightMap[ymOff + xm];
          const hTC = heightMap[ymOff + x];
          const hTR = heightMap[ymOff + xp];
          const hML = heightMap[yOff + xm];
          const hMR = heightMap[yOff + xp];
          const hBL = heightMap[ypOff + xm];
          const hBC = heightMap[ypOff + x];
          const hBR = heightMap[ypOff + xp];

          const sobelHx = (hTR + 2 * hMR + hBR - (hTL + 2 * hML + hBL)) * 0.25;
          const sobelHy = (hBL + 2 * hBC + hBR - (hTL + 2 * hTC + hTR)) * 0.25;

          const microTx = (tonalMap[yOff + xp] - tonalMap[yOff + xm]) * 0.5;
          const microTy = (tonalMap[ypOff + x] - tonalMap[ymOff + x]) * 0.5;

          const dhdx = sobelHx * 4.6 + microTx * 1.45 * mVal;
          const dhdy = sobelHy * 4.6 + microTy * 1.45 * mVal;

          const nx = -dhdx;
          const ny = dhdy;
          const nz = 1.0;
          const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);

          nData[p] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
          nData[p + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
          nData[p + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
          nData[p + 3] = 255;

          // Forged dark-gunmetal albedo + deep cavity occlusion in carved channels
          // Linear PBR calibrated range: #060709 deep crevices -> #282d35 mid ribs -> #5a6370 satin steel crests
          const metalTone = Math.min(1, tVal * 0.74 + hVal * 0.34);
          const toneCurve = Math.pow(metalTone, 1.15);
          const sculptR = 6 + toneCurve * 84;
          const sculptG = 7 + toneCurve * 92;
          const sculptB = 9 + toneCurve * 103;

          // Darken tight perimeter contact crease where relief meets the plate
          const rimCrease = mVal > 0.02 && mVal < 0.85 ? Math.sin(mVal * Math.PI) * 0.48 : 0;
          const creaseMult = 1 - rimCrease;

          cData[p] = Math.round(pBgR * (1 - mVal) + sculptR * creaseMult * mVal);
          cData[p + 1] = Math.round(pBgG * (1 - mVal) + sculptG * creaseMult * mVal);
          cData[p + 2] = Math.round(pBgB * (1 - mVal) + sculptB * creaseMult * mVal);
          cData[p + 3] = 255;

          // Roughness: matte plate (0.56), oxidized recessed grooves (~0.72), satin brushed steel crests (~0.25)
          const sculptRough = 0.72 - metalTone * 0.47;
          const rough = 0.56 * (1 - mVal) + (sculptRough * (1 - rimCrease) + 0.74 * rimCrease) * mVal;
          const rByte = Math.round(Math.max(0.16, Math.min(0.85, rough)) * 255);
          rData[p] = rByte;
          rData[p + 1] = rByte;
          rData[p + 2] = rByte;
          rData[p + 3] = 255;
        }
      }

      colorCtx.putImageData(colorImg, 0, 0);
      normalCtx.putImageData(normalImg, 0, 0);
      roughCtx.putImageData(roughImg, 0, 0);

      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

      colorTexture = new THREE.CanvasTexture(colorCanvas);
      colorTexture.colorSpace = THREE.SRGBColorSpace;
      colorTexture.anisotropy = maxAniso;

      normalTexture = new THREE.CanvasTexture(normalCanvas);
      normalTexture.colorSpace = THREE.NoColorSpace;
      normalTexture.anisotropy = maxAniso;

      roughnessTexture = new THREE.CanvasTexture(roughCanvas);
      roughnessTexture.colorSpace = THREE.NoColorSpace;
      roughnessTexture.anisotropy = maxAniso;

      material.color.set("#ffffff");
      material.map = colorTexture;
      material.normalMap = normalTexture;
      material.normalScale.set(1.25, 1.25);
      material.roughnessMap = roughnessTexture;
      material.roughness = 1.0;
      material.displacementMap = reliefTexture;
      material.displacementScale = 0.34;
      material.displacementBias = 0;
      material.needsUpdate = true;
    });
    reliefTexture.colorSpace = THREE.NoColorSpace;
    reliefTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // Restrained architectural metallic lighting
    const ambientLight = new THREE.AmbientLight("#cfd6de", 0.54);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#f2f4f7", 2.3);
    keyLight.position.set(5.8, 3.4, 4.4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#cfd8e3", 0, 4.2, 2.4);
    rimLight.position.set(2.6, 0.2, 1.65);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight("#6d7986", 0.45);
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
      currentScale = Math.max(scaleX, scaleY) * 1.18;
      mesh.scale.set(currentScale, currentScale, 1);

      mesh.position.x = aspect < 0.85 ? -2.45 : -1.05;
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

      const idleRotY = Math.sin(elapsed * 0.3) * 0.014;
      const idleRotX = Math.cos(elapsed * 0.22) * 0.009;

      mesh.rotation.y = idleRotY + currentPointer.x * 0.028;
      mesh.rotation.x = idleRotX - currentPointer.y * 0.018;

      // Project cursor onto z=0 plane and activate tight metallic specular sheen over the sculpted NF logo
      const cursorWorldX = currentPointer.x * (visibleWidth * 0.5);
      const cursorWorldY = currentPointer.y * (visibleHeight * 0.5);
      const logoCenterX = mesh.position.x + 3.36 * currentScale;
      const logoCenterY = mesh.position.y;
      const logoRadius = 2.55 * currentScale;
      const dist = Math.hypot(cursorWorldX - logoCenterX, cursorWorldY - logoCenterY);

      const hoverFactor = targetPointer.active
        ? Math.max(0, Math.min(1, 1 - (dist - logoRadius * 0.65) / (logoRadius * 0.6)))
        : 0;
      const targetGlow = hoverFactor * 2.2;
      currentGlow += (targetGlow - currentGlow) * 0.08;

      rimLight.position.set(cursorWorldX, cursorWorldY, 1.65);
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
      reliefTexture.dispose();
      colorTexture?.dispose();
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
