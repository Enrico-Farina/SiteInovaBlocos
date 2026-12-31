import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Foto } from '@/componentes/Foto';
import { Janela } from '@/componentes/Janela';
import { Playlists } from '@/componentes/Playlists';
import { Topo } from '@/componentes/Topo';
import { OBRAS, type Obra } from '@/dados/obras';

const FILTROS = ['Todas', 'Casas', 'Prédios e comércio', 'Montagem'] as const;

export default function Obras() {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>('Todas');
  const [aberta, setAberta] = useState<number | null>(null);
  const obras = OBRAS.filter((o) => filtro === 'Todas' || o.tipo === filtro);
  return (
    <>
      <Topo
        titulo="Obras executadas"
        texto="Casas, sobrados, galpões e prédios levantados com Inova Blocos Paredes Prontas."
      />
      <section className="moldura py-16 lg:py-20">
        <div role="group" aria-label="Tipo de obra" className="flex flex-wrap gap-2">
          {FILTROS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}
              className="min-h-11 rounded-full border-2 border-grafite px-4 font-semibold transition-colors hover:bg-concreto aria-pressed:bg-grafite aria-pressed:text-white"
            >
              {f}
            </button>
          ))}
        </div>
        <ul className="mt-8 columns-2 gap-2 lg:columns-3 lg:gap-3">
          {obras.map((o, i) => (
            <li key={o.arquivo} className="mb-2 break-inside-avoid lg:mb-3">
              <button
                type="button"
                onClick={() => setAberta(i)}
                className="group relative block w-full overflow-hidden rounded-sm text-left"
              >
                <Foto
                  obra={o}
                  className="h-auto transition-transform duration-500 group-hover:scale-103"
                />
                <span className="block pt-2 pb-1 text-[0.9375rem] leading-snug font-semibold">
                  {o.legenda}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="videos" className="bg-concreto py-16 lg:py-24">
        <div className="moldura">
          <h2 className="titulo text-[2rem] lg:text-5xl">Obras e depoimentos em vídeo</h2>
          <p className="mt-4 mb-10 max-w-[56ch] text-lg text-secundario">
            O canal oficial mostra a montagem, os ensaios e quem já construiu. As playlists abrem no
            YouTube.
          </p>
          <Playlists />
        </div>
      </section>

      {aberta !== null && (
        <Ampliada
          obras={obras}
          indice={aberta}
          aoMudar={setAberta}
          aoFechar={() => setAberta(null)}
        />
      )}
    </>
  );
}

function Ampliada({
  obras,
  indice,
  aoMudar,
  aoFechar,
}: {
  obras: readonly Obra[];
  indice: number;
  aoMudar: (i: number) => void;
  aoFechar: () => void;
}) {
  const o = obras[indice]!;
  const ir = (passo: number) => aoMudar((indice + passo + obras.length) % obras.length);
  // Na janela inteira: ao abrir, o foco fica no botão de fechar, fora da foto.
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') ir(-1);
      if (e.key === 'ArrowRight') ir(1);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  });
  const SETA =
    'absolute top-1/2 grid size-12 -translate-y-1/2 place-content-center rounded-full bg-obra hover:bg-white';
  return (
    <Janela aoFechar={aoFechar} titulo={o.legenda} className="w-[min(80rem,96vw)]">
      <div className="sobre-escuro relative bg-grafite">
        <img
          src={`/imagens/obras/${o.arquivo}.webp`}
          alt={o.legenda}
          width={o.largura}
          height={o.altura}
          className="mx-auto h-[min(76dvh,48rem)] w-full object-contain"
        />
        <button
          type="button"
          onClick={() => ir(-1)}
          aria-label="Foto anterior"
          className={`${SETA} left-3`}
        >
          <ChevronLeftIcon className="size-6" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => ir(1)}
          aria-label="Próxima foto"
          className={`${SETA} right-3`}
        >
          <ChevronRightIcon className="size-6" aria-hidden />
        </button>
      </div>
    </Janela>
  );
}
