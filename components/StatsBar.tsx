const stats = [
  { value: "10+", label: "Anos de Experiência" },
  { value: "500+", label: "Obras Atendidas" },
  { value: "1.000+", label: "Equipamentos Disponíveis" },
  { value: "24h", label: "Prazo de Entrega" },
];

export default function StatsBar() {
  return (
    <section className="bg-brand-orange text-white" aria-label="Diferenciais em números">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5">
            <span className="text-3xl font-black">{s.value}</span>
            <span className="text-sm font-medium opacity-90">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
