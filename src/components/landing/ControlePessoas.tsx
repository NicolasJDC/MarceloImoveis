import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { houseHighlights } from '../../data/houseData';
import type { Pedido } from '../../hooks/usePedido';

const botao =
  'tocavel w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center text-brand-navy disabled:opacity-40';

export const ControlePessoas: React.FC<{ pedido: Pedido }> = ({ pedido }) => (
  <div className="flex items-center justify-between gap-3">
    <div>
      <span className="block text-base font-semibold text-brand-navy">Pessoas</span>
      <span className="block text-sm text-gray-600">Até {houseHighlights.capacidadeMaxima}, com crianças</span>
    </div>
    <div role="group" aria-label="Número de pessoas" className="flex items-center gap-1">
      <button type="button" aria-label="Menos uma pessoa" disabled={pedido.pessoas <= 1} onClick={() => pedido.mudarPessoas(-1)} className={botao}>
        <Minus className="w-5 h-5" />
      </button>
      <span aria-live="polite" className="w-10 text-center font-montserrat font-bold text-xl text-brand-navy">
        <span key={pedido.pessoas} className="numero inline-block">{pedido.pessoas}</span>
      </span>
      <button
        type="button"
        aria-label="Mais uma pessoa"
        disabled={pedido.pessoas >= houseHighlights.capacidadeMaxima}
        onClick={() => pedido.mudarPessoas(1)}
        className={botao}
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  </div>
);
