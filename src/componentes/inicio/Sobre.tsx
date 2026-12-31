import { UNIDADES } from '@/dados/unidades';

const NUMEROS = [
  ['1,78', 'bloco fecha 1 m² de parede'],
  ['9', 'ensaios feitos pelo SENAI do Paraná'],
  [String(UNIDADES.length), 'unidades no Brasil e no Paraguai'],
] as const;

export function Sobre() {
  return (
    <section id="sobre" className="bg-white">
      <div className="moldura grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="titulo max-w-[18ch] text-[2rem] lg:text-5xl">
            Menos etapas entre o projeto e a casa de pé
          </h2>
          <div className="mt-6 grid max-w-[58ch] gap-4 text-lg lg:text-xl">
            <p>
              A <strong>Inova Blocos Paredes Prontas</strong> fabrica paredes termoacústicas para
              obras de todos os portes. Cada bloco sai da fábrica com as duas faces prontas para o
              acabamento e o isolamento dentro.
            </p>
            <p>
              Construtores, engenheiros, arquitetos e quem está fazendo a própria casa trabalham com
              o mesmo sistema, com apoio da unidade mais próxima.
            </p>
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t-2 border-grafite pt-6 sm:grid-cols-3">
            {NUMEROS.map(([numero, texto]) => (
              <div key={texto} className="flex flex-col-reverse justify-end">
                <dt className="max-w-[20ch] text-secundario">{texto}</dt>
                <dd className="titulo numeros text-5xl">{numero}</dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          src="/imagens/obras/execucao-assentando.webp"
          alt="Pessoa de capacete assentando um bloco sobre a parede"
          width={1536}
          height={1024}
          loading="lazy"
          className="size-full max-h-[40rem] rounded-2xl object-cover object-[70%_50%]"
        />
      </div>
    </section>
  );
}
