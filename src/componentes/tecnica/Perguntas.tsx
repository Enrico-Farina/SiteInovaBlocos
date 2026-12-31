import { ChevronDownIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

const LINK = 'font-semibold text-grafite underline underline-offset-4';

/** Respostas da base de conhecimento da empresa: apostila, ficha técnica e laudos. */
const PERGUNTAS: readonly (readonly [
  tema: string,
  itens: readonly (readonly [pergunta: string, resposta: ReactNode])[],
])[] = [
  [
    'O bloco',
    [
      [
        'O que é a parede pronta da Inova Blocos?',
        'É uma parede montada com blocos grandes, que saem prontos da fábrica: duas placas de microconcreto por fora e EPS, o isopor, no meio.',
      ],
      [
        'Quanto pesa cada bloco?',
        'De 34 a 38 kg, conforme o agregado de cada região. Duas pessoas carregam, ou um carrinho, ou um guincho elétrico.',
      ],
      [
        'O bloco é estrutural?',
        <>
          Há dois modelos: o de vedação e o com função estrutural, que tem vazios para os pilaretes
          de concreto. Nos dois, quem define pilares e ferragem é o projeto estrutural. Veja o{' '}
          <Link to="#comparativo" className={LINK}>
            comparativo
          </Link>
          .
        </>,
      ],
    ],
  ],
  [
    'A obra',
    [
      [
        'Precisa de chapisco e reboco?',
        'Não. A placa já é a face da parede. Com as juntas tratadas, ela recebe gesso, massa e pintura ou acabamento projetado. Cerâmica e porcelanato dispensam até o tratamento das juntas.',
      ],
      [
        'A massa é a mesma de assentar tijolo?',
        'Sim. Serve também argamassa AC-I, AC-II, AC-III ou estabilizada, com juntas de cerca de 1 cm.',
      ],
      [
        'Preciso de mão de obra especial?',
        'O trabalho é de pedreiro e ajudante. A sequência está nesta página e nos vídeos de instalação.',
      ],
      [
        'Qual fundação devo usar?',
        'A que o projeto pedir, conforme o terreno, definida por um profissional habilitado.',
      ],
    ],
  ],
  [
    'O dia a dia',
    [
      [
        'Dá para pendurar armário, TV e rede?',
        'Dá, com fixação como em qualquer outra parede. Nos ensaios do SENAI, com parafuso de 7 cm e bucha de 8 mm, a parede segurou 800 N na cozinha e 1.000 N na sala, por 24 horas, sem ruptura. São cargas de ensaio: para peças pesadas, confirme a fixação com a unidade.',
      ],
      [
        'Pode usar em banheiro e cozinha?',
        'Pode. A impermeabilização segue o tipo de ambiente, como em qualquer obra. No ensaio de 24 horas com porcelanato, nada infiltrou.',
      ],
      [
        'E o barulho?',
        'O SENAI mediu 34,8 dB na fachada, em um trecho sem janela, e 32,8 dB entre dois cômodos. São valores indicativos: portas, janelas e telhado também pesam no resultado.',
      ],
    ],
  ],
  [
    'Comprar',
    [
      [
        'Quanto custa?',
        <>
          Depende da espessura, da metragem e do frete.{' '}
          <Link to="/orcamento" className={LINK}>
            Peça um orçamento
          </Link>{' '}
          com o seu projeto ou com a medida das paredes.
        </>,
      ],
      [
        'Vocês atendem a minha cidade?',
        <>
          Veja a unidade mais próxima em{' '}
          <Link to="/onde-encontrar" className={LINK}>
            Onde encontrar
          </Link>
          .
        </>,
      ],
      [
        'Posso usar o meu próprio projeto?',
        'Pode. Mande a planta junto com o pedido de orçamento, mesmo que seja um esboço.',
      ],
    ],
  ],
];

export function Perguntas() {
  return (
    <div className="grid gap-9">
      {PERGUNTAS.map(([tema, itens]) => (
        <div key={tema}>
          <h3 className="mb-2 text-xl font-bold">{tema}</h3>
          <ul className="divide-y divide-concreto-medio border-y border-concreto-medio">
            {itens.map(([pergunta, resposta]) => (
              <li key={pergunta}>
                <details className="group/pergunta">
                  <summary className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold">
                    {pergunta}
                    <ChevronDownIcon
                      className="size-5 shrink-0 transition-transform group-open/pergunta:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <p className="max-w-[64ch] pb-5 text-secundario">{resposta}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
