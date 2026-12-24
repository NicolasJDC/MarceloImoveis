import React, { useState } from 'react';
import { miniatura, type Casa, type PropertyImage } from '../../data/houseData';
import { comTransicao } from '../../utils/movimento';
import { LightboxModal } from './LightboxModal';
import { Surgir } from './Surgir';

type Filtro = 'todos' | PropertyImage['category'];

const filtros: { chave: Filtro; nome: string }[] = [
  { chave: 'todos', nome: 'Todas' },
  { chave: 'piscina', nome: 'Piscina e lazer' },
  { chave: 'quartos', nome: 'Quartos' },
  { chave: 'salas', nome: 'Salas' },
  { chave: 'cozinha', nome: 'Cozinha' },
  { chave: 'banheiros', nome: 'Banheiros' },
  { chave: 'seguranca', nome: 'Entrada e garagem' },
];

const imagemDa = (id: string) => document.querySelector<HTMLElement>(`[data-foto="${id}"] img`);

export const Gallery: React.FC<{ casa: Casa }> = ({ casa }) => {
  const daCategoria = (f: Filtro) => (f === 'todos' ? casa.fotos : casa.fotos.filter((i) => i.category === f));
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [expandida, setExpandida] = useState(false);
  const [aberta, setAberta] = useState<number | null>(null);

  const fotos = daCategoria(filtro);
  // Fechada, a galeria mostra só cinco fotos. A primeira já é a capa.
  const visiveis = expandida ? fotos : casa.fotos.slice(1, 6);

  /** A miniatura cresce até virar a foto grande. */
  const abrir = (foto: PropertyImage) => {
    const img = imagemDa(foto.id);
    if (img) img.style.setProperty('view-transition-name', 'foto');
    comTransicao(() => {
      img?.style.removeProperty('view-transition-name');
      setAberta(fotos.indexOf(foto));
    });
  };

  const fechar = (indice: number) => {
    const img = imagemDa(fotos[indice].id);
    comTransicao(() => {
      setAberta(null);
      img?.style.setProperty('view-transition-name', 'foto');
    }).then(() => img?.style.removeProperty('view-transition-name'));
  };

  return (
    <section id="galeria" className="scroll-mt-16 py-12 lg:py-16 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Surgir>
          <h2 className="font-montserrat font-extrabold text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl text-brand-navy">Conheça a casa por dentro</h2>
          <p className="mt-2 text-base text-gray-700">Fotos reais da casa. Toque em uma para ampliar.</p>
        </Surgir>

        {expandida && (
          <div className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap gap-2 overflow-x-auto sem-barra">
            {filtros.map(({ chave, nome }) => (
              <button
                key={chave}
                type="button"
                aria-pressed={filtro === chave}
                onClick={() => comTransicao(() => setFiltro(chave))}
                className={`tocavel shrink-0 min-h-[44px] px-4 rounded-full text-sm font-semibold border ${
                  filtro === chave ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-brand-navy border-gray-300'
                }`}
              >
                {nome} ({daCategoria(chave).length})
              </button>
            ))}
          </div>
        )}

        <div className={`mt-5 grid grid-cols-2 gap-3 sm:gap-4 ${expandida ? 'sm:grid-cols-3 lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {visiveis.map((foto, i) => {
            const grande = !expandida && i === 0;
            return (
              <Surgir key={foto.id} atraso={(i % 3) * 70} className={grande ? 'col-span-2 row-span-2' : ''}>
                <button
                  type="button"
                  data-foto={foto.id}
                  onClick={() => abrir(foto)}
                  className={`foto tocavel relative block w-full rounded-2xl overflow-hidden bg-gray-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-navy ${
                    grande ? 'aspect-square lg:aspect-auto lg:h-full' : 'aspect-[3/4] sm:aspect-square lg:aspect-[3/4]'
                  }`}
                >
                  <img src={grande ? foto.url : miniatura(foto.url)} alt={foto.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                </button>
              </Surgir>
            );
          })}
        </div>

        {!expandida && (
          <button
            type="button"
            onClick={() => comTransicao(() => setExpandida(true))}
            className="tocavel mt-5 w-full sm:w-auto min-h-[52px] px-6 rounded-2xl border border-brand-navy bg-white text-brand-navy font-montserrat font-bold text-base"
          >
            Ver as {casa.fotos.length} fotos
          </button>
        )}
      </div>

      {aberta !== null && <LightboxModal fotos={fotos} inicial={aberta} aoFechar={fechar} />}
    </section>
  );
};
