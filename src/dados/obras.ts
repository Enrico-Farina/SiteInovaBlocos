/** As categorias da página Obras. O `endereco` abre a página já filtrada: `/obras?tipo=casas`. */
export const TIPOS = [
  { nome: 'Casas', endereco: 'casas' },
  { nome: 'Galpões e comércio', endereco: 'galpoes' },
  { nome: 'Kitnets e prédios', endereco: 'kitnets' },
  { nome: 'Fundação', endereco: 'fundacao' },
  { nome: 'Montagem', endereco: 'montagem' },
  { nome: 'Laje e instalações', endereco: 'laje' },
  { nome: 'Obra pronta', endereco: 'prontas' },
  { nome: 'Blocos e entrega', endereco: 'blocos' },
] as const;

export type Tipo = (typeof TIPOS)[number]['nome'];

/** Fotos reais, em `public/imagens/obras/`: `nome.webp` ampliada e `nome-p.webp` na grade. */
export interface Obra {
  arquivo: string;
  legenda: string;
  /** Uma foto pode aparecer em mais de uma categoria. */
  tipos: readonly Tipo[];
  largura: number;
  altura: number;
}

const o = (
  arquivo: string,
  legenda: string,
  tipos: readonly Tipo[],
  largura: number,
  altura: number,
): Obra => ({ arquivo, legenda, tipos, largura, altura });

export const OBRAS: readonly Obra[] = [
  o(
    'galpao-itatiba-fachada',
    'Loja pronta em Itatiba, com fachada curva em ripado',
    ['Obra pronta', 'Galpões e comércio'],
    900,
    1600,
  ),
  o(
    'kitnets-aerea',
    'Conjunto de 30 kitnets em Goiânia, visto do alto',
    ['Kitnets e prédios'],
    1247,
    907,
  ),
  o('sobrado-em-blocos', 'Sobrado com as paredes de pé', ['Casas'], 1600, 1233),
  o('alphaville-estar', 'Sala de estar pronta, em Alphaville', ['Obra pronta', 'Casas'], 960, 1280),
  o('holambra-aerea', 'Casa em montagem em Holambra', ['Casas', 'Montagem'], 1920, 919),
  o('execucao-assentando', 'Bloco assentado e alinhado à mão', ['Montagem'], 1536, 1024),
  o(
    'galpao-itatiba-dentro',
    'O mesmo galpão de Itatiba por dentro, com mezanino metálico',
    ['Galpões e comércio'],
    1600,
    900,
  ),
  o(
    'casa-textura',
    'Casa pronta, com textura e portão instalado',
    ['Obra pronta', 'Casas'],
    1224,
    900,
  ),
  o('casa-terrea-alto', 'Casa térrea com os cômodos já divididos', ['Casas'], 1920, 1080),
  o('ponta-grossa-frente', 'Casa com garagem embaixo, em Ponta Grossa', ['Casas'], 1280, 960),
  o(
    'kitnets-corredor',
    'As kitnets de Goiânia e o corredor de acesso',
    ['Kitnets e prédios'],
    1802,
    1078,
  ),
  o('entrega-munck', 'Paletes descarregados com caminhão munck', ['Blocos e entrega'], 1600, 1165),
  o(
    'galpao-itatiba-rua',
    'Galpão de Itatiba com a estrutura metálica da fachada',
    ['Galpões e comércio'],
    1280,
    720,
  ),
  o(
    'alphaville-jantar',
    'Sala de jantar pronta, em Alphaville',
    ['Obra pronta', 'Casas'],
    960,
    1280,
  ),
  o('fundacao-radier', 'Base de concreto pronta, com os paletes no lugar', ['Fundação'], 868, 702),
  o('execucao-prumo', 'Primeiras fiadas de uma casa em Holambra', ['Montagem'], 1920, 1080),
  o(
    'predio-aereo',
    'Prédio de quatro pavimentos, visto do alto',
    ['Kitnets e prédios', 'Galpões e comércio'],
    899,
    899,
  ),
  o('laje-vigotas', 'Vigotas da laje apoiadas nas paredes', ['Laje e instalações'], 1920, 1080),
  o(
    'blocos-de-perto',
    'Dois blocos abertos: placas de microconcreto e EPS no miolo',
    ['Blocos e entrega'],
    1024,
    1129,
  ),
  o(
    'galpao-entardecer',
    'Parede de galpão com fechamento metálico em cima',
    ['Galpões e comércio'],
    1200,
    1376,
  ),
  o('alphaville-banheiro', 'Banheiro pronto, em Alphaville', ['Obra pronta', 'Casas'], 1200, 1600),
  o(
    'holambra-planta',
    'A planta da casa de Holambra, já em paredes',
    ['Casas', 'Montagem'],
    1920,
    1080,
  ),
  o('execucao-equipe', 'Equipe levantando as divisórias', ['Montagem'], 1440, 805),
  o(
    'galpao-itatiba-salao',
    'Salão pronto em Itatiba, com iluminação instalada',
    ['Obra pronta', 'Galpões e comércio'],
    720,
    1280,
  ),
  o('sobrado-fachada', 'Fachada de sobrado, com o vão da garagem', ['Casas'], 1920, 1210),
  o(
    'kitnets-frente',
    'As kitnets de Goiânia, com os vãos das janelas',
    ['Kitnets e prédios'],
    1773,
    1078,
  ),
  o(
    'fundacao-sapata',
    'Paredes de um lado, fundação do outro, em Holambra',
    ['Fundação'],
    1920,
    1080,
  ),
  o('casa-textura-terraco', 'Terraço com textura aplicada', ['Obra pronta', 'Casas'], 900, 1600),
  o(
    'galpao-metalico',
    'Paredes entre os pilares da estrutura metálica',
    ['Galpões e comércio'],
    1280,
    720,
  ),
  o('execucao-corte', 'Recorte do bloco com serra manual', ['Montagem'], 1600, 1201),
  o('casa-na-cidade', 'Casa em montagem em lote urbano', ['Casas', 'Montagem'], 1920, 1080),
  o(
    'cobertura-metalica',
    'Estrutura metálica do telhado sobre as paredes',
    ['Laje e instalações'],
    1600,
    899,
  ),
  o('entrega-caminhao', 'Blocos chegando de caminhão', ['Blocos e entrega'], 1600, 1179),
  o(
    'alphaville-lavabo',
    'Bancada e espelhos instalados, em Alphaville',
    ['Obra pronta', 'Casas'],
    1200,
    1600,
  ),
  o('galpao-itatiba-aerea', 'Cobertura do galpão de Itatiba', ['Galpões e comércio'], 1027, 798),
  o('laje-concretagem', 'Concretagem da laje com bomba', ['Laje e instalações'], 1280, 626),
  o('casa-alta', 'Casa de dois pavimentos em terreno inclinado', ['Casas'], 1204, 1376),
  o(
    'kitnets-inicio',
    'As primeiras paredes das kitnets',
    ['Kitnets e prédios', 'Montagem'],
    1917,
    1078,
  ),
  o(
    'fundacao-kitnets',
    'A base das kitnets de Goiânia, antes das paredes',
    ['Fundação', 'Kitnets e prédios'],
    1185,
    736,
  ),
  o('ponta-grossa-sala', 'Ambiente pronto, em Ponta Grossa', ['Obra pronta', 'Casas'], 960, 1280),
  o(
    'execucao-primeira-fiada',
    'A primeira fiada, que alinha a parede inteira',
    ['Montagem'],
    1600,
    1200,
  ),
  o(
    'galpao-itatiba-pronto',
    'A fachada da loja de Itatiba, vista do outro lado',
    ['Obra pronta', 'Galpões e comércio'],
    900,
    1600,
  ),
  o(
    'holambra-corredor',
    'Corredor e quartos da casa de Holambra',
    ['Casas', 'Montagem'],
    1920,
    1080,
  ),
  o('instalacoes', 'Eletrodutos e caixas embutidos na parede', ['Laje e instalações'], 1204, 1600),
  o('galpao-salas', 'Salas montadas dentro de um galpão', ['Galpões e comércio'], 1520, 899),
  o('casa-terrea-lateral', 'Casa térrea vista de lado', ['Casas'], 1920, 1080),
  o('estoque-paletes', 'Paletes prontos para sair', ['Blocos e entrega'], 1600, 1040),
  o('laje-pronta', 'Laje concretada', ['Laje e instalações'], 1920, 1080),
  o(
    'ponta-grossa-fachada',
    'Fachada em blocos, com janelas instaladas, em Ponta Grossa',
    ['Casas'],
    1280,
    826,
  ),
  o('fundacao-lote', 'Base pronta, com os blocos distribuídos', ['Fundação'], 1275, 887),
  o('execucao-janelas', 'Vão de janela com escoramento', ['Montagem'], 1920, 1174),
  o(
    'galpao-itatiba-vitrine',
    'Vitrine da loja de Itatiba, vista de dentro',
    ['Obra pronta', 'Galpões e comércio'],
    720,
    1190,
  ),
  o('paredes-lisas', 'Paredes já lisas, prontas para a pintura', ['Obra pronta'], 1201, 1600),
  o('estoque-blocos', 'Os blocos paletizados, de perto', ['Blocos e entrega'], 1526, 1284),
  o('sobrado-lateral', 'Lateral do sobrado, em uma parede só', ['Casas'], 1504, 855),
  o(
    'galpao-itatiba-estrutura',
    'Paredes e estrutura metálica em Itatiba',
    ['Galpões e comércio'],
    1457,
    893,
  ),
  o('fundacao-escavacao', 'Escavação e armação entre as paredes', ['Fundação'], 1600, 900),
  o(
    'ponta-grossa-quarto',
    'Ambiente revestido, em Ponta Grossa',
    ['Obra pronta', 'Casas'],
    1280,
    960,
  ),
  o('execucao-dupla', 'Montagem com andaime ao lado da escada', ['Montagem'], 1600, 899),
  o('laje-viga', 'Viga da laje pronta para receber concreto', ['Laje e instalações'], 1920, 1080),
  o(
    'casa-terrea-chao',
    'Casa térrea com os paletes ao lado',
    ['Casas', 'Blocos e entrega'],
    1920,
    1080,
  ),
  o('galpao-lateral', 'Divisórias internas de um galpão', ['Galpões e comércio'], 1280, 720),
  o('casa-na-cidade-vista', 'Os cômodos da casa em lote urbano', ['Casas'], 1600, 900),
  o(
    'paletes-na-laje',
    'Paletes sobre a laje, prontos para subir o andar',
    ['Blocos e entrega', 'Laje e instalações'],
    1201,
    1197,
  ),
];

export const obra = (arquivo: string) => {
  const achada = OBRAS.find((x) => x.arquivo === arquivo);
  if (!achada) throw new Error(`Não existe a foto de obra "${arquivo}"`);
  return achada;
};

/** Vídeos de drone, em `public/videos/`: `nome.mp4` e a capa, `nome.webp`. */
export const VIDEOS = [
  { nome: 'holambra', titulo: 'Casa em Holambra', duracao: '30 s' },
  { nome: 'kitnets', titulo: '30 kitnets em Goiânia', duracao: '25 s' },
  { nome: 'galpao', titulo: 'Galpão em Itatiba', duracao: '30 s' },
  { nome: 'casa-terrea', titulo: 'Casa térrea em montagem', duracao: '26 s' },
] as const;
