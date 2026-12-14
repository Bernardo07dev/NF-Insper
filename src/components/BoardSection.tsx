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
}

interface HeadNode extends MemberNode {
  area: "asset" | "equities" | "cf";
  members: { id: string; label: string; avatar: string }[];
}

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
    members: [
      { id: "rf-1", label: "Membro", avatar: "/images/team/mock-equities.svg" },
      { id: "rf-2", label: "Membro", avatar: "/images/team/mock-quant.svg" },
      { id: "rf-3", label: "Membro", avatar: "/images/team/mock-ma.svg" },
    ],
  },
  {
    id: "head-comm",
    role: "Head Comm",
    initials: "JV",
    area: "asset",
    avatar: "/images/team/mock-quant.svg",
    members: [
      { id: "cm-1", label: "Membro", avatar: "/images/team/mock-pe.svg" },
      { id: "cm-2", label: "Membro", avatar: "/images/team/mock-asset.svg" },
      { id: "cm-3", label: "Membro", avatar: "/images/team/mock-equities.svg" },
    ],
  },
  {
    id: "head-equities",
    role: "Head Equities",
    initials: "BS",
    sub: "Interseção AM & CF",
    area: "equities",
    avatar: "/images/team/mock-equities.svg",
    members: [
      { id: "eq-1", label: "Membro", avatar: "/images/team/mock-asset.svg" },
      { id: "eq-2", label: "Membro", avatar: "/images/team/mock-ma.svg" },
      { id: "eq-3", label: "Membro", avatar: "/images/team/mock-quant.svg" },
    ],
  },
  {
    id: "head-ma",
    role: "Head M&A",
    initials: "FR",
    area: "cf",
    avatar: "/images/team/mock-ma.svg",
    members: [
      { id: "ma-1", label: "Membro", avatar: "/images/team/mock-pe.svg" },
      { id: "ma-2", label: "Membro", avatar: "/images/team/mock-equities.svg" },
      { id: "ma-3", label: "Membro", avatar: "/images/team/mock-asset.svg" },
    ],
  },
  {
    id: "head-pe",
    role: "Head PE",
    initials: "LS",
    area: "cf",
    avatar: "/images/team/mock-pe.svg",
    members: [
      { id: "pe-1", label: "Membro", avatar: "/images/team/mock-quant.svg" },
      { id: "pe-2", label: "Membro", avatar: "/images/team/mock-ma.svg" },
      { id: "pe-3", label: "Membro", avatar: "/images/team/mock-asset.svg" },
    ],
  },
];

export function BoardSection() {
  const [isRootOpen, setIsRootOpen] = useState(false);
  const [isGestorOpen, setIsGestorOpen] = useState(false);
  const [isProjetosOpen, setIsProjetosOpen] = useState(false);
  const [openHeads, setOpenHeads] = useState<Record<string, boolean>>({});

  const allExpanded =
    isRootOpen &&
    isGestorOpen &&
    isProjetosOpen &&
    HEADS.every((h) => !!openHeads[h.id]);

  const toggleAll = () => {
    if (allExpanded) {
      setIsRootOpen(false);
      setIsGestorOpen(false);
      setIsProjetosOpen(false);
      setOpenHeads({});
      return;
    }

    setIsRootOpen(true);
    setIsGestorOpen(true);
    setIsProjetosOpen(true);
    setOpenHeads(Object.fromEntries(HEADS.map((h) => [h.id, true])));
  };

  const toggleRoot = () => {
    setIsRootOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsGestorOpen(false);
        setIsProjetosOpen(false);
        setOpenHeads({});
      }
      return next;
    });
  };

  const toggleHead = (id: string) => {
    setOpenHeads((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const assetHeads = HEADS.filter((h) => h.area === "asset");
  const equitiesHead = HEADS.find((h) => h.area === "equities")!;
  const cfHeads = HEADS.filter((h) => h.area === "cf");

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
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#0a0a0b]/50 mb-3">
              Estrutura geral
            </p>
            <h2 className="font-serif-editorial font-light text-[38px] md:text-[50px] leading-[1.04] tracking-[-0.02em] text-[#0a0a0b]">
              Diretoria atual
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 self-start md:self-auto">
            <button
              type="button"
              onClick={toggleAll}
              className="cursor-pointer inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#0a0a0b] border border-[#0a0a0b]/25 px-4 py-2 hover:border-[#0a0a0b] hover:bg-[#0a0a0b] hover:text-[#f5f4f0] transition-colors duration-200"
            >
              {allExpanded ? "Recolher árvore" : "Expandir árvore"}
            </button>

            <a
              href="https://www.linkedin.com/company/nucleo-de-financas-insper/people/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-2 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b] pb-1.5 hover:opacity-65 transition-opacity"
            >
              Ver membros no LinkedIn
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Collapsible Org Tree */}
        <div className="flex flex-col items-center">
          {/* Root Node: Presidente (HG) */}
          <button
            type="button"
            onClick={toggleRoot}
            aria-expanded={isRootOpen}
            className="cursor-pointer group relative w-full max-w-[380px] bg-[#0a0a0b] text-[#f5f4f0] px-6 py-5 text-left border border-[#0a0a0b] hover:bg-[#161618] transition-colors duration-200"
          >
            <div className="flex items-center gap-4">
              <img
                src={PRESIDENT.avatar}
                alt={`Foto ilustrativa — ${PRESIDENT.role} (${PRESIDENT.initials})`}
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover border border-[#f5f4f0]/20 shrink-0 grayscale"
              />

              <div className="min-w-0 flex-1">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#f5f4f0]/50">
                  {PRESIDENT.sub}
                </span>
                <h3 className="mt-0.5 font-serif-editorial font-light text-[24px] leading-[1.1] tracking-[-0.01em]">
                  {PRESIDENT.role}
                </h3>
                <span className="mt-1 inline-block text-[11px] font-medium tracking-[0.16em] text-[#f5f4f0]/70">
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
            </div>

            {isRootOpen && (
              <span
                className="hidden md:block absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#0a0a0b] border-2 border-white"
                aria-hidden="true"
              />
            )}
          </button>

          {/* Expanded Tree */}
          {isRootOpen && (
            <>
              {/* Vertical stem from Presidente to Diretoria Administrativa */}
              <div className="w-px h-8 bg-[#0a0a0b]/30" aria-hidden="true" />

              {/* Level 1: Diretoria Administrativa */}
              <div className="w-full border border-[#0a0a0b]/15 bg-[#f5f4f0]/60 p-5 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#0a0a0b]/55">
                    Diretoria Administrativa
                  </span>
                  <span className="text-[11px] text-[#0a0a0b]/45">
                    {ADMIN_DIRECTORS.length} diretorias
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {ADMIN_DIRECTORS.map((dir) => (
                    <div
                      key={dir.id}
                      className="flex items-center gap-3.5 bg-white border border-[#0a0a0b]/15 px-4 py-3.5"
                    >
                      <img
                        src={dir.avatar}
                        alt={`Foto ilustrativa — ${dir.role} (${dir.initials})`}
                        width={44}
                        height={44}
                        className="w-11 h-11 rounded-full object-cover border border-[#0a0a0b]/15 shrink-0 grayscale"
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif-editorial text-[16px] leading-snug text-[#0a0a0b]">
                          {dir.role}
                        </h4>
                        <span className="text-[11px] font-medium tracking-[0.14em] text-[#0a0a0b]/55">
                          {dir.initials}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vertical stem to Gestor do Fundo & Diretor de Projetos */}
              <div className="w-px h-8 bg-[#0a0a0b]/30" aria-hidden="true" />

              {/* Level 2: Gestor do Fundo & Diretor de Projetos */}
              <div className="relative w-full max-w-[820px]">
                <div
                  className="hidden md:block absolute top-0 left-[25%] right-[25%] h-px bg-[#0a0a0b]/30"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {/* Gestor do Fundo (BC) */}
                  <div className="flex flex-col items-center">
                    <div
                      className="hidden md:block w-px h-6 bg-[#0a0a0b]/30"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setIsGestorOpen((prev) => !prev)}
                      aria-expanded={isGestorOpen}
                      className={`cursor-pointer relative w-full border px-5 py-4 text-left transition-colors duration-200 ${
                        isGestorOpen
                          ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                          : "bg-white text-[#0a0a0b] border-[#0a0a0b]/25 hover:border-[#0a0a0b]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={GESTOR_FUNDO.avatar}
                          alt={`Foto ilustrativa — ${GESTOR_FUNDO.role} (${GESTOR_FUNDO.initials})`}
                          width={48}
                          height={48}
                          className={`w-12 h-12 rounded-full object-cover border shrink-0 grayscale ${
                            isGestorOpen
                              ? "border-[#f5f4f0]/25"
                              : "border-[#0a0a0b]/15"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif-editorial text-[20px] leading-tight">
                            {GESTOR_FUNDO.role}
                          </h4>
                          <span
                            className={`block mt-0.5 text-[11px] font-medium tracking-[0.14em] ${
                              isGestorOpen
                                ? "text-[#f5f4f0]/75"
                                : "text-[#0a0a0b]/60"
                            }`}
                          >
                            {GESTOR_FUNDO.initials}
                          </span>
                          <span
                            className={`block mt-1 text-[11px] ${
                              isGestorOpen
                                ? "text-[#f5f4f0]/55"
                                : "text-[#0a0a0b]/50"
                            }`}
                          >
                            {GESTOR_FUNDO.sub}
                          </span>
                        </div>
                        <span
                          className={`text-[18px] leading-none font-light transition-transform duration-200 shrink-0 ${
                            isGestorOpen
                              ? "rotate-45 text-[#f5f4f0]"
                              : "text-[#0a0a0b]/60"
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Diretor de Projetos (dashed) */}
                  <div className="flex flex-col items-center">
                    <div
                      className="hidden md:block w-px h-6 bg-[#0a0a0b]/30"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setIsProjetosOpen((prev) => !prev)}
                      aria-expanded={isProjetosOpen}
                      className={`cursor-pointer relative w-full border border-dashed px-5 py-4 text-left transition-colors duration-200 ${
                        isProjetosOpen
                          ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
                          : "bg-white text-[#0a0a0b] border-[#0a0a0b]/40 hover:border-[#0a0a0b]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={DIRETOR_PROJETOS.avatar}
                          alt={`Foto ilustrativa — ${DIRETOR_PROJETOS.role}`}
                          width={48}
                          height={48}
                          className={`w-12 h-12 rounded-full object-cover border shrink-0 grayscale ${
                            isProjetosOpen
                              ? "border-[#f5f4f0]/25"
                              : "border-[#0a0a0b]/15"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif-editorial text-[20px] leading-tight">
                            {DIRETOR_PROJETOS.role}
                          </h4>
                          <span
                            className={`block mt-1 text-[11px] ${
                              isProjetosOpen
                                ? "text-[#f5f4f0]/65"
                                : "text-[#0a0a0b]/55"
                            }`}
                          >
                            {DIRETOR_PROJETOS.sub}
                          </span>
                        </div>
                        <span
                          className={`text-[18px] leading-none font-light transition-transform duration-200 shrink-0 ${
                            isProjetosOpen
                              ? "rotate-45 text-[#f5f4f0]"
                              : "text-[#0a0a0b]/60"
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Level 3: Heads & Membros */}
              {showHeadsRow && (
                <>
                  <div className="w-px h-8 bg-[#0a0a0b]/30" aria-hidden="true" />

                  <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Asset Management (2 heads) */}
                    {isGestorOpen && (
                      <div
                        className={`border border-[#0a0a0b]/15 bg-[#f5f4f0]/55 p-4 md:p-5 ${
                          isProjetosOpen ? "lg:col-span-5" : "lg:col-span-8"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#0a0a0b]/60">
                            Asset Management
                          </span>
                          <span className="text-[11px] text-[#0a0a0b]/45">
                            01
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {assetHeads.map((head) => (
                            <HeadCard
                              key={head.id}
                              head={head}
                              isOpen={!!openHeads[head.id]}
                              onToggle={() => toggleHead(head.id)}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Equity Research (Intersection between AM and CF) */}
                    <div
                      className={`border border-[#0a0a0b]/35 bg-[#0a0a0b]/[0.04] p-4 md:p-5 ${
                        isGestorOpen && isProjetosOpen
                          ? "lg:col-span-2"
                          : "lg:col-span-4"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4 gap-2">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#0a0a0b]/75 font-medium">
                          Equity Research
                        </span>
                      </div>

                      <HeadCard
                        head={equitiesHead}
                        isOpen={!!openHeads[equitiesHead.id]}
                        onToggle={() => toggleHead(equitiesHead.id)}
                        highlighted
                      />
                    </div>

                    {/* Corporate Finance (2 heads) */}
                    {isProjetosOpen && (
                      <div
                        className={`border border-[#0a0a0b]/15 bg-[#f5f4f0]/55 p-4 md:p-5 ${
                          isGestorOpen ? "lg:col-span-5" : "lg:col-span-8"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#0a0a0b]/60">
                            Corporate Finance
                          </span>
                          <span className="text-[11px] text-[#0a0a0b]/45">
                            02
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {cfHeads.map((head) => (
                            <HeadCard
                              key={head.id}
                              head={head}
                              isOpen={!!openHeads[head.id]}
                              onToggle={() => toggleHead(head.id)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}

function HeadCard({
  head,
  isOpen,
  onToggle,
  highlighted = false,
}: {
  head: HeadNode;
  isOpen: boolean;
  onToggle: () => void;
  highlighted?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`cursor-pointer w-full border px-4 py-3.5 text-left transition-colors duration-200 ${
          isOpen
            ? "bg-[#0a0a0b] text-[#f5f4f0] border-[#0a0a0b]"
            : highlighted
              ? "bg-white text-[#0a0a0b] border-[#0a0a0b]/35 hover:border-[#0a0a0b]"
              : "bg-white text-[#0a0a0b] border-[#0a0a0b]/15 hover:border-[#0a0a0b]"
        }`}
      >
        <div className="flex items-center gap-3">
          <img
            src={head.avatar}
            alt={`Foto ilustrativa — ${head.role} (${head.initials})`}
            width={42}
            height={42}
            className={`w-10 h-10 rounded-full object-cover border shrink-0 grayscale ${
              isOpen ? "border-[#f5f4f0]/25" : "border-[#0a0a0b]/15"
            }`}
          />

          <div className="min-w-0 flex-1">
            <h4 className="font-serif-editorial text-[16px] leading-snug">
              {head.role}
            </h4>
            <span
              className={`block text-[11px] font-medium tracking-[0.14em] ${
                isOpen ? "text-[#f5f4f0]/70" : "text-[#0a0a0b]/55"
              }`}
            >
              {head.initials}
            </span>
          </div>

          <span
            className={`text-[16px] leading-none font-light transition-transform duration-200 shrink-0 ${
              isOpen ? "rotate-45 text-[#f5f4f0]" : "text-[#0a0a0b]/55"
            }`}
            aria-hidden="true"
          >
            +
          </span>
        </div>

        {head.sub && (
          <p
            className={`mt-2 pt-2 border-t text-[10px] uppercase tracking-[0.12em] ${
              isOpen
                ? "border-[#f5f4f0]/15 text-[#f5f4f0]/60"
                : "border-[#0a0a0b]/10 text-[#0a0a0b]/50"
            }`}
          >
            {head.sub}
          </p>
        )}
      </button>

      {/* Collapsible Membros */}
      {isOpen && (
        <div className="border-x border-b border-[#0a0a0b]/15 bg-white px-4 py-3">
          <span className="block text-[10px] uppercase tracking-[0.18em] text-[#0a0a0b]/45 mb-2.5">
            Membros
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {head.members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-2 border border-[#0a0a0b]/12 bg-[#f5f4f0]/70 pr-2.5 pl-1 py-1 rounded-full"
              >
                <img
                  src={member.avatar}
                  alt={`Foto ilustrativa — ${member.label}`}
                  width={24}
                  height={24}
                  className="w-6 h-6 rounded-full object-cover grayscale"
                />
                <span className="text-[11px] text-[#0a0a0b]/75">
                  {member.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
