import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/componentes/ui/button';

const DESTAQUES = [
  ['0,0 cm³', 'de água infiltrada em 24 horas na parede da cozinha. O limite da norma é 3 cm³.'],
  ['1.000 N', 'pendurados na parede da sala por 24 horas, cerca de 100 kg, sem fissuras.'],
  ['360 J', 'de impacto de corpo mole na parede, sem ruptura.'],
] as const;

export function Ensaios() {
  return (
    <section id="ensaios" className="bg-white py-20 lg:py-28">
      <div className="moldura grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="titulo text-[2rem] lg:text-5xl">Testada no laboratório do SENAI</h2>
          <p className="mt-5 max-w-[44ch] text-lg text-secundario">
            Foram nove ensaios na parede de 13 cm: água, calor, batida, peso e som. Cada um tem
            vídeo e relatório.
          </p>
          <Button asChild variant="escuro" className="mt-7">
            <Link to="/sistema#laudos">
              Ver os nove ensaios
              <ArrowRightIcon className="size-5" aria-hidden />
            </Link>
          </Button>
        </div>
        <div>
          <dl className="divide-y divide-concreto-medio border-y-2 border-grafite">
            {DESTAQUES.map(([numero, texto]) => (
              <div
                key={numero}
                className="grid items-baseline gap-x-8 gap-y-1 py-6 sm:grid-cols-[13rem_1fr]"
              >
                <dt className="titulo numeros text-4xl whitespace-nowrap lg:text-5xl">{numero}</dt>
                <dd className="max-w-[40ch] text-lg">{texto}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-secundario">
            Cargas de ensaio, válidas para a amostra testada. Não indicam o peso para uso no dia a
            dia.
          </p>
        </div>
      </div>
    </section>
  );
}
