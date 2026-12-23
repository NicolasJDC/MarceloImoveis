import React from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { Gallery } from './components/landing/Gallery';
import { RoomCards } from './components/landing/RoomCards';
import { Amenities } from './components/landing/Amenities';
import { ComoReservar } from './components/landing/ComoReservar';
import { Footer } from './components/landing/Footer';
import { BarraPedido } from './components/landing/BarraPedido';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col selection:bg-brand-gold-light selection:text-brand-navy">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Gallery />
        <RoomCards />
        <Amenities />
        <ComoReservar />
      </main>
      <Footer />
      <BarraPedido />
    </div>
  );
};

export default App;
