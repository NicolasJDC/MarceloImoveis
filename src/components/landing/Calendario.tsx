import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { paraIso, diaCurto } from '../../utils/whatsapp';
import { menosMovimento } from '../../utils/movimento';
import { ControlePessoas } from './ControlePessoas';
import { BotaoPedir, DatasRapidas } from './PedidoReserva';
import { MESES, type Pedido } from '../../hooks/usePedido';

const semana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const Mes: React.FC<{ ano: number; mes: number; pedido: Pedido }> = ({ ano, mes, pedido }) => {
  const primeiro = new Date(ano, mes, 1);
  const total = new Date(ano, mes + 1, 0).getDate();
  const nome = primeiro.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const { entrada, saida, minimo } = pedido;

  return (
    <section data-mes={paraIso(primeiro).slice(0, 7)}>
      <h3 className="mb-1 font-montserrat font-bold text-lg text-brand-navy first-letter:uppercase">{nome}</h3>
      <div className="grid grid-cols-7">
        {Array.from({ length: primeiro.getDay() }, (_, i) => (
          <span key={`vazio-${i}`} />
        ))}
        {Array.from({ length: total }, (_, i) => {
          const data = new Date(ano, mes, i + 1);
          const iso = paraIso(data);
          const ponta = iso === entrada || iso === saida;
          const meio = entrada && saida && iso > entrada && iso < saida;
          const faixa = meio
            ? 'bg-blue-100'
            : saida && iso === entrada
              ? 'bg-gradient-to-r from-transparent from-50% to-blue-100 to-50%'
              : iso === saida
                ? 'bg-gradient-to-l from-transparent from-50% to-blue-100 to-50%'
                : '';
          return (
            <button
              key={iso}
              type="button"
              disabled={iso < minimo}
              aria-pressed={ponta || Boolean(meio)}
              aria-label={data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
              onClick={() => pedido.tocarDia(iso)}
              className={`h-12 flex items-center justify-center text-base disabled:text-gray-400 disabled:line-through ${faixa}`}
            >
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  ponta ? 'dia-ponta bg-brand-navy text-white font-bold' : 'font-medium'
                }`}
              >
                {i + 1}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

/** Painel que sobe de baixo no celular e abre no centro no computador. */
export const Calendario: React.FC<{ pedido: Pedido }> = ({ pedido }) => {
  const dialogo = useRef<HTMLDialogElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const inicioToque = useRef(0);
  const [ano, mes] = pedido.minimo.split('-').map(Number);

  useEffect(() => {
    const d = dialogo.current!;
    if (!pedido.aberto || d.open) return;
    d.style.transform = '';
    d.showModal();
    document.body.style.overflow = 'hidden';
    const alvo = lista.current!.querySelector<HTMLElement>(`[data-mes="${pedido.entrada.slice(0, 7)}"]`);
    lista.current!.scrollTop = alvo ? alvo.offsetTop - lista.current!.offsetTop : 0;
  }, [pedido.aberto, pedido.entrada]);

  // Deixa à vista o botão do feriado escolhido.
  useEffect(() => {
    if (!pedido.aberto) return;
    const botao = dialogo.current!.querySelector<HTMLElement>('.sem-barra [aria-pressed="true"]');
    const faixa = botao?.parentElement;
    if (botao && faixa) faixa.scrollLeft = botao.offsetLeft - faixa.offsetLeft - (faixa.clientWidth - botao.offsetWidth) / 2;
  }, [pedido.aberto, pedido.atalho]);

  // Um feriado tocado dentro do painel leva o calendário até o mês dele.
  useEffect(() => {
    if (!pedido.atalho || !dialogo.current!.open) return;
    const alvo = lista.current!.querySelector<HTMLElement>(`[data-mes="${pedido.entrada.slice(0, 7)}"]`);
    if (alvo) {
      lista.current!.scrollTo({
        top: alvo.offsetTop - lista.current!.offsetTop,
        behavior: menosMovimento() ? 'auto' : 'smooth',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedido.atalho]);

  const fechar = () => {
    const d = dialogo.current!;
    const fim = () => {
      d.classList.remove('fechando');
      d.close();
    };
    if (menosMovimento()) return fim();
    d.classList.add('fechando');
    setTimeout(fim, 220);
  };

  return (
    <dialog
      ref={dialogo}
      aria-labelledby="titulo-calendario"
      onCancel={(e) => {
        e.preventDefault();
        fechar();
      }}
      onClose={() => {
        document.body.style.overflow = '';
        pedido.fechar();
      }}
      onClick={(e) => e.target === e.currentTarget && fechar()}
      className="painel"
    >
      <div className="flex flex-col max-h-[88dvh] lg:max-h-[80dvh]">
        <div
          onTouchStart={(e) => {
            inicioToque.current = e.touches[0].clientY;
          }}
          onTouchMove={(e) => {
            const d = Math.max(0, e.touches[0].clientY - inicioToque.current);
            dialogo.current!.style.transform = `translateY(${d}px)`;
          }}
          onTouchEnd={(e) => {
            if (e.changedTouches[0].clientY - inicioToque.current > 90) fechar();
            else dialogo.current!.style.transform = '';
          }}
          className="shrink-0 px-5 pt-3 pb-3 touch-none"
        >
          <span className="lg:hidden block mx-auto mb-3 w-10 h-1.5 rounded-full bg-gray-300" />
          <div className="flex items-center justify-between gap-3">
            <h2 id="titulo-calendario" className="font-montserrat font-bold text-xl text-brand-navy">
              {pedido.noites > 0
                ? `${diaCurto(pedido.entrada)} a ${diaCurto(pedido.saida)}`
                : pedido.entrada
                  ? `Entrada ${diaCurto(pedido.entrada)}`
                  : 'Escolha as datas'}
            </h2>
            <button type="button" aria-label="Fechar" onClick={fechar} className="tocavel -mr-2 w-11 h-11 rounded-full flex items-center justify-center text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div className="shrink-0 px-5 pb-2">
          <DatasRapidas pedido={pedido} emFaixa />
          <div aria-hidden className="mt-3 grid grid-cols-7 text-center text-sm font-semibold text-gray-600">
            {semana.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>
        <div ref={lista} className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 pb-4 space-y-6 border-t border-gray-200 pt-4">
          {Array.from({ length: MESES }, (_, i) => {
            const m = new Date(ano, mes - 1 + i, 1);
            return <Mes key={i} ano={m.getFullYear()} mes={m.getMonth()} pedido={pedido} />;
          })}
        </div>
        <div className="shrink-0 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-gray-200 space-y-4">
          <ControlePessoas pedido={pedido} />
          <BotaoPedir pedido={pedido} />
        </div>
      </div>
    </dialog>
  );
};
