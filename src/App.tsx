import React, { useEffect, useState } from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { Gallery } from './components/landing/Gallery';
import { RoomCards } from './components/landing/RoomCards';
import { Amenities } from './components/landing/Amenities';
import { Feriados } from './components/landing/Feriados';
import { Regiao } from './components/landing/Regiao';
import { OutraCasa } from './components/landing/OutraCasa';
import { Duvidas } from './components/landing/Duvidas';
import { ComoReservar } from './components/landing/ComoReservar';
import { Footer } from './components/landing/Footer';
import { BarraApp } from './components/landing/BarraApp';
import { Calendario } from './components/landing/Calendario';
import { usePedido } from './hooks/usePedido';
import { caminhoDa, casaDoEndereco } from './utils/origem';
import { comTransicao } from './utils/movimento';
import type { Casa } from './data/houseData';

export const App: React.FC = () => {
  const [casa, setCasa] = useState(casaDoEndereco);
  const pedido = usePedido(casa);

  // Um link como /#reserva só encontra a seção depois que a página é montada.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = casa.tituloPagina;
  }, [casa]);

  // Botão de voltar do celular
  useEffect(() => {
    const aoVoltar = () => setCasa(casaDoEndereco());
    window.addEventListener('popstate', aoVoltar);
    return () => window.removeEventListener('popstate', aoVoltar);
  }, []);

  /** Mostra a outra casa no mesmo lugar. A data e o número de pessoas continuam escolhidos. */
  const trocar = (nova: Casa) => {
    if (nova === casa) return;
    comTransicao(() => {
      setCasa(nova);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    window.history.pushState(null, '', `/${caminhoDa(nova)}`);
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col selection:bg-brand-gold-light selection:text-brand-navy">
      <Navbar aoReservar={pedido.abrir} />
      <main key={casa.slug} className="flex-1">
        <Hero pedido={pedido} aoTrocar={trocar} />
        <Feriados pedido={pedido} />
        <Gallery casa={casa} />
        <RoomCards casa={casa} />
        <Amenities casa={casa} />
        <Regiao casa={casa} />
        <OutraCasa atual={casa} aoTrocar={trocar} />
        <ComoReservar pedido={pedido} />
        <Duvidas casa={casa} />
      </main>
      <Footer casa={casa} />
      <BarraApp aoReservar={pedido.abrir} />
      <Calendario pedido={pedido} />
    </div>
  );
};

export default App;
