import React, { useEffect, useState } from 'react';
import { Home } from 'lucide-react';

const links = [
  { label: 'Fotos', href: '#galeria' },
  { label: 'Quartos', href: '#quartos' },
  { label: 'A casa', href: '#lazer' },
  { label: 'Como reservar', href: '#valores' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const Navbar: React.FC<{ aoReservar: () => void }> = ({ aoReservar }) => {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const medir = () => setRolou(window.scrollY > 24);
    medir();
    window.addEventListener('scroll', medir, { passive: true });
    return () => window.removeEventListener('scroll', medir);
  }, []);

  return (
    <header
      className={`fixed lg:sticky inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 lg:bg-white lg:border-b lg:border-gray-200 ${
        rolou ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#sobre" className="flex items-center gap-3 min-h-[44px]">
          <span className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center">
            <Home className="w-5 h-5 text-brand-gold" />
          </span>
          <span
            className={`font-montserrat font-extrabold text-lg whitespace-nowrap tracking-tight transition-colors duration-300 lg:text-brand-navy ${
              rolou ? 'text-brand-navy' : 'text-white'
            }`}
          >
            Marcelo Hospedagem
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link-menu text-base font-semibold text-gray-700 hover:text-brand-navy">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={aoReservar}
            className="tocavel min-h-[44px] px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-montserrat font-bold text-base rounded-xl"
          >
            Reservar
          </button>
        </div>
      </div>
    </header>
  );
};
