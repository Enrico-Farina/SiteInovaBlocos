import { Link, useParams } from 'react-router';
import { CartaoDaUnidade, conversaCom } from '@/componentes/CartaoDaUnidade';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Mapa } from '@/componentes/Mapa';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';
import { EMAIL, ENDERECO, TELEFONE } from '@/dados/empresa';
import { ESTADOS, UNIDADES } from '@/dados/unidades';
import { distancia } from '@/lib/distancia';
import NaoEncontrada from './NaoEncontrada';

export default function Franquia() {
  const { slug } = useParams();
  const u = UNIDADES.find((x) => x.slug === slug);
  if (!u) return <NaoEncontrada />;
  const ponto = u.ponto;
  const proximas = ponto
    ? UNIDADES.filter((x) => x !== u && x.ponto)
        .map((x) => ({ x, km: distancia(ponto, x.ponto!) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 3)
    : [];
  return (
    <>
      <Topo titulo={`Unidade ${u.cidade}`} texto={ESTADOS[u.uf]} />
      <div className="moldura grid items-start gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
        <div>
          <p className="max-w-[52ch] text-xl">
            {u.historia ??
              `A unidade de ${u.cidade} faz parte da rede Inova Blocos Paredes Prontas. O atendimento é feito pela franqueadora.`}
          </p>
          <dl className="mt-8 divide-y divide-concreto-medio border-y-2 border-grafite">
            {[
              ['Responsável', u.responsavel],
              ['Telefone', u.telefone ?? `${TELEFONE} (franqueadora)`],
              ['E-mail', EMAIL],
              // A única unidade com endereço publicado é a da franqueadora.
              ['Endereço', u.slug === 'campinas' ? ENDERECO : undefined],
            ].map(
              ([nome, valor]) =>
                valor && (
                  <div key={nome} className="grid gap-x-8 py-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="font-semibold">{nome}</dt>
                    <dd className="break-words text-secundario">{valor}</dd>
                  </div>
                ),
            )}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="escuro">
              <a href={conversaCom(u)} target="_blank" rel="noopener noreferrer">
                <IconeWhatsapp className="size-6" />
                Conversar no WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="contorno">
              <Link to="/orcamento">Pedir orçamento</Link>
            </Button>
          </div>
        </div>
        <Mapa uf={u.uf} escolhida={u.slug} className="mx-auto w-full max-w-md" />
      </div>
      {proximas.length > 0 && (
        <section className="bg-concreto py-16 lg:py-20">
          <div className="moldura">
            <h2 className="titulo text-[1.75rem] lg:text-4xl">Outras unidades próximas</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {proximas.map(({ x, km }) => (
                <li key={x.slug}>
                  <CartaoDaUnidade unidade={x} km={km} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
