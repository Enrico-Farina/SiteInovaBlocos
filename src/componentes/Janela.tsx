import { cn } from 'cn';
import { XIcon } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

/** Janela por cima da página. Fecha no botão, no Esc ou clicando fora. */
export function Janela({
  aoFechar,
  titulo,
  className,
  children,
}: {
  aoFechar: () => void;
  titulo: string;
  className?: string;
  children: ReactNode;
}) {
  const janela = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = janela.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events
    <dialog
      ref={janela}
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        aoFechar();
      }}
      onClick={(e) => e.target === janela.current && aoFechar()}
      className={cn(
        'm-auto max-h-[94dvh] w-[min(64rem,94vw)] max-w-none overflow-hidden rounded-xl bg-white p-0 backdrop:bg-grafite/80',
        className,
      )}
    >
      <div className="flex max-h-[94dvh] flex-col">
        <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
          <p className="text-lg leading-tight font-bold">{titulo}</p>
          <button
            type="button"
            onClick={aoFechar}
            className="flex h-11 shrink-0 items-center gap-2 rounded-xl px-3 font-semibold hover:bg-concreto"
          >
            <XIcon className="size-5" aria-hidden />
            Fechar
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
}
