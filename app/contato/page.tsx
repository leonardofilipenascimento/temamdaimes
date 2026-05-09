import type { Metadata } from "next";
import ContatoContent from "@/components/ContatoContent";

export const metadata: Metadata = {
  title: "Contato e Orçamento",
  description:
    "Entre em contato com a TEM Andaimes em Salvador, BA. Solicite orçamento de andaimes, escoramento ou containers pelo WhatsApp ou formulário. Respondemos em minutos.",
  alternates: {
    canonical: "/contato",
  },
};

export default function ContatoPage() {
  return <ContatoContent />;
}
