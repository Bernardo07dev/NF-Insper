import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Núcleo de Finanças Insper",
  description:
    "Liga do Insper que aproxima seus membros à realidade do mercado financeiro. Desde 2016.",
  icons: {
    icon: [
      {
        url: "/logo-nf-black.svg",
        media: "(prefers-color-scheme: light)",
        type: "image/svg+xml",
      },
      {
        url: "/logo-nf-white.svg",
        media: "(prefers-color-scheme: dark)",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/logo-nf-white.svg",
    apple: "/logo-nf-white.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning className="bg-[#0a0a0b] text-[#f5f4f0] antialiased">
        {children}
      </body>
    </html>
  );
}
