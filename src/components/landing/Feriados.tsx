import React from 'react';
import { ChevronRight } from 'lucide-react';
import { feriados } from '../../data/houseData';
import { diaCurto, noitesEntre } from '../../utils/whatsapp';
import type { Pedido } from '../../hooks/usePedido';
import { Surgir } from './Surgir';

/** Cartões de feriado: um toque abre o calendário já com as datas marcadas. */
export const Feriados: React.FC<{ pedido: Pedido }> = ({ pedido }) => {
  const proximos = feriados.filter((f) => f.entrada >= pedido.minimo);
  if (!proximos.length) return null;

  return (
    <section id="feriados" className="scroll-mt-16 pt-10 pb-2 lg:pt-14 lg:pb-6 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Surgir>
          <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">
            Qual feriado vai ser?
          </h2>
          <p className="mt-2 text-base text-gray-700">
            Toque em um e peça o valor. O Marcelo confirma se a data está livre.
          </p>
        </Surgir>
        <Surgir atraso={100}>
          <ul className="sem-barra mt-5 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 pb-6 flex gap-3 overflow-x-auto snap-x">
            {proximos.map((f) => {
              const noites = noitesEntre(f.entrada, f.saida);
              return (
                <li key={f.nome} className="shrink-0 w-[13.5rem] snap-start">
                  <button
                    type="button"
                    onClick={() => {
                      pedido.definirDatas(f.entrada, f.saida);
                      pedido.abrir();
                    }}
                    className="tocavel w-full h-full p-5 rounded-3xl bg-white border border-gray-200 shadow-card text-left flex flex-col"
                  >
                    <span className="text-sm font-semibold text-gray-600">Faltam {noitesEntre(pedido.hoje, f.entrada)} dias</span>
                    <span className="mt-1 mb-3 min-h-[3.25rem] font-montserrat font-bold text-xl leading-tight text-brand-navy">{f.nome}</span>
                    <span className="mt-auto text-base text-gray-800">
                      {diaCurto(f.entrada)} a {diaCurto(f.saida)}
                    </span>
                    <span className="mt-3 flex items-center justify-between text-sm font-semibold text-emerald-800">
                      Pedir {noites} noites
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Surgir>
      </div>
    </section>
  );
};
