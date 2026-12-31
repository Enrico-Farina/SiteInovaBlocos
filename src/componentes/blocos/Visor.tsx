import { cn } from 'cn';
import { Rotate3dIcon, RotateCcwIcon } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useWebGL } from '@/lib/preferencias';
import type { Estudio } from './estudio';
import { DESCRICAO } from './descricoes';
import imagens from './imagens.json';
import type { ModeloDeBloco } from './modelos';

const GRAUS_POR_PIXEL = 0.5;
const PASSO_DO_TECLADO = 15;
/** Amostras de luz com a peça parada. Em movimento são poucas, para acompanhar a mão. */
const AMOSTRAS_PARADA = 192;
let amostrasEmMovimento = 12;

const SETAS: Record<string, readonly [giro: number, elevacao: number]> = {
  ArrowLeft: [PASSO_DO_TECLADO, 0],
  ArrowRight: [-PASSO_DO_TECLADO, 0],
  ArrowUp: [0, -PASSO_DO_TECLADO],
  ArrowDown: [0, PASSO_DO_TECLADO],
};

let carregando: Promise<Estudio> | undefined;
const carregarEstudio = () =>
  (carregando ??= import('./estudio').then(({ abrirEstudio }) => abrirEstudio()));

/** Conduz os quadros de um desenho: poucas amostras durante o giro, refino quando para. */
function criarGiro(
  nome: ModeloDeBloco['id'],
  tela: HTMLCanvasElement,
  aoDesenhar: () => void,
  aoFalhar: () => void,
) {
  const vista = { giro: 0, elevacao: 0 };
  const eu = {};
  let estudio: Estudio | undefined;
  let mudou = false;
  let encerrado = false;
  let pedido = 0;
  let anterior = 0;
  let feitas = AMOSTRAS_PARADA;

  const agendar = () => {
    if (!pedido && !encerrado) pedido = requestAnimationFrame(desenhar);
  };

  function desenhar(agora: number) {
    pedido = 0;
    if (!estudio) {
      carregarEstudio().then((e) => {
        estudio = e;
        agendar();
      }, aoFalhar);
      return;
    }
    const posicionar = (e: Estudio) => {
      const { largura, altura } = imagens[nome];
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.min(largura, Math.max(1, Math.round(tela.clientWidth * escala)));
      e.dono = eu;
      return e.posicionar(nome, vista, w, Math.round((w * altura) / largura));
    };
    if (mudou) {
      // Ajusta a qualidade do movimento à placa de vídeo, para o giro continuar solto.
      const intervalo = agora - anterior;
      if (anterior && intervalo > 34) {
        amostrasEmMovimento = Math.max(1, Math.floor(amostrasEmMovimento * 0.7));
      } else if (anterior && intervalo < 20) {
        amostrasEmMovimento = Math.min(24, amostrasEmMovimento + 1);
      }
      anterior = agora;
      mudou = false;
      const quadro = posicionar(estudio);
      Object.assign(vista, quadro.vista);
      estudio.refinar(amostrasEmMovimento);
      feitas = estudio.amostras;
      pintar(estudio.tela);
      aoDesenhar();
    } else {
      anterior = 0;
      if (feitas >= AMOSTRAS_PARADA) return;
      if (estudio.dono !== eu) {
        // Outro desenho está em uso: espera ele terminar e retoma daqui.
        const livre = estudio.dono === null || estudio.amostras >= AMOSTRAS_PARADA;
        if (livre) posicionar(estudio);
      }
      if (estudio.dono === eu) {
        estudio.refinar(Math.max(8, amostrasEmMovimento));
        if (estudio.amostras > feitas) {
          feitas = estudio.amostras;
          pintar(estudio.tela);
        }
      }
    }
    agendar();
  }

  function pintar(imagem: HTMLCanvasElement) {
    const { width, height } = imagem;
    if (tela.width !== width || tela.height !== height) Object.assign(tela, { width, height });
    const ctx = tela.getContext('2d')!;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(imagem, 0, 0);
  }

  const liberar = () => {
    cancelAnimationFrame(pedido);
    pedido = 0;
    if (estudio?.dono === eu) estudio.dono = null;
  };

  return {
    girar(giro: number, elevacao: number) {
      vista.giro += giro;
      vista.elevacao += elevacao;
      mudou = true;
      agendar();
    },
    voltar() {
      Object.assign(vista, { giro: 0, elevacao: 0 });
      mudou = false;
      feitas = AMOSTRAS_PARADA;
      liberar();
    },
    encerrar() {
      encerrado = true;
      liberar();
    },
  };
}

/**
 * Um dos dois modelos de bloco, que gira ao arrastar. Começa como foto; o modelo 3D só aparece no primeiro giro.
 */
export function Visor({ nome, className }: { nome: ModeloDeBloco['id']; className?: string }) {
  const { largura, altura } = imagens[nome];
  const webgl = useWebGL();
  const [falhou, setFalhou] = useState(false);
  const gira = webgl && !falhou;
  const [girado, setGirado] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const giro = useRef<ReturnType<typeof criarGiro>>(null);
  const mao = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!gira) return;
    const g = criarGiro(
      nome,
      tela.current!,
      () => setGirado(true),
      () => setFalhou(true),
    );
    giro.current = g;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const observador = new IntersectionObserver(([alvo]) => {
      clearTimeout(espera);
      if (!alvo?.isIntersecting) return;
      // Espera a rolagem parar no desenho antes de montar o modelo.
      espera = setTimeout(() => {
        observador.disconnect();
        carregarEstudio().then(
          (e) => e.preparar(nome),
          () => setFalhou(true),
        );
      }, 500);
    });
    observador.observe(area.current!);
    return () => {
      clearTimeout(espera);
      observador.disconnect();
      g.encerrar();
    };
  }, [nome, gira]);

  const imagem = (
    <img
      src={`/imagens/blocos/${nome}.webp`}
      alt={gira ? '' : DESCRICAO[nome]}
      width={largura}
      height={altura}
      decoding="async"
      draggable={false}
      className={cn('h-auto w-full', girado && 'opacity-0')}
    />
  );
  if (!gira) return <div className={className}>{imagem}</div>;

  const aoPegar = (e: PointerEvent) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    mao.current = { x: e.clientX, y: e.clientY };
  };
  const aoMover = (e: PointerEvent) => {
    if (!mao.current) return;
    const [dx, dy] = [e.clientX - mao.current.x, e.clientY - mao.current.y];
    if (!dx && !dy) return;
    mao.current = { x: e.clientX, y: e.clientY };
    giro.current?.girar(-dx * GRAUS_POR_PIXEL, dy * GRAUS_POR_PIXEL);
  };
  const aoSoltar = () => {
    mao.current = null;
  };
  const aoTeclar = (e: KeyboardEvent) => {
    const seta = SETAS[e.key];
    if (!seta) return;
    e.preventDefault();
    giro.current?.girar(...seta);
  };

  return (
    <div className={cn('@container relative', className)}>
      {/* Gira com o mouse, o dedo e o teclado, por isso recebe foco e eventos. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        ref={area}
        role="application"
        aria-roledescription="desenho em 3D"
        aria-label={`${DESCRICAO[nome]}. Use as setas do teclado para girar.`}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        onKeyDown={aoTeclar}
        onPointerDown={aoPegar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        {imagem}
        <canvas
          ref={tela}
          className={cn('absolute inset-0 size-full', !girado && 'invisible')}
          aria-hidden
        />
      </div>
      {girado ? (
        <button
          type="button"
          onClick={() => {
            giro.current?.voltar();
            setGirado(false);
          }}
          aria-label="Voltar à vista inicial"
          title="Voltar à vista inicial"
          className="absolute top-0 right-0 flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-xl border border-concreto-medio bg-white px-1.5 text-[0.8125rem] leading-none font-semibold text-grafite hover:border-grafite"
        >
          <RotateCcwIcon className="size-4" aria-hidden />
          <span className="hidden @3xs:inline">Vista inicial</span>
        </button>
      ) : (
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-xl bg-white/85 px-1.5 text-[0.8125rem] leading-none font-semibold text-grafite"
        >
          <Rotate3dIcon className="size-4" />
          <span className="hidden @3xs:inline">Arraste para girar</span>
        </span>
      )}
    </div>
  );
}
