import { Vector3, type PerspectiveCamera } from 'three';

const GRAU = Math.PI / 180;

/** Para onde a câmera fica, a partir do giro e da altura, em graus. */
export const direcaoDa = (giro: number, elevacao: number) =>
  new Vector3(
    Math.sin(giro * GRAU) * Math.cos(elevacao * GRAU),
    Math.sin(elevacao * GRAU),
    Math.cos(giro * GRAU) * Math.cos(elevacao * GRAU),
  );

/** Aproxima a câmera até a cena caber no quadro, com uma margem. */
export function enquadrar(
  camera: PerspectiveCamera,
  vertices: Vector3[],
  direcao: Vector3,
  distanciaMinima: number,
) {
  const margem = 0.075;
  const alvo = new Vector3();
  const [n, direita, cima] = [new Vector3(), new Vector3(), new Vector3()];
  let distancia = Math.max(900, distanciaMinima);
  for (let k = 0; k < 14; k++) {
    camera.position.copy(alvo).addScaledVector(direcao, distancia);
    camera.lookAt(alvo);
    camera.updateMatrixWorld(true);
    let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const v of vertices) {
      n.copy(v).project(camera);
      x0 = Math.min(x0, n.x);
      x1 = Math.max(x1, n.x);
      y0 = Math.min(y0, n.y);
      y1 = Math.max(y1, n.y);
    }
    const meiaAltura = Math.tan((camera.fov * GRAU) / 2) * distancia;
    direita.setFromMatrixColumn(camera.matrixWorld, 0);
    cima.setFromMatrixColumn(camera.matrixWorld, 1);
    alvo.addScaledVector(direita, ((x0 + x1) / 2) * meiaAltura * camera.aspect);
    alvo.addScaledVector(cima, ((y0 + y1) / 2) * meiaAltura);
    distancia = Math.max(
      distanciaMinima,
      (distancia * Math.max(x1 - x0, y1 - y0)) / 2 / (1 - margem),
    );
  }
  return { alvo, distancia };
}
