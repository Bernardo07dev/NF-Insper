import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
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
    role: "Analista",
    desc: "Aprofundamento técnico em Equity Research, M&A, Private Equity, Asset Management ou Quant, com entregas contínuas ao longo do semestre.",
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
    desc: "Ciclos semestrais estruturados em Corporate Finance, Asset Management e Quant, com premiações internas ao encerramento de cada semestre.",
  },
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
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Institucional · Desde 2016
                </p>
                <h1 className="mt-5 font-serif-editorial font-light text-[clamp(42px,5.8vw,78px)] leading-[1.02] tracking-[-0.02em] text-[#f5f4f0]">
                  Sobre o Núcleo de Finanças
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#f5f4f0]/75">
                  Fundado em 2016, o Núcleo de Finanças é uma liga de mercado financeiro do Insper que busca aproximar os alunos à realidade do mercado através da entrega de projetos em{" "}
                  <span className="text-[#f5f4f0]">Equity Research</span> e{" "}
                  <span className="text-[#f5f4f0]">Quant</span> — hoje organizados também em{" "}
                  <span className="text-[#f5f4f0]">Corporate Finance</span> (M&amp;A e Private Equity) e{" "}
                  <span className="text-[#f5f4f0]">Asset Management</span>.
                </p>
                <p className="mt-4 text-[14px] leading-[1.65] text-[#f5f4f0]/58">
                  Para isso, contamos com parceiros como J.P. Morgan, Bradesco BBI, XP Inc, BNP Paribas e MMZR Family Office, que oferecem capacitações voltadas ao desenvolvimento de cada integrante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Missão — Faixa clara editorial */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] border-b border-[#0a0a0b]/10"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Nossa Missão
                </p>
              </div>
              <div className="lg:col-span-9">
                <blockquote className="font-serif-editorial font-light text-[clamp(30px,4vw,52px)] leading-[1.12] tracking-[-0.015em] text-[#0a0a0b]">
                  &ldquo;Aproximar os nossos membros à realidade do Mercado Financeiro.&rdquo;
                </blockquote>
                <p className="mt-6 text-[14px] text-[#0a0a0b]/60 max-w-[540px] leading-[1.65]">
                  O contato contínuo com instituições parceiras sustenta essa missão ao longo de cada semestre, por meio de capacitações, mentorias, palestras e visitas.
                </p>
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
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Trajetória · 2016 — 2026
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[52px] leading-[1.04] tracking-[-0.02em]">
                  Linha do tempo
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#f5f4f0]/65">
                  Dez anos de evolução técnica, expansão de áreas e construção de projetos com o mercado.
                </p>
              </Reveal>

              <div className="lg:col-span-8 space-y-8 md:space-y-10">
                {TIMELINE_MILESTONES.map((item, idx) => (
                  <Reveal key={item.year} delay={idx * 40}>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start bg-[#111113] p-7 md:p-9 rounded-[2px]">
                      <div className="sm:col-span-3">
                        <span className="font-serif-editorial font-light text-[36px] md:text-[44px] leading-none tracking-[-0.02em] text-[#f5f4f0] tabular-nums">
                          {item.year}
                        </span>
                      </div>

                      <div className="sm:col-span-9">
                        <h3 className="font-serif-editorial text-[24px] md:text-[27px] leading-[1.2] text-[#f5f4f0]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.7] text-[#f5f4f0]/72">
                          {item.description}
                        </p>
                        {item.note && (
                          <p className="mt-3 text-[12px] leading-[1.55] text-[#f5f4f0]/45">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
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
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Estrutura &amp; Carreira Interna
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[50px] leading-[1.04] tracking-[-0.02em]">
                  Como funciona
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                  A entrada acontece pelo programa de <strong className="font-medium text-[#0a0a0b]">Trainee</strong>, aberto a alunos de todos os cursos do Insper. Os mandatos são semestrais e os projetos culminam em premiações internas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0a0a0b]/12 border border-[#0a0a0b]/12">
              {TRACK_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white p-8 flex flex-col justify-between min-h-[240px]"
                >
                  <div>
                    <span className="text-[11px] font-mono tracking-[0.14em] text-[#0a0a0b]/45">
                      {item.step}
                    </span>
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

            {/* Premiações internas */}
            <div className="mt-10 bg-[#f5f4f0] border border-[#0a0a0b]/12 px-6 md:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0a0a0b]/50">
                  Reconhecimento semestral
                </p>
                <p className="mt-1.5 text-[14px] md:text-[15px] text-[#0a0a0b]/80">
                  Ao fim de cada semestre, a liga reconhece os destaques com premiações internas, incluindo{" "}
                  <span className="font-medium text-[#0a0a0b]">&ldquo;Melhor Projeto de Trainees&rdquo;</span> e{" "}
                  <span className="font-medium text-[#0a0a0b]">&ldquo;Melhor célula de Asset Management&rdquo;</span>.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. Rotina do semestre — Claro suave */}
        <section
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] border-b border-[#0a0a0b]/10"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Ciclo Semestral
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em]">
                  Rotina do semestre
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                  Cada semestre combina formação técnica, contato direto com executivos e entregas práticas avaliadas pelo mercado.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0a0a0b]/12 border border-[#0a0a0b]/12">
                {ROUTINE_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className="bg-[#f5f4f0] p-8 md:p-9 flex flex-col justify-between min-h-[210px]"
                  >
                    <span className="text-[11px] font-mono tracking-[0.14em] text-[#0a0a0b]/45">
                      {item.num}
                    </span>
                    <div className="mt-6">
                      <h3 className="font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/68">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA final */}
        <section
          data-header-theme="dark"
          className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12"
        >
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-[560px]">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f4f0]/50">
                  Próximo passo
                </p>
                <h2 className="mt-3 font-serif-editorial font-light text-[34px] md:text-[44px] leading-[1.08] tracking-[-0.015em]">
                  Conheça nossas áreas de atuação
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#areas"
                  className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors cursor-pointer"
                >
                  Explorar áreas
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/#ps"
                  className="inline-flex items-center px-6 py-3.5 text-[14px] font-medium border border-[#f5f4f0]/25 rounded-[2px] hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0] transition-colors cursor-pointer"
                >
                  Processo Seletivo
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
