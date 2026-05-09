import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/context/CartContext";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://temandaimes.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TEM Andaimes – Locação de Andaimes e Equipamentos em Salvador, BA",
    template: "%s | TEM Andaimes",
  },
  description:
    "Locação de andaimes tubulares, escoramento metálico e containers para obras em Salvador, BA. Entrega rápida, preço justo, atendimento NR-18.",
  keywords: [
    "andaimes salvador",
    "locação de andaimes",
    "escoramento metálico",
    "container de obras",
    "andaimes bahia",
    "locação andaimes salvador ba",
    "aluguel andaime salvador",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "TEM Andaimes",
    title: "TEM Andaimes – Locação de Andaimes e Equipamentos em Salvador, BA",
    description:
      "Locação de andaimes tubulares, escoramento metálico e containers para obras em Salvador, BA. Entrega rápida e preço justo.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "TEM Andaimes – Salvador, BA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TEM Andaimes – Locação de Andaimes em Salvador, BA",
    description:
      "Locação de andaimes tubulares, escoramento metálico e containers para obras em Salvador, BA.",
    images: ["/images/hero.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "TEM Andaimes",
  description:
    "Locação de andaimes tubulares, escoramento metálico e containers para obras em Salvador, BA.",
  url: siteUrl,
  telephone: "+55-71-98428-7772",
  email: "erlanpereiracaminhoneiro@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua 2 de Fevereiro, 71 – Ed. Palma, Sala 102",
    addressLocality: "Salvador",
    addressRegion: "BA",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  image: `${siteUrl}/images/hero.jpg`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>
          <Topbar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
