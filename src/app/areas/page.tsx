import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { ANALYZED_COMPANIES } from "@/data/empresas-analisadas";

export const metadata: Metadata = {
  title: "Áreas · Núcleo de Finanças Insper",
  description:
    "Projetos práticos em Corporate Finance (Equity Research, M&A e Private Equity), Asset Management (Prospecta FIM) e Quant.",
};

const AREA_ANCHORS = [
  { id: "equity-research", label: "Equity Research" },
  { id: "ma", label: "M&A" },
  { id: "private-equity", label: "Private Equity" },
  { id: "asset-management", label: "Asset Management" },
  { id: "quant", label: "Quant" },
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
    name: "Equities",
    desc: "Análise de ações e ETFs, integrando fundamentos setoriais à leitura macroeconômica.",
  },
  {
    code: "02",
    name: "Fixed Income",
    desc: "Renda fixa brasileira, títulos soberanos e ativos indexados como TIPS americanos.",
  },
  {
    code: "03",
    name: "Commodities & FX",
    desc: "Teses direcionais e relativas em commodities globais e pares de moedas.",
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
    desc: "Combinação de leitura top-down com dados fundamentalistas e métricas quantitativas.",
  },
  {
    step: "03",
    title: "Tese com direção e horizonte",
    desc: "Definição clara de posição, horizonte temporal e discussão nos comitês semanais.",
  },
];

const ASSET_THESES_EXAMPLES = [
  "Cobre (long)",
  "Café (long)",
  "Aço (short)",
  "Rúpia Indiana (short)",
  "Milho",
  "Açúcar",
  "BRL/EUR",
  "MXN/CAD",
  "Alumínio",
  "USD/JPY",
  "TIPS",
];

const QUANT_PROJECTS = [
  {
    code: "01",
    title: "High Frequency Trading (HFT)",
    desc: "Estudos e modelagem de estratégias sistemáticas voltadas a microestrutura e execução.",
  },
  {
    code: "02",
    title: "Reversão à média",
    desc: "Algoritmos quantitativos desenhados para capturar desvios estatísticos temporários de preço.",
  },
  {
    code: "03",
    title: "Long & Short por cointegração",
    desc: "Estratégias neutras a mercado baseadas em relações estatísticas de equilíbrio entre pares.",
  },
  {
    code: "04",
    title: "Arbitragem estatística",
    desc: "Aplicação de técnicas econométricas e de Machine Learning na identificação de sinais sistemáticos.",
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
          className="bg-[#0a0a0b] text-[#f5f4f0] pt-36 pb-20 md:pt-44 md:pb-24"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12">
            <div className="max-w-[780px]">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                Frentes de atuação
              </p>
              <h1 className="mt-5 font-serif-editorial font-light text-[clamp(42px,5.8vw,78px)] leading-[1.02] tracking-[-0.02em]">
                Áreas
              </h1>
              <p className="mt-6 text-[16px] md:text-[18px] leading-[1.65] text-[#f5f4f0]/72 max-w-[600px]">
                Projetos práticos em Corporate Finance, Asset Management e Quant.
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

        {/* 4.1 Corporate Finance — Equity Research */}
        <section
          id="equity-research"
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                    Corporate Finance · 01
                  </p>
                  <h2 className="mt-4 font-serif-editorial font-light text-[40px] md:text-[54px] leading-[1.04] tracking-[-0.02em]">
                    Equity Research
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                    Projeto semestral em grupo, com acompanhamento direto de head ou mentor, dedicado à cobertura fundamentalista completa de uma companhia listada.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* As 6 entregas */}
            <Reveal className="mt-16">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50 mb-6">
                As 6 entregas do semestre
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {EQUITY_DELIVERABLES.map((item) => (
                  <div
                    key={item.num}
                    className="bg-white p-7 md:p-8 rounded-[2px] flex flex-col justify-between min-h-[190px]"
                  >
                    <span className="text-[11px] font-mono tracking-[0.14em] text-[#0a0a0b]/45 tabular-nums">
                      {item.num}
                    </span>
                    <div className="mt-5">
                      <h3 className="font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Empresas já analisadas */}
            <Reveal className="mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                    Histórico de cobertura
                  </p>
                  <h3 className="mt-3 font-serif-editorial font-light text-[30px] md:text-[36px] leading-[1.1] text-[#0a0a0b]">
                    Empresas já analisadas
                  </h3>
                </div>
                <p className="text-[13px] font-mono text-[#0a0a0b]/50 tabular-nums">
                  {ANALYZED_COMPANIES.length} companhias registradas
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {ANALYZED_COMPANIES.map((company) => (
                  <div
                    key={`${company.name}-${company.semester}`}
                    className="bg-white px-5 py-4 rounded-[2px] flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium text-[15px] text-[#0a0a0b]">
                        {company.name}
                      </span>
                      {company.ticker && (
                        <span className="text-[11px] font-mono text-[#0a0a0b]/55 tabular-nums">
                          {company.ticker}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-[#0a0a0b]/40 tabular-nums">
                      {company.semester}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4.1 Corporate Finance — M&A e Private Equity */}
        <section
          data-header-theme="light"
          className="bg-white text-[#0a0a0b]"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* M&A */}
              <Reveal>
                <div
                  id="ma"
                  className="bg-[#f5f4f0] p-8 md:p-11 rounded-[2px] h-full flex flex-col justify-between scroll-mt-28"
                >
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                      Corporate Finance · 02
                    </p>
                    <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[46px] leading-[1.05] tracking-[-0.02em]">
                      M&amp;A
                    </h2>
                    <p className="mt-5 text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                      Análise de transações de fusões e aquisições sob a ótica de racional estratégico, mapeamento de sinergias e impactos financeiros para as companhias envolvidas.
                    </p>
                  </div>

                  <div className="mt-10 bg-white p-6 rounded-[2px]">
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0a0a0b]/45">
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
                  className="bg-[#f5f4f0] p-8 md:p-11 rounded-[2px] h-full flex flex-col justify-between scroll-mt-28"
                >
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                      Corporate Finance · 03
                    </p>
                    <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[46px] leading-[1.05] tracking-[-0.02em]">
                      Private Equity
                    </h2>
                    <p className="mt-5 text-[15px] leading-[1.7] text-[#0a0a0b]/72">
                      A frente mais recente de Corporate Finance na liga, estruturada com head próprio dedicado desde 2026.
                    </p>
                  </div>

                  <div className="mt-10 bg-white p-6 rounded-[2px]">
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0a0a0b]/45">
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

        {/* 4.2 Asset Management */}
        <section
          id="asset-management"
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                    Gestão · Prospecta FIM
                  </p>
                  <h2 className="mt-4 font-serif-editorial font-light text-[40px] md:text-[54px] leading-[1.04] tracking-[-0.02em]">
                    Asset Management
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.7] text-[#f5f4f0]/72">
                    Responsável pela gestão do <strong className="font-medium text-[#f5f4f0]">Prospecta FIM</strong> — fundo multimercado fictício e educacional — com visão macro, abordagem top-down, comitês de investimento semanais e o objetivo de superar o CDI.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Três mesas */}
            <Reveal className="mt-16">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50 mb-6">
                Três mesas de gestão
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ASSET_DESKS.map((desk) => (
                  <div
                    key={desk.name}
                    className="bg-[#111113] p-8 rounded-[2px] flex flex-col justify-between min-h-[190px]"
                  >
                    <span className="text-[11px] font-mono tracking-[0.14em] text-[#f5f4f0]/45">
                      {desk.code}
                    </span>
                    <div className="mt-6">
                      <h3 className="font-serif-editorial text-[26px] leading-[1.2] text-[#f5f4f0]">
                        {desk.name}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.65] text-[#f5f4f0]/68">
                        {desk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Como uma tese é construída */}
            <Reveal className="mt-16">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50 mb-6">
                Como uma tese é construída
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {THESIS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-[#111113] p-7 rounded-[2px]"
                  >
                    <span className="text-[11px] font-mono tracking-[0.14em] text-[#f5f4f0]/45">
                      Etapa {item.step}
                    </span>
                    <h3 className="mt-3 font-serif-editorial text-[22px] leading-[1.25] text-[#f5f4f0]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#f5f4f0]/65">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Exemplos de teses + Link Prospecta FIM */}
            <Reveal className="mt-16">
              <div className="bg-[#111113] p-8 md:p-10 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-[680px]">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                    Exemplos de teses desenvolvidas
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {ASSET_THESES_EXAMPLES.map((thesis) => (
                      <span
                        key={thesis}
                        className="px-3.5 py-1.5 text-[13px] bg-[#1a1a1d] text-[#f5f4f0]/82 rounded-[2px]"
                      >
                        {thesis}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-[12px] text-[#f5f4f0]/45 leading-[1.5]">
                    O Prospecta FIM é um fundo fictício com fins exclusivamente educacionais e não constitui recomendação de investimento.
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    href="/prospecta"
                    className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors cursor-pointer"
                  >
                    Conheça o Prospecta FIM
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4.3 Quant */}
        <section
          id="quant"
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] scroll-mt-20"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-28">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                    Estratégias Sistemáticas
                  </p>
                  <h2 className="mt-4 font-serif-editorial font-light text-[40px] md:text-[52px] leading-[1.04] tracking-[-0.02em]">
                    Quant
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.7] text-[#0a0a0b]/70">
                    Uma das duas áreas fundacionais citadas no perfil oficial do NF, voltada ao desenvolvimento de estratégias quantitativas com base estatística, econométrica e computacional.
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {QUANT_PROJECTS.map((project) => (
                    <div
                      key={project.code}
                      className="bg-white p-8 rounded-[2px] flex flex-col justify-between min-h-[200px]"
                    >
                      <span className="text-[11px] font-mono tracking-[0.14em] text-[#0a0a0b]/45">
                        {project.code}
                      </span>
                      <div className="mt-6">
                        <h3 className="font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b]">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-[14px] leading-[1.65] text-[#0a0a0b]/68">
                          {project.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0]"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-[560px]">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Faça parte
                </p>
                <h2 className="mt-3 font-serif-editorial font-light text-[34px] md:text-[44px] leading-[1.08] tracking-[-0.015em]">
                  Participe do próximo Processo Seletivo
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#ps"
                  className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors cursor-pointer"
                >
                  Processo Seletivo
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/sobre"
                  className="inline-flex items-center px-6 py-3.5 text-[14px] font-medium border border-[#f5f4f0]/25 rounded-[2px] hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0] transition-colors cursor-pointer"
                >
                  Sobre a liga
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
