import { Link } from 'react-router';
import { Mapa } from '@/componentes/Mapa';
import { Button } from '@/componentes/ui/button';
import { ESTADOS, UNIDADES } from '@/dados/unidades';

const estados = new Set(UNIDADES.map((u) => u.uf).filter((uf) => ESTADOS[uf] !== 'Paraguai')).size;

export function Rede() {
  return (
    <section id="franquia" className="bg-white py-20 lg:py-28">
      <div className="moldura grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <Mapa className="mx-auto w-full max-w-xl" />
        <div>
          <h2 className="titulo text-[2rem] lg:text-5xl">Tem uma unidade perto da sua obra</h2>
          <p className="mt-5 max-w-[48ch] text-lg text-secundario">
            São {UNIDADES.length} unidades em {estados} estados e no Paraguai. Cada uma atende a sua
            região, com contato direto do responsável.
          </p>
          <Button asChild variant="escuro" size="lg" className="mt-7">
            <Link to="/onde-encontrar">Achar a mais próxima</Link>
          </Button>
          <div className="mt-12 rounded-xl bg-obra p-6 lg:p-8">
            <h3 className="titulo text-2xl lg:text-3xl">Não tem na sua cidade?</h3>
            <p className="mt-3 max-w-[44ch] text-lg">
              Leve a Inova Blocos para a sua região. Você recebe treinamento, suporte contínuo e
              material de marketing para começar.
            </p>
            <Button asChild variant="escuro" className="mt-5">
              <Link to="/seja-franqueado">Quero ser um franqueado</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
