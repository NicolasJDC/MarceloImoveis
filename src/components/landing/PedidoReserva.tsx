import React from 'react';
import { CalendarDays, ChevronRight, MessageCircle, Share2 } from 'lucide-react';
import { feriados } from '../../data/houseData';
import { diaCurto, linkCompartilhar, linkWhatsApp, mensagemGrupo, mensagemPedido, mensagemSemData } from '../../utils/whatsapp';
import { ControlePessoas } from './ControlePessoas';
import type { Pedido } from '../../hooks/usePedido';

const verde =
  'tocavel w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-montserrat font-bold text-base rounded-2xl';

/** Abre o calendário enquanto faltam datas; com datas, leva o pedido pronto ao WhatsApp. */
export const BotaoPedir: React.FC<{ pedido: Pedido; aoFaltarData?: () => void }> = ({ pedido, aoFaltarData }) =>
  pedido.noites > 0 ? (
    <a
      href={linkWhatsApp(mensagemPedido(pedido.casa, pedido.entrada, pedido.saida, pedido.pessoas))}
      target="_blank"
      rel="noopener noreferrer"
      className={verde}
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      Pedir {pedido.noites} {pedido.noites === 1 ? 'noite' : 'noites'} no WhatsApp
    </a>
  ) : (
    <button type="button" disabled={!aoFaltarData} onClick={aoFaltarData} className={`${verde} disabled:bg-gray-200 disabled:text-gray-600`}>
      {aoFaltarData ? 'Escolher as datas' : pedido.entrada ? 'Agora toque no dia da saída' : 'Toque no dia da entrada'}
    </button>
  );

/** Na capa, só os dois próximos feriados; no calendário, todos, em uma faixa que passa para o lado. */
export const DatasRapidas: React.FC<{ pedido: Pedido; emFaixa?: boolean }> = ({ pedido, emFaixa }) => (
  <div className={emFaixa ? 'sem-barra -mx-5 px-5 flex gap-2 overflow-x-auto' : 'flex flex-wrap gap-2'}>
    {feriados
      .filter((d) => d.entrada >= pedido.minimo)
      .slice(0, emFaixa ? undefined : 2)
      .map((d) => {
        const ativa = pedido.entrada === d.entrada && pedido.saida === d.saida;
        return (
          <button
            key={d.nome}
            type="button"
            aria-pressed={ativa}
            onClick={() => pedido.definirDatas(d.entrada, d.saida)}
            className={`tocavel shrink-0 whitespace-nowrap min-h-[44px] px-4 rounded-full border text-sm font-semibold ${
              ativa ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-brand-navy'
            }`}
          >
            {d.curto}
          </button>
        );
      })}
  </div>
);

export const PedidoReserva: React.FC<{ pedido: Pedido }> = ({ pedido }) => (
  <div id="pedido" className="scroll-mt-24 bg-white rounded-3xl border border-gray-100 shadow-card p-5 sm:p-6 space-y-4">
    <h2 className="font-montserrat font-bold text-xl text-brand-navy">Quando você quer vir?</h2>
    <DatasRapidas pedido={pedido} />
    <button
      type="button"
      onClick={pedido.abrir}
      className="tocavel w-full min-h-[64px] px-4 rounded-2xl bg-blue-50 flex items-center gap-3 text-left text-brand-navy"
    >
      <CalendarDays className="w-6 h-6 shrink-0" />
      <span key={pedido.entrada + pedido.saida} className="numero flex-1 font-semibold text-base">
        {pedido.noites > 0 ? `${diaCurto(pedido.entrada)} a ${diaCurto(pedido.saida)}` : 'Escolher no calendário'}
        {pedido.noites > 0 && (
          <span className="block text-sm font-normal text-gray-700">
            {pedido.noites} {pedido.noites === 1 ? 'noite' : 'noites'}
          </span>
        )}
      </span>
      <ChevronRight className="w-5 h-5 shrink-0" />
    </button>
    <div>
      <ControlePessoas pedido={pedido} />
      <p className="mt-2 text-sm text-gray-700">O valor muda conforme o tamanho do grupo.</p>
    </div>
    <div>
      <BotaoPedir pedido={pedido} aoFaltarData={pedido.abrir} />
      <a
        href={
          pedido.noites > 0
            ? linkCompartilhar(mensagemGrupo(pedido.casa, pedido.entrada, pedido.saida, pedido.pessoas))
            : linkWhatsApp(mensagemSemData(pedido.casa, pedido.pessoas))
        }
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 -mb-2 w-full min-h-[44px] inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand-navy underline underline-offset-4"
      >
        {pedido.noites > 0 && <Share2 className="w-4 h-4" />}
        {pedido.noites > 0 ? 'Mandar esta data para o grupo' : 'Ainda não tenho data'}
      </a>
    </div>
  </div>
);
