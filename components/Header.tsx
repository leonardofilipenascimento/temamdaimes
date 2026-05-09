"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/context/CartContext";
import CartSidebar from "@/components/CartSidebar";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [equipOpen, setEquipOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { items } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-brand-orange font-black text-2xl leading-none">TEM</span>
            <span className="text-brand-black font-bold text-sm leading-tight">
              Andaimes<br />
              <span className="text-gray-500 font-normal text-xs">Salvador, BA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-brand-black">
            <Link href="/" className="hover:text-brand-orange transition-colors">Início</Link>

            {/* Dropdown */}
            <div className="relative">
              <button
                onClick={() => setEquipOpen((v) => !v)}
                onBlur={() => setTimeout(() => setEquipOpen(false), 150)}
                className="flex items-center gap-1 hover:text-brand-orange transition-colors"
                aria-expanded={equipOpen}
              >
                Equipamentos
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {equipOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white shadow-lg rounded-lg border border-gray-100 py-2 z-50">
                  <Link href="/catalogo?cat=andaimes" className="block px-4 py-2 hover:bg-orange-50 hover:text-brand-orange transition-colors">
                    Andaimes
                  </Link>
                  <Link href="/catalogo?cat=escoras" className="block px-4 py-2 hover:bg-orange-50 hover:text-brand-orange transition-colors">
                    Escoramentos
                  </Link>
                  <Link href="/catalogo?cat=containers" className="block px-4 py-2 hover:bg-orange-50 hover:text-brand-orange transition-colors">
                    Containers
                  </Link>
                  <hr className="my-1 border-gray-100" />
                  <Link href="/catalogo" className="block px-4 py-2 hover:bg-orange-50 hover:text-brand-orange transition-colors font-medium">
                    Ver Catálogo Completo
                  </Link>
                </div>
              )}
            </div>

            <Link href="/sobre" className="hover:text-brand-orange transition-colors">Sobre Nós</Link>
            <Link href="/contato" className="hover:text-brand-orange transition-colors">Contato</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="https://wa.me/5571984287772"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              WhatsApp
            </Link>

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-brand-black hover:text-brand-orange transition-colors"
              aria-label="Abrir lista de cotação"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              {items.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {items.length}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 text-brand-black hover:text-brand-orange transition-colors"
              aria-label="Abrir menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-2 text-sm font-medium text-brand-black">
            <Link href="/" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brand-orange transition-colors">Início</Link>
            <Link href="/catalogo" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brand-orange transition-colors">Catálogo</Link>
            <Link href="/catalogo?cat=andaimes" onClick={() => setMenuOpen(false)} className="py-2 pl-4 text-gray-600 hover:text-brand-orange transition-colors">→ Andaimes</Link>
            <Link href="/catalogo?cat=escoras" onClick={() => setMenuOpen(false)} className="py-2 pl-4 text-gray-600 hover:text-brand-orange transition-colors">→ Escoramentos</Link>
            <Link href="/catalogo?cat=containers" onClick={() => setMenuOpen(false)} className="py-2 pl-4 text-gray-600 hover:text-brand-orange transition-colors">→ Containers</Link>
            <Link href="/sobre" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brand-orange transition-colors">Sobre Nós</Link>
            <Link href="/contato" onClick={() => setMenuOpen(false)} className="py-2 hover:text-brand-orange transition-colors">Contato</Link>
            <Link
              href="https://wa.me/5571984287772"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 bg-brand-orange text-white font-semibold py-2 rounded-lg"
            >
              Falar no WhatsApp
            </Link>
          </nav>
        )}
      </header>

      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
