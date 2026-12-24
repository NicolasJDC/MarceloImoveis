export interface PropertyImage {
  id: string;
  url: string;
  title: string;
  category: 'piscina' | 'quartos' | 'salas' | 'cozinha' | 'banheiros' | 'seguranca';
  description: string;
}

export interface Quarto {
  nome: string;
  itens: string[];
  imagem: string;
}

export interface Grupo {
  categoria: string;
  /** id da foto que acompanha a lista */
  foto: string;
  itens: string[];
}

export interface Duvida {
  pergunta: string;
  resposta: string;
  mensagem?: string;
}

export interface Passeio {
  nome: string;
  texto: string;
  mapa: string;
}

export interface Casa {
  /** Fim do endereço: marceloimoveis.vercel.app/jardim-virginia */
  slug: string;
  nome: string;
  /** "de Pernambuco", "do Jardim Virgínia" */
  da: string;
  resumo: string;
  tituloPagina: string;
  titulo: string;
  subtitulo: string;
  destaques: { tipo: 'pessoas' | 'praia' | 'quartos' | 'vagas'; texto: string }[];
  capacidadeMaxima: number;
  /** A primeira foto é a da capa. */
  fotos: PropertyImage[];
  /** `recorte` troca a foto por uma versão em que o título não cobre o principal. */
  slides: { id: string; legenda: string; recorte?: string }[];
  quartosTitulo: string;
  quartosTexto: string;
  quartos: Quarto[];
  quartosFalta: { texto: string; mensagem: string };
  itens: Grupo[];
  passeios: Passeio[];
  duvidas: Duvida[];
  local: string;
  localTexto: string;
}

/** Versão menor da mesma foto, para a galeria e os cartões. */
export const miniatura = (url: string) => url.replace('/assets/', '/assets/min/').replace('.JPG', '.jpg');

/** Dados da marca, iguais para todas as casas. */
export const houseHighlights = {
  brandName: 'Marcelo Hospedagem',
  whatsappNumber: '5513988659092',
  whatsappDisplay: '(13) 98865-9092',
  site: 'https://marceloimoveis.vercel.app/',
  instagram: 'https://www.instagram.com/marcelohospedagem/',
};

/** As casas estão alugadas até o fim de 2026: o pedido só aceita entrada a partir desta data. */
export const primeiraDataLivre = '2027-01-01';

/**
 * Feriados que aparecem como sugestão de data. Somem sozinhos depois que passam.
 * São só sugestões: o site não diz se a casa está livre, quem confirma é o Marcelo.
 */
export const feriados = [
  { nome: 'Aniversário de São Paulo', curto: 'Feriado de SP', entrada: '2027-01-22', saida: '2027-01-25' },
  { nome: 'Carnaval', curto: 'Carnaval', entrada: '2027-02-05', saida: '2027-02-10' },
  { nome: 'Páscoa', curto: 'Páscoa', entrada: '2027-03-25', saida: '2027-03-28' },
  { nome: 'Tiradentes', curto: 'Tiradentes', entrada: '2027-04-21', saida: '2027-04-25' },
  { nome: 'Corpus Christi', curto: 'Corpus Christi', entrada: '2027-05-27', saida: '2027-05-30' },
  { nome: '9 de Julho', curto: '9 de Julho', entrada: '2027-07-09', saida: '2027-07-11' },
  { nome: 'Independência', curto: '7 de Setembro', entrada: '2027-09-03', saida: '2027-09-07' },
  { nome: 'Nossa Senhora Aparecida', curto: '12 de Outubro', entrada: '2027-10-08', saida: '2027-10-12' },
  { nome: 'Finados', curto: 'Finados', entrada: '2027-10-29', saida: '2027-11-02' },
  { nome: 'Proclamação da República', curto: '15 de Novembro', entrada: '2027-11-12', saida: '2027-11-15' },
  { nome: 'Natal', curto: 'Natal', entrada: '2027-12-23', saida: '2027-12-26' },
  { nome: 'Réveillon', curto: 'Réveillon', entrada: '2027-12-30', saida: '2028-01-02' },
];


const praiaPernambuco: Passeio = {
  nome: 'Praia de Pernambuco',
  texto: 'A 500 metros da casa. Tem barracas na areia e cantos de mar mais calmo.',
  mapa: 'Praia de Pernambuco, Guarujá',
};

const marCasado: Passeio = {
  nome: 'Praia do Mar Casado',
  texto: 'Ao lado de Pernambuco. Com a maré baixa, uma faixa de areia leva até a ilha. Veja o horário da maré, vá de dia e em grupo.',
  mapa: 'Praia do Mar Casado, Guarujá',
};

const enseada: Passeio = {
  nome: 'Enseada e Acqua Mundo',
  texto: 'A praia mais longa da cidade, com muitos quiosques. O aquário é um bom plano para dia de chuva.',
  mapa: 'Acqua Mundo, Guarujá',
};

const fortaleza: Passeio = {
  nome: 'Fortaleza da Barra Grande',
  texto: 'Construção de 1584 na entrada do porto, hoje aberta como museu. Confira o horário antes de ir.',
  mapa: 'Fortaleza de Santo Amaro da Barra Grande, Guarujá',
};

const fotosPernambuco: PropertyImage[] = [
  {
    id: 'pool_night',
    url: '/assets/762334d5-88fa-45bd-a00a-d05d714bf5c8.JPG',
    title: 'Piscina Iluminada com LED e Cascata',
    category: 'piscina',
    description: 'Iluminação noturna em LED azul com cascata, prainha com degraus e espreguiçadeiras ao redor.',
  },
  {
    id: 'pool_day',
    url: '/assets/d3b5402e-1508-4278-ac77-5645dd492010.JPG',
    title: 'Área da Piscina com Gradil de Proteção',
    category: 'piscina',
    description: 'Piscina privativa com gradil de segurança com vidro, guarda-sol e deck com mesas.',
  },
  {
    id: 'living_room_1',
    url: '/assets/6c854b59-b3c0-47da-a64e-d64f774be5a6.JPG',
    title: 'Sala de Estar Ampla com Porcelanato',
    category: 'salas',
    description: 'Piso em porcelanato marmorizado, Smart TV, poltronas em fibra natural e janelas em arco.',
  },
  {
    id: 'porch_lounge',
    url: '/assets/0c4e6ec0-5daf-4695-be9b-9b8d9cb83a6e.JPG',
    title: 'Varanda Gourmet & Área de Descanso',
    category: 'piscina',
    description: 'Varanda coberta com espreguiçadeiras, banco rústico de madeira e acesso à área gourmet.',
  },
  {
    id: 'bedroom_master',
    url: '/assets/deaa0c66-9fa8-4e26-a94f-85e948a83bce.JPG',
    title: 'Suíte Casal com Ar-Condicionado',
    category: 'quartos',
    description: 'Cama box de casal, ar-condicionado Split, ventilador de teto, guarda-roupa e janela colonial.',
  },
  {
    id: 'dining_room',
    url: '/assets/a57d47b6-46fc-4719-ae39-5831c81dac20.JPG',
    title: 'Sala de Jantar Completa',
    category: 'salas',
    description: 'Mesa maciça para 6 pessoas, geladeira duplex Inverse Frost-Free e cafeteira.',
  },
  {
    id: 'living_room_2',
    url: '/assets/7cbc942a-5a45-410b-878b-a5cb9a4f3db4.JPG',
    title: 'Ambiente de Estar Acolhedor',
    category: 'salas',
    description: 'Sofás confortáveis, lustre colonial clássico e porta maciça de entrada em arco.',
  },
  {
    id: 'kitchen_1',
    url: '/assets/48dc6fb1-bb3b-457e-ae54-8190fa71bfd8.JPG',
    title: 'Cozinha Planejada com Eletros',
    category: 'cozinha',
    description: 'Fogão 5 bocas com mesa de vidro, micro-ondas, filtro de barro e armários com louças.',
  },
  {
    id: 'bedroom_bunk',
    url: '/assets/8643e717-ea7c-4fb3-975c-42da0dd33933.JPG',
    title: 'Quarto com Beliche e Cama Box',
    category: 'quartos',
    description: 'Cama box de casal e beliche de madeira reforçada, com ar-condicionado Split.',
  },
  {
    id: 'bedroom_extra',
    url: '/assets/cfe2154b-5eab-4876-b4cd-be7180bb4ae9.JPG',
    title: 'Quarto com Cama Box e Beliche',
    category: 'quartos',
    description: 'Cama box, beliche de madeira, colchões extras e janelas abertas para a varanda.',
  },
  {
    id: 'bedroom_security',
    url: '/assets/598ea712-0b04-4a59-9843-3e937778a24d.JPG',
    title: 'Quarto com Monitor de Câmeras',
    category: 'quartos',
    description: 'Beliche confortável e tela dedicada com imagens ao vivo das câmeras de segurança.',
  },
  {
    id: 'kitchen_2',
    url: '/assets/3cba1f54-e020-4af9-a8f5-960830fe7ece.JPG',
    title: 'Bancada em Granito & Fogão Moderno',
    category: 'cozinha',
    description: 'Pia com cuba inox, torneira dupla, gaveteiros e janela colonial com ótima ventilação.',
  },
  {
    id: 'garage_walkway',
    url: '/assets/50cfb94b-763f-4f57-8dc0-9b0ad8ebb8d9.JPG',
    title: 'Entrada Coberta & Acesso à Piscina',
    category: 'seguranca',
    description: 'Acesso coberto entre a garagem e a casa com vista protegida para a piscina.',
  },
  {
    id: 'garage_gate',
    url: '/assets/871ad0d8-0137-4e6c-894f-ba337862aeb0.JPG',
    title: 'Garagem Fechada com Portão Automatizado',
    category: 'seguranca',
    description: 'Vagas para 2 carros, com cobertura e portão automático.',
  },
  {
    id: 'bathroom_3',
    url: '/assets/bdfee0f9-83bd-4217-b6f7-56db5ef02996.JPG',
    title: 'Banheiro Amplo com Gabinete',
    category: 'banheiros',
    description: 'Armário de madeira, tampo de granito trabalhado e espelho grande.',
  },
  {
    id: 'bathroom_1',
    url: '/assets/76718077-e79e-4a32-bf40-a1614f32a707.JPG',
    title: 'Banheiro com Box Blindex & Janela Escotilha',
    category: 'banheiros',
    description: 'Revestimento cerâmico até o teto, box de vidro, pia em granito e janela decorativa.',
  },
  {
    id: 'bathroom_2',
    url: '/assets/13d4b037-a503-4727-a856-3117cdc776c2.JPG',
    title: 'Banheiro Social Completo',
    category: 'banheiros',
    description: 'Ducha com aquecimento elétrico rápido, bidet, box e piso antiderrapante.',
  },
  {
    id: 'hallway',
    url: '/assets/afafe969-3cd7-4478-bda7-3c8f682c1a06.JPG',
    title: 'Corredor Interno com Arcos Coloniais',
    category: 'salas',
    description: 'Circulação ampla entre os dormitórios com portas maciças em arco.',
  },
  {
    id: 'facade',
    url: '/assets/8ff22da6-25d9-43e7-850a-d0e52aaab717.JPG',
    title: 'Fachada com Muros Altos',
    category: 'seguranca',
    description: 'Muros altos, acabamento em pedras naturais e portão eletrônico fechado.',
  },
  {
    id: 'mattresses',
    url: '/assets/8d075aa6-6173-4e74-9a78-c74341f9ddb3.JPG',
    title: 'Colchões Avulsos Extras',
    category: 'quartos',
    description: 'Colchões extras para grupos maiores.',
  },
];

const quartosPernambuco: Quarto[] = [
  {
    nome: 'Suíte de casal',
    itens: ['Cama de casal', 'guarda-roupa', 'ventilador de teto', 'banheiro privativo'],
    imagem: '/assets/deaa0c66-9fa8-4e26-a94f-85e948a83bce.JPG',
  },
  {
    nome: 'Quarto da família',
    itens: ['Cama de casal', 'beliche'],
    imagem: '/assets/8643e717-ea7c-4fb3-975c-42da0dd33933.JPG',
  },
  {
    nome: 'Quarto dos amigos',
    itens: ['Cama de casal', 'beliche', 'colchões extras'],
    imagem: '/assets/cfe2154b-5eab-4876-b4cd-be7180bb4ae9.JPG',
  },
];

const itensPernambuco: Grupo[] = [
  {
    categoria: 'Lazer',
    foto: 'porch_lounge',
    itens: ['Piscina com cascata e luz de LED', 'Proteção de vidro na piscina', 'Churrasqueira e varanda coberta', 'Mesas, guarda-sol e espreguiçadeiras'],
  },
  {
    categoria: 'Conforto',
    foto: 'living_room_2',
    itens: ['Ar-condicionado em todos os quartos', 'Wi-Fi', 'Smart TV na sala', 'Sala ampla com sofás'],
  },
  {
    categoria: 'Cozinha',
    foto: 'kitchen_1',
    itens: ['Fogão de 5 bocas com forno', 'Geladeira e freezer', 'Micro-ondas e cafeteira', 'Pratos, copos, talheres e panelas'],
  },
  {
    categoria: 'Segurança',
    foto: 'garage_walkway',
    itens: ['Muros altos', 'Portão eletrônico', 'Câmeras na área externa', 'Garagem coberta para 2 carros'],
  },
];

const jv = (arquivo: string, title: string, category: PropertyImage['category'], description: string): PropertyImage => ({
  id: `jv_${arquivo}`,
  url: `/assets/jv-${arquivo}.jpg`,
  title,
  category,
  description,
});

const fotosJardimVirginia: PropertyImage[] = [
  jv('piscina', 'Piscina com área de descanso coberta', 'piscina', 'Piscina com borda de pedra, poltronas e área coberta ao lado.'),
  jv('sala', 'Sala de estar com parede de pedra', 'salas', 'Sofás, poltrona e ventilador de teto, com saída para a área externa.'),
  jv('churrasqueira-e-sinuca', 'Churrasqueira e mesa de sinuca', 'piscina', 'Área coberta com churrasqueira de tijolos, mesa de sinuca e geladeira.'),
  jv('suite-tres-camas', 'Suíte com três camas de solteiro', 'quartos', 'Três camas de solteiro, criados-mudos e ventilador de teto.'),
  jv('sala-de-jantar', 'Sala de jantar', 'salas', 'Mesa grande, aparador e ventilador de teto.'),
  jv('cozinha-pia', 'Cozinha com bancada de granito', 'cozinha', 'Fogão, pia, purificador de água e janela ampla.'),
  jv('cozinha-geladeiras', 'Cozinha espaçosa', 'cozinha', 'Geladeiras e armários.'),
  jv('suite-armario-e-banheiro', 'Armário e banheiro da suíte', 'quartos', 'Armário embutido na parede toda e entrada do banheiro.'),
  jv('banheiro-1', 'Banheiro com box de vidro', 'banheiros', 'Bancada, armário e box de vidro.'),
  jv('banheiro-2', 'Banheiro com janela', 'banheiros', 'Box de vidro e janela para ventilação.'),
  jv('garagem', 'Garagem e pátio de pedra', 'seguranca', 'Pátio fechado, com espaço para até 4 carros.'),
];

/** Só informações já confirmadas. O que falta confirmar vira pergunta para o Marcelo. */
const duvidasDa = (da: string, praia: string): Duvida[] => [
  {
    pergunta: 'Quanto custa?',
    resposta:
      'Depende de quantas pessoas vão, da época e do número de noites. Escolha a data, diga o tamanho do grupo e o Marcelo responde com o valor para vocês.',
  },
  {
    pergunta: 'Como é o pagamento?',
    resposta: 'O Marcelo explica as condições junto com o valor e o contrato. Leia tudo antes de pagar.',
  },
  {
    pergunta: 'Posso ver a casa antes de decidir?',
    resposta: 'Pode. Peça uma chamada de vídeo e o Marcelo mostra a casa para você.',
    mensagem: `Oi, Marcelo! Vi a casa ${da} no site. Podemos marcar uma chamada de vídeo para eu conhecer a casa?`,
  },
  { pergunta: 'Criança conta no número de pessoas?', resposta: 'Conta. O limite é de 20 pessoas, somando adultos e crianças.' },
  { pergunta: 'Dá para ir à praia a pé?', resposta: praia },
  {
    pergunta: 'Posso levar meu pet?',
    resposta: 'Combine antes com o Marcelo. Conte qual é o animal e o porte dele.',
    mensagem: `Oi, Marcelo! Vi a casa ${da} no site e quero levar meu pet. Ele é um ... de porte ... Pode?`,
  },
  {
    pergunta: 'Preciso levar roupa de cama e toalhas?',
    resposta: 'Pergunte ao Marcelo ao fechar a data, para saber o que colocar na mala.',
    mensagem: `Oi, Marcelo! Vi a casa ${da} no site. Preciso levar roupa de cama e toalhas?`,
  },
];

/** A primeira casa é a que abre em marceloimoveis.vercel.app. */
export const casas: Casa[] = [
  {
    slug: 'pernambuco',
    nome: 'Pernambuco',
    da: 'de Pernambuco',
    resumo: 'Piscina com cascata, 4 quartos e espaço para até 20 pessoas.',
    tituloPagina: 'Casa de Temporada no Guarujá com Piscina e Cascata para 20 pessoas | Marcelo Hospedagem',
    titulo: 'Casa com piscina no Guarujá para até 20 pessoas',
    subtitulo: 'A 500 metros da Praia de Pernambuco, com ar-condicionado em todos os quartos.',
    destaques: [
      { tipo: 'pessoas', texto: 'Até 20 pessoas' },
      { tipo: 'praia', texto: '500 m da praia' },
      { tipo: 'quartos', texto: '4 quartos, 3 suítes' },
      { tipo: 'vagas', texto: '2 vagas cobertas' },
    ],
    capacidadeMaxima: 20,
    fotos: fotosPernambuco,
    slides: [
      { id: 'pool_night', legenda: 'Piscina à noite' },
      { id: 'pool_day', legenda: 'Piscina de dia' },
      { id: 'living_room_1', legenda: 'Sala' },
      { id: 'porch_lounge', legenda: 'Varanda e churrasqueira' },
    ],
    quartosTitulo: '4 quartos, todos com ar\u2011condicionado',
    quartosTexto: 'São 3 suítes e 4 banheiros na casa, além de colchões extras para o grupo.',
    quartos: quartosPernambuco,
    quartosFalta: {
      texto: 'O quarto que falta aqui tem cama de casal.',
      mensagem: 'Oi, Marcelo! Vi a casa de Pernambuco no site. Pode me mandar fotos do outro quarto de casal?',
    },
    itens: itensPernambuco,
    passeios: [praiaPernambuco, marCasado, enseada, fortaleza],
    duvidas: duvidasDa(
      'de Pernambuco',
      'Dá. A Praia de Pernambuco fica a 500 metros da casa.',
    ),
    local: 'Balneário Praia de Pernambuco, Guarujá - SP',
    localTexto:
      'A 500 metros da Praia de Pernambuco, perto do Mar Casado. Perto de padaria, supermercado, farmácia e Shopping Jequitimar.',
  },
  {
    slug: 'jardim-virginia',
    nome: 'Jardim Virgínia',
    da: 'do Jardim Virgínia',
    resumo: 'Piscina, sauna, sinuca e 3 suítes, para até 20 pessoas.',
    tituloPagina: 'Casa de Temporada no Guarujá com Piscina e Sauna para 20 pessoas | Marcelo Hospedagem',
    titulo: 'Casa com piscina e sauna para até 20 pessoas',
    subtitulo: 'No Guarujá, a 500 metros da Praia da Enseada, com ar-condicionado em todos os quartos.',
    destaques: [
      { tipo: 'pessoas', texto: 'Até 20 pessoas' },
      { tipo: 'praia', texto: '500 m da praia' },
      { tipo: 'quartos', texto: '3 suítes' },
      { tipo: 'vagas', texto: 'Até 4 carros' },
    ],
    capacidadeMaxima: 20,
    fotos: fotosJardimVirginia,
    slides: [
      { id: 'jv_piscina', legenda: 'Piscina', recorte: '/assets/jv-capa.jpg' },
      { id: 'jv_sala', legenda: 'Sala' },
      { id: 'jv_churrasqueira-e-sinuca', legenda: 'Churrasqueira e sinuca' },
      { id: 'jv_sala-de-jantar', legenda: 'Sala de jantar' },
    ],
    quartosTitulo: '3 suítes, todas com ar\u2011condicionado',
    quartosTexto: 'São 3 banheiros, um em cada quarto.',
    quartos: [
      {
        nome: 'Suíte com três camas',
        itens: ['Três camas de solteiro', 'criados-mudos', 'ventilador de teto'],
        imagem: '/assets/jv-suite-tres-camas.jpg',
      },
      {
        nome: 'Armário e banheiro da suíte',
        itens: ['Armário embutido', 'cabideiro', 'banheiro privativo'],
        imagem: '/assets/jv-suite-armario-e-banheiro.jpg',
      },
    ],
    quartosFalta: {
      texto: 'Quer ver as outras suítes?',
      mensagem: 'Oi, Marcelo! Vi a casa do Jardim Virgínia no site. Pode me mandar fotos das outras suítes?',
    },
    itens: [
      {
        categoria: 'Lazer',
        foto: 'jv_churrasqueira-e-sinuca',
        itens: ['Piscina', 'Área de churrasqueira completa', 'Mesa de sinuca', 'Sauna'],
      },
      {
        categoria: 'Conforto',
        foto: 'jv_sala',
        itens: ['Ar-condicionado nas 3 suítes', '2 salas amplas', 'Mesa de jantar grande', 'Área coberta ao lado da piscina'],
      },
      {
        categoria: 'Cozinha',
        foto: 'jv_cozinha-pia',
        itens: ['Cozinha espaçosa', 'Fogão e geladeira', 'Purificador de água', 'Outra geladeira na churrasqueira'],
      },
      {
        categoria: 'Garagem',
        foto: 'jv_garagem',
        itens: ['Vaga para até 4 carros', 'Pátio todo em pedra', 'Muros e portão fechados'],
      },
    ],
    passeios: [
      { ...enseada, texto: 'A 500 metros da casa. É a praia mais longa da cidade, com muitos quiosques. O aquário é um bom plano para dia de chuva.' },
      { ...praiaPernambuco, texto: 'Tem barracas na areia e cantos de mar mais calmo.' },
      marCasado,
      fortaleza,
    ],
    duvidas: duvidasDa(
      'do Jardim Virgínia',
      'Dá. A Praia da Enseada fica a 500 metros da casa.',
    ),
    local: 'Jardim Virgínia, Guarujá - SP',
    localTexto: 'A 500 metros da Praia da Enseada.',
  },
];
