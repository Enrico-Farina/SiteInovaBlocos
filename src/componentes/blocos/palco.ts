import {
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';
import { direcaoDa, enquadrar } from './camera';
import {
  ALTURA,
  CENTROS,
  CHANFRO,
  COMPRIMENTO,
  Construtor,
  JUNTA,
  PLACA,
  VAZIO,
  bloco,
  criarMateriais,
  trechosDeEps,
  type Vista,
} from './cenas';
import type { ModeloDeBloco } from './modelos';

/** As texturas levam um tempo para desenhar: uma vez basta para o site inteiro. */
let materiais: ReturnType<typeof criarMateriais> | undefined;
const usarMateriais = () => (materiais ??= criarMateriais());

type Canto = readonly [number, number, number];

const cantos = ([x0, y0, z0]: Canto, [x1, y1, z1]: Canto) =>
  [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => new Vector3(x, y, z))));

/**
 * Uma cena sobre a página. A tela cobre a seção inteira, mas a câmera enquadra só a `regiao`:
 * assim as peças entram e saem sem serem cortadas na borda da coluna.
 */
class Palco {
  readonly cena = new Scene();
  readonly vista: Vista;
  private readonly renderer: WebGLRenderer;
  private readonly camera = new PerspectiveCamera(22, 1, 10, 9000);
  private readonly sol = new DirectionalLight('#FFFAF3', 2.7);
  private readonly tamanhos: ResizeObserver;

  constructor(
    private readonly tela: HTMLCanvasElement,
    private readonly regiao: HTMLElement,
    private readonly contorno: Vector3[],
    vista: Vista,
    aoMudarDeTamanho: () => void,
  ) {
    this.vista = { ...vista };
    this.renderer = new WebGLRenderer({ canvas: tela, antialias: true, alpha: true });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.renderer.setClearColor(0x000000, 0);

    const chao = new Mesh(new PlaneGeometry(6000, 6000), new ShadowMaterial({ opacity: 0.26 }));
    chao.rotation.x = -Math.PI / 2;
    chao.position.y = -0.1;
    chao.receiveShadow = true;

    const { sol } = this;
    sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048);
    sol.shadow.bias = -0.0004;
    sol.shadow.normalBias = 0.2;
    sol.shadow.radius = 5;
    const centro = new Vector3();
    for (const v of contorno) centro.addScaledVector(v, 1 / contorno.length);
    const raio = Math.max(...contorno.map((v) => v.distanceTo(centro))) * 1.7;
    sol.target.position.copy(centro);
    sol.position.copy(centro).add(new Vector3(-0.55, 1.15, 0.85).multiplyScalar(raio * 2));
    Object.assign(sol.shadow.camera, {
      left: -raio,
      right: raio,
      top: raio,
      bottom: -raio,
      near: 1,
      far: raio * 6,
    });
    this.cena.add(chao, sol, sol.target, new HemisphereLight('#FFFFFF', '#B9C4BF', 1.7));

    this.tamanhos = new ResizeObserver(aoMudarDeTamanho);
    this.tamanhos.observe(tela);
    this.tamanhos.observe(regiao);
  }

  desenhar() {
    const { tela, regiao, camera, renderer } = this;
    const [largura, altura] = [tela.clientWidth, tela.clientHeight];
    if (!largura || !altura || !regiao.clientWidth || !regiao.clientHeight) return;
    const escala = Math.min(window.devicePixelRatio || 1, 2);
    if (
      tela.width !== Math.floor(largura * escala) ||
      tela.height !== Math.floor(altura * escala)
    ) {
      renderer.setPixelRatio(escala);
      renderer.setSize(largura, altura, false);
    }
    const [a, b] = [tela.getBoundingClientRect(), regiao.getBoundingClientRect()];
    camera.clearViewOffset();
    camera.aspect = b.width / b.height;
    camera.updateProjectionMatrix();
    enquadrar(camera, this.contorno, direcaoDa(this.vista.giro, this.vista.elevacao), 0);
    camera.setViewOffset(b.width, b.height, a.left - b.left, a.top - b.top, largura, altura);
    renderer.render(this.cena, camera);
  }

  encerrar() {
    this.tamanhos.disconnect();
    this.cena.traverse((o) => o instanceof Mesh && o.geometry.dispose());
    this.renderer.dispose();
  }
}

export interface Controle {
  /** Para de gastar a placa de vídeo quando a cena sai da tela. */
  aVista(sim: boolean): void;
  encerrar(): void;
}

// ---------------------------------------------------------------- A pirâmide do logo

const LARGURA_DO_BLOCO = 20;
const PASSO = COMPRIMENTO + JUNTA;
const FIADA = ALTURA + JUNTA;
const POSICOES = [
  [0, 0],
  [PASSO, 0],
  [PASSO * 2, 0],
  [PASSO / 2, FIADA],
  [PASSO * 1.5, FIADA],
  [PASSO, FIADA * 2],
] as const;
const ESPERA = 0.26;
const QUEDA = 0.7;
const ALTURA_DA_QUEDA = 330;

/** Cai acelerando, toca e quica de leve. De 1 (no alto) a 0 (assentado). */
function cair(t: number) {
  if (t >= 1) return 0;
  if (t < 0.74) return 1 - (t / 0.74) ** 2;
  const v = (t - 0.74) / 0.26;
  return 0.02 * 4 * v * (1 - v);
}

/** Os seis blocos do logotipo caem um a um. Depois, a peça acompanha o ponteiro de leve. */
export function montarPiramide(
  tela: HTMLCanvasElement,
  regiao: HTMLElement,
  parado: boolean,
): Controle {
  const vista = { giro: 27, elevacao: 15 };
  const z = LARGURA_DO_BLOCO / 2;
  const palco = new Palco(
    tela,
    regiao,
    cantos([0, 0, -z], [PASSO * 3 - JUNTA, FIADA, z]).concat(
      cantos([PASSO, 0, -z], [PASSO * 2 - JUNTA, FIADA * 3 - JUNTA, z]),
    ),
    vista,
    () => agendar(),
  );
  const molde = new Construtor(usarMateriais());
  bloco(molde, LARGURA_DO_BLOCO, true);
  const blocos = POSICOES.map(([x, y]) => {
    const g = molde.grupo.clone();
    g.position.set(x, y, 0);
    palco.cena.add(g);
    return g;
  });

  const duracao = parado ? 0 : ESPERA * (blocos.length - 1) + QUEDA;
  let tempo = 0;
  let anterior = 0;
  let pedido = 0;
  let visivel = true;
  let alvo = 0;
  let desvio = 0;

  const agendar = () => {
    if (visivel) pedido ||= requestAnimationFrame(quadro);
  };
  function quadro(agora: number) {
    pedido = 0;
    // Um engasgo isolado não pula a animação, e um aparelho lento não a arrasta.
    tempo += anterior ? Math.min(0.12, (agora - anterior) / 1000) : 0;
    anterior = agora;
    blocos.forEach((g, i) => {
      const t = parado ? 1 : Math.max(0, (tempo - i * ESPERA) / QUEDA);
      const resto = cair(t);
      g.visible = t > 0;
      g.position.y = POSICOES[i]![1] + resto * ALTURA_DA_QUEDA;
      g.rotation.z = Math.min(1, resto) * (i % 2 ? -0.07 : 0.07);
    });
    desvio += (alvo - desvio) * 0.07;
    palco.vista.giro = vista.giro + desvio;
    palco.desenhar();
    if (tempo < duracao || Math.abs(alvo - desvio) > 0.02) agendar();
    else anterior = 0;
  }

  const aoMover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    alvo = (e.clientX / window.innerWidth - 0.5) * -22;
    agendar();
  };
  if (!parado) window.addEventListener('pointermove', aoMover, { passive: true });
  agendar();

  return {
    aVista(sim) {
      visivel = sim;
      anterior = 0;
      agendar();
    },
    encerrar() {
      visivel = false;
      cancelAnimationFrame(pedido);
      window.removeEventListener('pointermove', aoMover);
      palco.encerrar();
    },
  };
}

// ---------------------------------------------------------------- O bloco por dentro

const suave = (p: number, de: number, ate: number) => {
  const t = Math.min(1, Math.max(0, (p - de) / (ate - de)));
  return t * t * (3 - 2 * t);
};

export interface RaioX extends Controle {
  mostrar(progresso: number): void;
}

const ABERTURA = 34;

/** Um bloco que se abre, recebe o concreto e se fecha, conforme a rolagem. */
export function montarRaioX(
  tela: HTMLCanvasElement,
  regiao: HTMLElement,
  modelo: ModeloDeBloco['id'],
): RaioX {
  const estrutural = modelo === 'estrutural';
  const z = LARGURA_DO_BLOCO / 2;
  const palco = new Palco(
    tela,
    regiao,
    cantos([0, 0, -z - ABERTURA], [COMPRIMENTO, ALTURA + 6, z + ABERTURA]),
    { giro: 32, elevacao: 27 },
    () => agendar(),
  );
  const m = usarMateriais();
  const nova = (desenhar: (c: Construtor) => void): Group => {
    const c = new Construtor(m);
    desenhar(c);
    palco.cena.add(c.grupo);
    return c.grupo;
  };
  const miolo = (material: 'eps' | 'pilar', de: number, ate: number) =>
    nova((c) =>
      c.caixa(
        material,
        [de, CHANFRO, -z + PLACA],
        [ate, ALTURA - (material === 'eps' ? CHANFRO : 0.4), z - PLACA],
        0.12,
      ),
    );

  const frente = nova((c) => c.placa(0, 0, z, 1));
  const fundo = nova((c) => c.placa(0, 0, -z, -1));
  // Na vedação, o EPS sai só no ponto que o projeto determina.
  const meio = [COMPRIMENTO / 2 - 14, COMPRIMENTO / 2 + 14] as const;
  if (estrutural) {
    for (const [de, ate] of trechosDeEps(true, CHANFRO)) miolo('eps', de, ate);
  } else {
    miolo('eps', CHANFRO, meio[0]);
    miolo('eps', meio[1], COMPRIMENTO - CHANFRO);
  }
  const retirado = estrutural ? null : miolo('eps', ...meio);
  const pilares = estrutural
    ? CENTROS.map((x) => miolo('pilar', x - VAZIO / 2, x + VAZIO / 2))
    : [miolo('pilar', ...meio)];

  let progresso = 0;
  let pedido = 0;
  let visivel = true;
  const agendar = () => {
    if (visivel) pedido ||= requestAnimationFrame(quadro);
  };
  function quadro() {
    pedido = 0;
    const p = progresso;
    const aberto = suave(p, 0.04, 0.3) - suave(p, 0.76, 0.96);
    frente.position.z = aberto * ABERTURA;
    fundo.position.z = -aberto * ABERTURA;
    if (retirado) {
      const saida = suave(p, 0.48, 0.6);
      retirado.position.y = saida * 260;
      retirado.visible = saida < 1;
    }
    pilares.forEach((g, i) => {
      const chegada = suave(p, 0.54 + i * 0.05, 0.7 + i * 0.05);
      g.visible = chegada > 0;
      g.position.y = (1 - chegada) * 260;
    });
    palco.vista.giro = 32 + p * 20;
    palco.desenhar();
  }
  agendar();

  return {
    mostrar(p) {
      progresso = p;
      agendar();
    },
    aVista(sim) {
      visivel = sim;
      agendar();
    },
    encerrar() {
      visivel = false;
      cancelAnimationFrame(pedido);
      palco.encerrar();
    },
  };
}
