"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

interface OrgNode {
  role: string;
  sub: string;
  name?: string;
  linkedin?: string;
}

const PRESIDENT: OrgNode = {
  role: "Presidência",
  sub: "Diretoria Executiva · Mandato semestral",
};

const PILLARS: {
  title: string;
  code: string;
  heads: OrgNode[];
}[] = [
  {
    title: "Corporate Finance",
    code: "01",
    heads: [
      { role: "Head de Equity Research", sub: "Cobertura & Valuation" },
      { role: "Head de M&A", sub: "Fusões & Aquisições" },
      { role: "Head de Private Equity", sub: "Empresas Privadas" },
    ],
  },
  {
    title: "Asset Management",
    code: "02",
    heads: [{ role: "Head de Asset Management", sub: "Prospecta FIM" }],
  },
  {
    title: "Quant",
    code: "03",
    heads: [{ role: "Head de Quant", sub: "Estratégias Quantitativas" }],
  },
];

export function BoardSection() {
  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>({});

  const togglePillar = (title: string) => {
    setOpenPillars((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section
      id="lideranca"
      data-header-theme="light"
      className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10"
    >
      <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
              Governança
            </p>
            <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[50px] leading-[1.04] tracking-[-0.02em] text-[#0a0a0b]">
              Diretoria atual
            </h2>
          </div>

          <a
            href="https://www.linkedin.com/company/nucleo-de-financas-insper/people/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b] pb-1.5 hover:opacity-65 transition-opacity self-start md:self-auto"
          >
            Ver membros no LinkedIn
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Architectural Org Graph */}
        <div className="flex flex-col items-center">
          {/* Root Node: Presidência */}
          <div className="relative w-full max-w-[360px] bg-[#0a0a0b] text-[#f5f4f0] px-8 py-7 text-center border border-[#0a0a0b]">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#f5f4f0]/50">
              Diretoria Executiva
            </span>
            <h3 className="mt-2 font-serif-editorial font-light text-[30px] leading-[1.08] tracking-[-0.01em]">
              {PRESIDENT.name ?? PRESIDENT.role}
            </h3>
            <p className="mt-2 text-[12px] text-[#f5f4f0]/60">
              {PRESIDENT.name ? PRESIDENT.role : PRESIDENT.sub}
            </p>
            {/* Bottom junction dot */}
            <span
              className="hidden md:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#0a0a0b] border-2 border-white"
              aria-hidden="true"
            />
          </div>

          {/* Vertical trunk from root */}
          <div className="w-px h-10 bg-[#0a0a0b]/30" aria-hidden="true" />

          {/* Horizontal branch rail (desktop) */}
          <div className="relative w-full">
            <div
              className="hidden md:block absolute top-0 left-[16.666%] right-[16.666%] h-px bg-[#0a0a0b]/30"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              {PILLARS.map((pillar) => {
                const isOpen = !!openPillars[pillar.title];
                return (
                  <div key={pillar.title} className="flex flex-col items-center">
                    {/* Vertical drop from horizontal rail */}
                    <div
                      className="hidden md:block w-px h-8 bg-[#0a0a0b]/30"
                      aria-hidden="true"
                    />

                    {/* Clickable pillar header node */}
                    <button
                      type="button"
                      onClick={() => togglePillar(pillar.title)}
                      aria-expanded={isOpen}
                      className={`relative w-full border px-6 py-4 flex items-center justify-between text-left transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                          : "bg-[#f5f4f0] text-[#0a0a0b] border-[#0a0a0b]/20 hover:border-[#0a0a0b]"
                      }`}
                    >
                      <span className="font-serif-editorial text-[20px]">
                        {pillar.title}
                      </span>
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-[11px] font-mono ${
                            isOpen ? "text-[#f5f4f0]/55" : "text-[#0a0a0b]/45"
                          }`}
                        >
                          {pillar.code}
                        </span>
                        <span
                          className={`text-[16px] leading-none font-light transition-transform duration-200 ${
                            isOpen ? "rotate-45 text-[#f5f4f0]" : "text-[#0a0a0b]/60"
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </span>
                      <span
                        className="hidden md:block absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0a0a0b]"
                        aria-hidden="true"
                      />
                    </button>

                    {/* Expandable branch tree to Heads */}
                    {isOpen && (
                      <div className="w-full pl-6 md:pl-7 pt-4 relative">
                        {/* Vertical branch stem */}
                        <div
                          className="absolute left-3 md:left-3.5 top-0 bottom-6 w-px bg-[#0a0a0b]/25"
                          aria-hidden="true"
                        />

                        <div className="space-y-3">
                          {pillar.heads.map((head) => (
                            <div
                              key={head.role}
                              className="group relative border border-[#0a0a0b]/15 bg-white hover:bg-[#0a0a0b] hover:text-[#f5f4f0] hover:border-[#0a0a0b] px-5 py-4 transition-colors duration-200"
                            >
                              {/* Horizontal elbow connector */}
                              <span
                                className="absolute -left-3 md:-left-3.5 top-1/2 w-3 md:w-3.5 h-px bg-[#0a0a0b]/25"
                                aria-hidden="true"
                              />
                              <span
                                className="absolute -left-[15px] md:-left-[17px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#0a0a0b]/45 group-hover:bg-[#0a0a0b]"
                                aria-hidden="true"
                              />

                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <h4 className="font-serif-editorial text-[20px] leading-[1.2] text-[#0a0a0b] group-hover:text-[#f5f4f0] transition-colors">
                                    {head.name ?? head.role}
                                  </h4>
                                  <p className="mt-1 text-[12px] text-[#0a0a0b]/55 group-hover:text-[#f5f4f0]/65 transition-colors">
                                    {head.name ? head.role : head.sub}
                                  </p>
                                </div>
                                {head.linkedin && (
                                  <a
                                    href={head.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] font-mono opacity-60 hover:opacity-100"
                                  >
                                    IN ↗
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
