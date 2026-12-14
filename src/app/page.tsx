import Link from "next/link";
import { BullHero3D } from "@/components/BullHero3D";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { PartnerLogos } from "@/components/PartnerLogos";
import { AreasScrollSection } from "@/components/AreasScrollSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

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
                <Link
                  href="/processo-seletivo"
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
                </Link>

                <Link
                  href="/prospecta"
                  className="inline-flex items-center text-[14px] text-[#f5f4f0] py-3 border-b border-[#f5f4f0]/25 hover:border-[#f5f4f0] transition-colors"
                >
                  Última Carta da Gestão
                </Link>
              </div>
            </div>

            <div className="mt-4 pt-5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#f5f4f0]/45">
              <div className="flex flex-wrap gap-4 text-[#f5f4f0]/72">
                <span>Asset Management</span>
                <span>M&amp;A</span>
                <span>Private Equity</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Números — Faixa editorial limpa e centralizada */}
        <section
          id="sobre"
          data-header-theme="light"
          className="bg-[#f5f4f0] text-[#0a0a0b] border-t border-[#0a0a0b]/10"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-6 py-10 md:py-16">
            <div className="flex flex-col items-center text-center">
              <h2 className="font-light text-[32px] md:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#0a0a0b]">
                Nossos números em 2026.2
              </h2>
              {/* <div
                className="mt-5 h-[2px] w-48 bg-[#0a0a0b]/85"
                aria-hidden="true"
              /> */}
            </div>

            <div className="mt-14 md:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8 text-center">
              {[
                { value: "35", plus: false, label: "Membros" },
                { value: "21", plus: true, label: "Parceiros" },
                {
                  value: "330",
                  plus: true,
                  label: "Inscritos no Processo Seletivo",
                },
                { value: "14", plus: false, label: "Projetos" },
                { value: "8", plus: false, label: "Núcleos" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center"
                >
                  <div className="font-serif-editorial font-normal text-[48px] md:text-[60px] leading-none tracking-[-0.025em] text-[#0a0a0b] tabular-nums">
                    {item.value}
                    {item.plus && (
                      <span className="align-top text-[0.46em] font-sans font-medium text-[#0a0a0b]/70 ml-0.5">
                        +
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-[14px] md:text-[15px] leading-[1.45] text-[#0a0a0b]/72 max-w-[160px]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. O que fazemos — Branco puro, layout editorial assimétrico */}
        <section data-header-theme="light" className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                  O que fazemos
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#0a0a0b]/68">
                  A rotina semestral combina entregas técnicas, contato direto com profissionais e imersão nas principais instituições do mercado.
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
                    title: "Projetos práticos",
                    desc: "Análises semestrais em grupo com acompanhamento de heads, mentores e comunidade alumni da liga.",
                    icon: (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 3v18h18" />
                        <path d="m19 9-5 5-4-4-3 3" />
                      </svg>
                    ),
                  },
                  {
                    title: "Capacitações técnicas",
                    desc: "Treinamentos ministrados por membros, ex-membros, profissionais e instituições parceiras.",
                    icon: (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                    ),
                  },
                  {
                    title: "Apresentações para profissionais do mercado",
                    desc: "Defesa de teses e entregas avaliadas por especialistas do setor.",
                    icon: (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2 3h20" />
                        <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                        <path d="m7 21 5-5 5 5" />
                      </svg>
                    ),
                  },
                  {
                    title: "Visitas institucionais",
                    desc: "Imersões presenciais em bancos e gestoras.",
                    icon: (
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                        <path d="M10 6h4" />
                        <path d="M10 10h4" />
                        <path d="M10 14h4" />
                        <path d="M10 18h4" />
                      </svg>
                    ),
                  },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="group bg-white hover:bg-[#0a0a0b] p-8 md:p-10 flex flex-col justify-center min-h-[230px] transition-colors duration-300"
                  >
                    <div className="text-[#0a0a0b]/55 group-hover:text-[#f5f4f0]/80 transition-colors">
                      {block.icon}
                    </div>
                    <div className="mt-5">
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

        {/* 5. Parceiros — Branco puro com grade arquitetônica */}
        <section id="parceiros" data-header-theme="light" className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                {/* <p className="text-[11px] uppercase tracking-[0.18em] text-[#0a0a0b]/50">
                  Rede institucional
                </p> */}
                <h2 className="mt-4 font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                  Parceiros
                </h2>
              </div>
            </div>

            <PartnerLogos />
          </Reveal>
        </section>

        {/* 7. Momentos — Off-white com cards de alto contraste */}
        <section data-header-theme="light" className="bg-[#f5f4f0] text-[#0a0a0b] border-t border-[#0a0a0b]/10">
          <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 pt-12 pb-20 md:pt-14 md:pb-24">
            <div className="mb-10">
              <h2 className="font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
                Momentos
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  year: "2024",
                  title: "Luis Stuhlberger",
                  detail: "Painel com o gestor da Verde Asset.",
                  image: "https://picsum.photos/seed/nf-stuhlberger/600/800",
                },
                {
                  year: "2025",
                  title: "Roberto Sallouti",
                  detail: "Palestra com o CEO do BTG Pactual.",
                  image: "https://picsum.photos/seed/nf-sallouti/600/800",
                },
                {
                  year: "2024",
                  title: "Market Makers com Marcos Lisboa",
                  detail: "Encontro sobre economia e mercado financeiro.",
                  image: "https://picsum.photos/seed/nf-lisboa/600/800",
                },
                {
                  year: "Visitas",
                  title: "Bradesco BBI, BNP Paribas, Galápagos e Turim",
                  detail: "Visitas institucionais a bancos, gestoras e family offices.",
                  image: "https://picsum.photos/seed/nf-visitas/600/800",
                },
              ].map((event, idx) => (
                <Reveal key={event.title} delay={idx * 90} variant="scale">
                  <div className="group relative h-[380px] md:h-[420px] w-full overflow-hidden border border-[#0a0a0b]/12 shadow-[0_12px_32px_-12px_rgba(10,10,11,0.18)]">
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/90 via-[#0a0a0b]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 h-full p-6 md:p-7 flex flex-col justify-end opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="text-[12px] text-[#f5f4f0]/65">
                        {event.year}
                      </span>
                      <h3 className="mt-1.5 font-serif-editorial text-[22px] leading-[1.2] text-[#f5f4f0]">
                        {event.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.55] text-[#f5f4f0]/80">
                        {event.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 7. Depoimentos de Alumni */}
        <TestimonialsSection />
      </main>

      {/* Rodapé */}
      <SiteFooter />
    </div>
  );
}
