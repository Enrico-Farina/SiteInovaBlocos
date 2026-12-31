import { useSyncExternalStore } from 'react';

const CONSULTA = '(prefers-reduced-motion: reduce)';

export function useMovimentoReduzido(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const m = window.matchMedia(CONSULTA);
      m.addEventListener('change', avisar);
      return () => m.removeEventListener('change', avisar);
    },
    () => window.matchMedia(CONSULTA).matches,
    () => false,
  );
}

let webgl: boolean | undefined;

function temWebGL(): boolean {
  if (webgl === undefined) {
    try {
      const contexto = document.createElement('canvas').getContext('webgl2');
      webgl = Boolean(contexto);
      contexto?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

const semMudanca = () => () => undefined;

/** Falso no HTML gerado no build, para o navegador receber a imagem parada antes do 3D. */
export const useWebGL = () => useSyncExternalStore(semMudanca, temWebGL, () => false);

/** Falso no HTML gerado no build, que não conhece o que vem depois do `?` no endereço. */
export const useNoNavegador = () =>
  useSyncExternalStore(
    semMudanca,
    () => true,
    () => false,
  );
