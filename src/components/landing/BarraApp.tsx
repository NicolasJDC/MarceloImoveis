import React, { useEffect, useState } from 'react';
import { BedDouble, CalendarDays, Home, Images, Sparkles } from 'lucide-react';

const abas = [
  { id: 'sobre', nome: 'Início', icone: Home },
  { id: 'galeria', nome: 'Fotos', icone: Images },
  { id: 'quartos', nome: 'Quartos', icone: BedDouble },
  { id: 'lazer', nome: 'A casa', icone: Sparkles },
];

/** Navegação fixa no rodapé do celular, como em um aplicativo. */
export const BarraApp: React.FC<{ aoReservar: () => void }> = ({ aoReservar }) => {
  const [ativa, setAtiva] = useState(0);

  useEffect(() => {
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const linha = window.innerHeight * 0.4;
      let nova = 0;
      abas.forEach((aba, i) => {
        if (document.getElementById(aba.id)!.getBoundingClientRect().top <= linha) nova = i;
      });
      setAtiva(nova);
    };
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => {
      window.removeEventListener('scroll', aoRolar);
      cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <nav
      aria-label="Seções"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-gray-200 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] flex items-center gap-2"
    >
      <div className="relative flex-1 grid grid-cols-4">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/4 rounded-2xl bg-blue-50 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${ativa * 100}%)` }}
        />
        {abas.map(({ id, nome, icone: Icone }, i) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={i === ativa ? 'true' : undefined}
            className={`tocavel relative min-h-[52px] flex flex-col items-center justify-center gap-0.5 text-[13px] font-semibold ${
              i === ativa ? 'text-brand-navy' : 'text-gray-600'
            }`}
          >
            <Icone className="w-[22px] h-[22px]" />
            {nome}
          </a>
        ))}
      </div>
      <button
        type="button"
        onClick={aoReservar}
        className="tocavel shrink-0 min-h-[52px] px-4 rounded-2xl bg-emerald-700 text-white font-montserrat font-bold text-[15px] flex items-center gap-2"
      >
        <CalendarDays className="hidden min-[375px]:block w-5 h-5" />
        Reservar
      </button>
    </nav>
  );
};
