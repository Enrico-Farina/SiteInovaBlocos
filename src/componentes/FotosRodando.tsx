import { cn } from 'cn';
import { useEffect, useRef, useState } from 'react';
import type { Obra } from '@/dados/obras';
import { Foto } from './Foto';

const TROCA = 3200;

/** Fotos que se revezam no mesmo quadro. Só andam à vista e com a próxima já carregada. */
export function FotosRodando({
  fotos,
  parado,
  atraso = 0,
  className,
}: {
  fotos: readonly Obra[];
  parado: boolean;
  /** Em milissegundos, para os quadros vizinhos não trocarem todos juntos. */
  atraso?: number;
  className?: string;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [aVista, setAVista] = useState(false);
  const [prontas, setProntas] = useState<ReadonlySet<number>>(new Set());
  const proxima = (atual + 1) % fotos.length;
  const andando = aVista && !parado && prontas.has(proxima);

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setAVista(e!.isIntersecting));
    observador.observe(caixa.current!);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!andando) return;
    const espera = setTimeout(() => setAtual(proxima), TROCA + (atual === 0 ? atraso : 0));
    return () => clearTimeout(espera);
  }, [andando, atual, proxima, atraso]);

  return (
    <div ref={caixa} className={cn('relative overflow-hidden bg-grafite', className)}>
      {fotos.map((f, i) =>
        i === 0 || prontas.has(i) || (aVista && i === proxima) ? (
          <Foto
            key={f.arquivo}
            obra={f}
            onLoad={() => setProntas((s) => (s.has(i) ? s : new Set(s).add(i)))}
            aria-hidden={i !== atual}
            className={cn(
              'absolute inset-0 transition-opacity duration-700',
              i !== atual && 'opacity-0',
            )}
          />
        ) : null,
      )}
    </div>
  );
}
