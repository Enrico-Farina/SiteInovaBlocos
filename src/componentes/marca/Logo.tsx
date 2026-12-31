import { cn } from 'cn';

/** O logotipo da franquia, sem nenhuma alteração. O fundo dele é branco. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/imagens/marca/logo.webp"
      alt="Franquia Inova Blocos, paredes termoacústicas prontas"
      width={444}
      height={537}
      className={cn('w-auto', className)}
    />
  );
}
