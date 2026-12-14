"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface AreaItem {
  num: string;
  title: string;
  line: string;
  href: string;
  subItems?: { num: string; label: string; desc: string; href: string }[];
}

const AREAS: AreaItem[] = [
  {
    num: "01",
    title: "Asset Management",
    line: "Gestão macro top-down do fundo fictício Prospecta FIM.",
    href: "/areas#asset-management",
    subItems: [
      {
        num: "1.1",
        label: "Public Equities",
        desc: "Cobertura fundamentalista de ações nacionais e globais",
        href: "/areas#public-equities",
      },
      {
        num: "1.2",
        label: "Renda Fixa & FX",
        desc: "Juros locais, títulos soberanos e moedas",
        href: "/areas#asset-management",
      },
      {
        num: "1.3",
        label: "Commodities",
        desc: "Teses direcionais e relativas globais",
        href: "/areas#asset-management",
      },
    ],
  },
  {
    num: "02",
    title: "M&A",
    line: "Análise de transações, racional estratégico, sinergias e impactos financeiros.",
    href: "/areas#ma",
  },
  {
    num: "03",
    title: "Private Equity",
    line: "Frente dedicada ao investimento em empresas privadas e aplicações no Brasil.",
    href: "/areas#private-equity",
  },
];

export function AreasScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress from 0 when top hits 70% of viewport to 1 when bottom hits 55% of viewport
      const start = vh * 0.7;
      const end = vh * 0.55 - rect.height;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollActiveIdx = Math.min(
    AREAS.length - 1,
    Math.floor(progress * AREAS.length)
  );
  const activeIdx = hoveredIdx !== null ? hoveredIdx : scrollActiveIdx;

  return (
    <section
      id="areas"
      ref={sectionRef}
      data-header-theme="dark"
      className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-18 md:py-26">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky left editorial index with live scroll progress rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            {/* <p className="text-[11px] uppercase tracking-[0.18em] text-[#f5f4f0]/45">
              Frentes de atuação
            </p> */}
            <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[52px] leading-[1.04] tracking-[-0.02em] text-[#f5f4f0]">
              Áreas
            </h2>

            {/* Scroll-scrubbed progress indicator */}
            <div className="mt-8">
              <div className="relative h-[3px] w-full max-w-[180px] bg-[#f5f4f0]/15 overflow-hidden rounded-full">
                <div
                  className="absolute inset-y-0 left-0 bg-[#f5f4f0] origin-left will-change-transform"
                  style={{
                    width: "100%",
                    transform: `scaleX(${Math.max(0.08, progress)})`,
                  }}
                />
              </div>
            </div>

            <p className="mt-5 text-[14px] leading-[1.6] text-[#f5f4f0]/55 max-w-[300px]">
              Três frentes que cobrem gestão macro, análise fundamentalista de ações e transações de Corporate Finance.
            </p>

            <Link
              href="/areas"
              className="mt-8 inline-flex items-center gap-2 text-[13px] text-[#f5f4f0]/80 hover:text-[#f5f4f0] border-b border-[#f5f4f0]/30 hover:border-[#f5f4f0] pb-1.5 transition-colors"
            >
              Ver todas as áreas
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Right scroll-reactive rows */}
          <div
            className="lg:col-span-8 border-t border-[#f5f4f0]/15"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {AREAS.map((area, idx) => {
              const isActive = idx === activeIdx;
              // Subtle scroll-linked horizontal parallax per row
              const center = (idx + 0.5) / AREAS.length;
              const dist = Math.abs(progress - center);
              const focus = Math.max(0, 1 - dist * 2.4);
              const shiftX = hoveredIdx === idx ? 14 : focus * 12;

              return (
                <div
                  key={area.title}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className={`group relative py-6 md:py-7 pl-5 pr-9 md:pr-11 -mx-5 border-b border-[#f5f4f0]/15 transition-colors duration-300 ${
                    isActive
                      ? "bg-[#f5f4f0]/[0.04]"
                      : "hover:bg-[#f5f4f0]/[0.03]"
                  }`}
                >
                  {/* Active left accent bar driven by scroll/hover */}
                  <span
                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#f5f4f0] origin-top transition-transform duration-300"
                    style={{
                      transform: `scaleY(${isActive ? 1 : 0})`,
                    }}
                    aria-hidden="true"
                  />

                  <div
                    className="transition-opacity duration-300 will-change-transform"
                    style={{
                      transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0)`,
                      opacity: isActive ? 1 : 0.48 + focus * 0.35,
                    }}
                  >
                    <Link
                      href={area.href}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center cursor-pointer"
                    >
                      <h3 className="md:col-span-5 font-serif-editorial font-light text-[28px] md:text-[36px] leading-[1.08] tracking-[-0.015em] text-[#f5f4f0]">
                        {area.title}
                      </h3>
                      <p className="md:col-span-6 text-[14px] leading-[1.55] text-[#f5f4f0]/70">
                        {area.line}
                      </p>
                      <span
                        className={`md:col-span-1 md:text-right text-[18px] transition-transform duration-300 ${
                          isActive
                            ? "text-[#f5f4f0] translate-x-1"
                            : "text-[#f5f4f0]/35"
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>

                    {area.subItems && (
                      <div className="mt-7 pl-6 md:pl-8 border-l border-[#f5f4f0]/25 divide-y divide-[#f5f4f0]/10">
                        {area.subItems.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="group/sub relative grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-center py-4 px-4 -mx-4 hover:bg-[#f5f4f0]/[0.05] transition-colors cursor-pointer"
                          >
                            <span
                              className="absolute -left-[8px] md:-left-[16px] top-1/2 w-3 md:w-5 h-px bg-[#f5f4f0]/25 group-hover/sub:bg-[#f5f4f0]/70 transition-colors"
                              aria-hidden="true"
                            />
                            <span className="md:col-span-5 font-serif-editorial font-light text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.01em] text-[#f5f4f0]/90 group-hover/sub:text-[#f5f4f0] transition-colors">
                              {sub.label}
                            </span>
                            <span className="md:col-span-6 text-[13px] leading-[1.5] text-[#f5f4f0]/55 group-hover/sub:text-[#f5f4f0]/75 transition-colors">
                              {sub.desc}
                            </span>
                            <span
                              className="hidden md:block md:col-span-1 text-right text-[15px] text-[#f5f4f0]/35 group-hover/sub:text-[#f5f4f0] group-hover/sub:translate-x-1 transition-all"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
