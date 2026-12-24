import React from 'react';
import { casas, type Casa } from '../../data/houseData';

/** Escolha da casa, sobre a foto da capa. */
export const TrocaCasa: React.FC<{ atual: Casa; aoTrocar: (casa: Casa) => void }> = ({ atual, aoTrocar }) => (
  <div
    role="group"
    aria-label="Escolha a casa"
    className="absolute inset-x-4 top-[calc(4.5rem+env(safe-area-inset-top))] lg:inset-x-6 lg:top-6 flex rounded-2xl bg-brand-navy-dark/70 p-1"
  >
    {casas.map((casa) => (
      <button
        key={casa.slug}
        type="button"
        aria-pressed={casa === atual}
        onClick={() => aoTrocar(casa)}
        className={`tocavel flex-1 min-h-[44px] rounded-xl font-montserrat font-bold text-[15px] ${
          casa === atual ? 'bg-white text-brand-navy' : 'text-white'
        }`}
      >
        {casa.nome}
      </button>
    ))}
  </div>
);
