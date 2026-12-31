import {
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  Shape,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Modelos 3D dos blocos Inova Blocos, em centímetros. Vieram do site das Casas Inova, onde também
 * são geradas as imagens de `public/imagens/blocos/`.
 *
 * As proporções seguem o desenho técnico enviado pela empresa: placas de 1,5 cm com a borda
 * chanfrada e, no bloco com função estrutural, dois vazios por bloco. Com os vazios centrados
 * a 1/4 e 3/4 do comprimento, eles coincidem entre as fiadas quando a junta é amarrada.
 */
export const COMPRIMENTO = 104;
export const ALTURA = 54;
export const PLACA = 1.5;
export const CHANFRO = 1.5;
export const JUNTA = 1;
const MODULO = COMPRIMENTO + JUNTA;
export const VAZIO = 16;
export const CENTROS = [COMPRIMENTO / 4, (COMPRIMENTO * 3) / 4] as const;

type Ponto = readonly [number, number, number];

/** Direção da câmera: giro a partir da frente e altura, em graus. */
export interface Vista {
  giro: number;
  elevacao: number;
}

export interface Montada {
  grupo: Group;
  /** Vista inicial. */
  camera: Vista;
  tamanho: readonly [largura: number, altura: number];
  /** Pontos de interesse, projetados na imagem para posicionar legendas e cotas. */
  pontos: Record<string, Ponto>;
}

// ---------------------------------------------------------------- Materiais

function sorteador(semente: number) {
  let s = semente;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Desenha repetindo nas bordas, para a textura não ter emenda. */
function mancha(
  ctx: CanvasRenderingContext2D,
  t: number,
  x: number,
  y: number,
  raio: number,
  cor: string,
) {
  for (const dx of [-t, 0, t]) {
    for (const dy of [-t, 0, t]) {
      if (x + dx < -raio || x + dx > t + raio || y + dy < -raio || y + dy > t + raio) continue;
      const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, raio);
      g.addColorStop(0, cor);
      g.addColorStop(1, cor.replace(/[\d.]+\)$/, '0)'));
      ctx.fillStyle = g;
      ctx.fillRect(x + dx - raio, y + dy - raio, raio * 2, raio * 2);
    }
  }
}

function textura(desenhar: (ctx: CanvasRenderingContext2D, t: number) => void, ehCor: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  desenhar(canvas.getContext('2d')!, 1024);
  const tx = new CanvasTexture(canvas);
  tx.wrapS = tx.wrapT = RepeatWrapping;
  tx.anisotropy = 16;
  if (ehCor) tx.colorSpace = SRGBColorSpace;
  return tx;
}

/** Microconcreto: nuvens suaves, grão fino e alguns poros. Cobre 40 cm. */
function pintarConcreto(relevo: boolean) {
  return textura((ctx, t) => {
    const r = sorteador(11);
    ctx.fillStyle = relevo ? '#808080' : '#e6e6e6';
    ctx.fillRect(0, 0, t, t);
    if (!relevo) {
      for (let i = 0; i < 420; i++) {
        const claro = r() > 0.5;
        mancha(
          ctx,
          t,
          r() * t,
          r() * t,
          24 + r() * 120,
          claro ? 'rgba(255,255,255,0.06)' : 'rgba(110,110,110,0.05)',
        );
      }
    }
    for (let i = 0; i < 26000; i++) {
      const claro = r() > 0.5;
      ctx.fillStyle = claro ? 'rgba(255,255,255,.17)' : 'rgba(30,30,30,.15)';
      const lado = 1 + r() * 2.4;
      ctx.fillRect(r() * t, r() * t, lado, lado);
    }
    for (let i = 0; i < 150; i++) {
      mancha(ctx, t, r() * t, r() * t, 1.5 + r() * 3.5, `rgba(20,20,20,${relevo ? 0.8 : 0.35})`);
    }
  }, !relevo);
}

/** EPS: pérolas expandidas, encostadas umas nas outras. Cobre 22 cm. */
function pintarEps(relevo: boolean) {
  return textura((ctx, t) => {
    const r = sorteador(23);
    ctx.fillStyle = relevo ? '#5a5a5a' : '#e4e8e8';
    ctx.fillRect(0, 0, t, t);
    const passo = t / 36;
    for (let i = 0; i < 36; i++) {
      for (let j = 0; j < 36; j++) {
        const x = (i + 0.5 + (j % 2) * 0.5 + (r() - 0.5) * 0.7) * passo;
        const y = (j + 0.5 + (r() - 0.5) * 0.7) * passo;
        const raio = passo * (0.62 + r() * 0.2);
        for (const dx of [-t, 0, t]) {
          for (const dy of [-t, 0, t]) {
            if (x + dx < -raio || x + dx > t + raio || y + dy < -raio || y + dy > t + raio)
              continue;
            const g = ctx.createRadialGradient(x + dx, y + dy, raio * 0.2, x + dx, y + dy, raio);
            g.addColorStop(0, 'rgba(255,255,255,1)');
            g.addColorStop(0.75, relevo ? 'rgba(200,200,200,1)' : 'rgba(248,250,250,1)');
            g.addColorStop(1, relevo ? 'rgba(90,90,90,0)' : 'rgba(230,234,234,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x + dx, y + dy, raio, 0, 7);
            ctx.fill();
          }
        }
      }
    }
  }, !relevo);
}

export function criarMateriais() {
  const corConcreto = pintarConcreto(false);
  const relevoConcreto = pintarConcreto(true);
  const concreto = (cor: string, relevo = 1.2) =>
    new MeshStandardMaterial({
      color: cor,
      map: corConcreto,
      bumpMap: relevoConcreto,
      bumpScale: relevo,
      roughness: 0.94,
      side: DoubleSide,
    });
  return {
    placa: concreto('#7B7F81'),
    pilar: concreto('#BDBDB8', 1.6),
    argamassa: concreto('#A6A8A6', 1.6),
    base: concreto('#9B9E9E'),
    eps: new MeshStandardMaterial({
      color: '#FAFBFA',
      map: pintarEps(false),
      bumpMap: pintarEps(true),
      bumpScale: 0.3,
      roughness: 0.82,
    }),
    aco: new MeshStandardMaterial({ color: '#7A5A47', roughness: 0.55, metalness: 0.45 }),
  };
}

type Materiais = ReturnType<typeof criarMateriais>;

const METROS_TEXTURA = { concreto: 40, eps: 22 };

/** Projeta a textura na face para onde cada triângulo aponta, em escala real. */
function mapear(geometria: BufferGeometry, escala: number, semente: number) {
  const g = geometria.index ? geometria.toNonIndexed() : geometria;
  const p = g.getAttribute('position');
  const uv = new Float32Array(p.count * 2);
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()];
  const deslocU = (semente * 0.37) % 1;
  const deslocV = (semente * 0.61) % 1;
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    const n = b.clone().sub(a).cross(c.clone().sub(a));
    const [nx, ny, nz] = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)];
    [a, b, c].forEach((v, k) => {
      const [u, w] = nz >= nx && nz >= ny ? [v.x, v.y] : nx >= ny ? [v.z, v.y] : [v.x, v.z];
      uv[(i + k) * 2] = u / escala + deslocU;
      uv[(i + k) * 2 + 1] = w / escala + deslocV;
    });
  }
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return g;
}

// ---------------------------------------------------------------- Peças

export class Construtor {
  readonly grupo = new Group();
  private pecas = 0;

  constructor(private readonly m: Materiais) {}

  private incluir(g: BufferGeometry, material: keyof Materiais, desloca: Ponto = [0, 0, 0]) {
    const escala = material === 'eps' ? METROS_TEXTURA.eps : METROS_TEXTURA.concreto;
    const malha = new Mesh(mapear(g, escala, ++this.pecas), this.m[material]);
    malha.position.set(...desloca);
    malha.castShadow = malha.receiveShadow = true;
    this.grupo.add(malha);
  }

  /** Caixa entre dois cantos, com as quinas levemente quebradas. */
  caixa(material: keyof Materiais, de: Ponto, ate: Ponto, raio = 0.2, desloca?: Ponto) {
    const d = ate.map((v, i) => v - de[i]!) as [number, number, number];
    const g = new RoundedBoxGeometry(...d, 2, Math.min(raio, ...d.map((v) => v * 0.45)));
    g.translate((de[0] + ate[0]) / 2, (de[1] + ate[1]) / 2, (de[2] + ate[2]) / 2);
    this.incluir(g, material, desloca);
  }

  /** Placa cimentícia: face externa inteira e borda interna chanfrada. */
  placa(x: number, y: number, zFora: number, sentido: 1 | -1, desloca?: Ponto, chanfro = CHANFRO) {
    const zDentro = zFora - sentido * PLACA;
    const [x1, y1, c] = [x + COMPRIMENTO, y + ALTURA, chanfro];
    const borda = 0.9; // trecho reto da borda, antes do chanfro
    const zMeio = zFora - sentido * borda;
    const anel = (z: number, r: number): Ponto[] => [
      [x + r, y + r, z],
      [x1 - r, y + r, z],
      [x1 - r, y1 - r, z],
      [x + r, y1 - r, z],
    ];
    const [fora, meio, dentro] = [anel(zFora, 0), anel(zMeio, 0), anel(zDentro, c)];
    const pos: number[] = [];
    const quad = (a: Ponto, b: Ponto, d: Ponto, e: Ponto) => {
      for (const v of [a, b, d, a, d, e]) pos.push(...v);
    };
    quad(fora[0]!, fora[1]!, fora[2]!, fora[3]!);
    quad(dentro[1]!, dentro[0]!, dentro[3]!, dentro[2]!);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(fora[i]!, fora[j]!, meio[j]!, meio[i]!);
      quad(meio[i]!, meio[j]!, dentro[j]!, dentro[i]!);
    }
    // Na placa do fundo o eixo Z inverte, e a ordem dos vértices precisa inverter junto.
    if (sentido === -1) {
      for (let i = 0; i < pos.length; i += 9) {
        for (let k = 0; k < 3; k++) {
          [pos[i + 3 + k], pos[i + 6 + k]] = [pos[i + 6 + k]!, pos[i + 3 + k]!];
        }
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    this.incluir(g, 'placa', desloca);
  }

  /** Placa da frente recortada à direita por uma linha irregular, para mostrar o miolo. */
  placaCortada(x: number, y: number, zFora: number, corte: (y: number) => number) {
    const forma = new Shape();
    const limite = (yy: number) => Math.min(x + COMPRIMENTO, corte(yy));
    if (limite(y) <= x || limite(y + ALTURA) <= x) return;
    forma.moveTo(x, y);
    const n = 40;
    for (let i = 0; i <= n; i++) forma.lineTo(limite(y + (ALTURA * i) / n), y + (ALTURA * i) / n);
    forma.lineTo(x, y + ALTURA);
    forma.closePath();
    const g = new ExtrudeGeometry(forma, { depth: PLACA, bevelEnabled: false });
    g.translate(0, 0, zFora - PLACA);
    this.incluir(g, 'placa');
  }

  /** Armadura de exemplo: barras verticais e estribos. */
  armadura(centro: number, larg: number, prof: number, y0: number, y1: number, estribosDe: number) {
    const mx = larg / 2 - 2.6;
    const mz = prof / 2 - 2.6;
    const barra = (de: Vector3, ate: Vector3, raio: number) => {
      const eixo = ate.clone().sub(de);
      const g = new CylinderGeometry(raio, raio, eixo.length(), 14);
      if (Math.abs(eixo.x) > 0.01) g.rotateZ(Math.PI / 2);
      if (Math.abs(eixo.z) > 0.01) g.rotateX(Math.PI / 2);
      const meio = de.clone().add(ate).multiplyScalar(0.5);
      g.translate(meio.x, meio.y, meio.z);
      this.incluir(g, 'aco');
    };
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        barra(
          new Vector3(centro + sx * mx, y0, sz * mz),
          new Vector3(centro + sx * mx, y1, sz * mz),
          0.55,
        );
      }
    }
    const [ex, ez] = [mx + 0.7, mz + 0.7];
    for (let y = estribosDe; y < y1 - 3; y += 11) {
      for (const s of [-1, 1]) {
        barra(new Vector3(centro - ex, y, s * ez), new Vector3(centro + ex, y, s * ez), 0.3);
        barra(new Vector3(centro + s * ex, y, -ez), new Vector3(centro + s * ex, y, ez), 0.3);
      }
    }
  }
}

/** Trechos de EPS ao longo do bloco: um só na vedação; três, com dois vazios, no estrutural. */
export function trechosDeEps(estrutural: boolean, recuo: number): [number, number][] {
  if (!estrutural) return [[recuo, COMPRIMENTO - recuo]];
  const [a, b] = CENTROS;
  return [
    [recuo, a - VAZIO / 2],
    [a + VAZIO / 2, b - VAZIO / 2],
    [b + VAZIO / 2, COMPRIMENTO - recuo],
  ];
}

export function bloco(
  c: Construtor,
  espessura: number,
  estrutural: boolean,
  desloca: Ponto = [0, 0, 0],
) {
  const z = espessura / 2;
  c.placa(0, 0, z, 1, desloca);
  c.placa(0, 0, -z, -1, desloca);
  for (const [de, ate] of trechosDeEps(estrutural, CHANFRO)) {
    c.caixa('eps', [de, CHANFRO, -z + PLACA], [ate, ALTURA - CHANFRO, z - PLACA], 0.12, desloca);
  }
}

// ---------------------------------------------------------------- Cenas

const CAMERA_BLOCO = { giro: 38, elevacao: 31 };
const CAMERA_PAREDE = { giro: 24, elevacao: 17 };

function cenaBloco(m: Materiais, estrutural: boolean): Montada {
  const c = new Construtor(m);
  const e = estrutural ? 20 : 13;
  bloco(c, e, estrutural);
  return {
    grupo: c.grupo,
    camera: CAMERA_BLOCO,
    tamanho: [1600, 1200],
    pontos: cotas(e),
  };
}

/** Linhas de cota nas arestas à vista: comprimento embaixo, altura e espessura na lateral. */
function cotas(e: number): Record<string, Ponto> {
  const f = 7;
  const z = e / 2;
  const x = COMPRIMENTO + f;
  return {
    comprimento1: [0, 0, z + f],
    comprimento2: [COMPRIMENTO, 0, z + f],
    altura1: [x, 0, -z],
    altura2: [x, ALTURA, -z],
    espessura1: [x, 0, z],
    espessura2: [x, 0, -z],
  };
}

function cenaExplodida(m: Materiais, estrutural: boolean): Montada {
  const c = new Construtor(m);
  const e = estrutural ? 20 : 13;
  const z = e / 2;
  const abre = 36;
  c.placa(0, 0, z, 1, [0, 0, abre]);
  c.placa(0, 0, -z, -1, [0, 0, -abre]);
  for (const [de, ate] of trechosDeEps(estrutural, CHANFRO)) {
    c.caixa('eps', [de, 0, -z + PLACA], [ate, ALTURA - 2 * CHANFRO, z - PLACA], 0.12, [
      0,
      0,
      estrutural ? -8 : 0,
    ]);
  }
  if (estrutural) {
    // Os pilaretes não vêm no bloco: aparecem à frente dos vazios que vão ocupar.
    for (const x of CENTROS) {
      c.caixa(
        'pilar',
        [x - VAZIO / 2, 0, -z + PLACA],
        [x + VAZIO / 2, ALTURA, z - PLACA],
        0.25,
        [0, 0, 14],
      );
    }
  }
  return {
    grupo: c.grupo,
    camera: { giro: 40, elevacao: 34 },
    tamanho: [1600, 1200],
    pontos: {
      placa: [30, 24, z + abre],
      placaFundo: [60, 50, -abre - z + PLACA],
      eps: [52, ALTURA - 2 * CHANFRO, estrutural ? -8 : 0],
      pilar: [CENTROS[1], ALTURA, 14],
    },
  };
}

/** Parede em montagem, com a placa da frente cortada para mostrar o miolo e os pilares. */
function cenaParede(m: Materiais, estrutural: boolean): Montada {
  const c = new Construtor(m);
  const e = estrutural ? 20 : 15;
  const z = e / 2;
  const recuo = 0.6;
  const fiada = ALTURA + JUNTA;
  const fiadas = [
    { x: 0, n: 3 },
    { x: MODULO / 2, n: 2 },
    { x: MODULO, n: 1 },
  ];
  const corte = (y: number) =>
    204 - y * 0.36 + Math.sin(y * 0.115) * 4 + Math.sin(y * 0.31 + 1) * 1.6;

  // Pilares: nos vazios, no estrutural; em um ponto definido em projeto, na vedação.
  const eixo = (k: number) => CENTROS[0] + (k * MODULO) / 2;
  const topoDaFiada = (f: number) => (f + 1) * fiada - JUNTA;
  const pilares = estrutural
    ? [
        { x: eixo(1), topo: topoDaFiada(1) },
        { x: eixo(2), topo: topoDaFiada(2) },
        { x: eixo(3), topo: topoDaFiada(2) },
        { x: eixo(4), topo: topoDaFiada(1) },
        { x: eixo(5), topo: topoDaFiada(0) },
      ]
    : [{ x: eixo(4), topo: topoDaFiada(1) }];
  const larguraPilar = estrutural ? VAZIO : 30;

  c.caixa('base', [-14, -20, -z - 4], [3 * MODULO - JUNTA + 14, -JUNTA, z + 4], 0.5);
  c.caixa('argamassa', [0, -JUNTA, -z + 0.4], [3 * MODULO - JUNTA, 0, z - 0.4], 0.05);

  fiadas.forEach(({ x: x0, n }, f) => {
    const y = f * fiada;
    const fim = x0 + n * MODULO - JUNTA;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * MODULO;
      c.placa(x, y, -z, -1, undefined, 0.6);
      c.placaCortada(x, y, z, corte);
      for (const [de, ate] of trechosDeEps(estrutural, recuo)) {
        // Na vedação, o EPS é retirado só onde o projeto pede o pilar.
        const partes: [number, number][] = [];
        let inicio = x + de;
        for (const p of estrutural ? [] : pilares) {
          const [a, b] = [p.x - larguraPilar / 2, p.x + larguraPilar / 2];
          if (b <= inicio || a >= x + ate) continue;
          if (a > inicio) partes.push([inicio, a]);
          inicio = b;
        }
        if (inicio < x + ate) partes.push([inicio, x + ate]);
        for (const [a, b] of partes) {
          c.caixa('eps', [a, y + recuo, -z + PLACA], [b, y + ALTURA - recuo, z - PLACA], 0.1);
        }
      }
      if (i > 0) {
        const frente = x < corte(y) ? z - 0.4 : z - PLACA - 0.4;
        c.caixa(
          'argamassa',
          [x - JUNTA - recuo, y, -z + 0.4],
          [x + recuo, y + ALTURA, z - PLACA - 0.4],
          0.05,
        );
        if (frente > z - PLACA) {
          c.caixa('argamassa', [x - JUNTA, y, 0], [x, y + ALTURA, frente], 0.05);
        }
      }
    }
    if (f > 0) {
      c.caixa(
        'argamassa',
        [x0, y - JUNTA - recuo, -z + 0.4],
        [fim, y + recuo, z - PLACA - 0.4],
        0.05,
      );
      c.caixa('argamassa', [x0, y - JUNTA, 0], [Math.min(fim, corte(y) - 0.5), y, z - 0.4], 0.05);
    }
  });

  for (const p of pilares) {
    c.caixa(
      'pilar',
      [p.x - larguraPilar / 2, 0, -z + PLACA],
      [p.x + larguraPilar / 2, p.topo - 0.8, z - PLACA],
      0.12,
    );
    c.armadura(p.x, larguraPilar, e - 2 * PLACA, p.topo - 3, p.topo + 26, p.topo + 6);
  }

  return {
    grupo: c.grupo,
    camera: CAMERA_PAREDE,
    tamanho: [1600, 1120],
    pontos: {
      placa: [120, 78, z],
      eps: estrutural ? [262, 27, z - PLACA] : [208, 82, z - PLACA],
      pilar: [eixo(4), estrutural ? 80 : 40, z - PLACA],
      armadura: [eixo(4) + larguraPilar / 2 + 9, topoDaFiada(1) + 17, z - PLACA - 2.6],
      vazio: [eixo(0), topoDaFiada(0), 0],
    },
  };
}

/** As quatro espessuras lado a lado, como no desenho técnico da empresa. */
function cenaEspessuras(m: Materiais): Montada {
  const grupo = new Group();
  const camera = { giro: 62, elevacao: 30 };
  const rad = (camera.giro * Math.PI) / 180;
  const pontos: Record<string, Ponto> = {};
  const passo = 92;
  [10, 13, 15, 20].forEach((e, i) => {
    const c = new Construtor(m);
    bloco(c, e, e >= 15, [-COMPRIMENTO / 2, 0, 0]);
    // Enfileira na direção horizontal da imagem, para ficarem à mesma distância da câmera.
    const p: Ponto = [Math.cos(rad) * passo * i, 0, -Math.sin(rad) * passo * i];
    c.grupo.position.set(...p);
    grupo.add(c.grupo);
    pontos[`e${e}`] = p;
  });
  return { grupo, camera, tamanho: [2000, 760], pontos };
}

export const CENAS = {
  vedacao: (m: Materiais) => cenaBloco(m, false),
  'vedacao-explodido': (m: Materiais) => cenaExplodida(m, false),
  'vedacao-parede': (m: Materiais) => cenaParede(m, false),
  estrutural: (m: Materiais) => cenaBloco(m, true),
  'estrutural-explodido': (m: Materiais) => cenaExplodida(m, true),
  'estrutural-parede': (m: Materiais) => cenaParede(m, true),
  espessuras: cenaEspessuras,
};

export type NomeDaCena = keyof typeof CENAS;
