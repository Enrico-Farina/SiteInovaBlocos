import { cn } from 'cn';
import { MapPinIcon } from 'lucide-react';
import { ESTADOS, UNIDADES, type Uf, type Unidade } from '@/dados/unidades';
import { LADO_DO_MAPA, LUGARES, noMapa } from '@/lib/mapa-do-brasil';

const LADO = LADO_DO_MAPA + 14;
const TONS = ['fill-inova-escuro', 'fill-inova', 'fill-[#4d8d75]'] as const;

const PONTOS = UNIDADES.flatMap((u) => {
  if (!u.ponto) return [];
  const [x, y] = noMapa(ESTADOS[u.uf], ...u.ponto);
  return [{ u, left: ((x + 6) / LADO) * 100, top: ((y + 8) / LADO) * 100 }];
}).sort((a, b) => a.top - b.top);

/**
 * O mapa da rede. Com `aoEscolher`, os alfinetes viram botões para o mouse e o toque; quem usa
 * teclado ou leitor de tela tem as mesmas unidades na lista ao lado.
 */
export function Mapa({
  uf,
  escolhida,
  aoEscolher,
  className,
}: {
  /** Destaca um estado e apaga os outros. */
  uf?: Uf | '';
  escolhida?: string | null;
  aoEscolher?: (u: Unidade) => void;
  className?: string;
}) {
  const alvo = PONTOS.find((p) => p.u.slug === escolhida);
  return (
    <div aria-hidden className={cn('relative aspect-square', className)}>
      <svg viewBox={`-6 -8 ${LADO} ${LADO}`} className="block size-full">
        {LUGARES.map(({ nome, tom, desenho }) => (
          <path
            key={nome}
            d={desenho}
            className={cn(
              tom === undefined ? 'fill-concreto-medio/60' : TONS[tom],
              'stroke-white transition-opacity duration-300',
              uf && ESTADOS[uf] !== nome && 'opacity-25',
            )}
            strokeLinejoin="round"
          />
        ))}
      </svg>
      {PONTOS.filter((p) => !uf || p.u.uf === uf).map(({ u, left, top }) => {
        const ativa = u.slug === escolhida;
        const pino = (
          <MapPinIcon
            className={cn(
              'stroke-grafite transition-[width,height]',
              ativa ? 'size-10 fill-white' : 'size-5 fill-obra sm:size-6',
            )}
            strokeWidth={1.5}
          />
        );
        const lugar = {
          style: { left: `${left}%`, top: `${top}%` },
          className: cn('absolute -translate-x-1/2 -translate-y-full', ativa && 'z-10'),
        };
        return aoEscolher ? (
          <button key={u.slug} type="button" tabIndex={-1} onClick={() => aoEscolher(u)} {...lugar}>
            {pino}
          </button>
        ) : (
          <span key={u.slug} {...lugar}>
            {pino}
          </span>
        );
      })}
      {alvo && (
        <p
          style={{ left: `${alvo.left}%`, top: `${alvo.top}%` }}
          className={cn(
            'pointer-events-none absolute z-20 mt-1.5 rounded-lg bg-grafite px-3 py-1.5 text-sm font-bold whitespace-nowrap text-white',
            alvo.left > 70 ? '-translate-x-full' : alvo.left > 30 ? '-translate-x-1/2' : '',
          )}
        >
          {alvo.u.cidade}, {alvo.u.uf}
        </p>
      )}
    </div>
  );
}
