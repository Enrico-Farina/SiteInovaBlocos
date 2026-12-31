import { cn } from 'cn';
import type { ElementType, ReactNode } from 'react';
import { useVisivel } from '@/lib/rolagem';

/** Os filhos descem e assentam como blocos quando o grupo entra na tela. */
export function Assentar({
  como: Como = 'div',
  className,
  children,
}: {
  como?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  const [ref, visivel] = useVisivel<HTMLElement>();
  return (
    <Como
      ref={ref}
      data-visivel={visivel === null ? undefined : visivel ? 'sim' : 'nao'}
      className={cn('assentar', className)}
    >
      {children}
    </Como>
  );
}
