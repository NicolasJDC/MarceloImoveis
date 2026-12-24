import React from 'react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { houseHighlights, type Casa } from '../../data/houseData';
import { linkWhatsApp } from '../../utils/whatsapp';

export const Footer: React.FC<{ casa: Casa }> = ({ casa }) => (
  <footer className="bg-brand-navy-dark text-white pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 grid gap-8 md:grid-cols-2">
      <div>
        <h2 className="flex items-center gap-2 font-montserrat font-bold text-lg">
          <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
          {casa.local}
        </h2>
        <p className="mt-2 text-base text-blue-100 leading-relaxed">
          {casa.localTexto} O endereço completo é enviado após a reserva.
        </p>
      </div>
      <div className="md:justify-self-end flex flex-col items-start gap-1">
        <h2 className="font-montserrat font-bold text-lg">{houseHighlights.brandName}</h2>
        <a
          href={linkWhatsApp(`Oi, Marcelo! Vi a casa ${casa.da} no site e quero tirar uma dúvida.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 min-h-[44px] text-base text-blue-50 hover:underline"
        >
          <MessageCircle className="w-5 h-5 text-brand-gold" />
          WhatsApp {houseHighlights.whatsappDisplay}
        </a>
        <a
          href={houseHighlights.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 min-h-[44px] text-base text-blue-50 hover:underline"
        >
          <Instagram className="w-5 h-5 text-brand-gold" />
          @marcelohospedagem
        </a>
      </div>
    </div>
  </footer>
);
