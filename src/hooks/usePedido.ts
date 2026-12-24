import { useState } from 'react';
import { primeiraDataLivre, type Casa } from '../data/houseData';
import { noitesEntre, paraIso } from '../utils/whatsapp';

/** Lê a data e o número de pessoas de um link mandado ao grupo. Ignora o que não for válido. */
const doLink = (minimo: string, maximo: number) => {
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
    pessoas: Number.isInteger(pessoas) && pessoas >= 1 && pessoas <= maximo ? pessoas : 10,
  };
};

/** Quantos meses o calendário mostra. */
export const MESES = 13;
const ultimaData = (minimo: string) => {
  const [a, m] = minimo.split('-').map(Number);
  return paraIso(new Date(a, m - 1 + MESES, 1));
};

/** Datas e número de pessoas escolhidos, usados na capa, no calendário e no exemplo de mensagem. */
export const usePedido = (casa: Casa) => {
  const maximo = casa.capacidadeMaxima;
  const hoje = paraIso(new Date());
  const minimo = hoje > primeiraDataLivre ? hoje : primeiraDataLivre;

  const [inicial] = useState(() => doLink(minimo, maximo));
  const [entrada, setEntrada] = useState(inicial.entrada);
  const [saida, setSaida] = useState(inicial.saida);
  const [escolhidas, setPessoas] = useState(inicial.pessoas);
  const pessoas = Math.min(maximo, escolhidas);
  const [aberto, setAberto] = useState(false);
  const [atalho, setAtalho] = useState(0);

  return {
    casa,
    entrada,
    saida,
    pessoas,
    maximo,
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
      setPessoas(Math.min(maximo, Math.max(1, pessoas + delta))),
  };
};

export type Pedido = ReturnType<typeof usePedido>;
