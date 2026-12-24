import { useState } from 'react';
import { houseHighlights, primeiraDataLivre } from '../data/houseData';
import { noitesEntre, paraIso } from '../utils/whatsapp';

/** Lê a data e o número de pessoas de um link mandado ao grupo. Ignora o que não for válido. */
const doLink = (minimo: string) => {
  const p = new URLSearchParams(window.location.search);
  const data = (nome: string) => {
    const v = p.get(nome) ?? '';
    const [a, m, d] = v.split('-').map(Number);
    return /^\d{4}-\d{2}-\d{2}$/.test(v) && paraIso(new Date(a, m - 1, d)) === v ? v : '';
  };
  const entrada = data('entrada');
  const saida = data('saida');
  const pessoas = Number(p.get('pessoas'));
  const datasBoas = entrada >= minimo && saida > entrada && saida < ultimaData(minimo);
  return {
    entrada: datasBoas ? entrada : '',
    saida: datasBoas ? saida : '',
    pessoas: Number.isInteger(pessoas) && pessoas >= 1 && pessoas <= houseHighlights.capacidadeMaxima ? pessoas : 10,
  };
};

/** Quantos meses o calendário mostra. */
export const MESES = 13;
const ultimaData = (minimo: string) => {
  const [a, m] = minimo.split('-').map(Number);
  return paraIso(new Date(a, m - 1 + MESES, 1));
};

/** Datas e número de pessoas escolhidos, usados na capa, no calendário e no exemplo de mensagem. */
export const usePedido = () => {
  const hoje = paraIso(new Date());
  const minimo = hoje > primeiraDataLivre ? hoje : primeiraDataLivre;

  const [inicial] = useState(() => doLink(minimo));
  const [entrada, setEntrada] = useState(inicial.entrada);
  const [saida, setSaida] = useState(inicial.saida);
  const [pessoas, setPessoas] = useState(inicial.pessoas);
  const [aberto, setAberto] = useState(false);
  const [atalho, setAtalho] = useState(0);

  return {
    entrada,
    saida,
    pessoas,
    hoje,
    minimo,
    /** Muda quando as datas vêm de um botão pronto, para o calendário rolar até elas. */
    atalho,
    noites: entrada && saida ? noitesEntre(entrada, saida) : 0,
    aberto,
    abrir: () => setAberto(true),
    fechar: () => setAberto(false),
    definirDatas: (e: string, s: string) => {
      setEntrada(e);
      setSaida(s);
      setAtalho((n) => n + 1);
    },
    /** Primeiro toque marca a entrada; o segundo, a saída. */
    tocarDia: (dia: string) => {
      if (!entrada || saida || dia <= entrada) {
        setEntrada(dia);
        setSaida('');
      } else {
        setSaida(dia);
      }
    },
    mudarPessoas: (delta: number) =>
      setPessoas((p) => Math.min(houseHighlights.capacidadeMaxima, Math.max(1, p + delta))),
  };
};

export type Pedido = ReturnType<typeof usePedido>;
