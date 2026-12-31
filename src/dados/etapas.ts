import type { ModeloDeBloco } from '@/componentes/blocos/modelos';

/**
 * A explicação do bloco por dentro. `ate` é o ponto da rolagem, de 0 a 1, em que a etapa acaba. `parada` é para onde a
 * tela vai ao clicar no nome dela.
 */
export const ETAPAS: Record<
  ModeloDeBloco['id'],
  readonly { ate: number; parada: number; titulo: string; texto: string }[]
> = {
  vedacao: [
    {
      ate: 0.26,
      parada: 0.2,
      titulo: 'Duas placas por fora',
      texto:
        'Microconcreto de 15 mm de cada lado. É a face pronta da parede, sem chapisco nem reboco.',
    },
    {
      ate: 0.48,
      parada: 0.4,
      titulo: 'EPS inteiro no meio',
      texto: 'O isopor preenche todo o miolo. Deixa o bloco leve e isola o calor.',
    },
    {
      ate: 0.76,
      parada: 0.73,
      titulo: 'Pilar só onde o projeto pede',
      texto: 'O EPS sai naquele ponto e o concreto entra. As próprias placas servem de forma.',
    },
    {
      ate: 1,
      parada: 0.98,
      titulo: 'Fechou, é parede',
      texto: 'Com as juntas tratadas, recebe gesso, massa e pintura ou revestimento.',
    },
  ],
  estrutural: [
    {
      ate: 0.26,
      parada: 0.2,
      titulo: 'Duas placas por fora',
      texto:
        'Microconcreto de 15 mm de cada lado. É a face pronta da parede, sem chapisco nem reboco.',
    },
    {
      ate: 0.48,
      parada: 0.4,
      titulo: 'EPS com vazios',
      texto:
        'O miolo já vem com vazios a cada 50 cm, aproximadamente, alinhados de uma fiada para a outra.',
    },
    {
      ate: 0.76,
      parada: 0.73,
      titulo: 'Pilaretes moldados na obra',
      texto:
        'Aço e concreto entram nos vazios: em todos ou só nos que o projeto estrutural indicar.',
    },
    {
      ate: 1,
      parada: 0.98,
      titulo: 'Parede e estrutura juntas',
      texto: 'Os pilaretes integram a parede ao sistema estrutural da obra.',
    },
  ],
};
