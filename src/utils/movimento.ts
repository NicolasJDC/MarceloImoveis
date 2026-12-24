import { flushSync } from 'react-dom';

type ComTransicao = Document & { startViewTransition?: (fn: () => void) => { finished: Promise<void> } };

export const menosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Troca a tela com transição do navegador; onde ela não existe, a troca é imediata. */
export const comTransicao = (mudar: () => void): Promise<void> => {
  const doc = document as ComTransicao;
  if (!doc.startViewTransition || menosMovimento()) {
    flushSync(mudar);
    return Promise.resolve();
  }
  return doc.startViewTransition(() => flushSync(mudar)).finished.catch(() => undefined);
};
