import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogContent from "@/components/CatalogContent";

export const metadata: Metadata = {
  title: "Catálogo de Equipamentos",
  description:
    "Veja todos os andaimes tubulares, escoramentos metálicos e containers disponíveis para locação em Salvador, BA. Filtre por categoria e solicite cotação pelo WhatsApp.",
  alternates: {
    canonical: "/catalogo",
  },
};

export default function CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="animate-pulse text-gray-300 text-center py-20">
            Carregando catálogo...
          </div>
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
