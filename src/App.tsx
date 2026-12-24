import React, { useEffect } from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { Gallery } from './components/landing/Gallery';
import { RoomCards } from './components/landing/RoomCards';
import { Amenities } from './components/landing/Amenities';
import { Feriados } from './components/landing/Feriados';
import { Regiao } from './components/landing/Regiao';
import { Duvidas } from './components/landing/Duvidas';
import { ComoReservar } from './components/landing/ComoReservar';
import { Footer } from './components/landing/Footer';
import { BarraApp } from './components/landing/BarraApp';
import { Calendario } from './components/landing/Calendario';
import { usePedido } from './hooks/usePedido';

export const App: React.FC = () => {
  const pedido = usePedido();

  // Um link como /#reserva só encontra a seção depois que a página é montada.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col selection:bg-brand-gold-light selection:text-brand-navy">
      <Navbar aoReservar={pedido.abrir} />
      <main className="flex-1">
        <Hero pedido={pedido} />
        <Feriados pedido={pedido} />
        <Gallery />
        <RoomCards />
        <Amenities />
        <Regiao />
        <ComoReservar pedido={pedido} />
        <Duvidas />
      </main>
      <Footer />
      <BarraApp aoReservar={pedido.abrir} />
      <Calendario pedido={pedido} />
    </div>
  );
};

export default App;
