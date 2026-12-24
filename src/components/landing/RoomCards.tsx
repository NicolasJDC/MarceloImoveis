import React, { useRef, useState } from 'react';
import { roomDetails, miniatura } from '../../data/houseData';
import { linkWhatsApp } from '../../utils/whatsapp';

export const RoomCards: React.FC = () => {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const cartao = () => (trilho.current!.children[1] as HTMLElement).offsetLeft - (trilho.current!.children[0] as HTMLElement).offsetLeft;

  return (
  <section id="quartos" className="scroll-mt-16 py-12 lg:py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">
        4 quartos, todos com <span className="whitespace-nowrap">ar-condicionado</span>
      </h2>
      <p className="mt-2 text-base text-gray-700">São 3 suítes e 4 banheiros na casa, além de colchões extras para o grupo.</p>
    </div>

    {/* No celular os quartos passam para o lado; no computador ficam em três colunas */}
    <div
      ref={trilho}
      onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / cartao()))}
      className="relative mt-6 max-w-7xl mx-auto flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 sm:px-6 sm:scroll-px-6 lg:px-8 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible sem-barra">
      {roomDetails.map((room, i) => (
        <article key={room.nome} className={`w-[80%] shrink-0 snap-center md:w-auto rounded-3xl overflow-hidden border border-gray-200 bg-white transition-transform duration-300 ease-out ${
            i === atual ? '' : 'max-md:scale-[0.94]'
          }`}>
          <img src={miniatura(room.imagem)} alt={room.nome} loading="lazy" className="w-full aspect-[4/3] object-cover" />
          <div className="p-5">
            <h3 className="font-montserrat font-bold text-lg text-brand-navy">{room.nome}</h3>
            <p className="mt-1 text-base text-gray-700">{room.itens.join(', ')}.</p>
          </div>
        </article>
      ))}
    </div>

    <div className="md:hidden mt-3 flex justify-center">
      {roomDetails.map((room, i) => (
        <button
          key={room.nome}
          type="button"
          aria-label={`Ver ${room.nome}`}
          aria-current={i === atual}
          onClick={() => trilho.current!.scrollTo({ left: i * cartao(), behavior: 'smooth' })}
          className="w-11 h-11 flex items-center justify-center"
        >
          <span className={`h-2 rounded-full transition-all duration-300 ${i === atual ? 'w-7 bg-brand-navy' : 'w-2 bg-gray-400'}`} />
        </button>
      ))}
    </div>

    <p className="mt-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-base text-gray-700">
      O quarto que falta aqui tem cama de casal.{' '}
      <a
        href={linkWhatsApp('Oi, Marcelo! Vi a casa de Pernambuco no site. Pode me mandar fotos do outro quarto de casal?')}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-brand-navy underline underline-offset-4"
      >
        Peça as fotos pelo WhatsApp
      </a>
    </p>
  </section>
);
};
