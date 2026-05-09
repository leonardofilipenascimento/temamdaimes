import Link from "next/link";

export default function Topbar() {
  return (
    <aside className="bg-brand-black text-white text-xs py-1.5 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-gray-300">
          <span>&#128205; Rua 2 de Fevereiro, 71 – Ed. Palma, Sala 102 – Salvador, BA</span>
          <span>&#128336; Seg a Sáb: 7h às 18h</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:+5571984287772"
            className="flex items-center gap-1 hover:text-brand-orange transition-colors"
          >
            &#128222; (71) 98428-7772
          </a>
          <a
            href="mailto:erlanpereiracaminhoneiro@gmail.com"
            className="flex items-center gap-1 hover:text-brand-orange transition-colors"
          >
            &#9993; erlanpereiracaminhoneiro@gmail.com
          </a>
          <Link
            href="https://wa.me/5571984287772"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-2 py-0.5 rounded text-xs font-medium transition-colors"
          >
            WhatsApp
          </Link>
        </div>
      </div>
    </aside>
  );
}
