/**
 * Os nove relatórios de ensaio do SENAI, resumidos a partir dos próprios documentos (emitidos em
 * 07/08/2026, parede de 13 cm). São ensaios de amostra, não uma certificação: não escreva
 * "certificado", nem transforme carga de ensaio em carga de uso. Os de som são indicativos.
 */
export interface Laudo {
  numero: string;
  titulo: string;
  norma: string;
  teste: string;
  resultado: string;
  conclusao: string;
  /** Vídeo curto do canal oficial sobre este ensaio. */
  video: string;
}

const NBR = 'ABNT NBR 15575-4:2025';
const ATENDE = 'Atende ao requisito da norma.';

export const LAUDOS: readonly Laudo[] = [
  {
    numero: '20555-01',
    titulo: 'Calor e choque térmico',
    norma: `${NBR}, item 14.1.1 e Anexo E`,
    teste: 'Dez ciclos: a parede é aquecida a 80 °C e esfriada de repente com água até 20 °C.',
    resultado: 'Nenhuma fissura. Deslocamento máximo de 0,93 mm, para um limite de 10 mm.',
    conclusao: ATENDE,
    video: 'RMU1kVXg-ns',
  },
  {
    numero: '20555-02',
    titulo: 'Chuva e vento',
    norma: `${NBR}, item 10.1 e Anexo C`,
    teste: 'Sete horas de água na parede, com a pressão de vento da região IV.',
    resultado: 'Nenhuma mancha de umidade do lado de dentro.',
    conclusao: ATENDE,
    video: 'bvleFxOoVbI',
  },
  {
    numero: '20555-03',
    titulo: 'Impactos na parede',
    norma: `${NBR}, itens 7.4 e 7.6 e Anexo B; ABNT NBR 11675:2016`,
    teste: 'Batidas de um saco pesado, com até 360 joules, e de esferas de aço, com até 20 joules.',
    resultado: 'Sem ruptura. Deslocamento de até 0,61 mm e marcas de até 1,50 mm.',
    conclusao: ATENDE,
    video: 'YvamJxPXaow',
  },
  {
    numero: '20555-04',
    titulo: 'Portas: fechamento brusco e impacto',
    norma: `${NBR}, item 7.5.1`,
    teste: 'Dez batidas fortes da porta e impactos de 240 joules nos dois sentidos.',
    resultado: 'Parede e batente íntegros. Só o espelho da fechadura se soltou.',
    conclusao: ATENDE,
    video: 'dM68031Hcv4',
  },
  {
    numero: '20555-05',
    titulo: 'Peças suspensas na cozinha, com porcelanato',
    norma: `${NBR}, item 7.3 e Anexo A; ABNT NBR 11678:2016`,
    teste:
      'Mão-francesa presa com parafuso de 7 cm e bucha de 8 mm, com 800 N (cerca de 80 kg) por 24 horas.',
    resultado: 'Sem fissura, ruptura ou arrancamento.',
    conclusao: ATENDE,
    video: 'V6t8nmWznDk',
  },
  {
    numero: '43745-01',
    titulo: 'Peças suspensas na sala',
    norma: `${NBR}, item 7.3 e Anexo A`,
    teste: 'O mesmo ensaio na parede da sala, com 1.000 N (cerca de 100 kg) por 24 horas.',
    resultado: 'Sem fissuras.',
    conclusao: ATENDE,
    video: 'C86qgxiiE0s',
  },
  {
    numero: '20555-06',
    titulo: 'Água em área molhada',
    norma: `${NBR}, item 10.2.1 e Anexo D`,
    teste: 'Água em contato com a parede da cozinha, com porcelanato, por 24 horas.',
    resultado: 'Nada infiltrou: 0,0 cm³, para um limite de 3 cm³.',
    conclusao: ATENDE,
    video: 'Ch3AtJly59s',
  },
  {
    numero: '20555-07',
    titulo: 'Som na fachada',
    norma: 'ABNT NBR ISO 16283-3:2021 e ISO 717-1:2021',
    teste: 'Som de fora para dentro, em um trecho da fachada sem portas nem janelas.',
    resultado: 'Isolação medida de 34,8 dB (D2m,nT,w).',
    conclusao: 'Resultado indicativo: não vale como comprovação da fachada completa.',
    video: 'Zno18aZUCmI',
  },
  {
    numero: '20555-08',
    titulo: 'Som entre quarto e suíte',
    norma: 'ABNT NBR ISO 16283-1:2018 e ISO 717-1:2021',
    teste: 'Som de um cômodo para o outro, dentro da mesma casa.',
    resultado: 'Isolação medida de 32,8 dB (DnT,w).',
    conclusao: 'Resultado informativo, sem comparação com os limites da norma.',
    video: '47f0AjOM8pY',
  },
];
