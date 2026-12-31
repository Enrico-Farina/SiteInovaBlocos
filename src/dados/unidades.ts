/**
 * As unidades da rede. Para incluir uma, acrescente uma linha: a página, o mapa, o filtro e a busca
 * saem daqui. Sem `whatsapp`, o contato cai no número da franqueadora. `ponto` é latitude e
 * longitude; sem ele, a unidade aparece na lista, mas não no mapa.
 */
export interface Unidade {
  slug: string;
  cidade: string;
  uf: Uf;
  ponto?: readonly [latitude: number, longitude: number];
  responsavel?: string;
  telefone?: string;
  /** Só dígitos, com código do país. */
  whatsapp?: string;
  historia?: string;
}

export const ESTADOS = {
  AL: 'Alagoas',
  AM: 'Amazonas',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  GO: 'Goiás',
  MA: 'Maranhão',
  MT: 'Mato Grosso',
  MG: 'Minas Gerais',
  PA: 'Pará',
  PR: 'Paraná',
  PE: 'Pernambuco',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul',
  RO: 'Rondônia',
  SC: 'Santa Catarina',
  SP: 'São Paulo',
  SE: 'Sergipe',
  TO: 'Tocantins',
  PY: 'Paraguai',
} as const;

export type Uf = keyof typeof ESTADOS;

export const UNIDADES: readonly Unidade[] = [
  {
    slug: 'alfenas',
    cidade: 'Alfenas',
    uf: 'MG',
    ponto: [-21.43, -45.95],
    responsavel: 'Bruno Gomes',
    telefone: '(35) 99134-2902',
    whatsapp: '5535991342902',
    historia:
      'A franquia de Alfenas entrega blocos inovadores para a construção civil do sul de Minas.',
  },
  {
    slug: 'altamira',
    cidade: 'Altamira',
    uf: 'PA',
    ponto: [-3.2, -52.21],
    responsavel: 'Eng. Neto',
    telefone: '(93) 99172-9391',
    whatsapp: '5593991729391',
    historia:
      'A franquia em Altamira fortalece a região norte com tecnologias sustentáveis para paredes prontas.',
  },
  {
    slug: 'aracaju',
    cidade: 'Aracaju',
    uf: 'SE',
    ponto: [-10.86, -37.17],
    responsavel: 'Guilherme Santos',
    telefone: '(71) 99976-0000',
    whatsapp: '5571999760000',
    historia:
      'A franquia na capital sergipana atua com excelência, garantindo rapidez e menor custo nas obras.',
  },
  {
    slug: 'arapiraca',
    cidade: 'Arapiraca',
    uf: 'AL',
    ponto: [-9.75, -36.66],
    responsavel: 'Eng. Sullyvan',
    telefone: '(82) 98121-3460',
    whatsapp: '5582981213460',
    historia:
      'A franquia de Arapiraca atende a região com soluções de paredes prontas sustentáveis.',
  },
  { slug: 'artur-nogueira', cidade: 'Artur Nogueira', uf: 'SP', ponto: [-22.57, -47.17] },
  {
    slug: 'bacabal',
    cidade: 'Bacabal',
    uf: 'MA',
    ponto: [-4.22, -44.78],
    responsavel: 'Denys Uchôa',
    telefone: '(98) 99904-7663',
    whatsapp: '559899047663',
    historia: 'A franquia em Bacabal leva nossas soluções ágeis e sustentáveis para o Maranhão.',
  },
  {
    slug: 'belo-horizonte',
    cidade: 'Belo Horizonte',
    uf: 'MG',
    ponto: [-19.92, -43.94],
    responsavel: 'Bruno Gomes',
    telefone: '(35) 99134-2902',
    whatsapp: '5535991342902',
    historia:
      'A franquia na capital mineira traz agilidade e sustentabilidade para grandes e pequenas obras.',
  },
  {
    slug: 'brasilia',
    cidade: 'Brasília',
    uf: 'DF',
    ponto: [-15.79, -47.88],
    responsavel: 'Emiliano',
    telefone: '(61) 99676-3320',
    whatsapp: '5561996763320',
    historia:
      'A franquia em Brasília oferece soluções inovadoras para a construção na capital federal.',
  },
  { slug: 'cacoal', cidade: 'Cacoal', uf: 'RO', ponto: [-11.44, -61.45] },
  {
    slug: 'camacari',
    cidade: 'Camaçari',
    uf: 'BA',
    ponto: [-12.7, -38.32],
    responsavel: 'Cledmilson',
    telefone: '(71) 99999-0197',
    whatsapp: '557199990197',
    historia:
      'A franquia de Camaçari oferece eficiência e soluções inovadoras na construção civil da região.',
  },
  {
    slug: 'campinas',
    cidade: 'Campinas',
    uf: 'SP',
    ponto: [-22.91, -47.06],
    responsavel: 'João Ceschi Jr',
    telefone: '(19) 99120-2340',
    whatsapp: '5519991202340',
    historia:
      'A Inova Blocos Paredes Prontas Campinas é a matriz da franquia, oferecendo soluções inovadoras para construção civil com paredes prontas e sustentáveis.',
  },
  {
    slug: 'curitiba',
    cidade: 'Curitiba',
    uf: 'PR',
    ponto: [-25.43, -49.27],
    responsavel: 'Nelson Andrade Jr',
    telefone: '(41) 99603-0020',
    whatsapp: '5541996030020',
    historia:
      'A Inova Blocos Paredes Prontas Curitiba traz inovação e sustentabilidade para a construção civil paranaense.',
  },
  {
    slug: 'encarnacion',
    cidade: 'Encarnación',
    uf: 'PY',
    ponto: [-27.33, -55.87],
    responsavel: 'Cledmilson Santos',
    telefone: '(71) 99999-0197',
    whatsapp: '5571999990197',
    historia:
      'Nossa franquia internacional no Paraguai impulsiona a construção civil em Encarnación com blocos ecológicos e inovação.',
  },
  {
    slug: 'fortaleza',
    cidade: 'Fortaleza',
    uf: 'CE',
    ponto: [-3.83, -38.57],
    responsavel: 'João Mattos',
    telefone: '(85) 98885-4054',
    whatsapp: '5585988854054',
    historia: 'A franquia de Fortaleza introduz tecnologia e praticidade para as obras no Ceará.',
  },
  {
    slug: 'foz-do-iguacu',
    cidade: 'Foz do Iguaçu',
    uf: 'PR',
    ponto: [-25.55, -54.49],
    responsavel: 'Omar e Gustavo',
    telefone: '(45) 99970-8990',
    whatsapp: '5545999708990',
    historia:
      'A franquia em Foz do Iguaçu garante estruturas sólidas e modernas para o interior paranaense e fronteira.',
  },
  {
    slug: 'humaita',
    cidade: 'Humaitá',
    uf: 'AM',
    ponto: [-7.51, -63.03],
    responsavel: 'Hélio e Cassandro',
    telefone: '(97) 98111-0107',
    whatsapp: '5597981110107',
    historia: 'A franquia em Humaitá atende a região amazônica com foco em soluções sustentáveis.',
  },
  {
    slug: 'jacobina',
    cidade: 'Jacobina',
    uf: 'BA',
    ponto: [-11.18, -40.52],
    responsavel: 'Walter Gaya',
    telefone: '(74) 99116-0075',
    whatsapp: '5574991160075',
    historia:
      'A franquia de Jacobina atende a região focando na sustentabilidade e eficiência construtiva.',
  },
  { slug: 'juiz-de-fora', cidade: 'Juiz de Fora', uf: 'MG', ponto: [-21.76, -43.35] },
  {
    slug: 'londrina',
    cidade: 'Londrina',
    uf: 'PR',
    ponto: [-23.31, -51.16],
    responsavel: 'João Poli',
    telefone: '(43) 99110-3306',
    whatsapp: '5543991103306',
    historia: 'A franquia de Londrina foca em inovações de alto padrão e agilidade para a região.',
  },
  {
    slug: 'luziania',
    cidade: 'Luziânia',
    uf: 'GO',
    ponto: [-16.25, -47.95],
    responsavel: 'Alexandre Miranda',
    telefone: '(61) 98117-1911',
    whatsapp: '5561981171911',
    historia:
      'A Inova Blocos Paredes Prontas Luziânia atende a região com soluções de paredes prontas sustentáveis.',
  },
  {
    slug: 'manaus',
    cidade: 'Manaus',
    uf: 'AM',
    ponto: [-3.12, -60.02],
    responsavel: 'Hélio e Cassandro',
    telefone: '(97) 98111-0107',
    whatsapp: '5597981110107',
    historia:
      'A franquia em Manaus atende a região com ênfase em sustentabilidade e resistência climática.',
  },
  { slug: 'marica', cidade: 'Maricá', uf: 'RJ', ponto: [-22.92, -42.82] },
  {
    slug: 'maringa',
    cidade: 'Maringá',
    uf: 'PR',
    ponto: [-23.42, -51.94],
    responsavel: 'Ildeu Carlos',
    telefone: '(44) 99173-5401',
    whatsapp: '5544991735401',
    historia:
      'A franquia de Maringá contribui para o forte ritmo da construção civil local com máxima eficiência.',
  },
  { slug: 'mogi-das-cruzes', cidade: 'Mogi das Cruzes', uf: 'SP', ponto: [-23.52, -46.19] },
  {
    slug: 'mogi-guacu',
    cidade: 'Mogi Guaçu',
    uf: 'SP',
    ponto: [-22.37, -46.94],
    responsavel: 'Matheus Moura',
    telefone: '(19) 99750-8024',
    whatsapp: '5519997508024',
    historia:
      'A franquia de Mogi Guaçu atende a região com soluções em paredes prontas de alta qualidade.',
  },
  {
    slug: 'montes-claros',
    cidade: 'Montes Claros',
    uf: 'MG',
    ponto: [-16.73, -43.86],
    responsavel: 'Rodrigo Amaral',
    telefone: '(38) 98417-0000',
    whatsapp: '5538984170000',
    historia:
      'A franquia em Montes Claros foca no desenvolvimento sustentável da construção civil local.',
  },
  { slug: 'palmas', cidade: 'Palmas', uf: 'TO', ponto: [-10.18, -48.33] },
  { slug: 'parnamirim', cidade: 'Parnamirim', uf: 'RN', ponto: [-5.92, -35.26] },
  { slug: 'paulinia', cidade: 'Paulínia', uf: 'SP', ponto: [-22.76, -47.15] },
  {
    slug: 'paulo-frontin',
    cidade: 'Paulo Frontin',
    uf: 'PR',
    ponto: [-26.04, -50.83],
    responsavel: 'Cesar Cansan',
    telefone: '(42) 99948-1431',
    whatsapp: '5542999481431',
    historia:
      'A franquia de Paulo Frontin oferece praticidade e paredes prontas de excelente qualidade.',
  },
  {
    slug: 'petrolina',
    cidade: 'Petrolina',
    uf: 'PE',
    ponto: [-9.19, -40.75],
    responsavel: 'Alexandre Faria Lima',
    telefone: '(87) 99209-2366',
    whatsapp: '5587992092366',
    historia:
      'A franquia de Petrolina atende o Vale do São Francisco com inovação para o mercado imobiliário.',
  },
  {
    slug: 'pindamonhangaba',
    cidade: 'Pindamonhangaba',
    uf: 'SP',
    ponto: [-22.92, -45.46],
    responsavel: 'Maciel e Denis',
    telefone: '(12) 97812-8335',
    whatsapp: '5512978128335',
    historia:
      'A franquia em Pindamonhangaba trabalha focada no crescimento ágil e ecológico do mercado local.',
  },
  {
    slug: 'ponta-grossa',
    cidade: 'Ponta Grossa',
    uf: 'PR',
    ponto: [-25.09, -50.16],
    responsavel: 'Fabrício Borges',
    telefone: '(42) 99144-7822',
    whatsapp: '5542991447822',
    historia:
      'A franquia de Ponta Grossa introduz soluções sustentáveis e eficientes para a construção local.',
  },
  {
    slug: 'porto-velho',
    cidade: 'Porto Velho',
    uf: 'RO',
    ponto: [-8.76, -63.9],
    responsavel: 'Hélio e Cassandro',
    telefone: '(97) 98111-0107',
    whatsapp: '5597981110107',
    historia: 'A franquia em Porto Velho leva nossas soluções construtivas para Rondônia.',
  },
  {
    slug: 'ribeirao-pires',
    cidade: 'Ribeirão Pires',
    uf: 'SP',
    ponto: [-23.71, -46.41],
    responsavel: 'Fábio Lima',
    telefone: '(11) 95697-1507',
    whatsapp: '5511956971507',
    historia:
      'A Inova Blocos Paredes Prontas Ribeirão Pires oferece soluções eficientes para a construção local.',
  },
  { slug: 'rio-das-antas', cidade: 'Rio das Antas', uf: 'SC', ponto: [-26.9, -51.07] },
  { slug: 'rio-de-janeiro', cidade: 'Rio de Janeiro', uf: 'RJ', ponto: [-22.91, -43.17] },
  { slug: 'sao-jose-dos-campos', cidade: 'São José dos Campos', uf: 'SP', ponto: [-23.18, -45.88] },
  {
    slug: 'sapucai-mirim',
    cidade: 'Sapucaí-Mirim',
    uf: 'MG',
    ponto: [-22.6, -45.84],
    responsavel: 'Alexandre Augusto',
    telefone: '(12) 99790-1200',
    whatsapp: '5512997901200',
    historia:
      'A franquia de Sapucaí-Mirim atende com dedicação oferecendo soluções estruturais de ponta.',
  },
  {
    slug: 'sorocaba',
    cidade: 'Sorocaba',
    uf: 'SP',
    ponto: [-23.5, -47.46],
    responsavel: 'Douglas Teixeira',
    telefone: '(15) 99637-3177',
    whatsapp: '5515996373177',
    historia:
      'A Inova Blocos Paredes Prontas Sorocaba é uma franquia dedicada a oferecer soluções de construção civil com paredes prontas, focando na sustentabilidade e inovação.',
  },
  {
    slug: 'tangara-da-serra',
    cidade: 'Tangará da Serra',
    uf: 'MT',
    ponto: [-14.62, -57.49],
    responsavel: 'Rafael Pontes',
    telefone: '(65) 98136-8498',
    whatsapp: '5565981368498',
    historia:
      'A franquia de Tangará da Serra apoia a expansão do agronegócio e das cidades do Mato Grosso com construção rápida.',
  },
  {
    slug: 'tupandi',
    cidade: 'Tupandi',
    uf: 'RS',
    ponto: [-29.48, -51.42],
    responsavel: 'Jairo Flach',
    telefone: '(51) 99798-9272',
    whatsapp: '5551997989272',
    historia:
      'A franquia de Tupandi consolida soluções eficientes para obras mais limpas no Rio Grande do Sul.',
  },
  {
    slug: 'vale-do-paraiba',
    cidade: 'Vale do Paraíba',
    uf: 'SP',
    responsavel: 'Maciel e Denis',
    telefone: '(12) 97812-8335',
    whatsapp: '5512978128335',
    historia:
      'A franquia no Vale do Paraíba foca em eficiência e sustentabilidade na construção civil.',
  },
];
