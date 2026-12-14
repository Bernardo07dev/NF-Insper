import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { MANAGEMENT_LETTERS } from "@/data/cartas";

export const metadata: Metadata = {
  title: "Prospecta FIM · Núcleo de Finanças Insper",
  description:
    "Prospecta FIM — fundo de investimento multimercado fictício e educacional gerido pela área de Asset Management do Núcleo de Finanças Insper. Arquivo das Cartas da Gestão.",
};

const FUND_FACTS = [
  { label: "Tipo", value: "Multimercado (fictício)" },
  { label: "Gestão", value: "Área de Asset Management" },
  { label: "Abordagem", value: "Macro, top-down" },
  { label: "Objetivo", value: "Superar o CDI" },
  { label: "Mesas", value: "Equities · Fixed Income · Commodities & FX" },
  { label: "Comitê", value: "Semanal" },
];

const FUND_HISTORY = [
  {
    year: "2019",
    title: "Fundo de investimentos teórico",
    desc: "O Prospecta entra em operação como fundo de investimentos teórico gerido pelos membros do Núcleo de Finanças, com publicação de cartas mensais.",
  },
  {
    year: "2025",
    title: "Reestruturação e criação do Prospecta FIM",
    desc: "A área de Asset Management é reestruturada e nasce o Prospecta FIM, focado em visão macro e abordagem top-down. Segundo a gestão, entregou 127% do CDI nos seus primeiros 6 meses.",
  },
  {
    year: "2026",
    title: "Primeira Carta Mensal do Prospecta FIM",
    desc: "Em fevereiro de 2026 sai a primeira Carta Mensal do Prospecta FIM, dando início à série mensal publicada no LinkedIn da entidade.",
  },
];

export default function ProspectaPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f4f0]">
      <SiteHeader />

      <main>
        {/* 1. Hero */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0] pt-36 pb-20 md:pt-44 md:pb-28"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/60">
                  <span>Asset Management</span>
                  <span aria-hidden="true">·</span>
                  <span>Fundo fictício e educacional</span>
                </div>
                <h1 className="mt-5 font-serif-editorial font-light text-[clamp(44px,6vw,82px)] leading-[1.02] tracking-[-0.02em]">
                  Prospecta FIM
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.7] text-[#f5f4f0]/75">
                  Fundo de investimento multimercado fictício gerido pela área de Asset Management do Núcleo de Finanças Insper, com foco em leitura macroeconômica e construção contínua de teses.
                </p>
                <div className="mt-7">
                  <a
                    href="#cartas"
                    className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors cursor-pointer"
                  >
                    Ver Cartas da Gestão
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. O fundo — Ficha técnica */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b]"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-28">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                    Ficha técnica
                  </p>
                  <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em]">
                    O fundo
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                    Estrutura de gestão concebida para aproximar os membros da dinâmica real de uma gestora multimercado.
                  </p>
                </div>

                <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-14 gap-y-10">
                  {FUND_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-l border-[#0a0a0b]/20 pl-5"
                    >
                      <dt className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0a0a0b]/45">
                        {fact.label}
                      </dt>
                      <dd className="mt-2 font-serif-editorial text-[26px] leading-[1.18] tracking-[-0.01em] text-[#0a0a0b]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Histórico */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0]"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="max-w-[600px] mb-14">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Evolução · 2019 — 2026
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[50px] leading-[1.04] tracking-[-0.02em]">
                  Histórico
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FUND_HISTORY.map((item, idx) => (
                <Reveal key={item.year} delay={idx * 60}>
                  <div className="bg-[#111113] p-8 rounded-[2px] h-full flex flex-col justify-between min-h-[240px]">
                    <span className="font-serif-editorial font-light text-[40px] leading-none tracking-[-0.02em] text-[#f5f4f0] tabular-nums">
                      {item.year}
                    </span>
                    <div className="mt-8">
                      <h3 className="font-serif-editorial text-[24px] leading-[1.2] text-[#f5f4f0]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.68] text-[#f5f4f0]/70">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Cartas da Gestão */}
        <section
          id="cartas"
          data-header-theme="light"
          className="bg-white text-[#0a0a0b] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div className="max-w-[620px]">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                    Arquivo · 2026
                  </p>
                  <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[52px] leading-[1.04] tracking-[-0.02em]">
                    Cartas da Gestão
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                    Nossa leitura do cenário macroeconômico do período e, quando pertinente, comentários sobre posições do fundo.
                  </p>
                </div>

                <p className="text-[13px] font-mono text-[#0a0a0b]/50 tabular-nums">
                  {MANAGEMENT_LETTERS.length} edições publicadas em 2026
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MANAGEMENT_LETTERS.map((letter, idx) => (
                <Reveal key={`${letter.month}-${letter.year}`} delay={idx * 30}>
                  <article className="bg-[#f5f4f0] p-7 md:p-8 rounded-[2px] h-full flex flex-col justify-between min-h-[240px]">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0a0a0b]/50 tabular-nums">
                          {letter.pages} páginas
                        </span>
                        {letter.badge && (
                          <span className="text-[11px] font-mono px-2.5 py-0.5 bg-[#0a0a0b] text-[#f5f4f0] rounded-[2px]">
                            {letter.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 font-serif-editorial text-[28px] leading-[1.15] text-[#0a0a0b]">
                        {letter.month} {letter.year}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                        Nossa leitura do cenário macroeconômico do período e, quando pertinente, comentários sobre posições do fundo.
                      </p>
                    </div>

                    <div className="mt-7">
                      <a
                        href={letter.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b]/40 pb-1 hover:border-[#0a0a0b] transition-colors cursor-pointer"
                      >
                        Ler no LinkedIn
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Aviso legal / Disclaimer */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0]"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-20">
            <div className="bg-[#111113] p-8 md:p-10 rounded-[2px] flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-[720px]">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Disclaimer
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#f5f4f0]/78">
                  Fundo fictício, com fins exclusivamente educacionais. Valores teóricos, sem impostos ou taxas. Não constitui recomendação de investimento.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/areas#asset-management"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium border border-[#f5f4f0]/25 rounded-[2px] hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0] transition-colors cursor-pointer"
                >
                  Ver área de Asset Management
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
