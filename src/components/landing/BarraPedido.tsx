import React, { useEffect, useState } from 'react';

/** Botão fixo no rodapé do celular. Some enquanto o pedido está na tela. */
export const BarraPedido: React.FC = () => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const pedido = document.getElementById('pedido');
    if (!pedido) return;
    const observador = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting && e.boundingClientRect.top < 0));
    observador.observe(pedido);
    return () => observador.disconnect();
  }, []);

  if (!visivel) return null;
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-gray-200 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <a
        href="#pedido"
        className="w-full min-h-[48px] flex items-center justify-center bg-emerald-700 text-white font-montserrat font-bold text-base rounded-2xl"
      >
        Consultar minha data
      </a>
    </div>
  );
};
