export interface EquityProject {
  id: string;
  company: string;
  ticker: string;
  exchange?: string;
  title: string;
  date: string;
  recommendation: "BUY" | "SELL" | "HOLD";
  currentPrice?: string;
  targetPrice?: string;
  upsideOrDownside?: string;
  upsideLabel?: "Upside" | "Downside";
  theses: string[];
  teamName?: string;
  authors: string[];
  partner?: string;
  pages: number;
  pdfUrl: string;
}

export const PREVIOUS_PROJECTS: EquityProject[] = [
  {
    id: "netflix-opportunity-2026",
    company: "Netflix",
    ticker: "NFLX",
    exchange: "NASDAQ",
    title: "Teses de Investimento em Netflix",
    date: "Out 2026",
    recommendation: "SELL",
    currentPrice: "US$ 65,04",
    targetPrice: "US$ 56,09",
    upsideOrDownside: "13,8%",
    upsideLabel: "Downside",
    theses: [
      "Desaceleração do Crescimento em Ambiente Competitivo",
      "Vídeos Curtos Pressionarão a Monetização e a Retenção",
      "Defender a Escala Custará Cada Vez Mais",
    ],
    teamName: "Millenium Capital",
    authors: ["Bruno Spacca", "Rafael Darini", "Rafael Libório"],
    partner: "Opportunity",
    pages: 11,
    pdfUrl: "/pdfs/netflix-opportunity.pdf",
  },
];
