import type imagens from './imagens.json';

export type NomeIlustracao = keyof typeof imagens;

/** O que cada imagem mostra, para quem usa leitor de tela. */
export const DESCRICAO: Record<NomeIlustracao, string> = {
  vedacao: 'Bloco de vedação: duas placas cimentícias com o miolo todo preenchido por EPS',
  'vedacao-explodido':
    'Bloco de vedação aberto: uma placa cimentícia, uma peça inteira de EPS e outra placa cimentícia',
  'vedacao-parede':
    'Parede de blocos de vedação com a placa da frente cortada: o EPS é contínuo e há um pilar de concreto armado em um ponto definido em projeto',
  estrutural:
    'Bloco com função estrutural: duas placas cimentícias, três trechos de EPS e dois vazios entre eles',
  'estrutural-explodido':
    'Bloco com função estrutural aberto: duas placas cimentícias, três peças de EPS e dois pilaretes de concreto, que ocupam os vazios',
  'estrutural-parede':
    'Parede de blocos com função estrutural com a placa da frente cortada: os vazios se alinham entre as fiadas e recebem pilaretes de concreto armado',
  espessuras:
    'Blocos de 10 e 13 cm com EPS integral e blocos de 15 e 20 cm com vazios internos, lado a lado',
};
