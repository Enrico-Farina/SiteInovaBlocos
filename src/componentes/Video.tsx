import { cn } from 'cn';
import { PlayIcon } from 'lucide-react';
import { useState } from 'react';

/** Só a capa carrega com a página. O vídeo é baixado quando a pessoa pede para assistir. */
export function Video({
  nome,
  titulo,
  duracao,
  className,
}: {
  nome: string;
  titulo: string;
  duracao: string;
  className?: string;
}) {
  const [tocando, setTocando] = useState(false);
  return (
    <div className={cn('relative overflow-hidden rounded-sm bg-grafite', className)}>
      {tocando ? (
        <video
          src={`/videos/${nome}.mp4`}
          poster={`/videos/${nome}.webp`}
          controls
          autoPlay
          muted
          playsInline
          aria-label={titulo}
          className="absolute inset-0 size-full object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => setTocando(true)}
          className="sobre-escuro group absolute inset-0 flex items-end text-left text-white focus-visible:-outline-offset-4"
        >
          <img
            src={`/videos/${nome}.webp`}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-103"
          />
          <span className="absolute inset-0 bg-linear-to-t from-grafite/85 to-transparent to-55%" />
          <span className="relative flex items-center gap-3 p-4 lg:p-5">
            <span className="grid size-12 shrink-0 place-content-center rounded-full bg-obra text-grafite">
              <PlayIcon className="size-5 fill-current" aria-hidden />
            </span>
            <span className="leading-tight font-bold">
              {titulo}
              <span className="block text-sm font-normal">Assistir, {duracao}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
