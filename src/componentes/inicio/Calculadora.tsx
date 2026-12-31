import { useId, useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/componentes/ui/button';
import { calcularParede, desenharParede } from '@/lib/parede';

const numero = (n: number, casas = 0) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

/** Cada bloco a mais cai no lugar, na mesma medida e na mesma amarração da parede de verdade. */
export function Calculadora() {
  const [comprimento, setComprimento] = useState(6);
  const [altura, setAltura] = useState(2.75);
  const { area, blocos, peso } = calcularParede(comprimento, altura);
  const pecas = desenharParede(comprimento, altura);

  return (
    <section
      id="calculadora"
      aria-labelledby="titulo-calculadora"
      className="sobre-escuro bg-inova-noite py-20 text-white lg:py-28"
    >
      <div className="moldura grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 id="titulo-calculadora" className="titulo text-[2rem] lg:text-5xl">
            Quantos blocos tem a sua parede?
          </h2>
          <div className="mt-8 grid gap-6">
            <Medida
              rotulo="Comprimento"
              valor={comprimento}
              aoMudar={setComprimento}
              de={1}
              ate={12}
              passo={0.25}
              unidade="m"
            />
            <Medida
              rotulo="Altura"
              valor={altura}
              aoMudar={setAltura}
              de={1.1}
              ate={5.5}
              passo={0.55}
              unidade="m"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <svg
            viewBox="0 0 12 5.5"
            className="max-h-[22rem] w-full"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden
          >
            <g transform={`translate(${(12 - comprimento) / 2} ${5.5 - altura})`}>
              {pecas.map((p, i) => (
                <rect
                  key={p.id}
                  x={p.x}
                  y={p.y}
                  width={p.largura}
                  height={p.altura}
                  rx={0.02}
                  className={`bloco-novo ${(p.fiada * 5 + i * 3) % 7 === 0 ? 'fill-inova' : 'fill-concreto'}`}
                  style={{ animationDelay: `${p.fiada * 60}ms` }}
                />
              ))}
            </g>
          </svg>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-white/25 pt-6">
            <p aria-live="polite">
              <span className="titulo numeros block text-6xl text-obra lg:text-7xl">
                {numero(blocos)}
              </span>
              <span className="mt-2 block text-lg">
                {blocos === 1 ? 'bloco' : 'blocos'} para {numero(area, 1)} m² de parede
              </span>
              <span className="block text-white/75">
                Entre {numero(peso[0])} e {numero(peso[1])} kg no total
              </span>
            </p>
            <Button asChild size="lg">
              <Link to={`/orcamento?parede=${area.toFixed(1)}`}>Pedir orçamento</Link>
            </Button>
          </div>
          <p className="max-w-[64ch] text-sm text-white/75">
            Estimativa com o consumo da ficha técnica, 1,78 bloco por m², sem perdas nem recortes.
            Conta a parede inteira, sem descontar portas e janelas.
          </p>
        </div>
      </div>
    </section>
  );
}

function Medida({
  rotulo,
  valor,
  aoMudar,
  de,
  ate,
  passo,
  unidade,
}: {
  rotulo: string;
  valor: number;
  aoMudar: (n: number) => void;
  de: number;
  ate: number;
  passo: number;
  unidade: string;
}) {
  const id = useId();
  const texto = `${numero(valor, 2)} ${unidade}`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {rotulo}
        </label>
        <output htmlFor={id} className="numeros text-xl font-bold">
          {texto}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={de}
        max={ate}
        step={passo}
        value={valor}
        aria-valuetext={texto}
        onChange={(e) => aoMudar(Number(e.target.value))}
        className="mt-2 h-8 w-full accent-obra"
      />
    </div>
  );
}
