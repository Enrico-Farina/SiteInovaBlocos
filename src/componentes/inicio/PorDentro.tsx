import { cn } from 'cn';
import { useCallback, useRef, useState, type ComponentProps } from 'react';
import { Link } from 'react-router';
import { Cena } from '@/componentes/blocos/Cena';
import { MODELOS, type ModeloDeBloco } from '@/componentes/blocos/modelos';
import type { RaioX } from '@/componentes/blocos/palco';
import { ETAPAS } from '@/dados/etapas';
import { rolarAte, useProgresso } from '@/lib/rolagem';

/** A rolagem abre o bloco, mostra o miolo, põe o concreto e fecha de novo. */
export function PorDentro() {
  const secao = useRef<HTMLElement>(null);
  const cena = useRef<RaioX | null>(null);
  const progresso = useRef(0);
  const [modelo, setModelo] = useState<ModeloDeBloco['id']>('vedacao');
  const [etapa, setEtapa] = useState(0);
  const etapas = ETAPAS[modelo];

  useProgresso(secao, (p) => {
    progresso.current = p;
    cena.current?.mostrar(p);
    const atual = etapas.findIndex((e) => p < e.ate);
    setEtapa(atual < 0 ? etapas.length - 1 : atual);
  });

  const criar: ComponentProps<typeof Cena>['criar'] = useCallback(
    (palco, tela, regiao) => {
      const nova = palco.montarRaioX(tela, regiao, modelo);
      nova.mostrar(progresso.current);
      cena.current = nova;
      return nova;
    },
    [modelo],
  );

  return (
    <section
      id="por-dentro"
      ref={secao}
      aria-labelledby="titulo-por-dentro"
      className="h-[340svh] scroll-mt-0 bg-concreto"
    >
      <div className="sticky top-(--altura-topo) h-[calc(100svh-var(--altura-topo))] overflow-hidden">
        <div className="moldura flex h-full flex-col py-6 lg:grid lg:grid-cols-[1fr_1.5fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-10 lg:py-10">
          <div className="relative z-10 lg:row-start-2">
            <h2 id="titulo-por-dentro" className="titulo text-[1.75rem] lg:text-5xl">
              O bloco por dentro
            </h2>
            <div
              role="group"
              aria-label="Modelo do bloco"
              className="mt-4 flex w-fit rounded-full bg-white p-1 lg:mt-6"
            >
              {MODELOS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={modelo === m.id}
                  onClick={() => setModelo(m.id)}
                  className="min-h-11 rounded-full px-4 text-[0.9375rem] font-semibold transition-colors aria-pressed:bg-grafite aria-pressed:text-white lg:px-5"
                >
                  {m.id === 'vedacao' ? 'Vedação' : 'Função estrutural'}
                </button>
              ))}
            </div>
          </div>
          <Cena
            criar={criar}
            imagem={`/imagens/blocos/${modelo}-explodido.webp`}
            descricao={
              modelo === 'vedacao'
                ? 'Bloco de vedação se abrindo: placa, EPS inteiro e placa'
                : 'Bloco com função estrutural se abrindo: placa, EPS com vazios e placa'
            }
            className="my-3 min-h-0 grow lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:my-0"
          />
          {/* No celular só uma etapa aparece por vez: os números levam às outras. */}
          <div role="group" aria-label="Etapas" className="relative z-10 mb-1 flex gap-2 lg:hidden">
            {etapas.map((e, i) => (
              <button
                key={e.titulo}
                type="button"
                aria-label={e.titulo}
                aria-current={i === etapa ? 'step' : undefined}
                onClick={() => rolarAte(secao.current!, e.parada)}
                className="size-11 rounded-full bg-white font-bold aria-[current=step]:bg-inova"
              >
                {i + 1}
              </button>
            ))}
          </div>
          <ol className="relative z-10 grid lg:row-start-3 lg:mt-8 lg:gap-1">
            {etapas.map((e, i) => (
              <li
                key={e.titulo}
                aria-current={i === etapa ? 'step' : undefined}
                className={cn(
                  // No celular, só a etapa do momento fica à vista, todas no mesmo lugar.
                  'border-l-4 py-1.5 pl-4 transition-[opacity,border-color] duration-300 max-lg:col-start-1 max-lg:row-start-1',
                  i === etapa
                    ? 'border-inova'
                    : 'border-transparent max-lg:invisible max-lg:opacity-0 lg:border-concreto-medio/50',
                )}
              >
                <h3 className="text-lg font-bold lg:text-xl">
                  <button
                    type="button"
                    onClick={() => rolarAte(secao.current!, e.parada)}
                    className="cursor-pointer text-left underline-offset-4 hover:underline"
                  >
                    {e.titulo}
                  </button>
                </h3>
                <p className={cn('mt-1 max-w-[44ch] text-secundario', i !== etapa && 'lg:sr-only')}>
                  {e.texto}
                </p>
              </li>
            ))}
            <li className="mt-3 pl-5 max-lg:col-start-1 max-lg:row-start-2 lg:mt-5">
              <Link to="/sistema" className="font-semibold underline underline-offset-4">
                Ver detalhes do sistema
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
