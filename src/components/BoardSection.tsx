"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

interface MemberNode {
  id: string;
  role: string;
  initials: string;
  sub?: string;
  avatar: string;
  dashed?: boolean;
  linkedin?: string;
  email?: string;
}

interface HeadNode extends MemberNode {
  area: "asset" | "equities" | "cf";
}

interface AreaTab {
  id: "asset" | "equities" | "cf";
  label: string;
  code: string;
  members: {
    id: string;
    role: string;
    subarea: string;
    avatar: string;
    linkedin?: string;
    email?: string;
  }[];
}

const DEFAULT_LINKEDIN =
  "https://www.linkedin.com/company/nucleo-de-financas-insper/";
const DEFAULT_EMAIL = "mailto:contato@nucleodefinancas.com.br";

const PRESIDENT: MemberNode = {
  id: "presidente",
  role: "Presidente",
  initials: "HG",
  sub: "Diretoria Administrativa",
  avatar: "/images/team/mock-presidente.svg",
};

const ADMIN_DIRECTORS: MemberNode[] = [
  {
    id: "co-dir-am",
    role: "Co-Dir. Acadêmico AM",
    initials: "AM",
    avatar: "/images/team/mock-asset.svg",
  },
  {
    id: "dir-inst",
    role: "Dir. Institucional",
    initials: "RD",
    avatar: "/images/team/mock-equities.svg",
  },
  {
    id: "dir-rh",
    role: "Dir. de RH",
    initials: "BF",
    avatar: "/images/team/mock-ma.svg",
  },
  {
    id: "co-dir-cf",
    role: "Co-Dir. Acadêmico CF",
    initials: "FR",
    avatar: "/images/team/mock-pe.svg",
  },
];

const GESTOR_FUNDO: MemberNode = {
  id: "gestor-fundo",
  role: "Gestor do Fundo",
  initials: "BC",
  sub: "Asset Management · Equity Research",
  avatar: "/images/team/mock-asset.svg",
};

const DIRETOR_PROJETOS: MemberNode = {
  id: "diretor-projetos",
  role: "Diretor de Projetos",
  initials: "CF",
  sub: "Função dividida entre heads de CF",
  avatar: "/images/team/mock-pe.svg",
  dashed: true,
};

const HEADS: HeadNode[] = [
  {
    id: "head-rf-fx",
    role: "Head RF & FX",
    initials: "JT",
    area: "asset",
    avatar: "/images/team/mock-asset.svg",
  },
  {
    id: "head-comm",
    role: "Head Comm",
    initials: "JV",
    area: "asset",
    avatar: "/images/team/mock-quant.svg",
  },
  {
    id: "head-equities",
    role: "Head Equities",
    initials: "BS",
    sub: "Interseção AM & CF",
    area: "equities",
    avatar: "/images/team/mock-equities.svg",
  },
  {
    id: "head-ma",
    role: "Head M&A",
    initials: "FR",
    area: "cf",
    avatar: "/images/team/mock-ma.svg",
  },
  {
    id: "head-pe",
    role: "Head PE",
    initials: "LS",
    area: "cf",
    avatar: "/images/team/mock-pe.svg",
  },
];

const AREA_TABS: AreaTab[] = [
  {
    id: "asset",
    label: "Asset Management",
    code: "01",
    members: [
      { id: "am-1", role: "Analista", subarea: "RF & FX", avatar: "/images/team/mock-asset.svg" },
      { id: "am-2", role: "Analista", subarea: "RF & FX", avatar: "/images/team/mock-equities.svg" },
      { id: "am-3", role: "Analista", subarea: "RF & FX", avatar: "/images/team/mock-ma.svg" },
      { id: "am-4", role: "Analista", subarea: "Commodities", avatar: "/images/team/mock-quant.svg" },
      { id: "am-5", role: "Analista", subarea: "Commodities", avatar: "/images/team/mock-pe.svg" },
      { id: "am-6", role: "Analista", subarea: "Commodities", avatar: "/images/team/mock-asset.svg" },
    ],
  },
  {
    id: "equities",
    label: "Equity Research",
    code: "02",
    members: [
      { id: "eq-1", role: "Analista", subarea: "Equities", avatar: "/images/team/mock-equities.svg" },
      { id: "eq-2", role: "Analista", subarea: "Equities", avatar: "/images/team/mock-asset.svg" },
      { id: "eq-3", role: "Analista", subarea: "Equities", avatar: "/images/team/mock-ma.svg" },
      { id: "eq-4", role: "Analista", subarea: "Equities", avatar: "/images/team/mock-quant.svg" },
    ],
  },
  {
    id: "cf",
    label: "Corporate Finance",
    code: "03",
    members: [
      { id: "cf-1", role: "Analista", subarea: "M&A", avatar: "/images/team/mock-ma.svg" },
      { id: "cf-2", role: "Analista", subarea: "M&A", avatar: "/images/team/mock-pe.svg" },
      { id: "cf-3", role: "Analista", subarea: "M&A", avatar: "/images/team/mock-equities.svg" },
      { id: "cf-4", role: "Analista", subarea: "Private Equity", avatar: "/images/team/mock-pe.svg" },
      { id: "cf-5", role: "Analista", subarea: "Private Equity", avatar: "/images/team/mock-quant.svg" },
      { id: "cf-6", role: "Analista", subarea: "Private Equity", avatar: "/images/team/mock-asset.svg" },
    ],
  },
];

function CardLinks({
  linkedin = DEFAULT_LINKEDIN,
  email = DEFAULT_EMAIL,
  dark = false,
}: {
  linkedin?: string;
  email?: string;
  dark?: boolean;
}) {
  const baseClass = dark
    ? "text-[#f5f4f0]/55 hover:text-[#f5f4f0]"
    : "text-[#0a0a0b]/40 hover:text-[#0a0a0b]";

  return (
    <div
      className="flex items-center gap-1.5 shrink-0"
      onClick={(e) => e.stopPropagation()}
    >
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={`cursor-pointer p-1 transition-colors ${baseClass}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>
      <a
        href={email}
        aria-label="E-mail"
        className={`cursor-pointer p-1 transition-colors ${baseClass}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      </a>
    </div>
  );
}

export function BoardSection() {
  const [isRootOpen, setIsRootOpen] = useState(true);
  const [isGestorOpen, setIsGestorOpen] = useState(true);
  const [isProjetosOpen, setIsProjetosOpen] = useState(true);
  const [activeArea, setActiveArea] = useState<AreaTab["id"]>("asset");

  const toggleRoot = () => {
    setIsRootOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsGestorOpen(false);
        setIsProjetosOpen(false);
      }
      return next;
    });
  };

  const assetHeads = HEADS.filter((h) => h.area === "asset");
  const equitiesHead = HEADS.find((h) => h.area === "equities")!;
  const cfHeads = HEADS.filter((h) => h.area === "cf");
  const currentTab = AREA_TABS.find((t) => t.id === activeArea) ?? AREA_TABS[0];

  const showHeadsRow = isGestorOpen || isProjetosOpen;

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
            <p className="text-[12px] text-[#0a0a0b]/50 mb-2">
              Estrutura geral
            </p>
            <h2 className="font-serif-editorial font-light text-[36px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#0a0a0b]">
              Diretoria atual
            </h2>
          </div>

          <a
            href="https://www.linkedin.com/company/nucleo-de-financas-insper/people/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer inline-flex items-center gap-2 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b] pb-1.5 hover:opacity-65 transition-opacity self-start md:self-auto"
          >
            Ver membros no LinkedIn
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Collapsible Org Tree */}
        <div className="flex flex-col items-center">
          {/* Root Node: Presidente (HG) */}
          <div className="w-full max-w-[380px] bg-[#0a0a0b] text-[#f5f4f0] border border-[#0a0a0b]">
            <div className="flex items-center justify-between px-5 pt-4">
              <span className="text-[11px] text-[#f5f4f0]/55">
                {PRESIDENT.sub}
              </span>
              <CardLinks dark />
            </div>

            <button
              type="button"
              onClick={toggleRoot}
              aria-expanded={isRootOpen}
              className="cursor-pointer w-full px-5 pb-5 pt-3 text-left flex items-center gap-4 hover:bg-[#161618] transition-colors duration-200"
            >
              <img
                src={PRESIDENT.avatar}
                alt={`Foto ilustrativa — ${PRESIDENT.role} (${PRESIDENT.initials})`}
                width={52}
                height={52}
                className="w-13 h-13 rounded-full object-cover border border-[#f5f4f0]/20 shrink-0 grayscale"
              />

              <div className="min-w-0 flex-1">
                <h3 className="font-serif-editorial font-light text-[24px] leading-[1.1] tracking-[-0.01em]">
                  {PRESIDENT.role}
                </h3>
                <span className="mt-1 inline-block text-[11px] font-medium tracking-[0.12em] text-[#f5f4f0]/65">
                  {PRESIDENT.initials}
                </span>
              </div>

              <span
                className={`text-[20px] leading-none font-light text-[#f5f4f0]/75 transition-transform duration-200 shrink-0 ${
                  isRootOpen ? "rotate-45 text-[#f5f4f0]" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
          </div>

          {/* Expanded Tree */}
          {isRootOpen && (
            <>
              {/* Stem: Presidente -> Diretoria Administrativa */}
              <div
                className="h-7 border-l border-dotted border-[#0a0a0b]/25"
                aria-hidden="true"
              />

              {/* Level 1: Diretoria Administrativa (no background box) */}
              <div className="w-full">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-[11px] font-medium text-[#0a0a0b]/55">
                    Diretoria Administrativa
                  </span>
                  <span className="text-[11px] text-[#0a0a0b]/40">
                    {ADMIN_DIRECTORS.length} diretorias
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {ADMIN_DIRECTORS.map((dir, idx) => (
                    <div
                      key={dir.id}
                      className="relative bg-white border border-[#0a0a0b]/12 p-4"
                    >
                      <div
                        className={`hidden lg:block absolute -top-4 border-t border-dotted border-[#0a0a0b]/25 ${
                          idx === 0
                            ? "left-1/2 -right-2"
                            : idx === ADMIN_DIRECTORS.length - 1
                              ? "-left-2 right-1/2"
                              : "-left-2 -right-2"
                        }`}
                        aria-hidden="true"
                      />
                      <div
                        className="hidden lg:block absolute -top-4 left-1/2 -translate-x-1/2 h-4 border-l border-dotted border-[#0a0a0b]/25"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-medium tracking-[0.12em] text-[#0a0a0b]/45">
                          {dir.initials}
                        </span>
                        <CardLinks />
                      </div>
                      <div className="flex items-center gap-3">
                        <img
                          src={dir.avatar}
                          alt={`Foto ilustrativa — ${dir.role} (${dir.initials})`}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full object-cover border border-[#0a0a0b]/12 shrink-0 grayscale"
                        />
                        <h4 className="font-serif-editorial text-[16px] leading-snug text-[#0a0a0b]">
                          {dir.role}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stem: Diretoria Administrativa -> Level 2 */}
              <div
                className="h-7 border-l border-dotted border-[#0a0a0b]/25"
                aria-hidden="true"
              />

              {/* Level 2: Gestor do Fundo & Diretor de Projetos */}
              <div className="relative w-full max-w-[700px]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {/* Gestor do Fundo (BC) */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className="hidden md:block absolute top-0 left-1/2 -right-4 border-t border-dotted border-[#0a0a0b]/25"
                      aria-hidden="true"
                    />
                    <div
                      className="hidden md:block h-6 border-l border-dotted border-[#0a0a0b]/25"
                      aria-hidden="true"
                    />
                    <div
                      className={`w-full border transition-colors duration-200 ${
                        isGestorOpen
                          ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                          : "bg-white text-[#0a0a0b] border-[#0a0a0b]/20 hover:border-[#0a0a0b]"
                      }`}
                    >
                      <div className="flex items-center justify-between px-4 pt-3">
                        <span
                          className={`text-[10px] font-medium tracking-[0.12em] ${
                            isGestorOpen
                              ? "text-[#f5f4f0]/60"
                              : "text-[#0a0a0b]/50"
                          }`}
                        >
                          {GESTOR_FUNDO.initials}
                        </span>
                        <CardLinks dark={isGestorOpen} />
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsGestorOpen((prev) => !prev)}
                        aria-expanded={isGestorOpen}
                        className="cursor-pointer w-full px-4 pb-3.5 pt-2 text-left flex items-center gap-3"
                      >
                        <img
                          src={GESTOR_FUNDO.avatar}
                          alt={`Foto ilustrativa — ${GESTOR_FUNDO.role} (${GESTOR_FUNDO.initials})`}
                          width={40}
                          height={40}
                          className={`w-10 h-10 rounded-full object-cover border shrink-0 grayscale ${
                            isGestorOpen
                              ? "border-[#f5f4f0]/20"
                              : "border-[#0a0a0b]/12"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif-editorial text-[17px] leading-tight">
                            {GESTOR_FUNDO.role}
                          </h4>
                          <span
                            className={`block mt-0.5 text-[11px] ${
                              isGestorOpen
                                ? "text-[#f5f4f0]/55"
                                : "text-[#0a0a0b]/50"
                            }`}
                          >
                            {GESTOR_FUNDO.sub}
                          </span>
                        </div>
                        <span
                          className={`text-[16px] leading-none font-light transition-transform duration-200 shrink-0 ${
                            isGestorOpen
                              ? "rotate-45 text-[#f5f4f0]"
                              : "text-[#0a0a0b]/60"
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Diretor de Projetos (dashed) */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className="hidden md:block absolute top-0 -left-4 right-1/2 border-t border-dotted border-[#0a0a0b]/25"
                      aria-hidden="true"
                    />
                    <div
                      className="hidden md:block h-6 border-l border-dotted border-[#0a0a0b]/25"
                      aria-hidden="true"
                    />
                    <div
                      className={`w-full border border-dashed transition-colors duration-200 ${
                        isProjetosOpen
                          ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                          : "bg-white text-[#0a0a0b] border-[#0a0a0b]/35 hover:border-[#0a0a0b]"
                      }`}
                    >
                      <div className="flex items-center justify-between px-4 pt-3">
                        <span
                          className={`text-[10px] font-medium tracking-[0.12em] ${
                            isProjetosOpen
                              ? "text-[#f5f4f0]/60"
                              : "text-[#0a0a0b]/50"
                          }`}
                        >
                          {DIRETOR_PROJETOS.initials}
                        </span>
                        <CardLinks dark={isProjetosOpen} />
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsProjetosOpen((prev) => !prev)}
                        aria-expanded={isProjetosOpen}
                        className="cursor-pointer w-full px-4 pb-3.5 pt-2 text-left flex items-center gap-3"
                      >
                        <img
                          src={DIRETOR_PROJETOS.avatar}
                          alt={`Foto ilustrativa — ${DIRETOR_PROJETOS.role}`}
                          width={40}
                          height={40}
                          className={`w-10 h-10 rounded-full object-cover border shrink-0 grayscale ${
                            isProjetosOpen
                              ? "border-[#f5f4f0]/20"
                              : "border-[#0a0a0b]/12"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif-editorial text-[17px] leading-tight">
                            {DIRETOR_PROJETOS.role}
                          </h4>
                          <span
                            className={`block mt-0.5 text-[11px] ${
                              isProjetosOpen
                                ? "text-[#f5f4f0]/60"
                                : "text-[#0a0a0b]/50"
                            }`}
                          >
                            {DIRETOR_PROJETOS.sub}
                          </span>
                        </div>
                        <span
                          className={`text-[16px] leading-none font-light transition-transform duration-200 shrink-0 ${
                            isProjetosOpen
                              ? "rotate-45 text-[#f5f4f0]"
                              : "text-[#0a0a0b]/60"
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Level 3: Heads (equal-width cards, no heavy background boxes) */}
              {showHeadsRow && (
                <>
                  <div
                    className="h-7 border-l border-dotted border-[#0a0a0b]/25"
                    aria-hidden="true"
                  />

                  <div className="relative w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-0 lg:pt-6">
                      {isGestorOpen &&
                        assetHeads.map((head, idx) => (
                          <div key={head.id} className="relative flex flex-col">
                            {/* Exact horizontal + vertical connector */}
                            <div
                              className={`hidden lg:block absolute -top-6 border-t border-dotted border-[#0a0a0b]/25 ${
                                idx === 0 ? "left-1/2 -right-1.5" : "-left-1.5 -right-1.5"
                              }`}
                              aria-hidden="true"
                            />
                            <div
                              className="hidden lg:block absolute -top-6 left-1/2 -translate-x-1/2 h-6 border-l border-dotted border-[#0a0a0b]/25"
                              aria-hidden="true"
                            />
                            <span className="text-[11px] font-medium text-[#0a0a0b]/50 mb-1.5">
                              Asset Management
                            </span>
                            <HeadCard head={head} />
                          </div>
                        ))}

                      <div className="relative flex flex-col lg:col-start-3">
                        <div
                          className={`hidden lg:block absolute -top-6 border-t border-dotted border-[#0a0a0b]/25 ${
                            !isGestorOpen && !isProjetosOpen
                              ? "hidden"
                              : !isGestorOpen
                                ? "left-1/2 -right-1.5"
                                : !isProjetosOpen
                                  ? "-left-1.5 right-1/2"
                                  : "-left-1.5 -right-1.5"
                          }`}
                          aria-hidden="true"
                        />
                        <div
                          className="hidden lg:block absolute -top-6 left-1/2 -translate-x-1/2 h-6 border-l border-dotted border-[#0a0a0b]/25"
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-medium text-[#0a0a0b]/75 mb-1.5">
                          Equity Research
                        </span>
                        <HeadCard head={equitiesHead} highlighted />
                      </div>

                      {isProjetosOpen &&
                        cfHeads.map((head, idx) => (
                          <div key={head.id} className="relative flex flex-col">
                            <div
                              className={`hidden lg:block absolute -top-6 border-t border-dotted border-[#0a0a0b]/25 ${
                                idx === cfHeads.length - 1
                                  ? "-left-1.5 right-1/2"
                                  : "-left-1.5 -right-1.5"
                              }`}
                              aria-hidden="true"
                            />
                            <div
                              className="hidden lg:block absolute -top-6 left-1/2 -translate-x-1/2 h-6 border-l border-dotted border-[#0a0a0b]/25"
                              aria-hidden="true"
                            />
                            <span className="text-[11px] font-medium text-[#0a0a0b]/50 mb-1.5">
                              Corporate Finance
                            </span>
                            <HeadCard head={head} />
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Membros por área (Tabs) */}
        <div className="mt-24 pt-16 border-t border-[#0a0a0b]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] text-[#0a0a0b]/50 mb-2">
                Integrantes
              </p>
              <h3 className="font-serif-editorial font-light text-[30px] md:text-[38px] leading-[1.08] tracking-[-0.02em] text-[#0a0a0b]">
                Membros por área
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Áreas do Núcleo de Finanças"
              className="flex flex-wrap gap-2"
            >
              {AREA_TABS.map((tab) => {
                const isActive = tab.id === activeArea;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveArea(tab.id)}
                    className={`cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium border transition-colors duration-200 ${
                      isActive
                        ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                        : "bg-white text-[#0a0a0b]/75 border-[#0a0a0b]/15 hover:border-[#0a0a0b] hover:text-[#0a0a0b]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] ${
                        isActive ? "text-[#f5f4f0]/55" : "text-[#0a0a0b]/40"
                      }`}
                    >
                      {tab.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={`Membros de ${currentTab.label}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {currentTab.members.map((member) => (
              <div
                key={member.id}
                className="border border-[#0a0a0b]/12 bg-white p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] text-[#0a0a0b]/50">
                    {member.subarea}
                  </span>
                  <CardLinks
                    linkedin={member.linkedin}
                    email={member.email}
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={member.avatar}
                    alt={`Foto ilustrativa — ${member.role} (${member.subarea})`}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover border border-[#0a0a0b]/12 shrink-0 grayscale"
                  />
                  <h4 className="font-serif-editorial text-[15px] leading-snug text-[#0a0a0b]">
                    {member.role}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function HeadCard({
  head,
  highlighted = false,
}: {
  head: HeadNode;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`w-full border p-3.5 bg-white text-[#0a0a0b] ${
        highlighted ? "border-[#0a0a0b]" : "border-[#0a0a0b]/12"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[10px] font-medium tracking-[0.12em] text-[#0a0a0b]/45">
          {head.initials}
        </span>
        <CardLinks linkedin={head.linkedin} email={head.email} />
      </div>

      <div className="flex items-center gap-2.5">
        <img
          src={head.avatar}
          alt={`Foto ilustrativa — ${head.role} (${head.initials})`}
          width={36}
          height={36}
          className="w-9 h-9 rounded-full object-cover border border-[#0a0a0b]/12 shrink-0 grayscale"
        />

        <h4 className="font-serif-editorial text-[15px] leading-snug">
          {head.role}
        </h4>
      </div>

      {head.sub && (
        <p className="mt-2 pt-2 border-t border-[#0a0a0b]/10 text-[10px] text-[#0a0a0b]/50">
          {head.sub}
        </p>
      )}
    </div>
  );
}
