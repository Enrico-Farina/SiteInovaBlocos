import { DownloadIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { BlocoComMedidas, BlocosPorEspessura, Ilustracao } from '@/componentes/blocos/Ilustracao';
import { ESTRUTURAL, MODELOS, VEDACAO } from '@/componentes/blocos/modelos';
import { Visor } from '@/componentes/blocos/Visor';
import { Guia } from '@/componentes/tecnica/Guia';
import { Laudos } from '@/componentes/tecnica/Laudos';
import { Perguntas } from '@/componentes/tecnica/Perguntas';
import { Button } from '@/componentes/ui/button';
import { APOSTILA, FICHA_TECNICA, VIDEOS_DE_INSTALACAO } from '@/dados/empresa';
import {
  ACABAMENTOS,
  ARGAMASSAS,
  COMPARATIVO,
  FICHA,
  INSTALACOES,
  PASSOS,
  PILARES_NA_VEDACAO,
  PILARETES_NO_ESTRUTURAL,
  SECOES,
  TRANSPORTE,
  type Item,
  type SecaoTecnica,
} from '@/dados/sistema';

export default function Sistema() {
  return (
    <>
      <section className="encaixe z-10 bg-inova py-12 lg:py-16">
        <div className="moldura grid items-center gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <div>
            <h1 className="titulo text-[2.5rem] lg:text-6xl">Sistema IBPP</h1>
            <p className="mt-5 max-w-[44ch] text-xl leading-snug font-medium">
              Inova Blocos Paredes Prontas, peça por peça: como o bloco é feito, onde entram os
              pilares e como a parede sobe.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="escuro">
                <a href={APOSTILA} download>
                  <DownloadIcon className="size-5" aria-hidden />
                  Apostila em PDF
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={FICHA_TECNICA} download>
                  <DownloadIcon className="size-5" aria-hidden />
                  Ficha técnica em PDF
                </a>
              </Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
            {MODELOS.map((m) => (
              <li key={m.id} className="flex flex-col overflow-hidden rounded-xl bg-white">
                <Visor nome={m.id} className="px-4 py-10" />
                <a
                  href={`#${m.id}`}
                  className="grow border-t border-concreto p-4 leading-tight font-bold hover:underline lg:text-lg"
                >
                  {m.nome}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="moldura grid grid-cols-[minmax(0,1fr)] gap-x-12 pb-20 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:pt-16 lg:pb-28">
        <Guia />
        <div className="grid gap-16 pt-12 lg:gap-20 lg:pt-0">
          <Secao id="sistema">
            <Texto>
              O sistema monta a parede com blocos grandes, que saem prontos da fábrica. Todo bloco
              tem duas placas cimentícias por fora e EPS, o isopor, no meio.
            </Texto>
            <Texto>
              A partir dessa base, existem dois modelos, com construção e aplicação próprias. Um não
              substitui o outro.
            </Texto>
            <Aviso>
              Em qualquer um dos modelos, a estrutura segue o projeto estrutural de cada edificação,
              elaborado por um profissional habilitado.
            </Aviso>
          </Secao>

          <Secao id="vedacao">
            <Texto>{VEDACAO.conceito}</Texto>
            <div className="mt-8 grid gap-6 xl:grid-cols-2">
              <Figura>
                <Ilustracao
                  nome="vedacao-explodido"
                  marcas={[
                    ['placa', 'Placas cimentícias de 15 mm, uma de cada lado'],
                    ['eps', 'EPS integral: uma peça só, sem vazios'],
                  ]}
                />
              </Figura>
              <Figura>
                <Ilustracao
                  nome="vedacao-parede"
                  marcas={[
                    ['placa', 'Placa cimentícia, que serve de forma'],
                    ['eps', 'EPS contínuo ao longo da parede'],
                    ['pilar', 'Pilar em um local definido no projeto'],
                    ['armadura', 'Armadura, conforme o projeto'],
                  ]}
                />
              </Figura>
            </div>
            <h3 className="mt-10 mb-4 text-xl font-bold">
              Quando o projeto pede um pilar dentro da parede
            </h3>
            <Passos itens={PILARES_NA_VEDACAO} />
          </Secao>

          <Secao id="estrutural">
            <Texto>{ESTRUTURAL.conceito}</Texto>
            <div className="mt-8 grid gap-6 xl:grid-cols-2">
              <Figura>
                <Ilustracao
                  nome="estrutural-explodido"
                  marcas={[
                    ['placa', 'Placas cimentícias de 15 mm, uma de cada lado'],
                    ['eps', 'EPS dividido, com vazios entre as peças'],
                    ['pilar', 'Pilaretes de concreto, moldados na obra dentro dos vazios'],
                  ]}
                />
              </Figura>
              <Figura>
                <Ilustracao
                  nome="estrutural-parede"
                  marcas={[
                    ['vazio', 'Vazio sem uso: nem todos precisam ser concretados'],
                    ['eps', 'EPS entre os pilaretes'],
                    ['pilar', 'Pilarete contínuo de uma fiada para a outra'],
                    ['armadura', 'Armadura, conforme o projeto'],
                  ]}
                />
              </Figura>
            </div>
            <h3 className="mt-10 mb-4 text-xl font-bold">Como os pilaretes são executados</h3>
            <Passos itens={PILARETES_NO_ESTRUTURAL} />
          </Secao>

          <Secao id="comparativo">
            <Comparativo />
          </Secao>

          <Secao id="ficha">
            <div className="mb-8 grid gap-6">
              <Figura legenda="Medidas do bloco">
                <BlocoComMedidas className="mx-auto max-w-xl" />
              </Figura>
              <Figura legenda="As quatro espessuras. No desenho, as de 10 e 13 cm estão com EPS integral, e as de 15 e 20 cm, com vazios.">
                <BlocosPorEspessura />
              </Figura>
            </div>
            <Tabela itens={FICHA} />
          </Secao>

          <Secao id="laudos">
            <Texto>
              A parede foi para o laboratório do SENAI do Paraná: água, calor, batida, peso e som.
              Veja o que foi testado, com que norma e o resultado.
            </Texto>
            <div className="mt-8">
              <Laudos />
            </div>
          </Secao>

          <Secao id="montagem">
            <Texto>A sequência de assentamento é a mesma nos dois modelos.</Texto>
            <div className="mt-6">
              <Passos itens={PASSOS} />
            </div>
            <Button asChild variant="contorno" className="mt-6">
              <a href={VIDEOS_DE_INSTALACAO} target="_blank" rel="noopener noreferrer">
                Ver a instalação em vídeo
              </a>
            </Button>
            <h3 className="mt-10 mb-4 text-xl font-bold">Argamassa</h3>
            <Tabela itens={ARGAMASSAS} />
          </Secao>

          <Secao id="instalacoes">
            <Texto>
              A tubulação fica embutida. Ela pode entrar durante o assentamento dos blocos ou com a
              parede já de pé, nesta sequência:
            </Texto>
            <div className="mt-6">
              <Passos itens={INSTALACOES} />
            </div>
          </Secao>

          <Secao id="acabamento">
            <Texto>O tratamento das juntas muda conforme o acabamento que a parede recebe.</Texto>
            <div className="mt-6">
              <Tabela itens={ACABAMENTOS} />
            </div>
          </Secao>

          <Secao id="transporte">
            <Tabela itens={TRANSPORTE} />
          </Secao>

          <Secao id="perguntas">
            <Perguntas />
          </Secao>

          <p className="max-w-[68ch] border-t border-concreto-medio pt-6 text-[0.9375rem] text-secundario">
            Fonte: apostila e ficha técnica da Inova Blocos e laudos do SENAI. Este guia é
            informativo e não substitui o projeto nem o acompanhamento de um profissional
            habilitado. Nas ilustrações, a posição e o tamanho dos pilares, dos vazios e das
            armaduras são exemplos.
          </p>
        </div>
      </div>

      <section className="bg-obra py-14 lg:py-16">
        <div className="moldura flex flex-wrap items-center justify-between gap-8">
          <h2 className="titulo max-w-[20ch] text-[2rem] lg:text-5xl">
            Já tem um projeto? Mostre para a gente
          </h2>
          <Button asChild variant="escuro" size="lg">
            <Link to="/orcamento">Pedir orçamento em 24 horas</Link>
          </Button>
        </div>
      </section>
    </>
  );
}

function Secao({ id, children }: { id: SecaoTecnica; children: ReactNode }) {
  const titulo = SECOES.find(([secao]) => secao === id)![1];
  return (
    <section id={id} aria-labelledby={`titulo-${id}`} className="scroll-mt-14 lg:scroll-mt-4">
      <h2 id={`titulo-${id}`} className="titulo mb-6 text-[1.75rem] lg:text-4xl">
        {titulo}
      </h2>
      {children}
    </section>
  );
}

function Texto({ children }: { children: ReactNode }) {
  return <p className="max-w-[62ch] text-lg not-first-of-type:mt-4">{children}</p>;
}

function Aviso({ children }: { children: ReactNode }) {
  return <p className="mt-8 max-w-[62ch] bg-inova-fundo p-5 font-semibold">{children}</p>;
}

/** No celular, cada linha vira um título com as duas colunas embaixo. */
function Comparativo() {
  return (
    <table className="w-full border-y-2 border-grafite text-left">
      <caption className="sr-only">Diferenças entre os dois modelos de bloco</caption>
      <thead>
        <tr className="border-b-2 border-grafite align-bottom max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4">
          <td className="max-sm:hidden" />
          {MODELOS.map((m) => (
            <th key={m.id} scope="col" className="py-3 leading-tight font-bold sm:pl-6 lg:text-lg">
              <Ilustracao nome={m.id} descricao="" className="mb-3 max-w-56" />
              {m.nome}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-concreto-medio">
        {COMPARATIVO.map(([termo, vedacao, estrutural]) => (
          <tr
            key={termo}
            className="align-top max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:py-4"
          >
            <th scope="row" className="font-semibold max-sm:col-span-2 sm:w-[24%] sm:py-4">
              {termo}
            </th>
            <td
              colSpan={estrutural ? 1 : 2}
              className={`text-secundario max-sm:pt-1 sm:py-4 sm:pl-6 ${estrutural ? '' : 'max-sm:col-span-2'}`}
            >
              {vedacao}
              {!estrutural && <span className="text-grafite"> (nos dois modelos)</span>}
            </td>
            {estrutural && (
              <td className="text-secundario max-sm:pt-1 sm:py-4 sm:pl-6">{estrutural}</td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Figura({ legenda, children }: { legenda?: string; children: ReactNode }) {
  return (
    <figure>
      <div className={`bg-concreto p-5 ${legenda ? '' : 'h-full'}`}>{children}</div>
      {legenda && (
        <figcaption className="mt-2 text-[0.9375rem] text-secundario">{legenda}</figcaption>
      )}
    </figure>
  );
}

function Tabela({ itens }: { itens: readonly Item[] }) {
  return (
    <dl className="divide-y divide-concreto-medio border-y-2 border-grafite">
      {itens.map(([termo, texto]) => (
        <div key={termo} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[15rem_1fr]">
          <dt className="font-semibold">{termo}</dt>
          <dd className="text-secundario">{texto}</dd>
        </div>
      ))}
    </dl>
  );
}

function Passos({ itens }: { itens: readonly Item[] }) {
  return (
    <ol className="divide-y divide-concreto-medio border-y border-concreto-medio">
      {itens.map(([titulo, texto], i) => (
        <li key={titulo} className="grid grid-cols-[2.75rem_1fr] py-5 lg:grid-cols-[4rem_1fr]">
          <span className="titulo numeros text-3xl lg:text-4xl" aria-hidden>
            {i + 1}
          </span>
          <div>
            <h3 className="text-lg leading-snug font-bold">{titulo}</h3>
            <p className="mt-1 max-w-[56ch] text-secundario">{texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
