"use client";

import { useState } from "react";
import Link from "next/link";
import { produtos } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import type { Product } from "@/lib/products";

const featured = produtos.filter((p) => p.badge === "Mais Alugado");

export default function FeaturedProducts() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section className="py-16 bg-white" aria-labelledby="featured-title">
      <div className="max-w-7xl mx-auto px-4">
        <header className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 id="featured-title" className="text-3xl font-black text-brand-black">
              Equipamentos Mais Alugados
            </h2>
            <p className="text-gray-500 mt-1">Os preferidos pelos construtores em Salvador</p>
          </div>
          <Link
            href="/catalogo"
            className="text-brand-orange font-semibold text-sm hover:underline"
          >
            Ver catálogo completo →
          </Link>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onOpenModal={setSelected} />
          ))}
        </div>
      </div>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
