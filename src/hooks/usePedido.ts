import { useState } from 'react';
import { houseHighlights, primeiraDataLivre } from '../data/houseData';
import { noitesEntre, paraIso } from '../utils/whatsapp';

/** Datas e número de pessoas escolhidos, usados na capa, no calendário e no exemplo de mensagem. */
export const usePedido = () => {
  const [entrada, setEntrada] = useState('');
  const [saida, setSaida] = useState('');
  const [pessoas, setPessoas] = useState(10);
  const [aberto, setAberto] = useState(false);

  const hoje = paraIso(new Date());
  const minimo = hoje > primeiraDataLivre ? hoje : primeiraDataLivre;

  return {
    entrada,
    saida,
    pessoas,
    minimo,
    noites: entrada && saida ? noitesEntre(entrada, saida) : 0,
    aberto,
    abrir: () => setAberto(true),
    fechar: () => setAberto(false),
    definirDatas: (e: string, s: string) => {
      setEntrada(e);
      setSaida(s);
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
