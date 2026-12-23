import React, { useState } from 'react';
import { miniatura, propertyImages, type PropertyImage } from '../../data/houseData';
import { LightboxModal } from './LightboxModal';

type CategoryFilter = 'todos' | PropertyImage['category'];

const categories: { key: CategoryFilter; label: string; count: number }[] = [
  { key: 'todos', label: 'Todas', count: propertyImages.length },
  { key: 'piscina', label: 'Piscina', count: propertyImages.filter((i) => i.category === 'piscina').length },
  { key: 'quartos', label: 'Quartos', count: propertyImages.filter((i) => i.category === 'quartos').length },
  { key: 'salas', label: 'Salas', count: propertyImages.filter((i) => i.category === 'salas').length },
  { key: 'cozinha', label: 'Cozinha', count: propertyImages.filter((i) => i.category === 'cozinha').length },
  { key: 'banheiros', label: 'Banheiros', count: propertyImages.filter((i) => i.category === 'banheiros').length },
  { key: 'seguranca', label: 'Segurança', count: propertyImages.filter((i) => i.category === 'seguranca').length },
];

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('todos');
  const [expandida, setExpandida] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages =
    activeFilter === 'todos'
      ? propertyImages
      : propertyImages.filter((img) => img.category === activeFilter);

  // Fechada, a galeria mostra só as cinco melhores fotos.
  const visiveis = expandida ? filteredImages : propertyImages.slice(1, 6);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? visiveis.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev === visiveis.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="galeria" className="scroll-mt-20 py-12 lg:py-16 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-navy">Conheça a casa por dentro</h2>
        <p className="mt-2 text-base text-gray-700">Fotos reais da casa. Toque em uma para ampliar.</p>

        {expandida && (
          <div className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap gap-2 overflow-x-auto sem-barra">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                aria-pressed={activeFilter === cat.key}
                onClick={() => setActiveFilter(cat.key)}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-sm font-semibold border ${
                  activeFilter === cat.key
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white text-brand-navy border-gray-300'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        )}

        <div className={`mt-5 grid grid-cols-2 gap-3 sm:gap-4 ${expandida ? 'sm:grid-cols-3 lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
          {visiveis.map((img, index) => (
            <button
              key={img.id}
              type="button"
              onClick={() => openLightbox(index)}
              className={`relative rounded-2xl overflow-hidden bg-gray-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-navy ${
                !expandida && index === 0 ? 'col-span-2 row-span-2 aspect-square lg:aspect-auto' : 'aspect-[3/4] sm:aspect-square lg:aspect-[3/4]'
              }`}
            >
              <img
                src={!expandida && index === 0 ? img.url : miniatura(img.url)}
                alt={img.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {!expandida && (
          <button
            type="button"
            onClick={() => setExpandida(true)}
            className="mt-5 w-full sm:w-auto min-h-[48px] px-6 rounded-2xl border border-brand-navy bg-white text-brand-navy font-montserrat font-bold text-base"
          >
            Ver as {propertyImages.length} fotos
          </button>
        )}
      </div>

      <LightboxModal
        images={visiveis}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </section>
  );
};
