import { AreaDeTexto, Campo, Escolha } from '@/componentes/formularios/Campo';
import { Enviado, Formulario } from '@/componentes/formularios/Formulario';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';
import { UNIDADES } from '@/dados/unidades';
import { emTexto } from '@/lib/email';
import { aoDigitarTelefone } from '@/lib/telefone';

const MOTIVOS = [
  ['Mercado', 'A construção procura sistemas mais rápidos e com menos desperdício.'],
  ['Produto próprio', 'Um sistema exclusivo da rede, com nove ensaios feitos pelo SENAI.'],
  ['Treinamento', 'Capacitação técnica e comercial para você e a sua equipe.'],
  ['Suporte contínuo', 'A franqueadora acompanha todas as etapas do negócio.'],
] as const;

const PASSOS = [
  ['Cadastro de interesse', 'Você preenche o formulário desta página.'],
  ['Entrevista inicial', 'Conversamos para entender o seu perfil e apresentar o negócio.'],
  [
    'Apresentação da COF',
    'Você recebe a Circular de Oferta de Franquia, com as informações legais e financeiras.',
  ],
  ['Assinatura do contrato', 'Depois da análise e da aprovação dos dois lados.'],
  ['Treinamento e inauguração', 'Sua equipe é treinada e preparamos a abertura da unidade.'],
] as const;

export default function SejaFranqueado() {
  return (
    <>
      <Topo
        foto="entrega-munck"
        titulo="Leve a Inova Blocos para a sua região"
        texto={`Já são ${UNIDADES.length} unidades. A próxima pode ser a sua, com treinamento e suporte da franqueadora.`}
      >
        <Button asChild size="lg" className="mt-8">
          <a href="#interesse">Tenho interesse</a>
        </Button>
      </Topo>

      <section className="moldura grid gap-x-16 gap-y-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-28">
        <img
          src="/imagens/obras/estoque-blocos.webp"
          alt="Blocos prontos, paletizados"
          width={1526}
          height={1284}
          className="h-full max-h-[40rem] w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="titulo text-[2rem] lg:text-5xl">Por que abrir uma unidade</h2>
          <dl className="mt-8 divide-y divide-concreto-medio border-y-2 border-grafite">
            {MOTIVOS.map(([titulo, texto]) => (
              <div key={titulo} className="py-5">
                <dt className="text-xl font-bold">{titulo}</dt>
                <dd className="mt-1 max-w-[48ch] text-lg text-secundario">{texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sobre-escuro bg-inova-noite py-20 text-white lg:py-28">
        <div className="moldura">
          <h2 className="titulo text-[2rem] lg:text-5xl">Do interesse à inauguração</h2>
          <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {PASSOS.map(([titulo, texto], i) => (
              <li key={titulo} className="border-t-4 border-inova pt-4">
                <span className="titulo numeros text-4xl text-obra" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-3 text-xl leading-tight font-bold">{titulo}</h3>
                <p className="mt-2 text-white/85">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="interesse" className="bg-concreto py-20 lg:py-28">
        <div className="moldura grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="titulo text-[2rem] lg:text-5xl">Conte para a gente quem é você</h2>
            <p className="mt-5 max-w-[42ch] text-lg text-secundario">
              Seja o primeiro a levar as paredes prontas para a sua cidade.
            </p>
          </div>
          <Formulario
            className="rounded-xl bg-white p-6 lg:p-9"
            botao="Enviar interesse"
            montar={(ler) => ({
              name: ler('nome'),
              email: ler('email'),
              phone: ler('telefone'),
              subject: `Interesse em franquia: ${ler('cidade')}`,
              message: emTexto([
                ['Nome', ler('nome')],
                ['E-mail', ler('email')],
                ['Telefone', ler('telefone')],
                ['Cidade/Estado de interesse', ler('cidade')],
                ['Capital disponível', ler('capital')],
                ['Experiência na construção', ler('experiencia')],
                ['Por que deseja ser franqueado', ler('motivo')],
              ]),
            })}
            confirmacao={(outro) => (
              <Enviado titulo="Interesse registrado" outro={outro}>
                <p>O próximo passo é a entrevista inicial. Nossa equipe vai entrar em contato.</p>
              </Enviado>
            )}
          >
            <Campo rotulo="Nome completo" name="nome" autoComplete="name" required />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
            <Campo
              rotulo="Telefone"
              name="telefone"
              type="tel"
              autoComplete="tel"
              required
              onChange={aoDigitarTelefone}
            />
            <Campo rotulo="Cidade e estado de interesse" name="cidade" required />
            <Escolha
              rotulo="Capital disponível para investimento"
              name="capital"
              required
              className="sm:col-span-2"
              opcoes={[
                'Até R$ 100 mil',
                'R$ 100 mil a R$ 200 mil',
                'R$ 200 mil a R$ 300 mil',
                'Acima de R$ 300 mil',
              ]}
            />
            <AreaDeTexto
              rotulo="Experiência na construção civil"
              name="experiencia"
              className="sm:col-span-2"
            />
            <AreaDeTexto
              rotulo="Por que você quer ser um franqueado?"
              name="motivo"
              required
              className="sm:col-span-2"
            />
          </Formulario>
        </div>
      </section>
    </>
  );
}
