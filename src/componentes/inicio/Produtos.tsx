import { DownloadIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Ilustracao } from '@/componentes/blocos/Ilustracao';
import { MODELOS } from '@/componentes/blocos/modelos';
import { Button } from '@/componentes/ui/button';
import { FICHA_TECNICA } from '@/dados/empresa';

export function Produtos() {
  return (
    <section id="produtos" className="bg-concreto py-20 lg:py-28">
      <div className="moldura">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="titulo text-[2rem] lg:text-5xl">Dois blocos, um sistema</h2>
            <p className="mt-4 max-w-[52ch] text-lg text-secundario">
              Os dois têm 104 × 54 cm e vêm em 10, 13, 15 ou 20 cm de espessura. O projeto da sua
              obra diz qual usar.
            </p>
          </div>
          <Button asChild variant="contorno">
            <a href={FICHA_TECNICA} download>
              <DownloadIcon className="size-5" aria-hidden />
              Baixar a ficha técnica
            </a>
          </Button>
        </div>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2">
          {MODELOS.map((m) => (
            <li key={m.id} className="flex flex-col rounded-xl bg-white p-6 lg:p-9">
              <Ilustracao nome={`${m.id}-parede`} />
              <h3 className="titulo mt-6 text-2xl lg:text-3xl">{m.nome}</h3>
              <p className="mt-3 grow text-lg">{m.conceito}</p>
              <Link
                to={`/sistema#${m.id}`}
                className="mt-5 w-fit py-1 font-semibold underline underline-offset-4"
              >
                Como funciona o {m.nome.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
