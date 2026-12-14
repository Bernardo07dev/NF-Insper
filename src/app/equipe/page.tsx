import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BoardSection } from "@/components/BoardSection";

export const metadata: Metadata = {
  title: "Equipe · Núcleo de Finanças Insper",
  description:
    "Diretoria atual e estrutura de liderança do Núcleo de Finanças Insper.",
};

export default function EquipePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f4f0]">
      <SiteHeader />

      <main className="pt-20 bg-white">
        <BoardSection />
      </main>

      <SiteFooter />
    </div>
  );
}
