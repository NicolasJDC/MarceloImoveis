import React from 'react';
import { Car, MapPin } from 'lucide-react';
import type { Casa } from '../../data/houseData';
import { Surgir } from './Surgir';

export const Regiao: React.FC<{ casa: Casa }> = ({ casa }) => (
  <section id="regiao" className="scroll-mt-16 py-12 lg:py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Surgir>
        <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">
          O que fazer por perto
        </h2>
      </Surgir>
      <ul className="mt-4 grid md:grid-cols-2 md:gap-x-12">
        {casa.passeios.map((p, i) => (
          <li key={p.nome} className="border-b border-gray-200">
            <Surgir atraso={(i % 2) * 80}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapa)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tocavel py-5 flex gap-4"
              >
                <span className="shrink-0 w-11 h-11 rounded-2xl bg-blue-50 text-brand-navy flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </span>
                <span>
                  <span className="block font-montserrat font-bold text-lg text-brand-navy">{p.nome}</span>
                  <span className="mt-1 block text-base text-gray-700 leading-relaxed">{p.texto}</span>
                  <span className="mt-2 block text-sm font-semibold text-brand-navy underline underline-offset-4">Ver no mapa</span>
                </span>
              </a>
            </Surgir>
          </li>
        ))}
      </ul>
      <Surgir className="mt-6 rounded-3xl bg-blue-50 p-5 flex gap-4">
        <Car className="shrink-0 w-6 h-6 mt-0.5 text-brand-navy" />
        <p className="text-base text-gray-800 leading-relaxed">
          <strong className="text-brand-navy">Vindo de São Paulo?</strong> São cerca de 100 km. Desça pela Imigrantes ou Anchieta e siga
          pela Rodovia Cônego Domênico Rangoni, sem precisar da balsa.
        </p>
      </Surgir>
    </div>
  </section>
);
