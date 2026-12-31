import { cn } from 'cn';
import { Assentar } from '@/componentes/Assentar';

const VANTAGENS = [
  ['Rápida instalação', 'Cada bloco tem 104 × 54 cm. Poucas peças fecham a parede inteira.'],
  [
    'Isolamento térmico',
    'O EPS do miolo isola. No SENAI, a parede passou de 80 °C a 20 °C dez vezes, sem fissura.',
  ],
  [
    'Isolamento acústico',
    'O SENAI mediu 34,8 dB em um trecho de fachada sem portas nem janelas. Valor indicativo.',
  ],
  [
    'Economia',
    'Não leva chapisco nem reboco. São menos materiais para comprar e menos etapas para pagar.',
  ],
  [
    'Durabilidade',
    'Sete horas de água com pressão de vento, e nenhuma mancha do lado de dentro no ensaio.',
  ],
  [
    'Sustentabilidade',
    'A sobra de um corte vira peça em outro ponto da parede, e a obra gera menos entulho.',
  ],
] as const;

/** Meio bloco: completa a fiada, como na parede de verdade. */
const Meio = ({ className }: { className?: string }) => (
  <li aria-hidden className={cn('rounded-sm max-lg:hidden lg:col-span-2', className)} />
);

/** As vantagens assentadas como blocos, com a junta amarrada de uma fiada para a outra. */
export function Vantagens() {
  const peca = ([titulo, texto]: (typeof VANTAGENS)[number], cor: string) => (
    <li
      key={titulo}
      className={cn(
        'flex flex-col justify-end rounded-sm p-6 lg:col-span-5 lg:min-h-52 lg:p-8',
        cor,
      )}
    >
      <h3 className="titulo text-2xl lg:text-[1.75rem]">{titulo}</h3>
      <p className="mt-2 max-w-[42ch] text-[1.0625rem]">{texto}</p>
    </li>
  );
  const [a, b, c, d, e, f] = VANTAGENS;
  return (
    <section id="vantagens" className="bg-white py-20 lg:py-28">
      <div className="moldura">
        <h2 className="titulo max-w-[20ch] text-[2rem] lg:text-5xl">
          O que muda na obra e depois dela
        </h2>
        <Assentar como="ul" className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-12">
          {peca(a, 'bg-concreto')}
          {peca(b, 'bg-inova')}
          <Meio className="bg-concreto" />
          <Meio className="bg-grafite" />
          {peca(c, 'bg-concreto')}
          {peca(d, 'bg-concreto')}
          {peca(e, 'bg-inova-escuro text-white')}
          {peca(f, 'bg-concreto')}
          <Meio className="bg-inova" />
        </Assentar>
      </div>
    </section>
  );
}
