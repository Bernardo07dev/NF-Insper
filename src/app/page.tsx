import Link from "next/link";
import { BullHero3D } from "@/components/BullHero3D";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { PartnerLogos } from "@/components/PartnerLogos";
import { AreasScrollSection } from "@/components/AreasScrollSection";
import { BoardSection } from "@/components/BoardSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f4f0]">
      <SiteHeader />

      {/* Hero with real-time Three.js 3D sculptural relief */}
      <main>
        <section
          data-header-theme="dark"
          className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden isolate"
        >
          {/* WebGL 3D Canvas */}
          <BullHero3D interactive />

          {/* Editorial gradient masks so left typography stays calm and legible */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,10,11,0.84) 0%, rgba(10,10,11,0.68) 32%, rgba(10,10,11,0.22) 62%, rgba(10,10,11,0.10) 100%), linear-gradient(180deg, rgba(10,10,11,0.58) 0%, rgba(10,10,11,0) 20%, rgba(10,10,11,0) 78%, #0a0a0b 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-12 pt-36 pb-11 flex flex-col justify-between min-h-[100svh]">
            <div className="max-w-[600px] pt-6">
              {/* Signature hairline (Carta do Gestor) */}

              <h1 className="animate-hero-in font-serif-editorial font-light text-[clamp(44px,6.4vw,84px)] leading-[1.02] tracking-[-0.015em] text-[#f5f4f0]">
                Núcleo de Finanças Insper
              </h1>

              <p
                className="animate-hero-in mt-6 max-w-[460px] text-[16px] leading-[1.65] text-[#f5f4f0]/72"
                style={{ animationDelay: "100ms" }}
              >
                Liga do Insper que aproxima seus membros à realidade do mercado financeiro por meio de projetos práticos, capacitações e publicações.
              </p>

              <div
                className="animate-hero-in mt-9 flex flex-wrap items-center gap-5"
                style={{ animationDelay: "180ms" }}
              >
                <a
                  href="#ps"
                  className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors"
                >
                  Processo Seletivo
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href="#prospecta"
                  className="inline-flex items-center text-[14px] text-[#f5f4f0] py-3 border-b border-[#f5f4f0]/25 hover:border-[#f5f4f0] transition-colors"
                >
                  Última Carta da Gestão
                </a>
              </div>
            </div>

            <div className="mt-4 pt-5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#f5f4f0]/45">
              <div className="flex flex-wrap gap-4 text-[#f5f4f0]/72">
                <span>Equity Research</span>
                <span>M&amp;A e Private Equity</span>
                <span>Asset Management</span>
                <span>Quant</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Números — Faixa clara de alto contraste */}
        <section id="sobre" data-header-theme="light" className="bg-[#f5f4f0] text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-10 md:py-14">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-8">
              {[
                { value: "2016", label: "Ano de fundação" },
                { value: "11–50", label: "Membros" },
                { value: "5", label: "Parceiros em destaque" },
                { value: "10", label: "Cartas da Gestão em 2026" },
                { value: "6", label: "Entregas por projeto de research" },
              ].map((item, idx) => (
                <Reveal
                  key={item.label}
                  delay={idx * 80}
                  variant="curtain"
                  className="border-l border-[#0a0a0b]/20 pl-5 flex flex-col justify-between"
                >
                  <div className="font-serif-editorial font-light text-[36px] md:text-[44px] leading-[0.95] tracking-[-0.025em] text-[#0a0a0b]">
                    {item.value}
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.4] text-[#0a0a0b]/65 max-w-[160px]">
                    {item.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. O que fazemos — Branco puro, layout editorial assimétrico */}
        <section data-header-theme="light" className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Atuação
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                  O que fazemos
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                  A rotina semestral combina entregas técnicas, contato direto com executivos e imersão nas principais instituições do mercado.
                </p>
                <Link
                  href="/sobre"
                  className="mt-8 inline-flex items-center gap-2.5 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b] pb-1.5 hover:opacity-65 transition-opacity"
                >
                  Conheça nossa história
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#0a0a0b]/12 border border-[#0a0a0b]/12">
                {[
                  {
                    num: "01",
                    title: "Projetos práticos",
                    desc: "Análises semestrais em grupo com acompanhamento de heads e mentores.",
                  },
                  {
                    num: "02",
                    title: "Capacitações técnicas",
                    desc: "Treinamentos ministrados por profissionais e instituições parceiras.",
                  },
                  {
                    num: "03",
                    title: "Apresentações para profissionais do mercado",
                    desc: "Defesa de teses e entregas avaliadas por executivos do setor.",
                  },
                  {
                    num: "04",
                    title: "Visitas institucionais",
                    desc: "Imersões presenciais em bancos, gestoras e casas de análise.",
                  },
                ].map((block) => (
                  <div
                    key={block.num}
                    className="group bg-white hover:bg-[#0a0a0b] p-8 md:p-10 flex flex-col justify-between min-h-[230px] transition-colors duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-mono text-[#0a0a0b]/40 group-hover:text-[#f5f4f0]/45 transition-colors">
                        {block.num}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full border border-[#0a0a0b]/30 group-hover:border-[#f5f4f0] group-hover:bg-[#f5f4f0] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-10">
                      <h3 className="font-serif-editorial text-[24px] leading-[1.18] text-[#0a0a0b] group-hover:text-[#f5f4f0] transition-colors">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/65 group-hover:text-[#f5f4f0]/72 transition-colors">
                        {block.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 4. Áreas — Preto editorial, índice reativo ao scroll */}
        <AreasScrollSection />

        {/* 5. Prospecta FIM — Papel off-white com "capa" da Carta da Gestão */}
        <section id="prospecta" data-header-theme="light" className="bg-[#f5f4f0] text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0b] text-[#f5f4f0] rounded-[2px] text-[11px] font-mono uppercase tracking-[0.14em]">
                  Fundo fictício · Fins educacionais
                </div>
                <h2 className="mt-6 font-serif-editorial font-light text-[42px] md:text-[58px] leading-[1.02] tracking-[-0.02em] text-[#0a0a0b]">
                  Prospecta FIM
                </h2>
                <p className="mt-6 max-w-[560px] text-[16px] leading-[1.7] text-[#0a0a0b]/75">
                  Fundo de investimento multimercado fictício gerido pela área de Asset Management da entidade, com visão macro, abordagem top-down e comitês semanais.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-mono text-[#0a0a0b]/65">
                  <span className="px-3 py-1.5 border border-[#0a0a0b]/15 bg-white">
                    Equities
                  </span>
                  <span className="px-3 py-1.5 border border-[#0a0a0b]/15 bg-white">
                    Fixed Income
                  </span>
                  <span className="px-3 py-1.5 border border-[#0a0a0b]/15 bg-white">
                    Commodities &amp; FX
                  </span>
                </div>
              </div>

              <Reveal className="lg:col-span-5" delay={140} variant="scale">
                <div className="bg-white border border-[#0a0a0b]/15 p-8 md:p-10 shadow-[0_24px_60px_-24px_rgba(10,10,11,0.18)]">
                  <div className="flex items-center justify-between pb-5 border-b border-[#0a0a0b]/12 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0a0a0b]/50">
                    <span>Carta da Gestão</span>
                    <span>Edição recente</span>
                  </div>

                  <div className="py-8">
                    <p className="font-serif-editorial text-[34px] md:text-[40px] leading-[1.05] tracking-[-0.015em] text-[#0a0a0b]">
                      Novembro 2026
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/65">
                      14 páginas · Nossa leitura do cenário macroeconômico do período e comentários sobre posições do fundo.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#0a0a0b]/12 flex items-center justify-between gap-4">
                    <Link
                      href="/prospecta"
                      className="inline-flex items-center justify-center gap-2.5 bg-[#0a0a0b] text-[#f5f4f0] text-[13px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#0a0a0b]/85 transition-colors w-full"
                    >
                      Acessar Prospecta FIM e Cartas
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </section>

        {/* 6. Parceiros — Branco puro com grade arquitetônica */}
        <section id="parceiros" data-header-theme="light" className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Rede institucional
                </p>
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                  Parceiros
                </h2>
              </div>
              <Link
                href="/parceiros"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0a0a0b] border-b border-[#0a0a0b] pb-1.5 hover:opacity-65 transition-opacity self-start md:self-auto"
              >
                Ver parceiros e instituições
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <PartnerLogos />
          </Reveal>
        </section>

        {/* 7. Momentos — Off-white com cards de alto contraste */}
        <section data-header-theme="light" className="bg-[#f5f4f0] text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="mb-14">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                Eventos e visitas
              </p>
              <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                Momentos
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  year: "2024",
                  title: "Luis Stuhlberger",
                  detail: "Painel com o gestor da Verde Asset.",
                },
                {
                  year: "2025",
                  title: "Roberto Sallouti",
                  detail: "Palestra com o CEO do BTG Pactual.",
                },
                {
                  year: "2024",
                  title: "Market Makers com Marcos Lisboa",
                  detail: "Encontro sobre economia e mercado financeiro.",
                },
                {
                  year: "Visitas",
                  title: "Bradesco BBI, BNP Paribas, Galápagos e Turim",
                  detail: "Visitas institucionais a bancos, gestoras e family offices.",
                },
              ].map((event, idx) => (
                <Reveal
                  key={event.title}
                  delay={idx * 90}
                  variant="scale"
                  className="bg-white border border-[#0a0a0b]/12 p-7 flex flex-col justify-between min-h-[210px] hover:border-[#0a0a0b] transition-colors"
                >
                  <div className="flex items-center justify-between border-b border-[#0a0a0b]/10 pb-3">
                    <span className="text-[12px] font-mono text-[#0a0a0b]/55">
                      {event.year}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#0a0a0b]" aria-hidden="true" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif-editorial text-[22px] leading-[1.2] text-[#0a0a0b]">
                      {event.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#0a0a0b]/65">
                      {event.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 8. Diretoria & Ex-membros — Branco puro */}
        <BoardSection />

        {/* 9. CTA final — Retorno ao preto para fechamento forte */}
        <section id="ps" data-header-theme="dark" className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-[640px]">
              <p className="text-[12px] uppercase tracking-[0.14em] text-[#f5f4f0]/45">
                Processo Seletivo
              </p>
              <h2 className="mt-3 font-serif-editorial mb-6 font-light text-[34px] md:text-[48px] leading-[1.08] tracking-[-0.015em] text-[#f5f4f0]">
                Uma das ligas mais tradicionais do Insper.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/processo-seletivo"
                className="inline-flex items-center gap-2.5 bg-[#f5f4f0] text-[#0a0a0b] text-[14px] font-medium px-6 py-3.5 rounded-[2px] hover:bg-[#e2e0da] transition-colors"
              >
                Processo Seletivo
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="https://www.linkedin.com/company/nucleo-de-financas-insper/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3.5 text-[14px] text-[#f5f4f0] border border-[#f5f4f0]/25 rounded-[2px] hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/nucleodefinancas/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-3.5 text-[14px] text-[#f5f4f0] border border-[#f5f4f0]/25 rounded-[2px] hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0] transition-colors"
              >
                Instagram
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Rodapé */}
      <SiteFooter />
    </div>
  );
}
