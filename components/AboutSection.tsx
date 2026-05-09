import Image from "next/image";

const checks = [
  "Mais de 10 anos no mercado de locação de equipamentos",
  "Atendemos Salvador e toda a Região Metropolitana",
  "Frota própria para entrega e retirada",
  "Equipamentos revisados e certificados NR-18/ABNT",
  "Suporte técnico durante toda a locação",
  "Contratos flexíveis: diário, semanal ou mensal",
];

export default function AboutSection() {
  return (
    <section className="py-16 bg-gray-50" aria-labelledby="about-title">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Image gallery */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
          <Image
            src="/images/hero.jpg"
            alt="Obra com andaimes TEM"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Text */}
        <div>
          <span className="text-brand-orange font-bold text-sm uppercase tracking-wider">Sobre a TEM Andaimes</span>
          <h2 id="about-title" className="text-3xl font-black text-brand-black mt-2 mb-4">
            Especialistas em Locação para Construção Civil
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            A TEM Andaimes atua há mais de 10 anos no mercado de Salvador, fornecendo soluções
            completas em locação de andaimes, escoramento metálico e containers para canteiros de obras.
            Nossa missão é garantir segurança, agilidade e economia para cada projeto.
          </p>

          <ul className="flex flex-col gap-3">
            {checks.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center text-white shrink-0 text-xs font-bold">
                  &#10003;
                </span>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
