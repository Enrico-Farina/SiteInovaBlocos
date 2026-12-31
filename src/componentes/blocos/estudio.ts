import {
  CustomBlending,
  DirectionalLight,
  HalfFloatType,
  HemisphereLight,
  Mesh,
  NoBlending,
  OneFactor,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  ShadowMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer,
  type BufferGeometry,
  type Group,
} from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { enquadrar } from './camera';
import { CENAS, criarMateriais, type Montada, type NomeDaCena, type Vista } from './cenas';

const GRAU = Math.PI / 180;
/** Nem por baixo do piso, nem exatamente de topo, onde o giro perde a referência. */
const ELEVACAO = [2, 88] as const;

export interface Quadro {
  /** Quanto a peça girou em relação à vista inicial, em graus. */
  vista: Vista;
  /** Posição de cada ponto na imagem, de 0 a 100. */
  pontos: Record<string, [number, number]>;
}

interface Palco {
  montada: Montada;
  cena: Scene;
  camera: PerspectiveCamera;
  sol: DirectionalLight;
  ceu: DirectionalLight;
  /** Os vértices mais externos, para enquadrar rápido. */
  contorno: Vector3[];
  /** Distância da vista inicial: a peça nunca fica maior do que na foto. */
  distancia: number;
}

/** Sequência bem distribuída, para o ruído sumir com poucas amostras. */
function halton(i: number, base: number) {
  let f = 1;
  let r = 0;
  for (let n = i; n > 0; n = Math.floor(n / base)) {
    f /= base;
    r += f * (n % base);
  }
  return r;
}

function contornar(grupo: Group): Vector3[] {
  const todos: Vector3[] = [];
  grupo.updateMatrixWorld(true);
  grupo.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const p = (o.geometry as BufferGeometry).getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      todos.push(new Vector3().fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld));
    }
  });
  const externos = new Set<Vector3>();
  const direcoes = 240;
  for (let i = 0; i < direcoes; i++) {
    const y = 1 - (2 * (i + 0.5)) / direcoes;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    const [dx, dz] = [r * Math.cos(a), r * Math.sin(a)];
    let maior = -Infinity;
    let escolhido = todos[0]!;
    for (const v of todos) {
      const d = v.x * dx + v.y * y + v.z * dz;
      if (d > maior) [maior, escolhido] = [d, v];
    }
    externos.add(escolhido);
  }
  return [...externos];
}

const VERTICE = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Estúdio dos blocos: um único contexto WebGL, usado pelas fotos do site e pelos dois blocos que
 * giram.
 *
 * Cada quadro é a média de várias amostras, com o sol e o céu em posições um pouco diferentes. O
 * resultado tem sombra suave e escurecimento natural nos vãos, como em uma foto de estúdio.
 */
export class Estudio {
  /** Quem desenhou por último. Outro desenho que assumir o estúdio interrompe o refino deste. */
  dono: unknown = null;
  amostras = 0;

  private readonly renderer = new WebGLRenderer({ antialias: false, alpha: true });
  private readonly amostra = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
  private readonly soma = new WebGLRenderTarget(1, 1, { type: HalfFloatType, depthBuffer: false });
  private readonly materiais = criarMateriais();
  private readonly palcos = new Map<NomeDaCena, Palco>();
  private readonly tamanho = { value: new Vector2(1, 1) };
  private atual: { palco: Palco; alvo: Vector3; raio: number; giro: number } | undefined;

  private readonly somar1 = new FullScreenQuad(
    new ShaderMaterial({
      uniforms: { imagem: { value: this.amostra.texture } },
      vertexShader: VERTICE,
      fragmentShader: /* glsl */ `
        uniform sampler2D imagem;
        varying vec2 vUv;
        void main() { gl_FragColor = texture2D(imagem, vUv); }
      `,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneFactor,
      depthTest: false,
      depthWrite: false,
    }),
  );

  private readonly total = { value: 1 };
  private readonly revelar1 = new FullScreenQuad(
    new ShaderMaterial({
      uniforms: { imagem: { value: this.soma.texture }, total: this.total },
      vertexShader: VERTICE,
      // Suaviza só as altas-luzes, para o EPS não estourar em branco puro.
      fragmentShader: /* glsl */ `
        uniform sampler2D imagem;
        uniform float total;
        varying vec2 vUv;
        void main() {
          vec4 media = texture2D(imagem, vUv) / total;
          float alfa = min(media.a, 1.0);
          vec3 luz = media.rgb / max(media.a, 0.001);
          luz = mix(luz, 0.7 + 0.3 * (1.0 - exp(-(luz - 0.7) / 0.3)), step(0.7, luz));
          vec3 cor = mix(1.055 * pow(luz, vec3(1.0 / 2.4)) - 0.055, 12.92 * luz, step(luz, vec3(0.0031308)));
          gl_FragColor = vec4(cor * alfa, alfa);
        }
      `,
      blending: NoBlending,
      depthTest: false,
      depthWrite: false,
    }),
  );

  constructor() {
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.renderer.setClearColor(0x000000, 0);
  }

  /** Imagem pronta. Vale até o próximo quadro. */
  get tela(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  tamanhoDaFoto(nome: NomeDaCena) {
    return this.palco(nome).montada.tamanho;
  }

  /** Deixa a cena montada e na placa de vídeo, para o primeiro giro não engasgar. */
  preparar(nome: NomeDaCena) {
    if (this.palcos.has(nome)) return;
    const { cena, camera } = this.palco(nome);
    this.renderer.compile(cena, camera);
  }

  /** Começa um quadro novo: posiciona a câmera e a luz e zera as amostras. */
  posicionar(nome: NomeDaCena, vista: Vista, largura: number, altura: number): Quadro {
    const palco = this.palco(nome);
    const { montada, camera, contorno } = palco;
    const inicial = montada.camera;
    const elevacao = Math.min(
      ELEVACAO[1],
      Math.max(ELEVACAO[0], inicial.elevacao + vista.elevacao),
    );
    const giro = (inicial.giro + vista.giro) * GRAU;
    const direcao = new Vector3(
      Math.sin(giro) * Math.cos(elevacao * GRAU),
      Math.sin(elevacao * GRAU),
      Math.cos(giro) * Math.cos(elevacao * GRAU),
    );
    camera.clearViewOffset();
    const { alvo } = enquadrar(camera, contorno, direcao, palco.distancia);
    const raio = Math.max(...contorno.map((v) => v.distanceTo(alvo))) + 20;
    for (const luz of [palco.sol, palco.ceu]) {
      luz.target.position.copy(alvo);
      Object.assign(luz.shadow.camera, { left: -raio, right: raio, top: raio, bottom: -raio });
      luz.shadow.camera.far = raio * 4;
      luz.shadow.camera.updateProjectionMatrix();
    }

    if (this.tamanho.value.x !== largura || this.tamanho.value.y !== altura) {
      this.tamanho.value.set(largura, altura);
      this.renderer.setSize(largura, altura, false);
      this.amostra.setSize(largura, altura);
      this.soma.setSize(largura, altura);
    }
    this.atual = { palco, alvo, raio, giro };
    this.amostras = 0;
    return {
      vista: { giro: vista.giro, elevacao: elevacao - inicial.elevacao },
      pontos: this.projetar(palco),
    };
  }

  /** Soma mais amostras ao quadro atual e atualiza a imagem. */
  refinar(quantas: number) {
    if (!this.atual) return;
    const { palco, alvo, raio, giro } = this.atual;
    const { cena, camera, sol, ceu } = palco;
    const { x: largura, y: altura } = this.tamanho.value;
    // O sol entra pela frente, à esquerda da câmera: ilumina a face que está à vista e o topo.
    const eixoSol = new Vector3(Math.sin(giro - 0.95), 1.15, Math.cos(giro - 0.95)).normalize();
    const { renderer } = this;

    for (const fim = this.amostras + quantas; this.amostras < fim;) {
      const i = ++this.amostras;
      const v = new Vector3(halton(i, 2) - 0.5, halton(i, 3) - 0.5, halton(i, 5) - 0.5);
      sol.position
        .copy(alvo)
        .addScaledVector(eixoSol.clone().addScaledVector(v, 0.32).normalize(), raio * 2);
      const y = halton(i, 7);
      const phi = halton(i, 11) * Math.PI * 2;
      const r = Math.sqrt(1 - y * y);
      ceu.position
        .copy(alvo)
        .addScaledVector(new Vector3(r * Math.cos(phi), y + 0.03, r * Math.sin(phi)), raio * 2);
      const [dx, dy] = [halton(i, 13) - 0.5, halton(i, 17) - 0.5];
      camera.setViewOffset(largura, altura, dx, dy, largura, altura);
      renderer.setRenderTarget(this.amostra);
      renderer.render(cena, camera);

      renderer.setRenderTarget(this.soma);
      if (i === 1) renderer.clear();
      renderer.autoClear = false;
      this.somar1.render(renderer);
      renderer.autoClear = true;
    }
    this.total.value = this.amostras;
    renderer.setRenderTarget(null);
    this.revelar1.render(renderer);
  }

  private projetar({ montada, camera }: Palco): Quadro['pontos'] {
    const emPorcento = (v: number) => Math.round((v + 1) * 500) / 10;
    return Object.fromEntries(
      Object.entries(montada.pontos).map(([id, p]) => {
        const { x, y } = new Vector3(...p).project(camera);
        return [id, [emPorcento(x), emPorcento(-y)]];
      }),
    );
  }

  private palco(nome: NomeDaCena): Palco {
    const pronto = this.palcos.get(nome);
    if (pronto) return pronto;

    const montada = CENAS[nome](this.materiais);
    const [largura, altura] = montada.tamanho;
    const cena = new Scene();
    cena.add(montada.grupo, new HemisphereLight('#FFFFFF', '#C9CCCB', 0.75));

    const sombra = new ShadowMaterial({ opacity: 0.4 });
    // A sombra some antes da borda da imagem, para não aparecer cortada.
    sombra.onBeforeCompile = (s) => {
      s.uniforms.tamanho = this.tamanho;
      s.fragmentShader = s.fragmentShader
        .replace('void main() {', 'uniform vec2 tamanho;\nvoid main() {')
        .replace(
          '#include <tonemapping_fragment>',
          `vec2 borda = min(gl_FragCoord.xy, tamanho - gl_FragCoord.xy) / (tamanho.y * 0.2);
          borda = smoothstep(0.0, 1.0, borda);
          gl_FragColor.a *= borda.x * borda.y;
          #include <tonemapping_fragment>`,
        );
    };
    const chao = new Mesh(new PlaneGeometry(4000, 4000), sombra);
    chao.rotation.x = -Math.PI / 2;
    chao.position.y = (nome.endsWith('parede') ? -20 : 0) - 0.02;
    chao.receiveShadow = true;
    cena.add(chao);

    const luz = (cor: string, intensidade: number) => {
      const l = new DirectionalLight(cor, intensidade);
      l.castShadow = true;
      l.shadow.mapSize.set(2048, 2048);
      l.shadow.bias = -0.0003;
      l.shadow.normalBias = 0.12;
      l.shadow.camera.near = 1;
      cena.add(l, l.target);
      return l;
    };
    const palco: Palco = {
      montada,
      cena,
      camera: new PerspectiveCamera(nome === 'espessuras' ? 9 : 20, largura / altura, 10, 9000),
      sol: luz('#FFFAF3', 2.15),
      ceu: luz('#F8FAFD', 2.5),
      contorno: contornar(montada.grupo),
      distancia: 0,
    };
    this.palcos.set(nome, palco);

    const { giro, elevacao } = montada.camera;
    const direcao = new Vector3(
      Math.sin(giro * GRAU) * Math.cos(elevacao * GRAU),
      Math.sin(elevacao * GRAU),
      Math.cos(giro * GRAU) * Math.cos(elevacao * GRAU),
    );
    palco.distancia = enquadrar(palco.camera, palco.contorno, direcao, 0).distancia;
    return palco;
  }
}

let estudio: Estudio | undefined;

export function abrirEstudio(): Estudio {
  return (estudio ??= new Estudio());
}
