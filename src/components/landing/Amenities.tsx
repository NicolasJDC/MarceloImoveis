import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { amenitiesList, propertyImages } from '../../data/houseData';
import { Surgir } from './Surgir';

const fotoDe = (id: string) => propertyImages.find((f) => f.id === id)!;

export const Amenities: React.FC = () => {
  const [ativa, setAtiva] = useState(0);
  const grupo = amenitiesList[ativa];

  return (
    <section id="lazer" className="scroll-mt-16 py-12 lg:py-16 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Surgir>
          <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">O que a casa tem</h2>
          <div className="relative mt-5 grid grid-cols-4 max-w-xl rounded-2xl bg-gray-200 p-1">
            <span
              aria-hidden
              className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${ativa * 100}%)` }}
            />
            {amenitiesList.map((g, i) => (
              <button
                key={g.categoria}
                type="button"
                aria-pressed={i === ativa}
                onClick={() => setAtiva(i)}
                className={`relative min-h-[44px] text-[13px] min-[375px]:text-sm sm:text-base font-semibold ${i === ativa ? 'text-brand-navy' : 'text-gray-700'}`}
              >
                {g.categoria}
              </button>
            ))}
          </div>
        </Surgir>
        <Surgir className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-10 lg:items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gray-200">
            {amenitiesList.map((g, i) => (
              <img
                key={g.categoria}
                src={fotoDe(g.foto).url}
                alt={i === ativa ? fotoDe(g.foto).title : ''}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-700 ease-out ${
                  i === ativa ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                }`}
              />
            ))}
          </div>
          <ul key={ativa} aria-live="polite" className="space-y-3">
            {grupo.itens.map((item, i) => (
              <li key={item} className="item flex items-center gap-3 text-lg text-gray-800" style={{ animationDelay: `${i * 60}ms` }}>
                <span className="shrink-0 w-8 h-8 rounded-full bg-brand-gold text-brand-navy-dark flex items-center justify-center">
                  <Check className="w-4 h-4" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Surgir>
      </div>
    </section>
  );
};
