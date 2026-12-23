import React, { useState } from 'react';
import { MessageCircle, Minus, Plus } from 'lucide-react';
import { houseHighlights, datasRapidas, primeiraDataLivre } from '../../data/houseData';
import { linkWhatsApp, mensagemPedido, mensagemSemData, noitesEntre, paraIso, somarDias } from '../../utils/whatsapp';

const campo =
  'block w-full min-w-0 h-12 px-3 rounded-xl border border-gray-300 bg-white text-base text-brand-text appearance-none focus:outline-none focus:ring-2 focus:ring-brand-navy';

export const PedidoReserva: React.FC = () => {
  const [entrada, setEntrada] = useState('');
  const [saida, setSaida] = useState('');
  const [pessoas, setPessoas] = useState(10);
  const [aviso, setAviso] = useState('');

  const hoje = paraIso(new Date());
  const minimo = hoje > primeiraDataLivre ? hoje : primeiraDataLivre;
  const noites = entrada && saida ? noitesEntre(entrada, saida) : 0;

  const problema = !entrada || !saida
    ? 'Escolha a entrada e a saída, ou toque em “Ainda não tenho data”.'
    : entrada < minimo
      ? 'Essa entrada já passou ou não está mais livre. Escolha outra data.'
      : noites < 1
        ? 'A saída precisa ser depois da entrada.'
        : '';

  const mudarEntrada = (valor: string) => {
    setEntrada(valor);
    setAviso('');
    if (valor && saida && saida <= valor) setSaida('');
  };

  return (
    <div id="pedido" className="scroll-mt-24 bg-white rounded-3xl border border-gray-100 shadow-card p-5 sm:p-6 text-left">
      <h2 className="font-montserrat font-bold text-lg text-brand-navy">Consulte a sua data</h2>

      <div className="mt-3 flex flex-wrap gap-2">
        {datasRapidas
          .filter((d) => d.entrada >= minimo)
          .map((d) => {
            const ativa = entrada === d.entrada && saida === d.saida;
            return (
              <button
                key={d.nome}
                type="button"
                aria-pressed={ativa}
                onClick={() => {
                  setEntrada(d.entrada);
                  setSaida(d.saida);
                  setAviso('');
                }}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-semibold ${
                  ativa ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-brand-navy'
                }`}
              >
                {d.nome}
              </button>
            );
          })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="pedido-entrada" className="block mb-1 text-sm font-semibold text-gray-700">Entrada</label>
          <input
            id="pedido-entrada"
            type="date"
            min={minimo}
            value={entrada}
            onChange={(e) => mudarEntrada(e.target.value)}
            className={campo}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="pedido-saida" className="block mb-1 text-sm font-semibold text-gray-700">Saída</label>
          <input
            id="pedido-saida"
            type="date"
            min={somarDias(entrada || minimo, 1)}
            value={saida}
            onChange={(e) => {
              setSaida(e.target.value);
              setAviso('');
            }}
            className={campo}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <span id="pedido-pessoas" className="block text-sm font-semibold text-gray-700">Pessoas</span>
          <span className="block text-sm text-gray-600">Até {houseHighlights.capacidadeMaxima}, com crianças</span>
        </div>
        <div role="group" aria-labelledby="pedido-pessoas" className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Menos uma pessoa"
            disabled={pessoas <= 1}
            onClick={() => setPessoas((p) => p - 1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-brand-navy disabled:opacity-40"
          >
            <Minus className="w-5 h-5" />
          </button>
          <span aria-live="polite" className="w-10 text-center font-montserrat font-bold text-xl text-brand-navy">{pessoas}</span>
          <button
            type="button"
            aria-label="Mais uma pessoa"
            disabled={pessoas >= houseHighlights.capacidadeMaxima}
            onClick={() => setPessoas((p) => p + 1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-brand-navy disabled:opacity-40"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <a
        href={problema ? '#pedido' : linkWhatsApp(mensagemPedido(entrada, saida, pessoas))}
        target={problema ? undefined : '_blank'}
        rel="noopener noreferrer"
        onClick={(e) => {
          if (!problema) return;
          e.preventDefault();
          setAviso(problema);
        }}
        className="mt-5 w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-montserrat font-bold text-base rounded-2xl"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span>
          {problema ? 'Pedir no WhatsApp' : `Pedir ${noites} ${noites === 1 ? 'noite' : 'noites'} no WhatsApp`}
        </span>
      </a>
      <p role="alert" className="text-sm font-semibold text-red-700 empty:hidden mt-2">{aviso}</p>
      <a
        href={linkWhatsApp(mensagemSemData(pessoas))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 w-full min-h-[44px] inline-flex items-center justify-center text-sm font-semibold text-brand-navy underline underline-offset-4"
      >
        Ainda não tenho data
      </a>
    </div>
  );
};
