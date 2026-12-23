import React from 'react';

const passos = [
  { titulo: 'Mande a data', texto: 'Escolha entrada, saída e número de pessoas. O WhatsApp abre com o pedido pronto.' },
  { titulo: 'Receba o valor', texto: 'O valor depende da época, do número de pessoas e de quantas noites você fica.' },
  { titulo: 'Veja a casa por vídeo', texto: 'Peça uma chamada de vídeo e conheça tudo antes de decidir.' },
];

export const ComoReservar: React.FC = () => (
  <section id="valores" className="scroll-mt-20 bg-brand-navy text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-4xl">Como reservar</h2>
      <p className="mt-2 text-base text-blue-100">Você fala direto com o Marcelo, da família dona da casa.</p>
      <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
        {passos.map((p, i) => (
          <li key={p.titulo} className="flex gap-4 md:block">
            <span className="shrink-0 w-10 h-10 rounded-full bg-brand-gold text-brand-navy-dark font-montserrat font-bold text-lg flex items-center justify-center">
              {i + 1}
            </span>
            <div className="md:mt-4">
              <h3 className="font-montserrat font-bold text-lg">{p.titulo}</h3>
              <p className="mt-1 text-base text-blue-100 leading-relaxed">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <a
        href="#pedido"
        className="mt-8 w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center px-8 bg-white text-brand-navy font-montserrat font-bold text-base rounded-2xl"
      >
        Consultar minha data
      </a>
    </div>
  </section>
);
