import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const avenirNext = localFont({
  src: [
    {
      path: "../fonts/avenir-next/AvenirNextLTPro-UltLt.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNextLTPro-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNextLTPro-Demi.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/avenir-next/AvenirNextLTPro-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-avenir-next",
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
    <html lang="pt-BR" className={`${avenirNext.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning className="bg-[#0a0a0b] text-[#f5f4f0] antialiased">
        {children}
      </body>
    </html>
  );
}
