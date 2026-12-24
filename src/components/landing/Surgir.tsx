import React, { useEffect, useRef, useState } from 'react';

/** Mostra o conteúdo com um movimento curto quando ele entra na tela. */
export const Surgir: React.FC<{ children: React.ReactNode; atraso?: number; className?: string }> = ({
  children,
  atraso = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisto(true);
        observador.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observador.observe(ref.current!);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={ref} className={`surgir ${visto ? 'visto' : ''} ${className}`} style={{ transitionDelay: `${atraso}ms` }}>
      {children}
    </div>
  );
};
