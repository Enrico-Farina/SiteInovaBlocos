/**
 * Os dois modelos de bloco Inova Blocos.
 *
 * São duas configurações da mesma tecnologia: nenhuma substitui a outra. Pilares, armaduras
 * e concreto dependem sempre do projeto estrutural e não podem aparecer como obrigatórios.
 */
export interface ModeloDeBloco {
  id: 'vedacao' | 'estrutural';
  numero: 1 | 2;
  nome: string;
  /** Uma frase, para espaços pequenos. */
  resumo: string;
  /** O conceito principal, para apresentar o modelo. */
  conceito: string;
  miolo: string;
  pilares: string;
  aplicacao: string;
}

export const VEDACAO: ModeloDeBloco = {
  id: 'vedacao',
  numero: 1,
  nome: 'Bloco de vedação',
  resumo:
    'EPS integral no miolo. Fecha os vãos e aceita pilares nos pontos que o projeto determinar.',
  conceito:
    'Parede pronta para fechar os vãos. Quando o projeto pede pilares dentro da parede, as próprias placas cimentícias servem de forma para a concretagem.',
  miolo: 'EPS integral, sem vazios.',
  pilares:
    'O EPS é retirado ou recuado só nos locais do projeto, e o pilar é concretado entre as placas.',
  aplicacao: 'Fechamento e vedação dos vãos das paredes.',
};

export const ESTRUTURAL: ModeloDeBloco = {
  id: 'estrutural',
  numero: 2,
  nome: 'Bloco com função estrutural',
  resumo: 'Vazios internos para pilaretes de concreto armado moldados na obra, conforme o projeto.',
  conceito:
    'Parede pronta preparada para receber pilaretes de concreto armado moldados na obra. Eles integram a parede ao sistema estrutural, conforme o projeto.',
  miolo: 'EPS com vazios já definidos, a cada 50 cm, aproximadamente.',
  pilares: 'Os pilaretes são moldados nos vazios: em todos ou só nos que o projeto indicar.',
  aplicacao: 'Paredes que participam da estrutura, conforme o dimensionamento.',
};

export const MODELOS = [VEDACAO, ESTRUTURAL] as const;
