import Link from "next/link";

export function SiteFooter() {
  return (
    <footer id="contato" data-header-theme="dark" className="bg-[#0a0a0b] text-[#f5f4f0] border-t border-[#f5f4f0]/12">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5 text-[#f5f4f0] cursor-pointer">
              <img
                src="/logo-nf-white.svg"
                alt="Logo Núcleo de Finanças Insper"
                className="h-7 w-auto"
              />
              <span className="font-serif-editorial text-[18px] tracking-[0.01em]">
                Núcleo de Finanças Insper
              </span>
            </Link>
          </div>

          <div className="md:col-span-3 space-y-2 text-[13px] text-[#f5f4f0]/70">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#f5f4f0]/40 mb-3">
              Canais
            </p>
            <div>
              <a
                href="https://www.linkedin.com/company/nucleo-de-financas-insper/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f4f0] transition-colors cursor-pointer"
              >
                LinkedIn
              </a>
            </div>
            <div>
              <a
                href="https://www.instagram.com/nucleodefinancas/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f4f0] transition-colors cursor-pointer"
              >
                Instagram
              </a>
            </div>
            <div>
              <a
                href="https://linktr.ee/inspernucleodefinancas"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f5f4f0] transition-colors cursor-pointer"
              >
                Linktree
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2 text-[13px] text-[#f5f4f0]/70">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#f5f4f0]/40 mb-3">
              Contato
            </p>
            <p>
              <a
                href="mailto:nucleoprospectainsper@gmail.com"
                className="hover:text-[#f5f4f0] transition-colors cursor-pointer"
              >
                nucleoprospectainsper@gmail.com
              </a>
            </p>
            <p className="text-[#f5f4f0]/55">Rua Quatá, 300, São Paulo</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
