import { casas, type Casa } from '../data/houseData';

/**
 * De onde a pessoa veio. O link leva a origem no fim, por exemplo marceloimoveis.vercel.app/instagram.
 * Pode vir antes da casa: /instagram/jardim-virginia.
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

const partes = () => window.location.pathname.toLowerCase().split('/').filter(Boolean);

/** Código da origem, ou vazio para quem entrou pelo endereço comum. */
export const codigoOrigem = partes().find((p) => origens.has(p)) ?? '';

/** A casa pedida no endereço, como em /jardim-virginia ou /instagram/jardim-virginia. */
export const casaDoEndereco = (): Casa => casas.find((c) => partes().includes(c.slug)) ?? casas[0];

/** Endereço da casa, sem perder a origem. */
export const caminhoDa = (casa: Casa) => [codigoOrigem, casa.slug].filter(Boolean).join('/');

export const comOrigem = (mensagem: string) =>
  codigoOrigem ? `${mensagem}\n\nVim por: ${origens.get(codigoOrigem)}` : mensagem;
