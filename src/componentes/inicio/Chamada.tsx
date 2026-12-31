import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Foto } from '@/componentes/Foto';
import { Button } from '@/componentes/ui/button';
import { obra } from '@/dados/obras';

/** Uma obra de ponta a ponta da tela, com o pedido de orçamento. */
export function Chamada() {
  return (
    <section
      aria-labelledby="titulo-chamada"
      className="sobre-escuro relative isolate flex min-h-[34rem] items-end overflow-hidden bg-inova-noite text-white lg:min-h-[44rem]"
    >
      <Foto obra={obra('holambra-aerea')} sizes="100vw" className="absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-inova-noite via-inova-noite/45 via-45% to-transparent to-80%"
      />
      <div className="moldura flex flex-wrap items-end justify-between gap-x-12 gap-y-7 py-12 lg:py-16">
        <div>
          <h2 id="titulo-chamada" className="titulo max-w-[18ch] text-[2rem] lg:text-6xl">
            Mande a planta e receba o orçamento em 24 horas
          </h2>
          <p className="mt-4 text-lg lg:text-xl">Na foto, uma casa em montagem em Holambra.</p>
        </div>
        <Button asChild size="lg" className="lg:min-h-16 lg:px-9 lg:text-xl">
          <Link to="/orcamento">
            Pedir orçamento
            <ArrowRightIcon className="size-5" aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  );
}
