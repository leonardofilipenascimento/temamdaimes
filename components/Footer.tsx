import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-brand-orange font-black text-3xl leading-none">TEM</span>
            <span className="text-white font-bold text-sm leading-tight">
              Andaimes<br />
              <span className="text-gray-400 font-normal text-xs">Salvador, BA</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Locação de andaimes, escoramentos e containers em Salvador e região.
            Qualidade, segurança e pontualidade na entrega.
          </p>
          <p className="text-xs text-gray-500 mt-3">CNPJ: 42.746.715/0001-38</p>
        </div>

        {/* Navigation */}
        <nav aria-label="Navegação do rodapé">
          <h3 className="text-white font-semibold mb-4">Navegação</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/" className="hover:text-brand-orange transition-colors">Início</Link></li>
            <li><Link href="/catalogo" className="hover:text-brand-orange transition-colors">Catálogo</Link></li>
            <li><Link href="/sobre" className="hover:text-brand-orange transition-colors">Sobre Nós</Link></li>
            <li><Link href="/contato" className="hover:text-brand-orange transition-colors">Contato</Link></li>
          </ul>
        </nav>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Equipamentos</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/catalogo?cat=andaimes" className="hover:text-brand-orange transition-colors">Andaimes Tubulares</Link></li>
            <li><Link href="/catalogo?cat=andaimes" className="hover:text-brand-orange transition-colors">Andaimes Fachadeiros</Link></li>
            <li><Link href="/catalogo?cat=escoras" className="hover:text-brand-orange transition-colors">Escoramento de Lajes</Link></li>
            <li><Link href="/catalogo?cat=escoras" className="hover:text-brand-orange transition-colors">Escoras Reguláveis</Link></li>
            <li><Link href="/catalogo?cat=containers" className="hover:text-brand-orange transition-colors">Containers Escritório</Link></li>
            <li><Link href="/catalogo?cat=containers" className="hover:text-brand-orange transition-colors">Containers Almoxarifado</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contato</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href="tel:+5571984287772" className="flex items-start gap-2 hover:text-brand-orange transition-colors">
                <span className="mt-0.5">&#128222;</span>
                <span>(71) 98428-7772</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/5571984287772" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-brand-orange transition-colors">
                <span className="mt-0.5">&#128172;</span>
                <span>WhatsApp</span>
              </a>
            </li>
            <li>
              <a href="mailto:erlanpereiracaminhoneiro@gmail.com" className="flex items-start gap-2 hover:text-brand-orange transition-colors">
                <span className="mt-0.5">&#9993;</span>
                <span className="break-all">erlanpereiracaminhoneiro@gmail.com</span>
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">&#128205;</span>
              <span>Rua 2 de Fevereiro, 71 – Ed. Palma, Sala 102 – Salvador, BA</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">&#128336;</span>
              <span>Seg a Sáb: 7h às 18h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center text-xs text-gray-500 py-4">
        &copy; {new Date().getFullYear()} TEM Andaimes. Todos os direitos reservados.
      </div>
    </footer>
  );
}
