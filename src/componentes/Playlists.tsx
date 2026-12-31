import { PlayIcon } from 'lucide-react';
import { PLAYLISTS, capaDoVideo, enderecoDaPlaylist } from '@/dados/canal';

/** As playlists do canal oficial, por tema. Cada uma abre no YouTube, em outra aba. */
export function Playlists() {
  return (
    <div className="grid gap-12">
      {PLAYLISTS.map(([tema, itens]) => (
        <div key={tema}>
          <h3 className="titulo mb-5 text-2xl">{tema}</h3>
          <ul className="grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {itens.map((p) => (
              <li key={p.codigo}>
                <a
                  href={enderecoDaPlaylist(p.codigo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-3"
                >
                  <span className="relative block aspect-video overflow-hidden rounded-xl bg-grafite">
                    <img
                      src={capaDoVideo(p.capa)}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 grid size-10 place-content-center rounded-full bg-obra">
                      <PlayIcon className="size-4 fill-current" aria-hidden />
                    </span>
                  </span>
                  <span>
                    <span className="block text-lg leading-snug font-bold group-hover:underline">
                      {p.titulo}
                    </span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-secundario">
                      {p.chamada}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
