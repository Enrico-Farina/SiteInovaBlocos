/** Medidas da ficha técnica: bloco de 1,04 × 0,54 m, com junta de 1 cm. */
export const MODULO = 1.05;
export const FIADA = 0.55;
/** Consumo da ficha técnica, sem perdas nem recortes. */
export const BLOCOS_POR_M2 = 1.78;
const PESO = [34, 38] as const;

export function calcularParede(comprimento: number, altura: number) {
  const area = comprimento * altura;
  // Arredonda antes de subir, para 10 m² não virar um bloco a mais por erro de conta.
  const blocos = Math.ceil(Number((area * BLOCOS_POR_M2).toFixed(4)));
  return { area, blocos, peso: PESO.map((kg) => kg * blocos) as [number, number] };
}

export interface Peca {
  id: string;
  x: number;
  y: number;
  largura: number;
  altura: number;
  fiada: number;
}

/** Os blocos da parede, de baixo para cima, com a junta amarrada em meio bloco. */
export function desenharParede(comprimento: number, altura: number): Peca[] {
  const pecas: Peca[] = [];
  for (let fiada = 0; fiada * FIADA < altura - 0.02; fiada++) {
    const base = fiada * FIADA;
    const alto = Math.min(FIADA - 0.01, altura - base);
    for (let i = 0, x = fiada % 2 ? -MODULO / 2 : 0; x < comprimento - 0.02; i++, x += MODULO) {
      const de = Math.max(0, x);
      const ate = Math.min(comprimento, x + MODULO - 0.01);
      pecas.push({
        id: `${fiada}-${i}`,
        x: de,
        y: altura - base - alto,
        largura: ate - de,
        altura: alto,
        fiada,
      });
    }
  }
  return pecas;
}
