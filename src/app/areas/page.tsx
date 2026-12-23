import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { ThesisStepsScroll } from "@/components/ThesisStepsScroll";
import { AssetThesesScroll } from "@/components/AssetThesesScroll";
import { EquityPathway } from "@/components/EquityPathway";
import { PreviousProjectsSection } from "@/components/PreviousProjectsSection";
import { PREVIOUS_PROJECTS } from "@/data/projetos-anteriores";

export const metadata: Metadata = {
  title: "Áreas · Núcleo de Finanças Insper",
  description:
    "Projetos práticos em Asset Management (Public Equities, Renda Fixa & FX e Commodities) e Corporate Finance (M&A e Private Equity).",
};

const AREA_ANCHORS = [
  { id: "asset-management", label: "Asset Management" },
  { id: "public-equities", label: "Public Equities" },
  { id: "ma", label: "M&A" },
  { id: "private-equity", label: "Private Equity" },
];

const EQUITY_DELIVERABLES = [
  {
    num: "01",
    title: "Setorial",
    desc: "Concorrentes, drivers, barreiras de entrada, riscos, histórico e tendência do setor.",
  },
  {
    num: "02",
    title: "Overview da Empresa",
    desc: "História da companhia, governança, core business e breakdown de receitas e custos.",
  },
  {
    num: "03",
    title: "Intermediária",
    desc: "Desenvolvimento e estruturação das teses de investimento.",
  },
  {
    num: "04",
    title: "Modelo",
    desc: "Construção da modelagem financeira e projeções operacionais.",
  },
  {
    num: "05",
    title: "Valuation",
    desc: "DCF, FCFE, múltiplos de mercado e simulação de Monte Carlo.",
  },
  {
    num: "06",
    title: "Entrega Final",
    desc: "Apresentação completa da tese e defesa diante de profissionais do mercado.",
  },
];

const ASSET_DESKS = [
  {
    code: "01",
    name: "Public Equities",
    desc: "Cobertura fundamentalista de companhias listadas e ETFs, integrando valuation à leitura macroeconômica.",
  },
  {
    code: "02",
    name: "Renda Fixa & FX",
    desc: "Renda fixa brasileira, títulos soberanos, ativos indexados (como TIPS americanos) e pares de moedas.",
  },
  {
    code: "03",
    name: "Commodities",
    desc: "Teses direcionais e relativas em commodities globais.",
  },
];

const THESIS_STEPS = [
  {
    step: "01",
    title: "Relatório introdutório",
    desc: "Mapeamento inicial do ativo, estrutura de mercado e principais catalisadores.",
  },
  {
    step: "02",
    title: "Análise macro, qualitativa e quantitativa",
    desc: "Combinação de leitura top-down com dados fundamentalistas e métricas de risco e retorno.",
  },
  {
    step: "03",
    title: "Tese com direção e horizonte",
    desc: "Definição clara de posição, horizonte temporal e discussão nos comitês semanais.",
  },
];

const ASSET_THESES_GROUPS = [
  {
    category: "Commodities",
    items: ["Cobre", "Aço", "Alumínio", "Milho", "Açúcar"],
  },
  {
    category: "Renda Fixa",
    items: [
      "Corporate Bond Siemens Energy AG",
      "NTNB-2035",
      "5s10s US Treasury",
      "UK Sonia 3m U27",
      "MXN: TIIE-F 2y-Pay Fixed",
    ],
  },
  {
    category: "Câmbio (FX)",
    items: [
      "USD/JPY",
      "USD/INR (Rupia Indiana)",
      "USD/CLP (Peso Chileno)",
      "USD/ZAR (Rand Sul-Africano)",
      "BRL/EUR",
    ],
  },
];

export default function AreasPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f4f0]">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0] pt-26 pb-20 md:pt-44 md:pb-24"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12">
            <div className="max-w-[780px]">
              <h1 className="font-serif-editorial font-light text-[clamp(42px,5.8vw,78px)] leading-[1.02] tracking-[-0.02em]">
                Áreas
              </h1>
              <p className="mt-6 text-[16px] md:text-[18px] leading-[1.65] text-[#f5f4f0]/72 max-w-[600px]">
                Projetos práticos em Asset Management e Corporate Finance.
              </p>
            </div>

            {/* Quick anchor navigation */}
            <nav
              aria-label="Navegação entre áreas"
              className="mt-12 flex flex-wrap gap-3"
            >
              {AREA_ANCHORS.map((anchor) => (
                <a
                  key={anchor.id}
                  href={`#${anchor.id}`}
                  className="px-4 py-2 text-[13px] text-[#f5f4f0]/80 bg-[#141416] hover:bg-[#f5f4f0] hover:text-[#0a0a0b] rounded-[2px] transition-colors cursor-pointer"
                >
                  {anchor.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* 4.1 Asset Management */}
        <section
          id="asset-management"
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-7">
                  <h2 className="font-serif-editorial font-light text-[40px] md:text-[54px] leading-[1.04] tracking-[-0.02em]">
                    Asset Management
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                    Responsável pela gestão do <strong className="font-medium text-[#0a0a0b]">Prospecta FIM</strong> — fundo multimercado fictício e educacional — com visão macro, abordagem top-down, comitês de investimento semanais e o objetivo de superar o CDI.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Três mesas */}
            <Reveal className="mt-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ASSET_DESKS.map((desk) => (
                  <div
                    key={desk.name}
                    className="bg-white p-8 py-6 rounded-[2px] flex flex-col justify-between min-h-[190px]"
                  >
                    {/* <span className="text-[11px] tracking-[0.14em] text-[#0a0a0b]/45">
                      {desk.code}
                    </span> */}
                    <div className="mt-6">
                      <h3 className="font-serif-editorial text-[26px] leading-[1.2] text-[#0a0a0b]">
                        {desk.name}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.65] text-[#0a0a0b]/68">
                        {desk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Como uma tese é construída */}
            <ThesisStepsScroll steps={THESIS_STEPS} />

            {/* Exemplos de teses + Link Prospecta FIM */}
            <Reveal className="mt-24 pt-16 border-t border-[#0a0a0b]/10">
              <div className="mb-12">
                <p className="font-serif-editorial text-[26px] md:text-[30px] leading-[1.15] text-[#0a0a0b]">
                  Exemplos de teses desenvolvidas
                </p>
              </div>

              <AssetThesesScroll groups={ASSET_THESES_GROUPS} />

              <div className="mt-14 pt-8 border-t border-[#0a0a0b]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="text-[12px] text-[#0a0a0b]/50 leading-[1.55] max-w-[540px]">
                  O Prospecta FIM é um fundo fictício com fins exclusivamente educacionais e não constitui recomendação de investimento.
                </p>
                <Link
                  href="/prospecta"
                  className="inline-flex items-center gap-2.5 bg-[#0a0a0b] text-[#f5f4f0] text-[14px] font-medium px-6 py-3 rounded-[2px] hover:bg-[#0a0a0b]/85 transition-colors cursor-pointer shrink-0 w-fit"
                >
                  Conheça o Prospecta FIM
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4.2 Asset Management — Public Equities */}
        <section
          id="public-equities"
          data-header-theme="light"
          className="bg-white text-[#0a0a0b] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-7">
                  <h2 className="font-serif-editorial font-light text-[40px] md:text-[54px] leading-[1.04] tracking-[-0.02em]">
                    Public Equities
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                    Frente de ações dentro de Asset Management. Projeto semestral em grupo, com acompanhamento direto de head ou mentor, dedicado à cobertura fundamentalista completa de uma companhia listada.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* As 6 entregas */}
            <Reveal className="mt-16">
              <p className="font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b] mb-10">
                As 6 entregas do semestre
              </p>
              <EquityPathway items={EQUITY_DELIVERABLES} />
            </Reveal>

            {/* Projetos Anteriores */}
            <Reveal className="mt-20">
              <PreviousProjectsSection projects={PREVIOUS_PROJECTS} />
            </Reveal>
          </div>
        </section>

        {/* 4.3 Corporate Finance — M&A e Private Equity */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b]"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* M&A */}
              <Reveal>
                <div
                  id="ma"
                  className="bg-white p-8 md:p-11 rounded-[2px] h-full flex flex-col justify-between scroll-mt-28"
                >
                  <div>
                    <h2 className="font-serif-editorial font-light text-[38px] md:text-[46px] leading-[1.05] tracking-[-0.02em]">
                      M&amp;A
                    </h2>
                    <p className="mt-5 text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                      Análise de transações de fusões e aquisições sob a ótica de racional estratégico, mapeamento de sinergias e impactos financeiros para as companhias envolvidas.
                    </p>
                  </div>

                  <div className="mt-10 bg-[#f5f4f0] p-6 rounded-[2px]">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#0a0a0b]/45">
                      Projeto em destaque · 2025.2
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b]">
                      Rede D&apos;Or × Fleury
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                      Primeiro projeto de M&amp;A do Núcleo de Finanças, desenvolvido com orientação externa da MAGMA Fusões e Aquisições.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Private Equity */}
              <Reveal delay={80}>
                <div
                  id="private-equity"
                  className="bg-white p-8 md:p-11 rounded-[2px] h-full flex flex-col justify-between scroll-mt-28"
                >
                  <div>
                    <h2 className="font-serif-editorial font-light text-[38px] md:text-[46px] leading-[1.05] tracking-[-0.02em]">
                      Private Equity
                    </h2>
                    <p className="mt-5 text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                      A frente mais recente de Corporate Finance na liga, estruturada com head próprio dedicado desde 2026.
                    </p>
                  </div>

                  <div className="mt-10 bg-[#f5f4f0] p-6 rounded-[2px]">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#0a0a0b]/45">
                      Formação técnica · 2024
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b]">
                      Investimento em Private Equity no Brasil
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                      Capacitação dedicada sobre &ldquo;os aspectos do investimento em Private Equity e suas aplicações no mercado brasileiro&rdquo;.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
