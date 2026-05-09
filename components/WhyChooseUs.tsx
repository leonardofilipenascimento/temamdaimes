const differentials = [
  {
    icon: "🚛",
    title: "Entrega Rápida",
    desc: "Entrega e retirada em até 24 horas em Salvador e região metropolitana.",
  },
  {
    icon: "🔧",
    title: "Manutenção Inclusa",
    desc: "Todos os equipamentos são revisados e entregues em perfeito estado.",
  },
  {
    icon: "📋",
    title: "Conformidade NR-18",
    desc: "Equipamentos certificados e adequados às normas de segurança vigentes.",
  },
  {
    icon: "💰",
    title: "Preço Justo",
    desc: "Locação diária, semanal ou mensal com o melhor custo-benefício.",
  },
  {
    icon: "🏗️",
    title: "Suporte Técnico",
    desc: "Nossa equipe está disponível para auxiliar durante toda a locação.",
  },
  {
    icon: "📦",
    title: "Amplo Estoque",
    desc: "Mais de 1.000 equipamentos disponíveis para atender obras de todos os portes.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-white" aria-labelledby="why-title">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-10">
          <span className="text-brand-orange font-bold text-sm uppercase tracking-wider">Por que nos escolher</span>
          <h2 id="why-title" className="text-3xl font-black text-brand-black mt-2">
            Nossos Diferenciais
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mt-2">
            Há mais de 10 anos entregando excelência no atendimento a construtoras e autônomos em Salvador.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((d) => (
            <article key={d.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow border border-transparent hover:border-brand-orange/20">
              <span className="text-4xl block mb-3">{d.icon}</span>
              <h3 className="font-black text-brand-black text-lg mb-2">{d.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{d.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
