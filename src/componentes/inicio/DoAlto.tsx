import { VistasDoAlto } from '@/componentes/VistasDoAlto';

export function DoAlto() {
  return (
    <section aria-labelledby="titulo-do-alto" className="bg-white py-20 lg:py-28">
      <div className="moldura">
        <h2 id="titulo-do-alto" className="titulo max-w-[18ch] text-[2rem] lg:text-5xl">
          As obras vistas do alto
        </h2>
        <VistasDoAlto className="mt-10" />
      </div>
    </section>
  );
}
