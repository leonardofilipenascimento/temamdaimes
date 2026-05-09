"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { imageMap } from "@/lib/products";
import { useCart } from "@/components/context/CartContext";

type Props = {
  product: Product;
  onOpenModal: (product: Product) => void;
};

export default function ProductCard({ product, onOpenModal }: Props) {
  const { toggle, isInCart } = useCart();
  const inCart = isInCart(product.id);

  return (
    <article className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageMap[product.imgKey]}
          alt={product.nome}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => onOpenModal(product)}
            className="bg-white text-brand-black font-bold text-sm px-4 py-2 rounded-lg hover:bg-brand-orange hover:text-white transition-colors"
          >
            Ver Detalhes
          </button>
        </div>
        {product.badge && (
          <span className="absolute top-2 left-2 bg-brand-orange text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-bold text-brand-black text-sm leading-tight">{product.nome}</h3>
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">{product.desc}</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onOpenModal(product)}
            className="flex-1 bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-bold py-2 rounded-lg transition-colors"
          >
            Solicitar Cotação
          </button>
          <button
            onClick={() => toggle(product)}
            title={inCart ? "Remover da lista" : "Adicionar à lista"}
            className={`p-2 rounded-lg border transition-colors ${
              inCart
                ? "bg-brand-orange border-brand-orange text-white"
                : "border-gray-200 text-gray-400 hover:border-brand-orange hover:text-brand-orange"
            }`}
            aria-label={inCart ? "Remover da lista de cotação" : "Adicionar à lista de cotação"}
          >
            {inCart ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
