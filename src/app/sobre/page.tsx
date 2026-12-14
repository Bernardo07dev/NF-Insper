import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { TimelineSection } from "@/components/TimelineSection";
import { TIMELINE_MILESTONES } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Sobre · Núcleo de Finanças Insper",
  description:
    "Conheça a história, a missão, a linha do tempo desde 2016 e a estrutura do Núcleo de Finanças Insper.",
};

const TRACK_STEPS = [
  {
    step: "01",
    role: "Trainee",
    desc: "Porta de entrada via processo seletivo semestral. O trainee participa de projetos práticos acompanhado por mentores e heads.",
  },
  {
    step: "02",
    role: "Membro",
    desc: "Aprofundamento técnico em Asset Management (Public Equities, Renda Fixa & FX e Commodities), M&A ou Private Equity, com entregas contínuas ao longo do semestre.",
  },
  {
    step: "03",
    role: "Mentor / Head",
    desc: "Liderança técnica de células e projetos, orientação direta aos novos integrantes e interface com profissionais parceiros.",
  },
  {
    step: "04",
    role: "Diretoria",
    desc: "Gestão institucional, relacionamento com parceiros e condução estratégica da liga em mandatos semestrais.",
  },
];

const ROUTINE_ITEMS = [
  {
    num: "01",
    title: "Capacitações técnicas",
    desc: "Encontros e aulas com profissionais de instituições parceiras para aprofundamento em valuation, modelagem, mercado de capitais e gestão.",
  },
  {
    num: "02",
    title: "Apresentações para o mercado",
    desc: "Defesa de teses e entregas finais diante de executivos e analistas, simulando a rotina de bancos, gestoras e casas independentes.",
  },
  {
    num: "03",
    title: "Visitas institucionais",
    desc: "Imersões nos escritórios de instituições como Bradesco BBI, BNP Paribas, Galápagos Capital e Turim para conhecer as mesas e carreiras.",
  },
  {
    num: "04",
    title: "Entregas de projeto",
    desc: "Ciclos semestrais estruturados em Asset Management e Corporate Finance, com premiações internas ao encerramento de cada semestre.",
  },
];

const ICON_PROPS = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Ordem igual à de ROUTINE_ITEMS: capacitações, apresentações, visitas, entregas
const ROUTINE_ICONS = [
  <svg key="capacitacoes" {...ICON_PROPS}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>,
  <svg key="apresentacoes" {...ICON_PROPS}>
    <path d="M2 3h20" />
    <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
    <path d="m7 21 5-5 5 5" />
  </svg>,
  <svg key="visitas" {...ICON_PROPS}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
  </svg>,
  <svg key="entregas" {...ICON_PROPS}>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>,
];

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f4f0]">
      <SiteHeader />

      <main>
        {/* 1. Quem somos — Hero editorial escuro */}
        <section
          data-header-theme="dark"
          className="relative bg-[#0a0a0b] text-[#f5f4f0] pt-36 pb-20 md:pt-44 md:pb-28 border-b border-[#f5f4f0]/10"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
              <div className="lg:col-span-7">
                <h1 className="font-serif-editorial font-light text-[clamp(42px,5.8vw,78px)] leading-[1.02] tracking-[-0.02em] text-[#f5f4f0]">
                  Sobre o Núcleo de Finanças
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#f5f4f0]/75">
                  Fundado em 2016, o Núcleo de Finanças é uma liga de mercado financeiro do Insper que busca aproximar os alunos à realidade do mercado através da entrega de projetos em{" "}
                  <span className="text-[#f5f4f0]">Asset Management</span> (Public Equities, Renda Fixa &amp; FX e Commodities) e{" "}
                  <span className="text-[#f5f4f0]">Corporate Finance</span> (M&amp;A e Private Equity).
                </p>
                <p className="mt-4 text-[14px] leading-[1.65] text-[#f5f4f0]/58">
                  Para isso, contamos com parceiros como J.P. Morgan, Bradesco BBI, XP Inc, BNP Paribas e MMZR Family Office, que oferecem capacitações voltadas ao desenvolvimento de cada integrante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Missão — Faixa clara editorial estruturada */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] border-b border-[#0a0a0b]/10"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-4">
                <h2 className="font-serif-editorial font-light text-[34px] md:text-[42px] leading-[1.06] tracking-[-0.02em] text-[#0a0a0b]">
                  Nossa Missão
                </h2>
                <p className="mt-4 text-[15px] text-[#0a0a0b]/68 leading-[1.65]">
                  O contato contínuo com instituições parceiras sustenta essa missão ao longo de cada semestre, por meio de capacitações, mentorias, palestras e visitas.
                </p>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-[#0a0a0b]/15 lg:pl-12">
                <blockquote className="font-serif-editorial font-light text-[clamp(30px,3.8vw,50px)] leading-[1.12] tracking-[-0.015em] text-[#0a0a0b]">
                  &ldquo;Aproximar os nossos membros à realidade do Mercado Financeiro.&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 3. Linha do tempo — Escuro com régua cronológica */}
        <section
          id="historia"
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0]"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
                <h2 className="font-serif-editorial font-light text-[38px] md:text-[52px] leading-[1.04] tracking-[-0.02em]">
                  Linha do tempo
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#f5f4f0]/65">
                  Dez anos de evolução técnica, expansão de áreas e construção de projetos com o mercado.
                </p>
              </Reveal>

              <div className="lg:col-span-8">
                <TimelineSection milestones={TIMELINE_MILESTONES} />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Como funciona — Trilha de desenvolvimento (Branco puro) */}
        <section
          id="como-funciona"
          data-header-theme="light"
          className="bg-white text-[#0a0a0b] border-b border-[#0a0a0b]/10"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-18 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16">
              <div className="lg:col-span-7">
                <h2 className="font-serif-editorial font-light text-[38px] md:text-[50px] leading-[1.04] tracking-[-0.02em]">
                  Organização
                </h2>
              </div>
              <div className="lg:col-span-5">
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0a0a0b]/12 border border-[#0a0a0b]/12">
              {TRACK_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white p-8 flex flex-col justify-between min-h-[240px]"
                >
                  <div>
                    <h3 className="mt-4 font-serif-editorial text-[26px] leading-[1.15] text-[#0a0a0b]">
                      {item.role}
                    </h3>
                  </div>
                  <p className="mt-6 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </Reveal>
        </section>

        {/* 5. Rotina do semestre — Ledger editorial que culmina no encerramento */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] border-b border-[#0a0a0b]/10"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-18 md:py-20">
            {/* Cabeçalho */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end mb-6 md:mb-8">
              <h2 className="lg:col-span-6 font-serif-editorial font-light text-[38px] md:text-[56px] leading-[1.02] tracking-[-0.02em]">
                Rotina do semestre
              </h2>
            </div>

            {/* Linhas do ciclo */}
            <div className="">
              {ROUTINE_ITEMS.map((item, idx) => (
                <div
                  key={item.num}
                  className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-8 md:py-6 border-b border-[#0a0a0b]/15"
                >
                  {/* Barra de progresso que preenche no hover */}
                  <div className="md:col-span-1 text-[#0a0a0b]/45 group-hover:text-[#0a0a0b] transition-colors">
                    {ROUTINE_ICONS[idx]}
                  </div>

                  <h3 className="md:col-span-5 font-serif-editorial font-light text-[16px] md:text-[20px] leading-[1.1] tracking-[-0.015em] text-[#0a0a0b] group-hover:translate-x-1 transition-transform duration-300">
                    {item.title}
                  </h3>

                  <p className="md:col-span-6 text-[14px] md:text-[15px] leading-[1.7] text-[#0a0a0b]/65 group-hover:text-[#0a0a0b]/85 transition-colors">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Encerramento: o momento que fecha o ciclo */}
            {/* <div className="mt-10 bg-[#0a0a0b] text-[#f5f4f0] px-8 md:px-12 py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              <div className="md:col-span-5">
                <p className="text-[13px] text-[#f5f4f0]/50">
                  Fim do ciclo
                </p>
                <h3 className="mt-2 font-serif-editorial font-light text-[30px] md:text-[38px] leading-[1.08] tracking-[-0.015em]">
                  Encerramento do semestre
                </h3>
              </div>
              <p className="md:col-span-7 text-[15px] leading-[1.7] text-[#f5f4f0]/75">
                Os destaques são reconhecidos com premiações internas, como{" "}
                <span className="text-[#f5f4f0]">&ldquo;Melhor Projeto de Trainees&rdquo;</span> e{" "}
                <span className="text-[#f5f4f0]">&ldquo;Melhor célula de Asset Management&rdquo;</span>.
              </p>
            </div> */}
          </Reveal>
        </section>

        {/* CTA final */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12"
        >
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
