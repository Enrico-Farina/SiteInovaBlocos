import { cn } from 'cn';
import { Link } from 'react-router';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Button } from '@/componentes/ui/button';
import { linkWhatsapp } from '@/dados/empresa';
import { ESTADOS, type Unidade } from '@/dados/unidades';

export const conversaCom = (u: Unidade) =>
  linkWhatsapp(
    `Olá! Encontrei a unidade de ${u.cidade} no site da Inova Blocos e quero saber mais.`,
    u.whatsapp,
  );

export function CartaoDaUnidade({
  unidade: u,
  km,
  destaque,
}: {
  unidade: Unidade;
  km?: number | null;
  destaque?: boolean;
}) {
  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-lg border-2 p-5 transition-colors',
        destaque ? 'border-grafite bg-inova-fundo' : 'border-concreto bg-white',
      )}
    >
      <h3 className="text-xl leading-tight font-bold">
        <Link to={`/franquias/${u.slug}`} className="hover:underline">
          {u.cidade}
        </Link>
      </h3>
      <p className="text-secundario">
        {ESTADOS[u.uf]}
        {km != null && <span className="numeros">, a {Math.round(km)} km</span>}
      </p>
      <p className="mt-3 grow">
        {u.responsavel ?? 'Atendimento pela franqueadora'}
        {u.telefone && (
          <a
            href={`tel:+55${u.telefone.replace(/\D/g, '')}`}
            className="numeros block w-fit underline-offset-4 hover:underline"
          >
            {u.telefone}
          </a>
        )}
      </p>
      <Button asChild size="sm" variant="contorno" className="mt-4 self-start">
        <a
          href={conversaCom(u)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Falar com ${u.cidade} no WhatsApp`}
        >
          <IconeWhatsapp className="size-5" />
          WhatsApp
        </a>
      </Button>
    </article>
  );
}
