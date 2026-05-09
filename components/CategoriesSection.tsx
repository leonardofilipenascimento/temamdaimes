import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    slug: "andaimes",
    title: "Andaimes",
    desc: "Tubulares com rodas, fachadeiros e roseta. Para obras de todos os portes.",
    img: "/images/andaimes.jpeg",
    alt: "Andaimes tubulares",
    count: "3 modelos",
  },
  {
    slug: "escoras",
    title: "Escoramento Metálico",
    desc: "Escoras telescópicas reguláveis para lajes, vigas e grandes estruturas.",
    img: "/images/escoramento-metalico.jpeg",
    alt: "Escoramento metálico de laje",
    count: "3 modelos",
  },
  {
    slug: "containers",
    title: "Containers",
    desc: "Containers escritório, almoxarifado e vestiário/banheiro para canteiro de obras.",
    img: "/images/container.jpeg",
    alt: "Container escritório de obras",
    count: "3 modelos",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 bg-gray-50" aria-labelledby="categories-title">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-10">
          <h2 id="categories-title" className="text-3xl font-black text-brand-black mb-2">
            Equipamentos para Locação
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Temos tudo que sua obra precisa. Entrega rápida em Salvador e Região Metropolitana.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <article key={cat.slug} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative aspect-[4/3]">
                <Image
                  src={cat.img}
                  alt={cat.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="text-xs font-medium bg-brand-orange px-2 py-0.5 rounded-full">{cat.count}</span>
                <h3 className="text-xl font-black mt-2 mb-1">{cat.title}</h3>
                <p className="text-sm text-gray-200 leading-relaxed mb-3">{cat.desc}</p>
                <Link
                  href={`/catalogo?cat=${cat.slug}`}
                  className="inline-block bg-white text-brand-black text-sm font-bold px-4 py-1.5 rounded-lg hover:bg-brand-orange hover:text-white transition-colors"
                >
                  Ver Equipamentos
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
