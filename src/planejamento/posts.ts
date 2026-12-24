// Conteúdo da página /planejamento.
// Para incluir um dia: coloque os arquivos em public/planejamento/midia/ e adicione um item em `dias`.
// A página e este repositório são públicos: não escreva preços, comissões, endereços ou dados pessoais.

export type Situacao = 'pronto' | 'confirmar' | 'gravar' | 'postado';

export interface Midia {
  tipo: 'imagem' | 'video';
  arquivo: string;
  capa?: string;
}

export interface Post {
  formato: 'Post' | 'Carrossel' | 'Reel';
  titulo: string;
  situacao: Situacao;
  midias: Midia[]; // vazio enquanto o vídeo não foi gravado
  legenda: string;
  confirmar?: string[];
}

export interface Dia {
  data: string; // AAAA-MM-DD
  post: Post;
  reserva?: Post;
  stories: { titulo: string; arquivo?: string }[]; // na ordem de postagem
}

const imagem = (arquivo: string): Midia => ({ tipo: 'imagem', arquivo });
const imagens = (prefixo: string, total: number): Midia[] =>
  Array.from({ length: total }, (_, i) => imagem(`${prefixo}-${i + 1}.jpg`));
const video = (nome: string): Midia => ({ tipo: 'video', arquivo: `${nome}.mp4`, capa: `${nome}-capa.jpg` });

export const dias: Dia[] = [
  {
    data: '2026-12-23',
    post: {
      formato: 'Carrossel',
      titulo: 'Conheça a casa de Pernambuco',
      situacao: 'postado',
      midias: imagens('23-qua-carrossel', 6),
      legenda: `Casa de temporada no Guarujá com piscina, para até 20 pessoas, a 500 m da Praia de Pernambuco.
Tem 4 quartos (3 suítes), churrasqueira, Wi-Fi, cozinha equipada e ar-condicionado em todos os quartos.
Réveillon já esgotado! Para janeiro e Carnaval, mande a data e o número de pessoas no WhatsApp (13) 98865-9092. Se quiser, mostramos a casa por chamada de vídeo.
Envie para quem está organizando a viagem.
#guaruja #casadetemporada #praiadepernambuco`,
    },
    stories: [
      { titulo: 'Réveillon esgotado', arquivo: '23-qua-story-reveillon-esgotado.jpg' },
      { titulo: 'Quem você traria?', arquivo: '23-qua-story-quem-voce-traria.jpg' },
    ],
  },
  {
    data: '2026-12-24',
    post: {
      formato: 'Post',
      titulo: 'Feliz Natal',
      situacao: 'pronto',
      midias: [imagem('24-qui-feliz-natal.jpg')],
      legenda: `Feliz Natal! Obrigado a cada família e a cada grupo de amigos que já passou pelas nossas casas. Que hoje a mesa esteja cheia e a conversa vá longe.
Marque aqui quem não pode faltar na próxima viagem.
#feliznatal #guaruja #casadetemporada`,
    },
    stories: [{ titulo: 'Feliz Natal', arquivo: '24-qui-story-feliz-natal.jpg' }],
  },
  {
    data: '2026-12-25',
    post: {
      formato: 'Reel',
      titulo: 'Piscina de dia ou à noite?',
      situacao: 'pronto',
      midias: [video('25-sex-reel-dia-ou-noite')],
      legenda: `Piscina de dia ou à noite? Comenta "dia" ou "noite" e marca quem iria com você.
Casa em Pernambuco, Guarujá, para até 20 pessoas. Para janeiro ou Carnaval, mande a data: (13) 98865-9092.
#guaruja #casacompiscina #casadetemporada`,
    },
    stories: [{ titulo: 'Enquete: dia ou noite?', arquivo: '25-sex-story-enquete-piscina.jpg' }],
  },
  {
    data: '2026-12-26',
    post: {
      formato: 'Post',
      titulo: 'O que levar para a casa de praia',
      situacao: 'pronto',
      midias: [imagem('26-sab-o-que-levar.jpg')],
      legenda: `Lista rápida para ninguém esquecer nada. Mande no grupo da viagem e dividam quem leva o quê.
O que você sempre esquece?
#guaruja #casadepraia #viagememfamilia`,
    },
    stories: [{ titulo: 'Janeiro ou Carnaval?', arquivo: '26-sab-story-qual-a-data.jpg' }],
  },
  {
    data: '2026-12-27',
    post: {
      formato: 'Reel',
      titulo: 'Cabem 20 pessoas nesta casa?',
      situacao: 'confirmar',
      confirmar: ['São 3 camas de casal, 3 beliches e 10 colchões extras?'],
      midias: [video('27-dom-reel-cabem-20-pessoas')],
      legenda: `Cabem 20 pessoas nesta casa? Cabem. São 4 quartos, sendo 3 suítes, com 3 camas de casal, 3 beliches e 10 colchões extras. Tem piscina e fica a 500 m da Praia de Pernambuco, no Guarujá.
Marque quem dormiria no beliche. Para janeiro ou Carnaval, mande a data e quantas pessoas vão: (13) 98865-9092.
#guaruja #casadetemporada #casacompiscina`,
    },
    reserva: {
      formato: 'Reel',
      titulo: 'Apresentação da casa',
      situacao: 'pronto',
      midias: [video('27-dom-reserva-reel-apresentacao')],
      legenda: `Procurando casa no Guarujá para a família toda? Esta tem piscina e fica a 500 m da Praia de Pernambuco. Para saber o valor em janeiro ou no Carnaval, mande a data e quantas pessoas vão: (13) 98865-9092.
#guaruja #casadetemporada #casacompiscina`,
    },
    stories: [{ titulo: 'Compartilhar o Reel do dia' }],
  },
  {
    data: '2026-12-28',
    post: {
      formato: 'Carrossel',
      titulo: '5 perguntas antes de alugar',
      situacao: 'confirmar',
      confirmar: [
        'São 3 camas de casal, 3 beliches e 10 colchões extras?',
        'Lençóis e fronhas estão incluídos?',
        'Aceita só pet de pequeno porte?',
      ],
      midias: imagens('28-seg-perguntas', 7),
      legenda: `Vai alugar casa de praia para o grupo? Faça estas 5 perguntas antes de fechar. Nas imagens estão as respostas da nossa casa em Pernambuco, no Guarujá.
Salve e mande para quem está organizando a viagem. Faltou alguma pergunta? Escreva nos comentários.
#guaruja #casadetemporada #viagememgrupo`,
    },
    stories: [{ titulo: 'Compartilhar o carrossel do dia' }],
  },
  {
    data: '2026-12-29',
    post: {
      formato: 'Carrossel',
      titulo: '3 dias no Guarujá: roteiro pronto',
      situacao: 'pronto',
      midias: imagens('29-ter-carrossel', 6),
      legenda: `O que fazer em 3 dias no Guarujá, com praia, mirante, aquário e plano B para dia de chuva.
Confira os horários e as condições do mar antes de sair.
Salve para a viagem e mande para o grupo. Que lugar faltou na lista?
#guaruja #oquefazernoguaruja #praiadepernambuco`,
    },
    stories: [{ titulo: 'Qual praia é a sua favorita?', arquivo: '29-ter-story-qual-praia.jpg' }],
  },
  {
    data: '2026-12-30',
    post: {
      formato: 'Reel',
      titulo: 'Marcelo mostra a casa',
      situacao: 'gravar',
      midias: [],
      legenda: `Oi, eu sou o Marcelo e vou te mostrar a casa por dentro. Fica em Pernambuco, no Guarujá, a 500 m da praia, e recebe até 20 pessoas.
Para janeiro ou Carnaval, mande a data e quantas pessoas vão: (13) 98865-9092.
#guaruja #casadetemporada #casacompiscina`,
    },
    reserva: {
      formato: 'Post',
      titulo: 'Quem é você no grupo da viagem?',
      situacao: 'pronto',
      midias: [imagem('30-qua-pronto-quem-e-voce.jpg')],
      legenda: `Todo grupo de viagem tem esses seis. Marque cada um e assuma qual é você.
#guaruja #viagementreamigos #viagememfamilia`,
    },
    stories: [{ titulo: 'Quem organiza a viagem?', arquivo: '30-qua-story-quem-organiza.jpg' }],
  },
  {
    data: '2026-12-31',
    post: {
      formato: 'Post',
      titulo: 'Feliz 2027',
      situacao: 'pronto',
      midias: [imagem('31-qui-feliz-2027.jpg')],
      legenda: `Obrigado a todo mundo que passou pelas nossas casas em 2026. Que 2027 tenha mais praia, mais encontro e mais tempo junto. Feliz ano novo!
Conta aqui: com quem você quer viajar este ano?
#feliz2027 #guaruja #casadetemporada`,
    },
    stories: [{ titulo: 'Feliz 2027', arquivo: '31-qui-story-feliz-2027.jpg' }],
  },
  {
    data: '2027-01-01',
    post: {
      formato: 'Post',
      titulo: 'Feriados de 2027 para ir à praia',
      situacao: 'pronto',
      midias: [imagem('01-sex-feriados-2027.jpg')],
      legenda: `Primeiro dia do ano é dia de marcar viagem. Estes são os feriados de 2027 que dão uns dias de praia.
Salve, mande para o grupo e escolham a data. Para consultar a casa: (13) 98865-9092.
#feriados2027 #guaruja #casadetemporada`,
    },
    stories: [{ titulo: 'Qual feriado você quer na praia?', arquivo: '01-sex-story-qual-feriado.jpg' }],
  },
  {
    data: '2027-01-02',
    post: {
      formato: 'Reel',
      titulo: 'Você chegou na casa de praia',
      situacao: 'pronto',
      midias: [video('02-sab-reel-voce-chegou')],
      legenda: `Quem é o primeiro a largar a mala e pular na piscina? Marque aqui.
Casa em Pernambuco, Guarujá, para até 20 pessoas. Para janeiro ou Carnaval, mande a data: (13) 98865-9092.
#guaruja #casacompiscina #casadetemporada`,
    },
    stories: [{ titulo: 'Onde vai passar o Carnaval?', arquivo: '02-sab-story-carnaval.jpg' }],
  },
];

export const diaDeGravacao = {
  data: '2026-12-28',
  orientacao: 'Em cada casa, siga esta ordem. Os vídeos entram nos posts a partir de 29 de dezembro, depois da edição.',
  cenas: [
    'Piscina: 10 segundos parado e 10 segundos andando em volta.',
    'Marcelo na piscina, falando a primeira frase do “Tour da casa”.',
    'Sala, cozinha e churrasqueira: 5 segundos em cada, andando devagar.',
    'Todos os quartos e banheiros: 5 segundos em cada.',
    'Detalhes: cascata ligada, ar-condicionado, rede, sinuca ou sauna, se houver.',
    'Marcelo na porta, falando o “Como reservar sem cair em golpe”, se a forma de reserva já estiver combinada.',
    'Caminhada até a praia, para o “Da casa até a praia”.',
    'Fotos na vertical de cada cômodo, principalmente no Jardim Virgínia.',
  ],
  lembrete: 'Grave cada cena duas vezes, com o celular em pé e sem música ligada. Não filme outras pessoas nem objetos delas.',
};

export const videosParaGravar: { titulo: string; cenas: string[]; aviso?: string }[] = [
  {
    titulo: 'Tour da casa',
    cenas: [
      'Piscina, com o texto “Casa com piscina no Guarujá para até 20 pessoas”.',
      'Marcelo aparece: “Oi, eu sou o Marcelo e vou te mostrar a casa inteira.”',
      'Sala, cozinha, quartos e churrasqueira, uns 3 segundos em cada.',
      'Volta para a piscina: “Me manda a data e quantas pessoas vão. Eu te respondo com o valor.”',
    ],
  },
  {
    titulo: 'O que tem na casa do Jardim Virgínia',
    cenas: [
      'Bola entrando na caçapa: “Essa casa tem sinuca.”',
      'Porta da sauna: “Tem sauna.”',
      'Piscina: “Tem piscina.”',
      'Marcelo: “E fica a 500 metros da Praia da Enseada. Quem você traria?”',
    ],
  },
  {
    titulo: 'Da casa até a praia',
    cenas: [
      'Portão fechando, sem mostrar o número: “Quanto tempo até a praia?”',
      'Trechos da caminhada, com um cronômetro na tela.',
      'Pé na areia e o tempo real.',
      '“Salva para a próxima viagem.”',
    ],
  },
  {
    titulo: 'Como reservar sem cair em golpe',
    cenas: [
      'Marcelo na porta: “Vai alugar casa de praia? Antes de pagar, peça isto.”',
      '“Uma chamada de vídeo de dentro da casa.”',
      '“Um contrato com as datas e o valor.”',
      '“E confira o nome de quem vai receber o Pix.”',
      '“Aqui a gente faz tudo isso. Pode pedir.”',
    ],
    aviso: 'Grave este só depois de combinar como serão o contrato e o pagamento.',
  },
];

export const proximasDatas = [
  { quando: '1ª semana de janeiro', oQue: 'Começar a anunciar o Carnaval' },
  { quando: '25 de janeiro, segunda', oQue: 'Aniversário de São Paulo, com fim de semana prolongado' },
  { quando: '6 a 9 de fevereiro', oQue: 'Carnaval' },
];
