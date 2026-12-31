import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Assentar } from '@/componentes/Assentar';
import { Foto } from '@/componentes/Foto';
import { Video } from '@/componentes/Video';
import { Button } from '@/componentes/ui/button';
import { OBRAS } from '@/dados/obras';

const ESCOLHIDAS = ['sobrado-de-esquina', 'ponto-comercial', 'casa-platibanda', 'predio'] as const;
const LUGARES = ['lg:row-span-2', 'lg:col-span-2', '', ''];

export function NaObra() {
  return (
    <section id="obras" className="bg-white pt-20 lg:pt-28">
      <div className="moldura">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="titulo max-w-[16ch] text-[2rem] lg:text-5xl">
            De casa térrea a prédio de quatro pavimentos
          </h2>
          <Button asChild variant="contorno">
            <Link to="/obras">
              Ver todas as obras
              <ArrowRightIcon className="size-5" aria-hidden />
            </Link>
          </Button>
        </div>
        <Assentar
          como="ul"
          className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3 [&>li]:aspect-[4/3] [&>li:first-child]:lg:aspect-auto"
        >
          {ESCOLHIDAS.map((nome, i) => (
            <li
              key={nome}
              className={`overflow-hidden rounded-sm ${LUGARES[i]} ${i === 1 ? 'lg:aspect-auto!' : ''}`}
            >
              <Foto obra={OBRAS.find((o) => o.arquivo === nome)!} />
            </li>
          ))}
        </Assentar>
        <div className="mt-3 grid gap-3 lg:grid-cols-[2.2fr_1fr_1fr]">
          <Video
            nome="obra"
            titulo="Obra em montagem"
            duracao="2 min"
            className="aspect-video lg:aspect-auto"
          />
          <Video
            nome="predio"
            titulo="Prédio com paredes prontas"
            duracao="32 s"
            className="aspect-9/16 max-lg:max-h-[32rem]"
          />
          <Video
            nome="parede"
            titulo="Paredes de pé no galpão"
            duracao="8 s"
            className="aspect-9/16 max-lg:max-h-[32rem]"
          />
        </div>
      </div>
    </section>
  );
}
