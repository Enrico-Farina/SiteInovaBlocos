import { cn } from 'cn';
import { ChevronDownIcon, ExternalLinkIcon, PlayIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Janela } from '@/componentes/Janela';
import { Button } from '@/componentes/ui/button';
import { capaDoVideo } from '@/dados/canal';
import { LAUDOS_COMPLETOS } from '@/dados/empresa';
import { LAUDOS } from '@/dados/ensaios';

interface Filme {
  titulo: string;
  /** O primeiro toca; os outros vêm em seguida. */
  codigos: readonly string[];
  deitado?: boolean;
}

const COMPLETO: Filme = {
  titulo: 'O dia dos ensaios no SENAI',
  codigos: ['1kn35ml2_3U', 'TNvH7iX2skk'],
  deitado: true,
};

/** O que foi testado, com que norma, o resultado e o vídeo. */
export function Laudos() {
  const [filme, setFilme] = useState<Filme | null>(null);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-[1.45fr_1fr]">
        <button
          type="button"
          onClick={() => setFilme(COMPLETO)}
          className="group flex flex-col overflow-hidden rounded-xl bg-grafite text-left text-white"
        >
          <span className="relative block aspect-video w-full grow">
            <img
              src={capaDoVideo(COMPLETO.codigos[0]!)}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-content-center rounded-full bg-obra text-grafite transition-transform group-hover:scale-110">
              <PlayIcon className="size-7 fill-current" aria-hidden />
            </span>
          </span>
          <span className="px-5 py-4">
            <span className="block text-xl font-bold">{COMPLETO.titulo}</span>
            <span className="text-white/90">Vídeo completo, de 18 minutos</span>
          </span>
        </button>
        <div className="sobre-escuro flex flex-col justify-between gap-6 rounded-xl bg-inova-escuro p-6 text-white">
          <div>
            <p className="titulo text-2xl">9 ensaios, 9 vídeos curtos</p>
            <p className="mt-2 text-white/90">
              Assista em sequência ou abra na lista o que interessa. Os relatórios completos estão
              na pasta da Inova Blocos.
            </p>
          </div>
          <div className="grid gap-3">
            <Button
              onClick={() =>
                setFilme({
                  titulo: 'Os nove ensaios, em sequência',
                  codigos: LAUDOS.map((l) => l.video),
                })
              }
            >
              <PlayIcon className="size-5" aria-hidden />
              Assistir aos 9
            </Button>
            <Button
              asChild
              variant="contorno"
              className="border-white text-white hover:bg-white/10"
            >
              <a href={LAUDOS_COMPLETOS} target="_blank" rel="noopener noreferrer">
                <ExternalLinkIcon className="size-5" aria-hidden />
                Abrir os relatórios
              </a>
            </Button>
          </div>
        </div>
      </div>

      <ul className="mt-8 divide-y divide-concreto-medio border-y-2 border-grafite">
        {LAUDOS.map((l) => (
          <li key={l.numero}>
            <details className="group/ensaio">
              <summary className="flex items-center justify-between gap-4 py-4">
                <span>
                  <span className="block text-lg leading-snug font-bold">{l.titulo}</span>
                  <span className="block text-[0.9375rem] text-secundario">{l.norma}</span>
                </span>
                <ChevronDownIcon
                  className="size-6 shrink-0 transition-transform group-open/ensaio:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="grid gap-5 pb-6 sm:grid-cols-[1fr_auto]">
                <dl className="grid max-w-[60ch] gap-3">
                  <Linha nome="Como foi">{l.teste}</Linha>
                  <Linha nome="Resultado">{l.resultado}</Linha>
                  <Linha nome="Conclusão">
                    <strong className="text-grafite">{l.conclusao}</strong>
                  </Linha>
                  <Linha nome="Relatório">nº {l.numero}, SENAI/PR</Linha>
                </dl>
                <Button
                  size="sm"
                  variant="escuro"
                  className="self-start"
                  onClick={() => setFilme({ titulo: l.titulo, codigos: [l.video] })}
                >
                  <PlayIcon className="size-4" aria-hidden />
                  Assistir ao ensaio
                </Button>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[72ch] text-[0.9375rem] text-secundario">
        Relatórios de ensaio do Instituto SENAI de Tecnologia em Construção Civil, de Ponta
        Grossa/PR, emitidos em 07/08/2026, sobre a parede de 13 cm de uma casa pronta. Cada
        resultado vale só para a amostra ensaiada. As cargas são de ensaio e não indicam quanto peso
        pendurar no dia a dia.
      </p>

      {filme && (
        <Janela
          aoFechar={() => setFilme(null)}
          titulo={filme.titulo}
          className={filme.deitado ? undefined : 'w-[min(30rem,94vw)]'}
        >
          <Tocador filme={filme} />
        </Janela>
      )}
    </>
  );
}

function Tocador({ filme: { titulo, codigos, deitado } }: { filme: Filme }) {
  const [primeiro, ...seguintes] = codigos;
  const opcoes = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    playsinline: '1',
    ...(seguintes.length ? { playlist: seguintes.join(',') } : {}),
  });
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${primeiro}?${opcoes}`}
      title={titulo}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className={cn(
        'mx-auto block bg-grafite',
        deitado ? 'aspect-video w-full' : 'aspect-9/16 h-[min(46rem,82dvh)] max-w-full',
      )}
    />
  );
}

const Linha = ({ nome, children }: { nome: string; children: ReactNode }) => (
  <div className="grid gap-x-4 sm:grid-cols-[6.5rem_1fr]">
    <dt className="font-semibold">{nome}</dt>
    <dd className="text-secundario">{children}</dd>
  </div>
);
