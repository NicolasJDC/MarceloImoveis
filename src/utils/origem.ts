/**
 * De onde a pessoa veio. O link leva a origem no fim, por exemplo marceloimoveis.vercel.app/instagram.
 * Os nomes são os mesmos do campo "origem" no sistema interno.
 */
const origens = new Map([
  ['antigo', 'Antigo hóspede'],
  ['indicacao', 'Indicação'],
  ['parceiro', 'Parceiro'],
  ['instagram', 'Instagram'],
  ['tiktok', 'TikTok'],
  ['facebook', 'Facebook'],
  ['google', 'Google'],
  ['anuncio', 'Anúncio'],
  ['cartao', 'Cartão na casa'],
]);

const codigo = window.location.pathname.split('/').filter(Boolean).pop()?.toLowerCase() ?? '';

/** Código da origem, ou vazio para quem entrou pelo endereço comum. */
export const codigoOrigem = origens.has(codigo) ? codigo : '';

export const comOrigem = (mensagem: string) =>
  codigoOrigem ? `${mensagem}\n\nVim por: ${origens.get(codigoOrigem)}` : mensagem;
