"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { produtos } from "@/lib/products";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";

const categories = [
  { value: "all", label: "Todos os Equipamentos" },
  { value: "andaimes", label: "Andaimes" },
  { value: "escoras", label: "Escoramento Metálico" },
  { value: "containers", label: "Containers" },
];

export default function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") ?? "all";

  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return produtos.filter((p) => {
      const matchCat = selectedCat === "all" || p.cat === selectedCat;
      const matchSearch =
        !search ||
        p.nome.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCat, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex gap-8">
      {/* Sidebar filter */}
      <aside className="hidden md:block w-56 shrink-0" aria-label="Filtros de categoria">
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm sticky top-20">
          <h2 className="font-black text-brand-black mb-4">Categorias</h2>
          <ul className="flex flex-col gap-1">
            {categories.map((cat) => (
              <li key={cat.value}>
                <button
                  onClick={() => setSelectedCat(cat.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCat === cat.value
                      ? "bg-brand-orange text-white font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-brand-orange"
                  }`}
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>

          <hr className="my-4 border-gray-100" />

          <div className="text-xs text-gray-400 text-center">
            {filtered.length} equipamento{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Header + Search */}
        <header className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-brand-black">Catálogo de Equipamentos</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {filtered.length} equipamento{filtered.length !== 1 ? "s" : ""} disponíve{filtered.length !== 1 ? "is" : "l"}
            </p>
          </div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar equipamentos..."
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-brand-orange w-full sm:w-60"
          />
        </header>

        {/* Mobile category filter */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCat(cat.value)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCat === cat.value
                  ? "bg-brand-orange text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg font-semibold">Nenhum equipamento encontrado</p>
            <p className="text-sm mt-1">Tente alterar os filtros ou a busca</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onOpenModal={setSelected} />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
