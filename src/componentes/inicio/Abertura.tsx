import { ArrowRightIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/componentes/ui/button';
import { useMovimentoReduzido } from '@/lib/preferencias';

/** A entrada do site: as obras vistas do drone tomam a tela inteira, sem som e sem parar. */
export function Abertura() {
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const parado = useMovimentoReduzido();

  useEffect(() => {
    const v = video.current!;
    if (parado) v.pause();
    // O vídeo pode ter começado antes de a página ficar pronta, então o botão se acerta aqui. Se o
    // navegador barrar o vídeo automático, fica a capa, com o botão de tocar.
    else
      void v
        .play()
        .then(() => setTocando(true))
        .catch(() => undefined);
  }, [parado]);

  const alternar = () => {
    const v = video.current!;
    if (v.paused) void v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <section
      id="inicio"
      className="sobre-escuro relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-inova-noite text-white"
    >
      <picture>
        <source srcSet="/videos/abertura-hd.webp" media="(min-width: 48rem)" />
        <img
          src="/videos/abertura.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-30 size-full object-cover"
        />
      </picture>
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        aria-label="Imagens de drone de obras com as paredes prontas sendo montadas"
        className="absolute inset-0 -z-20 size-full object-cover"
      >
        <source src="/videos/abertura-hd.mp4" type="video/mp4" media="(min-width: 48rem)" />
        <source src="/videos/abertura.mp4" type="video/mp4" />
      </video>
      {/* Escurece só onde há texto, para as paredes continuarem à vista. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-inova-noite from-5% via-inova-noite/60 via-45% to-transparent to-80% lg:via-inova-noite/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-inova-noite/85 via-inova-noite/40 via-45% to-transparent to-75% max-lg:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-inova-noite/75 to-transparent"
      />

      <div className="moldura pt-52 pb-10 lg:pb-20">
        <h1 className="titulo max-w-[12ch] text-[2.75rem] sm:text-6xl lg:text-[clamp(3.75rem,5.8vw,6.25rem)]">
          A parede já chega pronta
        </h1>
        <p className="mt-5 max-w-[36ch] text-xl leading-snug font-medium lg:mt-7 lg:text-[1.625rem]">
          Blocos grandes de microconcreto com EPS no miolo. É só assentar, tratar as juntas e
          pintar.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="max-sm:w-full lg:min-h-16 lg:px-9 lg:text-xl">
            <Link to="/orcamento">
              Orçamento em 24 horas
              <ArrowRightIcon className="size-5" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="claro" size="lg" className="lg:min-h-16 lg:px-9 lg:text-xl">
            <Link to="/obras">Ver as obras</Link>
          </Button>
          <button
            type="button"
            onClick={alternar}
            aria-label={tocando ? 'Pausar o vídeo' : 'Tocar o vídeo'}
            className="grid size-14 place-content-center rounded-full bg-black/40 transition-colors hover:bg-black/70 lg:size-16"
          >
            {tocando ? (
              <PauseIcon className="size-5" aria-hidden />
            ) : (
              <PlayIcon className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
