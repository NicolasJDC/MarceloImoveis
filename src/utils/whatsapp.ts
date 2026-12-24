import { feriados, houseHighlights, type Casa } from '../data/houseData';
import { caminhoDa, comOrigem } from './origem';

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${houseHighlights.whatsappNumber}?text=${encodeURIComponent(comOrigem(mensagem))}`;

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

/** Nome do feriado quando as datas são exatamente as sugeridas. */
export const nomeFeriado = (entrada: string, saida: string) =>
  feriados.find((f) => f.entrada === entrada && f.saida === saida)?.nome;

export const mensagemPedido = (casa: Casa, entrada: string, saida: string, pessoas: number) => {
  const noites = noitesEntre(entrada, saida);
  const feriado = nomeFeriado(entrada, saida);
  return `Oi, Marcelo! Vi a casa ${casa.da} no site.
${feriado ? `\nOcasião: ${feriado}` : ''}
Entrada: ${porExtenso(entrada)}
Saída: ${porExtenso(saida)} (${noites} ${noites === 1 ? 'noite' : 'noites'})
Pessoas: ${pessoas}

Está livre? Qual é o valor para ${pessoas === 1 ? '1 pessoa' : `${pessoas} pessoas`}?`;
};

/** Convite para o grupo da viagem. O link abre o site com a data e o número de pessoas já escolhidos. */
export const mensagemGrupo = (casa: Casa, entrada: string, saida: string, pessoas: number) =>
  `Gente, olha esta casa com piscina no Guarujá, a 500 m da praia!

${porExtenso(entrada)} a ${porExtenso(saida)}, para ${pessoas === 1 ? '1 pessoa' : `${pessoas} pessoas`}.
${houseHighlights.site}${caminhoDa(casa)}?entrada=${entrada}&saida=${saida}&pessoas=${pessoas}

Vamos?`;

/** Abre o WhatsApp para a pessoa escolher com quem falar. */
export const linkCompartilhar = (mensagem: string) => `https://wa.me/?text=${encodeURIComponent(mensagem)}`;

export const mensagemSemData = (casa: Casa, pessoas: number) =>
  `Oi, Marcelo! Vi a casa ${casa.da} no site. Somos ${pessoas} ${
    pessoas === 1 ? 'pessoa' : 'pessoas'
  } e ainda não temos data certa. Quais datas estão livres?`;

/** Exemplo: "dom 10/1" */
export const diaCurto = (iso: string) => {
  const d = paraData(iso);
  const semana = d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
  return `${semana} ${d.getDate()}/${d.getMonth() + 1}`;
};
