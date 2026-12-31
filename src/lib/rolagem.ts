import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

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

const aoRolar = (avisar: () => void) => {
  window.addEventListener('scroll', avisar, { passive: true });
  return () => window.removeEventListener('scroll', avisar);
};

/** Verdadeiro enquanto a página está no começo, antes de a pessoa rolar. */
export const useNoAlto = () =>
  useSyncExternalStore(
    aoRolar,
    () => window.scrollY < 48,
    () => true,
  );
