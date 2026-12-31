import { MARCA } from './dados/empresa';
import { ESTADOS, UNIDADES } from './dados/unidades';

export interface Pagina {
  caminho: string;
  titulo: string;
  descricao: string;
}

/** Título e descrição de cada página. O build gera um HTML pronto para cada linha daqui. */
export const PAGINAS: readonly Pagina[] = [
  {
    caminho: '/',
    titulo: `${MARCA} | Paredes termoacústicas prontas`,
    descricao:
      'Paredes prontas de microconcreto com EPS no miolo. Veja as obras em foto e vídeo, os ensaios do SENAI e a unidade mais próxima.',
  },
  {
    caminho: '/sistema',
    titulo: `Sistema IBPP | ${MARCA}`,
    descricao:
      'Como são feitos os blocos de vedação e com função estrutural, ficha técnica, laudos do SENAI e o passo a passo da montagem.',
  },
  {
    caminho: '/obras',
    titulo: `Obras executadas | ${MARCA}`,
    descricao:
      'Fotos e vídeos de casas, galpões, kitnets e prédios com paredes prontas, da fundação à obra acabada.',
  },
  {
    caminho: '/onde-encontrar',
    titulo: `Onde encontrar | ${MARCA}`,
    descricao: `Mapa com as ${UNIDADES.length} unidades da rede Inova Blocos e o contato de cada região.`,
  },
  {
    caminho: '/seja-franqueado',
    titulo: `Seja um franqueado | ${MARCA}`,
    descricao: 'Leve a Inova Blocos para a sua região, com treinamento e suporte da franqueadora.',
  },
  {
    caminho: '/orcamento',
    titulo: `Orçamento em 24 horas | ${MARCA}`,
    descricao: 'Peça o orçamento das paredes prontas para a sua obra e receba em até 24 horas.',
  },
  {
    caminho: '/area-franqueado',
    titulo: `Área do franqueado | ${MARCA}`,
    descricao: 'Materiais técnicos e suporte para os franqueados da rede Inova Blocos.',
  },
  ...UNIDADES.map((u) => ({
    caminho: `/franquias/${u.slug}`,
    titulo: `Unidade ${u.cidade} | ${MARCA}`,
    descricao: `Paredes prontas em ${u.cidade}, ${ESTADOS[u.uf]}. Fale com a unidade Inova Blocos da região.`,
  })),
];

/** Endereços do site antigo que mudaram. Os outros `.html` continuam abrindo a mesma página. */
export const MUDARAM: Readonly<Record<string, string>> = {
  '/depoimentos': '/obras#videos',
  '/franquias/santo-andre': '/onde-encontrar',
};

export const tituloDe = (caminho: string) =>
  PAGINAS.find((p) => p.caminho === caminho)?.titulo ?? `Página não encontrada | ${MARCA}`;

/** `/orcamento.html` e `/orcamento/` são a mesma página que `/orcamento`. */
export const normalizar = (caminho: string) =>
  caminho
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '')
    .replace(/(.)\/+$/, '$1');
