type Ponto = readonly [latitude: number, longitude: number];

/** Distância em linha reta, em quilômetros. */
export function distancia([lat1, lon1]: Ponto, [lat2, lon2]: Ponto): number {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}
