"use client";

import { useState } from "react";
import Image from "next/image";

const services = [
  "Andaimes tubulares",
  "Andaimes fachadeiros",
  "Andaimes roseta",
  "Escoramento de laje",
  "Escoras reguláveis",
  "Container escritório",
  "Container almoxarifado",
  "Container vestiário",
  "Outros",
];

export default function ContatoContent() {
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [servico, setServico] = useState("");
  const [msg, setMsg] = useState("");

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Olá! Meu nome é *${nome}*.\n📱 Telefone: ${tel || "não informado"}\n📧 Email: ${email || "não informado"}\n🔧 Serviço: ${servico || "não informado"}\n\n${msg}`
    );
    window.open(`https://wa.me/5571984287772?text=${text}`, "_blank");
  };

  return (
    <>
      {/* Page hero */}
      <section className="relative bg-brand-black text-white py-16">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Construção civil"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">Fale Conosco</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Solicite seu orçamento ou tire suas dúvidas. Respondemos em minutos pelo WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50" aria-labelledby="contact-title">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 id="contact-title" className="text-2xl font-black text-brand-black mb-6">
              Solicitar Orçamento
            </h2>
            <form onSubmit={handleWhatsApp} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="nome" className="text-sm font-semibold text-gray-700">Nome *</label>
                  <input
                    id="nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome completo"
                    className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="tel" className="text-sm font-semibold text-gray-700">Telefone *</label>
                  <input
                    id="tel"
                    type="tel"
                    required
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                    placeholder="(71) 9xxxx-xxxx"
                    className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">E-mail</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="servico" className="text-sm font-semibold text-gray-700">Equipamento de interesse</label>
                <select
                  id="servico"
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange bg-white"
                >
                  <option value="">Selecione um equipamento</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="msg" className="text-sm font-semibold text-gray-700">Mensagem *</label>
                <textarea
                  id="msg"
                  required
                  rows={4}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Descreva sua necessidade: tipo de obra, período de locação, quantidade estimada..."
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-orange resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enviar pelo WhatsApp
              </button>
              <p className="text-xs text-gray-400 text-center">
                Ao enviar, você será redirecionado para o WhatsApp com a mensagem preenchida.
              </p>
            </form>
          </div>

          {/* Contact info */}
          <aside aria-label="Informações de contato">
            <h2 className="text-2xl font-black text-brand-black mb-6">Informações de Contato</h2>

            <div className="flex flex-col gap-4">
              <a
                href="tel:+5571984287772"
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-brand-orange transition-colors group"
              >
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-semibold text-brand-black group-hover:text-brand-orange transition-colors">Telefone / WhatsApp</p>
                  <p className="text-gray-500 text-sm">(71) 98428-7772</p>
                </div>
              </a>

              <a
                href="mailto:erlanpereiracaminhoneiro@gmail.com"
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-brand-orange transition-colors group"
              >
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="font-semibold text-brand-black group-hover:text-brand-orange transition-colors">E-mail</p>
                  <p className="text-gray-500 text-sm break-all">erlanpereiracaminhoneiro@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold text-brand-black">Endereço</p>
                  <p className="text-gray-500 text-sm">Rua 2 de Fevereiro, 71 – Ed. Palma, Sala 102</p>
                  <p className="text-gray-500 text-sm">Salvador, BA</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <span className="text-2xl">🕐</span>
                <div>
                  <p className="font-semibold text-brand-black">Horário de Atendimento</p>
                  <p className="text-gray-500 text-sm">Segunda a Sábado: 7h às 18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <span className="text-2xl">🏢</span>
                <div>
                  <p className="font-semibold text-brand-black">CNPJ</p>
                  <p className="text-gray-500 text-sm">42.746.715/0001-38</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
