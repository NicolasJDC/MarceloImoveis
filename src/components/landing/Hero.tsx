import React, { useEffect, useRef, useState } from 'react';
import { Users, Bed, Car, MapPin, Pause, Play } from 'lucide-react';
import { PedidoReserva } from './PedidoReserva';
import { houseHighlights, propertyImages } from '../../data/houseData';
import type { Pedido } from '../../hooks/usePedido';

const destaques = [
  { icone: Users, texto: houseHighlights.capacidade },
  { icone: MapPin, texto: '500 m da praia' },
  { icone: Bed, texto: `${houseHighlights.quartos} quartos, ${houseHighlights.suites} suítes` },
  { icone: Car, texto: `${houseHighlights.vagas} vagas cobertas` },
];

const slides = [
  { id: 'pool_night', legenda: 'Piscina à noite' },
  { id: 'pool_day', legenda: 'Piscina de dia' },
  { id: 'living_room_1', legenda: 'Sala' },
  { id: 'porch_lounge', legenda: 'Varanda e churrasqueira' },
].map((s) => ({ ...s, foto: propertyImages.find((f) => f.id === s.id)! }));

export const Hero: React.FC<{ pedido: Pedido }> = ({ pedido }) => {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [naTela, setNaTela] = useState(true);
  const [carregarTodas, setCarregarTodas] = useState(false);
  const capa = useRef<HTMLDivElement>(null);
  const toque = useRef(0);
  const mudar = (delta: number) => setAtual((a) => (a + delta + slides.length) % slides.length);

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting));
    observador.observe(capa.current!);
    return () => observador.disconnect();
  }, []);

  return (
    <section id="sobre" className="lg:max-w-7xl lg:mx-auto lg:px-8 lg:py-10 lg:grid lg:grid-cols-2 lg:gap-10 lg:items-stretch">
      <div
        ref={capa}
        onTouchStart={(e) => {
          toque.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(d) > 45) mudar(d < 0 ? 1 : -1);
        }}
        className={`capa relative h-[calc(100svh-9.5rem)] min-h-[440px] max-h-[720px] lg:h-auto lg:max-h-none lg:min-h-[640px] rounded-b-[2rem] lg:rounded-3xl overflow-hidden bg-brand-navy-dark ${
          pausado || !naTela ? 'parada' : ''
        }`}
      >
        {slides.map((s, i) => (
          <div key={s.id} aria-hidden={i !== atual} className={`slide absolute inset-0 ${i === atual ? 'ativo' : ''}`}>
            {(i === 0 || carregarTodas) && (
              <img
                src={s.foto.url}
                alt={s.foto.title}
                fetchPriority={i === 0 ? 'high' : 'low'}
                onLoad={i === 0 ? () => setCarregarTodas(true) : undefined}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/60 via-40% to-transparent" />
        <div className="lg:hidden absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-navy-dark/70 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-5 pb-6 sm:p-8 text-white">
          <h1 className="entrar font-montserrat font-extrabold text-[2.1rem] sm:text-4xl xl:text-5xl leading-[1.08] tracking-tight">
            Casa com piscina no Guarujá para até 20 pessoas
          </h1>
          <p className="entrar entrar-2 mt-3 text-base sm:text-lg text-blue-50">
            A 500 metros da Praia de Pernambuco, com ar-condicionado em todos os quartos.
          </p>
          <div className="entrar entrar-3 mt-4 flex items-center gap-3">
            <div className="flex-1 flex gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Ver foto: ${s.legenda}`}
                  aria-current={i === atual}
                  onClick={() => setAtual(i)}
                  className="flex-1 h-11 flex items-center"
                >
                  <span className="block w-full h-1 rounded-full bg-white/35 overflow-hidden">
                    <span
                      key={i === atual ? 'ativa' : 'parada'}
                      onAnimationEnd={() => mudar(1)}
                      className={`block h-full bg-white rounded-full origin-left ${
                        i === atual ? 'progresso' : i < atual ? '' : 'scale-x-0'
                      }`}
                    />
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={pausado ? 'Continuar as fotos' : 'Pausar as fotos'}
              onClick={() => setPausado(!pausado)}
              className="so-com-movimento w-11 h-11 -mr-2 flex items-center justify-center"
            >
              {pausado ? <Play className="w-5 h-5 fill-current" /> : <Pause className="w-5 h-5 fill-current" />}
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-6 lg:p-0 flex flex-col justify-center gap-5">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {destaques.map(({ icone: Icone, texto }) => (
            <li key={texto} className="flex items-center gap-2.5 text-[15px] font-semibold text-gray-800">
              <Icone className="w-5 h-5 text-brand-gold-muted shrink-0" />
              {texto}
            </li>
          ))}
        </ul>
        <PedidoReserva pedido={pedido} />
        <p className="hidden lg:block text-base text-gray-700 leading-relaxed">
          Você fala direto com o Marcelo, da família dona da casa. Se quiser, ele mostra tudo por chamada de vídeo.
        </p>
      </div>
    </section>
  );
};
