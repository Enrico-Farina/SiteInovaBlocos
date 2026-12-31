import { cn } from 'cn';
import type { ReactNode } from 'react';

/** A abertura das páginas internas. */
export function Topo({
  titulo,
  texto,
  className,
  children,
}: {
  titulo: string;
  texto?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('encaixe z-10 bg-inova', className)}>
      <div className="moldura py-14 lg:py-20">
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
