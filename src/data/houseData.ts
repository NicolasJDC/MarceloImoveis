export interface PropertyImage {
  id: string;
  url: string;
  title: string;
  category: 'piscina' | 'quartos' | 'salas' | 'cozinha' | 'banheiros' | 'seguranca';
  description: string;
}

export const propertyImages: PropertyImage[] = [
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

/** Versão menor da mesma foto, para a galeria e os cartões. */
export const miniatura = (url: string) => url.replace('/assets/', '/assets/min/').replace('.JPG', '.jpg');

export const houseHighlights = {
  brandName: 'Marcelo Hospedagem',
  bairro: 'Balneário Praia de Pernambuco',
  cidade: 'Guarujá - SP',
  distanciaPraia: 'A 500 metros da Praia de Pernambuco, perto do Mar Casado',
  comercios: 'Perto de padaria, supermercado, farmácia e Shopping Jequitimar',
  capacidade: 'Até 20 pessoas',
  capacidadeMaxima: 20,
  quartos: 4,
  suites: 3,
  banheiros: 4,
  vagas: 2,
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

/** Só informações já confirmadas. O que falta confirmar vira pergunta para o Marcelo. */
export const duvidas: { pergunta: string; resposta: string; mensagem?: string }[] = [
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
    mensagem: 'Oi, Marcelo! Vi a casa de Pernambuco no site. Podemos marcar uma chamada de vídeo para eu conhecer a casa?',
  },
  {
    pergunta: 'Criança conta no número de pessoas?',
    resposta: 'Conta. O limite é de 20 pessoas, somando adultos e crianças.',
  },
  {
    pergunta: 'Dá para ir à praia a pé?',
    resposta: 'Dá. A Praia de Pernambuco fica a 500 metros da casa.',
  },
  {
    pergunta: 'Posso levar meu pet?',
    resposta: 'Combine antes com o Marcelo. Conte qual é o animal e o porte dele.',
    mensagem: 'Oi, Marcelo! Vi a casa de Pernambuco no site e quero levar meu pet. Ele é um ... de porte ... Pode?',
  },
  {
    pergunta: 'Preciso levar roupa de cama e toalhas?',
    resposta: 'Pergunte ao Marcelo ao fechar a data, para saber o que colocar na mala.',
    mensagem: 'Oi, Marcelo! Vi a casa de Pernambuco no site. Preciso levar roupa de cama e toalhas?',
  },
];

export const passeios = [
  {
    nome: 'Praia de Pernambuco',
    texto: 'A 500 metros da casa. Tem barracas na areia e cantos de mar mais calmo.',
    mapa: 'Praia de Pernambuco, Guarujá',
  },
  {
    nome: 'Praia do Mar Casado',
    texto: 'Ao lado de Pernambuco. Com a maré baixa, uma faixa de areia leva até a ilha. Veja o horário da maré, vá de dia e em grupo.',
    mapa: 'Praia do Mar Casado, Guarujá',
  },
  {
    nome: 'Enseada e Acqua Mundo',
    texto: 'A praia mais longa da cidade, com muitos quiosques. O aquário é um bom plano para dia de chuva.',
    mapa: 'Acqua Mundo, Guarujá',
  },
  {
    nome: 'Fortaleza da Barra Grande',
    texto: 'Construção de 1584 na entrada do porto, hoje aberta como museu. Confira o horário antes de ir.',
    mapa: 'Fortaleza de Santo Amaro da Barra Grande, Guarujá',
  },
];

export const roomDetails = [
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

export const amenitiesList = [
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
