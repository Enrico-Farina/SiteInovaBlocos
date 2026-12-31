import { cn } from 'cn';
import { useEffect, useRef, useState } from 'react';
import { useWebGL } from '@/lib/preferencias';
import type { Controle } from './palco';

type Palco = typeof import('./palco');

/**
 * Uma cena em 3D sobre a seção, que precisa ser `relative`. Sem placa de vídeo compatível, fica a
 * imagem parada. `criar` precisa ser estável: quando muda, a cena é refeita.
 */
export function Cena({
  criar,
  imagem,
  descricao,
  className,
}: {
  criar: (palco: Palco, tela: HTMLCanvasElement, regiao: HTMLElement) => Controle;
  /** Aparece no lugar do 3D quando ele não abre. */
  imagem: string;
  descricao: string;
  /** Posição e tamanho da área que a peça ocupa. */
  className?: string;
}) {
  const webgl = useWebGL();
  const [falhou, setFalhou] = useState(false);
  const tela = useRef<HTMLCanvasElement>(null);
  const regiao = useRef<HTMLDivElement>(null);
  const ativa = webgl && !falhou;

  useEffect(() => {
    if (!ativa) return;
    let controle: Controle | undefined;
    let encerrado = false;
    let visivel = false;
    // Só baixa e monta o 3D perto da hora de aparecer.
    const observador = new IntersectionObserver(
      ([e]) => {
        visivel = e!.isIntersecting;
        if (controle) controle.aVista(visivel);
        else if (visivel) {
          import('./palco')
            .then((palco) => {
              if (encerrado || controle) return;
              controle = criar(palco, tela.current!, regiao.current!);
              controle.aVista(visivel);
            })
            .catch(() => setFalhou(true));
        }
      },
      { rootMargin: '30% 0px' },
    );
    observador.observe(regiao.current!);
    return () => {
      encerrado = true;
      observador.disconnect();
      controle?.encerrar();
    };
  }, [ativa, criar]);

  return (
    <>
      {ativa && (
        <canvas
          ref={tela}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 size-full"
        />
      )}
      <div ref={regiao} role="img" aria-label={descricao} className={cn('relative', className)}>
        {!ativa && (
          <img
            src={imagem}
            alt=""
            className="aparecer-tarde absolute inset-0 size-full object-contain"
          />
        )}
      </div>
    </>
  );
}
