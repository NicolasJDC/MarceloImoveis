import React, { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';

const links = [
  { label: 'Fotos', href: '#galeria' },
  { label: 'Quartos', href: '#quartos' },
  { label: 'O que tem', href: '#lazer' },
  { label: 'Como reservar', href: '#valores' },
];

export const Navbar: React.FC = () => {
  const [aberto, setAberto] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 pt-[env(safe-area-inset-top)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 min-h-[44px]">
          <span className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center">
            <Home className="w-5 h-5 text-brand-gold" />
          </span>
          <span className="font-montserrat font-extrabold text-base min-[360px]:text-lg whitespace-nowrap tracking-tight text-brand-navy">Marcelo Hospedagem</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-base font-semibold text-gray-700 hover:text-brand-navy">
              {link.label}
            </a>
          ))}
          <a
            href="#pedido"
            className="min-h-[44px] px-5 inline-flex items-center bg-emerald-700 hover:bg-emerald-800 text-white font-montserrat font-bold text-base rounded-xl"
          >
            Consultar data
          </a>
        </div>

        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          className="lg:hidden -mr-2 w-11 h-11 flex items-center justify-center text-brand-navy"
        >
          {aberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {aberto && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-white border-b border-gray-200 px-4 py-2 shadow-lg">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setAberto(false)}
              className="flex items-center min-h-[48px] text-base font-semibold text-gray-800"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
