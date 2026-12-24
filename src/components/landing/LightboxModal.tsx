import React, { useLayoutEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { miniatura, type PropertyImage } from '../../data/houseData';

interface Props {
  fotos: PropertyImage[];
  inicial: number;
  aoFechar: (indice: number) => void;
}

/** Fotos em tela cheia: passam com o dedo, com as setas ou com o teclado. */
export const LightboxModal: React.FC<Props> = ({ fotos, inicial, aoFechar }) => {
  const dialogo = useRef<HTMLDialogElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(inicial);

  useLayoutEffect(() => {
    const d = dialogo.current!;
    d.showModal();
    trilho.current!.scrollLeft = inicial * trilho.current!.clientWidth;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      d.close();
    };
  }, [inicial]);

  const irPara = (i: number) => {
    const t = trilho.current!;
    t.scrollTo({ left: Math.min(fotos.length - 1, Math.max(0, i)) * t.clientWidth, behavior: 'smooth' });
  };

  const seta = 'tocavel hidden sm:flex absolute top-1/2 -mt-7 w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 items-center justify-center disabled:opacity-0';

  return (
    <dialog
      ref={dialogo}
      aria-label="Fotos da casa"
      onCancel={(e) => {
        e.preventDefault();
        aoFechar(atual);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') irPara(atual - 1);
        if (e.key === 'ArrowRight') irPara(atual + 1);
      }}
      className="tela-cheia text-white"
    >
      <div
        ref={trilho}
        onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="h-full flex overflow-x-auto snap-x snap-mandatory sem-barra"
      >
        {fotos.map((foto, i) => (
          <figure key={foto.id} className="w-full h-full shrink-0 snap-center snap-always flex flex-col items-center justify-center pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <img
              src={Math.abs(i - atual) <= 1 ? foto.url : miniatura(foto.url)}
              alt={foto.title}
              style={{
                viewTransitionName: i === atual ? 'foto' : undefined,
                backgroundImage: `url(${miniatura(foto.url)})`,
              } as React.CSSProperties}
              className="min-h-0 flex-1 w-full object-contain bg-contain bg-center bg-no-repeat"
            />
            <figcaption className="shrink-0 px-6 pt-4 text-center text-lg font-montserrat font-bold">{foto.title}</figcaption>
          </figure>
        ))}
      </div>
      <p aria-live="polite" className="absolute top-[calc(1.25rem+env(safe-area-inset-top))] left-5 text-base font-semibold">
        Foto {atual + 1} de {fotos.length}
      </p>
      <button
        type="button"
        aria-label="Fechar"
        onClick={() => aoFechar(atual)}
        className="tocavel absolute top-[calc(0.6rem+env(safe-area-inset-top))] right-3 w-12 h-12 rounded-full bg-white/15 flex items-center justify-center"
      >
        <X className="w-6 h-6" />
      </button>
      <button type="button" aria-label="Foto anterior" disabled={atual === 0} onClick={() => irPara(atual - 1)} className={`${seta} left-6`}>
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button type="button" aria-label="Próxima foto" disabled={atual === fotos.length - 1} onClick={() => irPara(atual + 1)} className={`${seta} right-6`}>
        <ChevronRight className="w-7 h-7" />
      </button>
    </dialog>
  );
};
