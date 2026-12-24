import { inject } from '@vercel/analytics';
import { houseHighlights } from '../data/houseData';

/** Conta as visitas, sem cookies, e só no site no ar. As datas escolhidas no link não são enviadas. */
export const contarVisitas = () => {
  if (window.location.origin !== new URL(houseHighlights.site).origin) return;
  inject({ beforeSend: (evento) => ({ ...evento, url: evento.url.split(/[?#]/)[0] }) });
};
