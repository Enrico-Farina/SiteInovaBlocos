import { ESTADOS, UNIDADES, type Uf } from '@/dados/unidades';

/** Sem acentos e sem hífen: "foz do iguacu" acha "Foz do Iguaçu". */
const simples = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/-/g, ' ')
    .toLowerCase()
    .trim();

export function buscarUnidades(texto: string, uf: Uf | '' = '') {
  const alvo = simples(texto);
  return UNIDADES.filter(
    (u) =>
      (!uf || u.uf === uf) &&
      (!alvo ||
        simples(`${u.cidade} ${ESTADOS[u.uf]} ${u.uf} ${u.responsavel ?? ''}`).includes(alvo)),
  );
}
