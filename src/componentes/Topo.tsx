import { cn } from 'cn';
import type { ReactNode } from 'react';

/** A abertura das páginas internas. */
export function Topo({
  titulo,
  texto,
  foto,
  className,
  children,
}: {
  titulo: string;
  texto?: ReactNode;
  /** Uma foto de `public/imagens/obras/` ao fundo, no lugar do verde. */
  foto?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        foto
          ? 'sobre-escuro relative isolate overflow-hidden bg-inova-noite text-white'
          : 'encaixe z-10 bg-inova',
        className,
      )}
    >
      {foto && (
        <>
          <img
            src={`/imagens/obras/${foto}.webp`}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-inova-noite/95 to-inova-noite/35 lg:bg-linear-to-r"
          />
        </>
      )}
      <div className={cn('moldura py-14 lg:py-20', foto && 'pt-40 lg:py-32')}>
        <h1 className="titulo max-w-[18ch] text-[2.5rem] lg:text-6xl">{titulo}</h1>
        {texto && (
          <p className="mt-5 max-w-[52ch] text-xl leading-snug font-medium lg:text-[1.375rem]">
            {texto}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
