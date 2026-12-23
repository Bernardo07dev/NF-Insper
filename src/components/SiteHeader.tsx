"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function SiteHeader() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeaderTheme = () => {
      setScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll<HTMLElement>("[data-header-theme]");
      const probeY = 48;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const next = section.dataset.headerTheme === "light" ? "light" : "dark";
          setTheme(next);
          return;
        }
      }
    };

    updateHeaderTheme();
    window.addEventListener("scroll", updateHeaderTheme, { passive: true });
    window.addEventListener("resize", updateHeaderTheme, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
    };
  }, []);

  const isLight = theme === "light";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-20 transition-colors duration-200 ${
        isLight
          ? "bg-[#f5f4f0]/90 backdrop-blur-md text-[#0a0a0b]"
          : scrolled
            ? "bg-[#0a0a0b]/85 backdrop-blur-md text-[#f5f4f0]"
            : "bg-gradient-to-b from-[#0a0a0b]/85 to-transparent backdrop-blur-[4px] text-[#f5f4f0]"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3.5 cursor-pointer">
          <img
            src={isLight ? "/logo-nf-black.svg" : "/logo-nf-white.svg"}
            alt="Logo Núcleo de Finanças Insper"
            className="h-8 w-auto"
          />
          <span
            className={`w-px h-7 transition-colors ${
              isLight ? "bg-[#0a0a0b]/30" : "bg-[#f5f4f0]/30"
            }`}
            aria-hidden="true"
          />
          <span className="flex flex-col leading-[1.12] tracking-[0.01em]">
            <span className="text-[15px] font-medium">Núcleo de Finanças</span>
            <span
              className={`text-[13px] font-normal ${
                isLight ? "text-[#0a0a0b]/75" : "text-[#f5f4f0]/80"
              }`}
            >
              Insper
            </span>
          </span>
        </Link>

        <nav
          className={`hidden md:flex items-center gap-7 text-[13px] transition-colors ${
            isLight ? "text-[#0a0a0b]/70" : "text-[#f5f4f0]/70"
          }`}
        >
          <Link
            href="/"
            className={`transition-colors cursor-pointer ${
              isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/sobre"
            className={`transition-colors cursor-pointer ${
              isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
            }`}
          >
            Sobre
          </Link>
          <Link
            href="/equipe"
            className={`transition-colors cursor-pointer ${isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
              }`}
          >
            Equipe
          </Link>
          <Link
            href="/areas"
            className={`transition-colors cursor-pointer ${
              isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
            }`}
          >
            Áreas
          </Link>
          <Link
            href="/alumni"
            className={`transition-colors cursor-pointer ${isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
              }`}
          >
            Alumni
          </Link>
          <Link
            href="/prospecta"
            className={`transition-colors cursor-pointer ${
              isLight ? "hover:text-[#0a0a0b]" : "hover:text-[#f5f4f0]"
            }`}
          >
            Prospecta FIM
          </Link>
        </nav>

        <Link
          href="/#ps"
          className={`hidden md:inline-flex items-center px-4 py-2 text-[13px] font-medium border rounded-[2px] transition-colors cursor-pointer ${
            isLight
              ? "border-[#0a0a0b]/25 hover:bg-[#0a0a0b] hover:text-[#f5f4f0] hover:border-[#0a0a0b]"
              : "border-[#f5f4f0]/25 hover:bg-[#f5f4f0]/10 hover:border-[#f5f4f0]"
          }`}
        >
          Processo Seletivo
        </Link>
      </div>
    </header>
  );
}
