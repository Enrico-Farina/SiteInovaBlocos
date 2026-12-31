import { ArrowDownIcon } from 'lucide-react';
import { useCallback, type ComponentProps } from 'react';
import { Link } from 'react-router';
import { Cena } from '@/componentes/blocos/Cena';
import { Button } from '@/componentes/ui/button';
import { useMovimentoReduzido } from '@/lib/preferencias';

/** A entrada do site: seis blocos caem e montam a pirâmide do logotipo. */
export function Abertura() {
  const parado = useMovimentoReduzido();
  const criar: ComponentProps<typeof Cena>['criar'] = useCallback(
    (palco, tela, regiao) => palco.montarPiramide(tela, regiao, parado),
    [parado],
  );
  return (
    <section
      id="inicio"
      className="encaixe z-10 flex min-h-[calc(100svh-var(--altura-topo))] flex-col bg-inova"
    >
      <div className="moldura grid grow items-center gap-x-8 gap-y-6 pt-10 pb-14 lg:grid-cols-[1fr_1.05fr] lg:py-12">
        <div className="relative z-10">
          <h1 className="titulo max-w-[12ch] text-[2.75rem] sm:text-6xl lg:text-[clamp(3.5rem,5.4vw,6rem)]">
            A parede já chega pronta
          </h1>
          <p className="mt-6 max-w-[38ch] text-xl leading-snug font-medium lg:text-2xl">
            Blocos grandes de microconcreto com EPS no miolo. É só assentar, tratar as juntas e
            pintar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="escuro" size="lg" className="max-sm:px-6">
              <Link to="/orcamento">Pedir orçamento em 24 horas</Link>
            </Button>
            <Button asChild variant="contorno" size="lg">
              <a href="#por-dentro">
                Ver o bloco por dentro
                <ArrowDownIcon className="size-5" aria-hidden />
              </a>
            </Button>
          </div>
        </div>
        <Cena
          criar={criar}
          imagem="/imagens/blocos/estrutural-parede.webp"
          descricao="Seis blocos empilhados em pirâmide, como no logotipo da Inova Blocos"
          className="h-[38svh] min-h-64 lg:h-[72svh]"
        />
      </div>
    </section>
  );
}
