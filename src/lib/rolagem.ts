import { useEffect, useRef, useState, type RefObject } from 'react';

/** Diz quando o elemento entra na tela. Nulo até o navegador medir pela primeira vez. */
export function useVisivel<T extends Element>(margem = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [visivel, setVisivel] = useState<boolean | null>(null);
  useEffect(() => {
    const observador = new IntersectionObserver(
      ([e]) => {
        setVisivel(e!.isIntersecting);
        if (e!.isIntersecting) observador.disconnect();
      },
      { rootMargin: margem },
    );
    observador.observe(ref.current!);
    return () => observador.disconnect();
  }, [margem]);
  return [ref, visivel] as const;
}

/** Leva a tela até um ponto da seção, na mesma medida de `useProgresso`. */
export function rolarAte(secao: HTMLElement, p: number) {
  const { top, height } = secao.getBoundingClientRect();
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({
    top: window.scrollY + top + p * (height - window.innerHeight),
    behavior: calmo ? 'instant' : 'smooth',
  });
}

/** Quanto da seção já passou pela tela, de 0 a 1. Avisa sem redesenhar o componente. */
export function useProgresso(secao: RefObject<HTMLElement | null>, avisar: (p: number) => void) {
  const aviso = useRef(avisar);
  useEffect(() => {
    aviso.current = avisar;
  });
  useEffect(() => {
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const el = secao.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const curso = height - window.innerHeight;
      aviso.current(curso > 0 ? Math.min(1, Math.max(0, -top / curso)) : 1);
    };
    const agendar = () => {
      pedido ||= requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(pedido);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
    };
  }, [secao]);
}
