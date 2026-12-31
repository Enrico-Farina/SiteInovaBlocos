import { cn } from 'cn';
import { MenuIcon, XIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Button } from '@/componentes/ui/button';
import { useNoAlto } from '@/lib/rolagem';
import { Logo } from './Logo';

const MENU = [
  ['/sistema', 'Sistema IBPP'],
  ['/obras', 'Obras'],
  ['/onde-encontrar', 'Onde encontrar'],
  ['/seja-franqueado', 'Seja um franqueado'],
] as const;

const NO_CELULAR = [
  ['/', 'Início'],
  ...MENU,
  ['/#contato', 'Contato'],
  ['/area-franqueado', 'Área do franqueado'],
] as const;

export function Cabecalho() {
  const menu = useRef<HTMLDialogElement>(null);
  const noAlto = useNoAlto();
  // Na página inicial o vídeo passa por trás do menu, que só ganha fundo quando a pessoa rola.
  const inicio = useLocation().pathname === '/';
  const sobreVideo = inicio && noAlto;
  const fechar = () => menu.current?.close();

  // Ao virar computador com o menu aberto, ele deixa de fazer sentido.
  useEffect(() => {
    const m = window.matchMedia('(min-width: 75rem)');
    m.addEventListener('change', fechar);
    return () => m.removeEventListener('change', fechar);
  }, []);

  return (
    <header
      className={cn(
        'top-0 z-40 border-b transition-colors duration-300',
        inicio ? 'fixed inset-x-0' : 'sticky',
        sobreVideo
          ? 'sobre-escuro border-transparent text-white'
          : 'border-concreto-medio/60 bg-white',
      )}
    >
      <a
        href="#conteudo"
        className="absolute top-2 left-2 z-50 -translate-y-24 bg-obra px-4 py-3 font-semibold text-grafite focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <div className="moldura flex h-(--altura-topo) items-center justify-between gap-3 sm:gap-6">
        <Link
          to="/"
          aria-label="Inova Blocos, página inicial"
          className={cn(
            'shrink-0',
            sobreVideo &&
              'self-start rounded-b-2xl bg-white px-4 pt-3 pb-4 shadow-xl shadow-black/25 lg:px-6 lg:pt-4 lg:pb-5',
          )}
        >
          <Logo className={sobreVideo ? 'h-24 lg:h-34' : 'h-18 lg:h-22'} />
        </Link>
        <nav aria-label="Principal" className="max-xl:hidden">
          <ul className="flex gap-1">
            {MENU.map(([para, texto]) => (
              <li key={para}>
                {para.includes('#') ? (
                  <Link to={para} className={LINK}>
                    {texto}
                  </Link>
                ) : (
                  <NavLink
                    to={para}
                    className={({ isActive }) => cn(LINK, isActive && 'border-inova!')}
                  >
                    {texto}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/area-franqueado"
            className="px-2 py-2 text-[0.9375rem] underline-offset-4 hover:underline max-2xl:hidden"
          >
            Área do franqueado
          </Link>
          <Button asChild size="sm" className="px-3.5 sm:px-5">
            <Link to="/orcamento">
              <span>
                Orçamento<span className="max-sm:hidden"> em 24 horas</span>
              </span>
            </Link>
          </Button>
          <button
            type="button"
            aria-label="Abrir o menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="grid size-11 place-content-center rounded-lg hover:bg-concreto hover:text-grafite xl:hidden"
          >
            <MenuIcon className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events */}
      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === menu.current && fechar()}
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-white p-0 text-grafite backdrop:bg-grafite/60"
      >
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <button
            type="button"
            onClick={fechar}
            aria-label="Fechar o menu"
            className="ml-auto grid size-11 place-content-center rounded-lg hover:bg-concreto"
          >
            <XIcon className="size-6" aria-hidden />
          </button>
          <nav aria-label="Menu" className="mt-2">
            <ul className="divide-y divide-concreto-medio/60">
              {NO_CELULAR.map(([para, texto]) => (
                <li key={para}>
                  <Link to={para} onClick={fechar} className="block py-3.5 text-lg font-semibold">
                    {texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button asChild size="lg" className="mt-6">
            <Link to="/orcamento" onClick={fechar}>
              Orçamento em 24 horas
            </Link>
          </Button>
        </div>
      </dialog>
    </header>
  );
}

const LINK =
  'block border-b-3 border-transparent px-3 py-2 text-[0.9375rem] font-semibold whitespace-nowrap hover:border-concreto-medio';
