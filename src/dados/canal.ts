/**
 * Todas as playlists do canal oficial da Inova Blocos no YouTube, com o título que elas têm lá. A
 * chamada é do site, porque as playlists não têm descrição. A capa é a do primeiro vídeo.
 */
export interface Playlist {
  codigo: string;
  capa: string;
  titulo: string;
  chamada: string;
}

export const PLAYLISTS: readonly (readonly [tema: string, itens: readonly Playlist[]])[] = [
  [
    'Como se faz',
    [
      {
        codigo: 'PLMgkUKnVJ8hQ',
        capa: '3X7XSmL482w',
        titulo: 'Construção no detalhe',
        chamada: 'Da fundação às primeiras fiadas e ao ponto de laje, passo a passo na obra.',
      },
      {
        codigo: 'PLJISAH3c9EBe6vjpUiSeiDARYL20U8qFk',
        capa: '73h-jMRJz8I',
        titulo: 'Dicas de aplicação do Bloco',
        chamada: 'Como montar as paredes, cortar, alinhar e preparar o vão da janela.',
      },
      {
        codigo: 'PLA7wbj_mrKig',
        capa: 'FIJc9PPRm_I',
        titulo: 'Tratamento de juntas',
        chamada: 'O preparo certo da junta para cada tipo de acabamento.',
      },
    ],
  ],
  [
    'Por que escolher',
    [
      {
        codigo: 'PLSu4JY99m5Ps',
        capa: '1kn35ml2_3U',
        titulo: 'Ensaios do SENAI',
        chamada: 'Veja a parede sendo testada: água, calor, impacto, peso e som.',
      },
      {
        codigo: 'PLUIvSwH1gGBM',
        capa: 'jzNBOjGzk3w',
        titulo: 'Inova Blocos X Tradicional',
        chamada: 'A parede pronta ao lado da alvenaria comum.',
      },
      {
        codigo: 'PLdgCNZUUI0MA',
        capa: '-055DlsAoF0',
        titulo: 'Vantagens',
        chamada: 'O que muda na obra quando a parede já chega pronta.',
      },
    ],
  ],
  [
    'Quem já usa',
    [
      {
        codigo: 'PLUdpFdkM2SIc',
        capa: '6WHhWaUTwx0',
        titulo: 'Obras',
        chamada: 'Casas e prédios em construção com os blocos.',
      },
      {
        codigo: 'PLZX2vgdQX4aI',
        capa: '1rzDbO-PA6o',
        titulo: 'Depoimentos clientes & profissionais',
        chamada: 'Quem construiu e quem trabalha com o sistema conta como foi.',
      },
      {
        codigo: 'PLLgc1f2yhDHc',
        capa: 'H3ptw51pQGI',
        titulo: 'Depoimentos de franqueados',
        chamada: 'Os donos das unidades falam da rede.',
      },
      {
        codigo: 'PLFHTXjBBjIEc',
        capa: 'MDbEj7HdKjY',
        titulo: 'Feiras & Exposições',
        chamada: 'A Inova Blocos nos eventos da construção.',
      },
    ],
  ],
];

export const enderecoDaPlaylist = (codigo: string) =>
  `https://www.youtube.com/playlist?list=${codigo}`;
export const capaDoVideo = (codigo: string) => `https://i.ytimg.com/vi/${codigo}/hqdefault.jpg`;
