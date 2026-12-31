/** Fotos reais, em `public/imagens/obras/`: `nome.webp` ampliada e `nome-p.webp` na grade. */
export interface Obra {
  arquivo: string;
  legenda: string;
  tipo: 'Casas' | 'Prédios e comércio' | 'Montagem';
  largura: number;
  altura: number;
}

const o = (
  arquivo: string,
  legenda: string,
  tipo: Obra['tipo'],
  largura: number,
  altura: number,
): Obra => ({ arquivo, legenda, tipo, largura, altura });

export const OBRAS: readonly Obra[] = [
  o('predio', 'Prédio de quatro pavimentos', 'Prédios e comércio', 1599, 899),
  o('sobrado-de-esquina', 'Dois pavimentos com beiral metálico', 'Prédios e comércio', 1200, 1600),
  o('casa-platibanda', 'Construção térrea com platibanda', 'Casas', 890, 890),
  o('montagem-aerea', 'Paredes em montagem, vistas do alto', 'Montagem', 1332, 684),
  o('sobrado-na-rua', 'Sobrado com sacada', 'Casas', 912, 530),
  o('ponto-comercial', 'Ponto comercial em construção', 'Prédios e comércio', 1190, 877),
  o('antes-e-depois', 'A mesma casa, das paredes ao telhado', 'Casas', 770, 889),
  o('alinhamento', 'Blocos alinhados antes do travamento', 'Montagem', 946, 946),
  o('sobrado-fundos', 'Sobrado visto dos fundos', 'Casas', 1200, 1600),
  o('arcos', 'Fachada com arcos', 'Casas', 1110, 550),
  o('predio-lateral', 'O mesmo prédio, visto do chão', 'Prédios e comércio', 900, 1600),
  o('parede-por-dentro', 'Parede por dentro, antes do acabamento', 'Montagem', 900, 1600),
  o('galpao-por-dentro', 'Galpão por dentro', 'Prédios e comércio', 1600, 854),
  o('entrega', 'Blocos entregues na laje, prontos para montar', 'Montagem', 1201, 1015),
  o('galpao-industrial', 'Galpão com abertura contínua', 'Prédios e comércio', 880, 813),
  o('quina', 'Encontro de paredes na quina', 'Montagem', 770, 770),
  o('casa-aerea', 'Casa térrea vista do alto', 'Casas', 576, 576),
];
