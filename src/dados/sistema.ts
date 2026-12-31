/**
 * Textos da página do sistema. Fontes: apostila e ficha técnica da Inova Blocos, edição 05/2026, e a
 * definição dos dois modelos de bloco dada pela empresa em 12/2026. A apresentação de cada
 * modelo fica em `componentes/blocos/modelos.ts`, porque o resto do site também a usa.
 *
 * O que se diz de desempenho sai só dos laudos do SENAI (`ensaios.ts`). Por decisão da empresa, o
 * site não cita patente nem fogo. Não inclua esses dados aqui sem confirmar antes.
 */

import { ESTRUTURAL, VEDACAO } from '@/componentes/blocos/modelos';

export const SECOES = [
  ['sistema', 'Dois modelos, um sistema'],
  ['vedacao', 'Bloco de vedação'],
  ['estrutural', 'Bloco com função estrutural'],
  ['comparativo', 'Comparativo'],
  ['ficha', 'Ficha técnica'],
  ['laudos', 'Laudos e ensaios'],
  ['montagem', 'Montagem da parede'],
  ['instalacoes', 'Elétrica e hidráulica'],
  ['acabamento', 'Juntas e acabamento'],
  ['transporte', 'Transporte e estoque'],
  ['perguntas', 'Perguntas frequentes'],
] as const;

export type SecaoTecnica = (typeof SECOES)[number][0];

export type Item = readonly [termo: string, texto: string];

export const PILARES_NA_VEDACAO: readonly Item[] = [
  [
    'Seguir o projeto estrutural',
    'Ele define os locais, as dimensões e as armaduras dos pilares, das vigas e dos demais elementos.',
  ],
  [
    'Retirar ou recuar o EPS',
    'Só nos locais indicados no projeto. As placas cimentícias continuam no lugar.',
  ],
  ['Posicionar a armadura', 'A armadura entra no espaço aberto entre as duas placas.'],
  ['Concretar', 'As próprias placas cimentícias servem de forma para o concreto.'],
];

export const PILARETES_NO_ESTRUTURAL: readonly Item[] = [
  [
    'Seguir o projeto estrutural',
    'Ele define a quantidade de pilaretes, as dimensões, as armaduras e o concreto, e quais vazios serão usados: todos ou só alguns.',
  ],
  [
    'Posicionar a armadura',
    'Os vazios se alinham de uma fiada para a outra e podem receber as barras de aço.',
  ],
  [
    'Concretar na obra',
    'O concreto preenche os vazios indicados e forma os pilaretes, integrados à parede.',
  ],
];

/** Um texto só quando vale para os dois modelos. */
export const COMPARATIVO: readonly (readonly [
  termo: string,
  vedacao: string,
  estrutural?: string,
])[] = [
  ['Aplicação', VEDACAO.aplicacao, ESTRUTURAL.aplicacao],
  ['Miolo', 'EPS em todo o bloco', 'EPS com vazios já definidos'],
  ['Vazios internos', 'Nenhum', 'A cada 50 cm, aproximadamente'],
  [
    'Onde ficam os pilares',
    'Nos locais que o projeto determinar',
    'Nos vazios do bloco: todos ou só os indicados no projeto',
  ],
  [
    'Como são feitos',
    'O EPS é retirado ou recuado, e o concreto é lançado entre as placas',
    'O concreto é lançado direto nos vazios e forma os pilaretes',
  ],
  ['Placas cimentícias', 'Duas, de microconcreto, com 15 mm cada'],
  [
    'Quem define a estrutura',
    'O projeto estrutural, elaborado por um profissional habilitado para cada edificação',
  ],
];

export const FICHA: readonly Item[] = [
  ['Medida do bloco', '54 × 104 cm'],
  ['Espessuras acabadas', '10, 13, 15 e 20 cm'],
  ['Peso do bloco', '34 a 38 kg, conforme a região e o agregado'],
  [
    'Placas cimentícias',
    'Duas, de 15 mm, em microconcreto com cimento CP-V ARI e aditivo Componente Inova',
  ],
  [
    'Miolo',
    'EPS (isopor) tipo T1F, 100% virgem. Integral no bloco de vedação; com vazios no bloco com função estrutural',
  ],
  ['Consumo', 'Cerca de 1,78 bloco por m² de parede, sem contar perdas e recortes'],
  [
    'Pilares e pilaretes',
    'Quantidade, dimensões, armaduras e concreto conforme o projeto estrutural. Para pilares, a ficha técnica cita a seção mínima de 360 cm² da NBR 6118',
  ],
];

export const INSTALACOES: readonly Item[] = [
  ['Cortar a placa', 'O corte é feito só no traçado da tubulação.'],
  ['Escavar o EPS', 'O miolo é aberto na medida do conduíte ou do cano.'],
  ['Instalar a tubulação', 'Conduítes, caixas e canos ficam embutidos na parede.'],
  ['Fechar com AC-III', 'A argamassa recompõe a face da parede para receber o acabamento.'],
];

export const ACABAMENTOS: readonly Item[] = [
  ['Gesso liso', 'Fita telada de fibra de vidro, de 5 a 10 cm, sobre as juntas'],
  ['Massa e pintura, ou acabamento projetado', 'Rebaixo mínimo de 1 mm nas juntas e fita de 5 cm'],
  [
    'Cerâmica e porcelanato',
    'Dispensam tratamento de junta. A impermeabilização segue o tipo de ambiente',
  ],
  ['Encontro de paredes', 'Vergalhões com argamassa e estribos fechados'],
];

export const TRANSPORTE: readonly Item[] = [
  ['Transporte', 'Por duas pessoas, com carrinho ou com guincho elétrico'],
  ['Armazenamento', 'Em local seco, sobre piso cimentado, longe do solo e da umidade'],
];

export const PASSOS: readonly Item[] = [
  [
    'Marcar o alinhamento',
    'Fixa-se uma ripa de madeira de 10 cm e esticam-se duas linhas de nylon, que guiam a parede.',
  ],
  ['Preparar a base', 'Aplica-se no piso uma camada de argamassa de 4 cm.'],
  [
    'Assentar os blocos',
    'Cada bloco é ajustado com martelo de borracha, com junta de 0,8 a 1,0 cm.',
  ],
  [
    'Travar a parede',
    'Peças de polipropileno ou de madeira seguram o conjunto. Clips e cunhas são opcionais.',
  ],
  [
    'Preencher as juntas verticais',
    'O preenchimento é feito depois que a argamassa de assentamento endurece.',
  ],
  [
    'Subir as próximas fiadas',
    'A partir da segunda fiada, a junta é amarrada: a emenda de uma fiada não coincide com a de baixo.',
  ],
];

export const ARGAMASSAS: readonly Item[] = [
  [
    'Assentamento',
    'AC-I, AC-II, AC-III, estabilizada, “branca” ou traço 1:4 de cimento e areia, com juntas de 8 mm',
  ],
  ['Juntas e embutimentos', 'AC-III'],
];
