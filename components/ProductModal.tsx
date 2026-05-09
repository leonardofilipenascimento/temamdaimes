"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { imageMap } from "@/lib/products";
import { useCart } from "@/components/context/CartContext";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: Props) {
  const { add, isInCart } = useCart();

  if (!product) return null;

  const inCart = isInCart(product.id);

  const whatsappUrl = `https://wa.me/5571984287772?text=${encodeURIComponent(
    `Vim através do seu site e tenho interesse em: ${product.nome}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <article className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm rounded-full p-1.5 text-gray-500 hover:text-red-500 transition-colors"
          aria-label="Fechar modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto md:min-h-[300px] rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden">
            <Image
              src={imageMap[product.imgKey]}
              alt={product.nome}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-brand-orange text-white text-xs font-bold px-2 py-1 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col gap-4">
            <div>
              <h2 className="text-xl font-black text-brand-black">{product.nome}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.desc}</p>
            </div>

            <ul className="flex flex-col gap-1.5">
              {product.feats.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-brand-orange font-bold mt-0.5">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => add(product)}
              className={`w-full py-2 rounded-lg text-sm font-bold transition-colors ${
                inCart
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-brand-black text-white hover:bg-gray-800"
              }`}
            >
              {inCart ? "✓ Adicionado à lista" : "+ Adicionar à lista de cotação"}
            </button>

            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col items-center gap-3 text-center">
              <p className="text-sm font-bold text-green-800">
                Orçamento rápido e sem compromisso!<br />
                <span className="font-normal text-green-700">Fale agora pelo WhatsApp e receba o preço em minutos.</span>
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-black text-base py-3 px-6 rounded-xl transition-all w-full shadow-md shadow-green-200"
              >
                <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Quero um orçamento agora!
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
