import React from 'react';
import { ChevronRight } from 'lucide-react';
import { casas, type Casa } from '../../data/houseData';
import { Surgir } from './Surgir';

/** Convite para ver a outra casa, para quem chegou até aqui sem se decidir. */
export const OutraCasa: React.FC<{ atual: Casa; aoTrocar: (casa: Casa) => void }> = ({ atual, aoTrocar }) => (
  <section id="outra-casa" className="pb-12 lg:pb-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {casas
        .filter((c) => c !== atual)
        .map((casa) => (
          <Surgir key={casa.slug}>
            <button
              type="button"
              onClick={() => aoTrocar(casa)}
              className="foto tocavel relative block w-full min-h-[300px] lg:min-h-[360px] rounded-3xl overflow-hidden bg-brand-navy-dark text-left text-white"
            >
              <img src={casa.fotos[0].url} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/60 via-50% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <span className="block font-montserrat font-extrabold text-2xl sm:text-3xl">Conheça também a casa {casa.da}</span>
                <span className="mt-2 block text-base text-blue-50">{casa.resumo}</span>
                <span className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white text-brand-navy font-bold text-base">
                  Ver a casa
                  <ChevronRight className="w-5 h-5" />
                </span>
              </span>
            </button>
          </Surgir>
        ))}
    </div>
  </section>
);
