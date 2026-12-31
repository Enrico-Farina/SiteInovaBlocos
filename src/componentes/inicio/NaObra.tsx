import { ArrowRightIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { FotosRodando } from '@/componentes/FotosRodando';
import { Button } from '@/componentes/ui/button';
import { OBRAS, TIPOS, obra, type Tipo } from '@/dados/obras';
import { useMovimentoReduzido } from '@/lib/preferencias';

const QUADROS: readonly { tipo: Tipo; texto: string; fotos: readonly string[] }[] = [
  {
    tipo: 'Casas',
    texto: 'Térreas e sobrados',
    fotos: ['sobrado-em-blocos', 'casa-textura', 'ponta-grossa-frente', 'casa-terrea-alto'],
  },
  {
    tipo: 'Galpões e comércio',
    texto: 'Lojas, barracões e salas',
    fotos: ['galpao-itatiba-dentro', 'galpao-itatiba-rua', 'galpao-entardecer', 'galpao-metalico'],
  },
  {
    tipo: 'Kitnets e prédios',
    texto: 'Muitas unidades, a mesma parede',
    fotos: ['kitnets-aerea', 'predio-aereo', 'kitnets-corredor', 'kitnets-frente'],
  },
  {
    tipo: 'Obra pronta',
    texto: 'Com o acabamento feito',
    fotos: [
      'alphaville-estar',
      'galpao-itatiba-fachada',
      'alphaville-jantar',
      'alphaville-banheiro',
    ],
  },
];

/** Os tipos de obra, com as fotos se revezando. Cada quadro abre a página Obras já filtrada. */
export function NaObra() {
  const calmo = useMovimentoReduzido();
  const [pausado, setPausado] = useState(false);
  const Icone = pausado ? PlayIcon : PauseIcon;
  return (
    <section id="obras" className="bg-white pb-20 lg:pb-28">
      <div className="moldura">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="titulo max-w-[16ch] text-[2rem] lg:text-5xl">
            Da casa térrea ao galpão, a mesma parede
          </h2>
          <Button asChild variant="contorno">
            <Link to="/obras">
              Ver as {OBRAS.length} fotos
              <ArrowRightIcon className="size-5" aria-hidden />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:gap-4">
          {QUADROS.map(({ tipo, texto, fotos }, i) => (
            <li key={tipo}>
              <Link
                to={`/obras?tipo=${TIPOS.find((t) => t.nome === tipo)!.endereco}`}
                className="sobre-escuro group relative block aspect-4/3 overflow-hidden rounded-2xl text-white lg:aspect-[16/10]"
              >
                <FotosRodando
                  fotos={fotos.map(obra)}
                  parado={calmo || pausado}
                  atraso={i * 800}
                  className="size-full"
                />
                <span className="absolute inset-0 bg-linear-to-t from-inova-noite/90 to-transparent to-55%" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7">
                  <span>
                    <span className="titulo block text-2xl lg:text-[2rem]">{tipo}</span>
                    <span className="mt-1 block lg:text-lg">{texto}</span>
                  </span>
                  <span className="grid size-12 shrink-0 place-content-center rounded-full bg-obra text-grafite transition-colors group-hover:bg-white">
                    <ArrowRightIcon className="size-5" aria-hidden />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {!calmo && (
          <button
            type="button"
            onClick={() => setPausado((p) => !p)}
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] underline underline-offset-4"
          >
            <Icone className="size-4" aria-hidden />
            {pausado ? 'Voltar a passar as fotos' : 'Pausar as fotos'}
          </button>
        )}
      </div>
    </section>
  );
}
