import React from 'react';
import { Waves, Wifi, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { amenitiesList } from '../../data/houseData';

const icones = [Waves, Wifi, UtensilsCrossed, ShieldCheck];

export const Amenities: React.FC = () => (
  <section id="lazer" className="scroll-mt-20 py-12 lg:py-16 bg-brand-bg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-navy">O que a casa tem</h2>
      <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {amenitiesList.map((grupo, i) => {
          const Icone = icones[i];
          return (
            <div key={grupo.categoria}>
              <h3 className="flex items-center gap-2.5 font-montserrat font-bold text-lg text-brand-navy">
                <Icone className="w-5 h-5 text-brand-gold-muted shrink-0" />
                {grupo.categoria}
              </h3>
              <ul className="mt-2 space-y-1.5 text-base text-gray-700">
                {grupo.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
