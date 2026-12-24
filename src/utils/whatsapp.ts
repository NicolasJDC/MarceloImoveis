import { houseHighlights } from '../data/houseData';

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${houseHighlights.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

const paraData = (iso: string) => {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
};

export const paraIso = (d: Date) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');

export const somarDias = (iso: string, dias: number) => {
  const d = paraData(iso);
  d.setDate(d.getDate() + dias);
  return paraIso(d);
};

export const noitesEntre = (entrada: string, saida: string) =>
  Math.round((paraData(saida).getTime() - paraData(entrada).getTime()) / 86400000);

const porExtenso = (iso: string) =>
  paraData(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

export const mensagemPedido = (entrada: string, saida: string, pessoas: number) => {
  const noites = noitesEntre(entrada, saida);
  return `Oi, Marcelo! Vi a casa de Pernambuco no site.

Entrada: ${porExtenso(entrada)}
Saída: ${porExtenso(saida)} (${noites} ${noites === 1 ? 'noite' : 'noites'})
Pessoas: ${pessoas}

Está livre? Qual é o valor?`;
};

export const mensagemSemData = (pessoas: number) =>
  `Oi, Marcelo! Vi a casa de Pernambuco no site. Somos ${pessoas} ${
    pessoas === 1 ? 'pessoa' : 'pessoas'
  } e ainda não temos data certa. Quais datas estão livres?`;

/** Exemplo: "dom 10/1" */
export const diaCurto = (iso: string) => {
  const d = paraData(iso);
  const semana = d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
  return `${semana} ${d.getDate()}/${d.getMonth() + 1}`;
};
