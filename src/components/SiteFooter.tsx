import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      id="contato"
      data-header-theme="dark"
      className="relative bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12 overflow-hidden isolate"
    >
      {/* Unified architectural wireframe backdrop of the Insper campus */}
      <img
        src="/images/footer-insper-wireframe.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-full object-cover object-[50%_78%] translate-y-4 md:translate-y-6 mix-blend-screen opacity-50 -z-10"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,11,0.96) 0%, rgba(10,10,11,0.78) 34%, rgba(10,10,11,0.18) 68%, rgba(10,10,11,0.12) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-12 pt-10 pb-20 md:pt-12 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5 space-y-3.5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 text-[#f5f4f0] cursor-pointer"
            >
              <img
                src="/logo-nf-white.svg"
                alt="Logo Núcleo de Finanças Insper"
                className="h-8 w-auto"
              />
              <span className="w-px h-7 bg-[#f5f4f0]/30" aria-hidden="true" />
              <span className="flex flex-col leading-[1.12] tracking-[0.01em]">
                <span className="text-[15px] font-medium text-[#f5f4f0]">
                  Núcleo de Finanças
                </span>
                <span className="text-[13px] font-normal text-[#f5f4f0]/80">
                  Insper
                </span>
              </span>
            </Link>
            <p className="max-w-[36ch] text-[14px] leading-[1.6] text-[#f5f4f0]/80">
              Organização estudantil independente dedicada à formação prática no mercado financeiro.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[14px] text-[#f5f4f0]/90">
            <p className="text-[12px] font-medium text-[#f5f4f0]/60 mb-3">
              Canais
            </p>
            <div>
              <a
                href="https://www.linkedin.com/company/nucleo-de-financas-insper/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                LinkedIn
              </a>
            </div>
            <div>
              <a
                href="https://www.instagram.com/nucleodefinancas/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                Instagram
              </a>
            </div>
            <div>
              <a
                href="https://linktr.ee/inspernucleodefinancas"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                Linktree
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-[14px] text-[#f5f4f0]/90">
            <p className="text-[12px] font-medium text-[#f5f4f0]/60 mb-3">
              Contato
            </p>
            <p>
              <a
                href="mailto:nucleoprospectainsper@gmail.com"
                className="hover:text-white transition-colors cursor-pointer"
              >
                nucleoprospectainsper@gmail.com
              </a>
            </p>
            <p className="text-[#f5f4f0]/75">Rua Quatá, 300, São Paulo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
