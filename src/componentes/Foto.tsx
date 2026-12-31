import { cn } from 'cn';
import type { ComponentProps } from 'react';
import type { Obra } from '@/dados/obras';

export function Foto({
  obra: o,
  className,
  ...resto
}: { obra: Obra } & Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'alt'>) {
  const pequena = Math.min(720, o.largura);
  return (
    <img
      src={`/imagens/obras/${o.arquivo}-p.webp`}
      srcSet={`/imagens/obras/${o.arquivo}-p.webp ${pequena}w${o.largura > 720 ? `, /imagens/obras/${o.arquivo}.webp ${o.largura}w` : ''}`}
      sizes="(min-width: 64rem) 40vw, 50vw"
      alt={o.legenda}
      width={o.largura}
      height={o.altura}
      loading="lazy"
      decoding="async"
      className={cn('size-full object-cover', className)}
      {...resto}
    />
  );
}
