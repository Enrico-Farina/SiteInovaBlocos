import { cn } from 'cn';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { SECOES, type SecaoTecnica } from '@/dados/sistema';

/** Menu da página do sistema: coluna fixa no computador, faixa que rola de lado no celular. */
export function Guia() {
  const lista = useRef<HTMLOListElement>(null);
  const [atual, setAtual] = useState<SecaoTecnica>(SECOES[0][0]);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((e) => e.isIntersecting);
        if (visivel) setAtual(visivel.target.id as SecaoTecnica);
      },
      // Vale a seção que cruza uma linha a cerca de um quarto da altura da tela.
      { rootMargin: '-25% 0px -74% 0px' },
    );
    for (const [id] of SECOES) {
      const secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    }
    return () => observador.disconnect();
  }, []);

  // No celular, mantém o item atual à vista sem mexer na rolagem da página.
  useEffect(() => {
    const item = lista.current?.querySelector<HTMLElement>('[aria-current]');
    if (item) lista.current?.scrollTo({ left: item.offsetLeft - 20, behavior: 'smooth' });
  }, [atual]);

  return (
    <nav
      aria-label="Guia do sistema"
      className="sticky top-(--altura-topo) z-30 -mx-(--recuo) min-w-0 self-start border-b border-concreto-medio bg-white lg:top-[calc(var(--altura-topo)+2rem)] lg:mx-0 lg:border-b-0"
    >
      <p className="mb-3 font-bold max-lg:sr-only">Guia técnico</p>
      <ol
        ref={lista}
        className="relative flex overflow-x-auto px-[calc(var(--recuo)-0.75rem)] [scrollbar-width:none] lg:grid lg:px-0"
      >
        {SECOES.map(([id, texto]) => (
          <li key={id} className="shrink-0">
            <Link
              to={`#${id}`}
              aria-current={atual === id ? 'location' : undefined}
              className={cn(
                'block border-b-3 px-3 py-3 whitespace-nowrap hover:bg-concreto focus-visible:-outline-offset-3 lg:border-b-0 lg:border-l-4 lg:py-2.5 lg:pl-4',
                atual === id
                  ? 'border-obra font-bold'
                  : 'border-transparent text-secundario lg:border-concreto',
              )}
            >
              {texto}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
