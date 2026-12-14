"use client";

import { useEffect, useRef, useState } from "react";
import type { TimelineMilestone } from "@/data/timeline";

interface TimelineSectionProps {
  milestones: TimelineMilestone[];
}

export function TimelineSection({ milestones }: TimelineSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const anchor = vh * 0.52;
      const raw = (anchor - rect.top) / rect.height;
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

  return (
    <div ref={trackRef} className="relative pl-10 sm:pl-16">
      {/* Base vertical rail */}
      <div
        className="absolute left-[9px] top-5 bottom-5 w-px bg-[#f5f4f0]/14"
        aria-hidden="true"
      />

      {/* Filled path driven by scroll */}
      <div
        className="absolute left-[9px] top-5 bottom-5 w-px bg-[#f5f4f0]/85 origin-top will-change-transform"
        style={{ transform: `scaleY(${progress})` }}
        aria-hidden="true"
      />

      {/* Precision traveling pointer */}
      <span
        className="pointer-events-none absolute left-[9px] z-20 -ml-[9px] -mt-[9px] w-[19px] h-[19px] rounded-full bg-[#0a0a0b] border border-[#f5f4f0]/55 flex items-center justify-center will-change-[top]"
        style={{ top: `calc(20px + (100% - 40px) * ${progress})` }}
        aria-hidden="true"
      >
        <span className="w-[7px] h-[7px] rounded-full bg-[#f5f4f0]" />
      </span>

      <div className="divide-y divide-[#f5f4f0]/10">
        {milestones.map((item, idx) => {
          const threshold =
            milestones.length > 1 ? idx / (milestones.length - 1) : 0;
          const isReached = progress >= threshold - 0.05;

          return (
            <div
              key={item.year}
              className={`py-8 md:py-9 first:pt-0 last:pb-0 transition-opacity duration-500 ${
                isReached ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-start">
                {/* Year column with optically centered rail node + horizontal tick */}
                <div className="sm:col-span-3 relative flex items-center">
                  {/* Node centered on rail */}
                  <span
                    className={`absolute left-[-34px] sm:left-[-58px] top-1/2 -translate-y-1/2 w-[7px] h-[7px] rounded-full transition-colors duration-300 ${
                      isReached
                        ? "bg-[#f5f4f0] ring-4 ring-[#0a0a0b]"
                        : "bg-[#f5f4f0]/25 ring-4 ring-[#0a0a0b]"
                    }`}
                    aria-hidden="true"
                  />
                  {/* Horizontal tick connecting rail to year */}
                  <span
                    className={`absolute left-[-24px] sm:left-[-48px] top-1/2 -translate-y-1/2 w-4 sm:w-8 h-px transition-colors duration-300 ${
                      isReached ? "bg-[#f5f4f0]/45" : "bg-[#f5f4f0]/12"
                    }`}
                    aria-hidden="true"
                  />

                  <span
                    className={`font-serif-editorial font-light text-[28px] md:text-[34px] leading-none tracking-[-0.02em] tabular-nums transition-colors duration-300 ${
                      isReached ? "text-[#f5f4f0]" : "text-[#f5f4f0]/50"
                    }`}
                  >
                    {item.year}
                  </span>
                </div>

                {/* Milestone content */}
                <div className="sm:col-span-9 sm:pt-0.5">
                  <h3 className="font-serif-editorial font-light text-[20px] md:text-[23px] leading-[1.2] text-[#f5f4f0]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#f5f4f0]/72">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-3 text-[12px] leading-[1.55] text-[#f5f4f0]/45">
                      {item.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
