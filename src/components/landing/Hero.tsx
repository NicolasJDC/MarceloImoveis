import React from 'react';
import { Users, Bed, Car, MapPin } from 'lucide-react';
import { PedidoReserva } from './PedidoReserva';
import { houseHighlights, propertyImages } from '../../data/houseData';

const destaques = [
  { icone: Users, texto: houseHighlights.capacidade },
  { icone: MapPin, texto: '500 m da praia' },
  { icone: Bed, texto: `${houseHighlights.quartos} quartos, ${houseHighlights.suites} suítes` },
  { icone: Car, texto: `${houseHighlights.vagas} vagas cobertas` },
];

export const Hero: React.FC = () => {
  const capa = propertyImages[0];

  return (
    <section id="sobre" className="lg:max-w-7xl lg:mx-auto lg:px-8 lg:py-10 lg:grid lg:grid-cols-2 lg:gap-10 lg:items-stretch">
      {/* Foto com o título por cima: é a primeira coisa que aparece no celular */}
      <div className="relative h-[calc(100svh-15rem)] min-h-[400px] max-h-[640px] lg:h-auto lg:max-h-none lg:min-h-[620px] lg:rounded-3xl overflow-hidden bg-brand-navy-dark">
        <img
          src={capa.url}
          alt={capa.title}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/40 via-45% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 pb-6 sm:p-8 text-white">
          <h1 className="font-montserrat font-extrabold text-[2rem] sm:text-4xl xl:text-5xl leading-[1.1] tracking-tight">
            Casa com piscina no Guarujá para até 20 pessoas
          </h1>
          <p className="mt-3 text-base sm:text-lg text-blue-50">
            A 500 metros da Praia de Pernambuco, com ar-condicionado em todos os quartos.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-5 lg:p-0 flex flex-col justify-center gap-5">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {destaques.map(({ icone: Icone, texto }) => (
            <li key={texto} className="flex items-center gap-2.5 text-[15px] font-semibold text-gray-800">
              <Icone className="w-5 h-5 text-brand-gold-muted shrink-0" />
              {texto}
            </li>
          ))}
        </ul>
        <PedidoReserva />
        <p className="hidden lg:block text-base text-gray-700 leading-relaxed">
          Você fala direto com o Marcelo, da família dona da casa. Se quiser, ele mostra tudo por chamada de vídeo.
        </p>
      </div>
    </section>
  );
};
