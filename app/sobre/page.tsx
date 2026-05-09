import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nós | TEM Andaimes – Salvador, BA",
  description:
    "Conheça a história da TEM Andaimes, empresa especializada em locação de andaimes, escoramento e containers em Salvador, BA há mais de 10 anos.",
};

const timeline = [
  { year: "2013", desc: "Fundação da TEM Andaimes em Salvador com foco em locação de andaimes tubulares." },
  { year: "2016", desc: "Expansão para escoramento metálico, atendendo construtoras de médio e grande porte." },
  { year: "2019", desc: "Início da locação de containers adaptados para escritório e almoxarifado." },
  { year: "2022", desc: "Ampliação da frota e do estoque para mais de 1.000 equipamentos disponíveis." },
  { year: "2024", desc: "Mais de 500 obras atendidas em Salvador e Região Metropolitana." },
];

const values = [
  { icon: "🛡️", title: "Segurança", desc: "Todos os equipamentos seguem as normas NR-18 e ABNT para garantir a segurança dos trabalhadores." },
  { icon: "🤝", title: "Comprometimento", desc: "Cumprimos prazos e entregamos o que prometemos, sempre." },
  { icon: "🔍", title: "Qualidade", desc: "Inspeção completa antes de cada locação para garantir equipamentos em perfeito estado." },
  { icon: "💡", title: "Inovação", desc: "Constante atualização do estoque com equipamentos modernos e eficientes." },
];

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-black text-white py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Construção civil"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-4">Sobre a TEM Andaimes</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Mais de 10 anos fornecendo soluções de locação para a construção civil em Salvador, BA.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white" aria-labelledby="mission-title">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-brand-orange font-bold text-sm uppercase tracking-wider">Nossa Missão</span>
            <h2 id="mission-title" className="text-3xl font-black text-brand-black mt-2 mb-4">
              Soluções Completas para sua Obra
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              A TEM Andaimes nasceu da necessidade de oferecer ao mercado de construção civil
              em Salvador um fornecedor confiável, pontual e com preços justos em locação de
              equipamentos especializados.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Hoje, somos referência em locação de andaimes tubulares, escoramento metálico e
              containers adaptados, atendendo desde reformas residenciais até grandes obras
              de infraestrutura na Região Metropolitana de Salvador.
            </p>
            <Link
              href="https://wa.me/5571984287772"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-5 py-3 rounded-lg transition-colors"
            >
              Fale Conosco
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/andaimes.jpeg"
              alt="Andaimes em obra"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50" aria-labelledby="values-title">
        <div className="max-w-7xl mx-auto px-4">
          <header className="text-center mb-10">
            <h2 id="values-title" className="text-3xl font-black text-brand-black">Nossos Valores</h2>
          </header>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <article key={v.title} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-4xl block mb-3">{v.icon}</span>
                <h3 className="font-black text-brand-black mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white" aria-labelledby="timeline-title">
        <div className="max-w-3xl mx-auto px-4">
          <header className="text-center mb-10">
            <h2 id="timeline-title" className="text-3xl font-black text-brand-black">Nossa Trajetória</h2>
          </header>
          <ol className="relative border-l-2 border-brand-orange/30 pl-8 flex flex-col gap-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-10 w-5 h-5 bg-brand-orange rounded-full border-4 border-white shadow" />
                <span className="text-brand-orange font-black text-lg">{t.year}</span>
                <p className="text-gray-600 text-sm mt-1 leading-relaxed">{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-black py-14 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">Vamos trabalhar juntos?</h2>
          <p className="text-gray-300 mb-6">Entre em contato e solicite seu orçamento sem compromisso.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://wa.me/5571984287772"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              WhatsApp
            </Link>
            <Link
              href="/contato"
              className="border border-white/30 hover:border-brand-orange text-white hover:text-brand-orange font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Formulário de Contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
