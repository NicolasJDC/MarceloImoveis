import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { feriados, houseHighlights } from '../../data/houseData';
import { comOrigem } from '../../utils/origem';
import { mensagemPedido, somarDias } from '../../utils/whatsapp';
import type { Pedido } from '../../hooks/usePedido';
import { Surgir } from './Surgir';

const passos = [
  { titulo: 'Escolha a data e quantos vão', texto: 'O WhatsApp abre com o pedido pronto. É só enviar.' },
  { titulo: 'Receba o valor do seu grupo', texto: 'O Marcelo confirma se a data está livre e passa o valor.' },
  { titulo: 'Veja a casa por vídeo', texto: 'Peça uma chamada de vídeo e conheça tudo antes de decidir.' },
  { titulo: 'Leia o contrato', texto: 'Tire suas dúvidas sobre pagamento e cancelamento antes de pagar.' },
  { titulo: 'Receba o endereço', texto: 'Com a reserva fechada, você recebe o endereço completo da casa.' },
];

export const ComoReservar: React.FC<{ pedido: Pedido }> = ({ pedido }) => {
  const exemplo = feriados.find((f) => f.entrada >= pedido.minimo) ?? {
    entrada: pedido.minimo,
    saida: somarDias(pedido.minimo, 3),
  };
  const temData = pedido.noites > 0;
  const mensagem = temData
    ? mensagemPedido(pedido.casa, pedido.entrada, pedido.saida, pedido.pessoas)
    : mensagemPedido(pedido.casa, exemplo.entrada, exemplo.saida, pedido.pessoas);

  return (
    <section id="reserva" className="scroll-mt-16 bg-brand-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <Surgir>
            <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl">Como funciona a reserva</h2>
            <p className="mt-2 text-base text-blue-100">Você fala direto com o Marcelo, da família dona da casa.</p>
          </Surgir>
          <ol className="mt-7 space-y-6">
            {passos.map((p, i) => (
              <li key={p.titulo}>
                <Surgir atraso={i * 120} className="flex gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-brand-gold text-brand-navy-dark font-montserrat font-bold text-lg flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-montserrat font-bold text-lg">{p.titulo}</h3>
                    <p className="mt-1 text-base text-blue-100 leading-relaxed">{p.texto}</p>
                  </div>
                </Surgir>
              </li>
            ))}
          </ol>
          <Surgir className="mt-8 rounded-3xl bg-white/10 p-5 flex gap-4">
            <ShieldCheck className="shrink-0 w-7 h-7 text-brand-gold" />
            <div>
              <h3 className="font-montserrat font-bold text-lg">Para reservar com segurança</h3>
              <p className="mt-1 text-base text-blue-100 leading-relaxed">
                Feche só pelo WhatsApp <strong className="text-white whitespace-nowrap">{houseHighlights.whatsappDisplay}</strong>. Antes de
                pagar, confira com o Marcelo o nome de quem vai receber.
              </p>
            </div>
          </Surgir>
        </div>
        <Surgir atraso={150}>
          <div className="max-w-md mx-auto rounded-3xl bg-[#EFE7DC] p-4 sm:p-5">
            <p className="text-center text-sm text-gray-700">{temData ? 'Seu pedido vai assim' : 'Exemplo de pedido'}</p>
            <p
              key={mensagem}
              className="balao mt-3 ml-8 rounded-2xl rounded-tr-md bg-[#D9FDD3] px-4 py-3 text-base text-gray-900 whitespace-pre-line"
            >
              {comOrigem(mensagem)}
            </p>
            <button
              type="button"
              onClick={pedido.abrir}
              className="tocavel mt-5 w-full min-h-[52px] bg-emerald-700 text-white font-montserrat font-bold text-base rounded-2xl"
            >
              {temData ? 'Mudar as datas' : 'Escolher minhas datas'}
            </button>
          </div>
        </Surgir>
      </div>
    </section>
  );
};
