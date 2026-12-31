import { Link } from 'react-router';
import { Assentar } from '@/componentes/Assentar';
import { Foto } from '@/componentes/Foto';
import { TIPOS, obra, type Tipo } from '@/dados/obras';

const FASES: readonly { foto: string; titulo: string; texto: string; tipo: Tipo }[] = [
  {
    foto: 'fundacao-radier',
    titulo: 'Fundação',
    texto: 'A base pronta recebe os paletes, perto de onde a parede sobe.',
    tipo: 'Fundação',
  },
  {
    foto: 'execucao-primeira-fiada',
    titulo: 'Montagem',
    texto: 'A primeira fiada alinha a parede. As outras encaixam por cima.',
    tipo: 'Montagem',
  },
  {
    foto: 'laje-vigotas',
    titulo: 'Laje e instalações',
    texto: 'Entram os eletrodutos, as caixas e a laje ou o telhado.',
    tipo: 'Laje e instalações',
  },
  {
    foto: 'alphaville-jantar',
    titulo: 'Obra pronta',
    texto: 'Com as juntas tratadas, a parede recebe pintura ou revestimento.',
    tipo: 'Obra pronta',
  },
];

export function DoChaoAoAcabamento() {
  return (
    <section
      aria-labelledby="titulo-fases"
      className="sobre-escuro bg-inova-noite py-20 text-white lg:py-28"
    >
      <div className="moldura">
        <h2 id="titulo-fases" className="titulo max-w-[18ch] text-[2rem] lg:text-5xl">
          Do chão ao acabamento
        </h2>
        <Assentar como="ol" className="mt-10 grid gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {FASES.map((f, i) => (
            <li key={f.titulo}>
              <Link
                to={`/obras?tipo=${TIPOS.find((t) => t.nome === f.tipo)!.endereco}`}
                className="group block"
              >
                <span className="block aspect-4/3 overflow-hidden rounded-2xl lg:aspect-4/5">
                  <Foto
                    obra={obra(f.foto)}
                    className="transition-transform duration-500 group-hover:scale-103"
                  />
                </span>
                <span className="mt-4 flex items-baseline gap-3">
                  <span className="titulo numeros text-4xl text-obra" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold underline-offset-4 group-hover:underline lg:text-2xl">
                    {f.titulo}
                  </h3>
                </span>
                <span className="mt-2 block max-w-[34ch] text-white/85">{f.texto}</span>
              </Link>
            </li>
          ))}
        </Assentar>
      </div>
    </section>
  );
}
