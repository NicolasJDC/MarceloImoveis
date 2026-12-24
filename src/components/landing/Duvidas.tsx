import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import type { Casa } from '../../data/houseData';
import { linkWhatsApp } from '../../utils/whatsapp';
import { Surgir } from './Surgir';

export const Duvidas: React.FC<{ casa: Casa }> = ({ casa }) => {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <section id="duvidas" className="scroll-mt-16 py-12 lg:py-16 bg-brand-bg">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Surgir>
          <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">
            Dúvidas frequentes
          </h2>
        </Surgir>
        <ul className="mt-5 rounded-3xl bg-white border border-gray-200 divide-y divide-gray-200 overflow-hidden">
          {casa.duvidas.map((d, i) => {
            const ativa = i === aberta;
            return (
              <li key={d.pergunta}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={ativa}
                    aria-controls={`resposta-${i}`}
                    onClick={() => setAberta(ativa ? null : i)}
                    className="w-full min-h-[60px] px-5 py-3 flex items-center justify-between gap-4 text-left font-bold text-base sm:text-lg text-brand-navy"
                  >
                    {d.pergunta}
                    <ChevronDown className={`shrink-0 w-5 h-5 transition-transform duration-300 ${ativa ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`resposta-${i}`} className={`resposta ${ativa ? 'aberta' : ''}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-base text-gray-700 leading-relaxed">
                      {d.resposta}
                      {d.mensagem && (
                        <a
                          href={linkWhatsApp(d.mensagem)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 min-h-[44px] flex items-center gap-2 font-semibold text-emerald-800 underline underline-offset-4"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Perguntar no WhatsApp
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
