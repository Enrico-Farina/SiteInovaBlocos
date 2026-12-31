import { cn } from 'cn';
import { DESCRICAO, type NomeIlustracao } from './descricoes';
import imagens from './imagens.json';

type Marca = readonly [ponto: string, texto: string];

const pontosDe = (nome: NomeIlustracao): Partial<Record<string, number[]>> => imagens[nome].pontos;

function Imagem({ nome, alt }: { nome: NomeIlustracao; alt: string }) {
  const { largura, altura } = imagens[nome];
  return (
    <img
      src={`/imagens/blocos/${nome}.webp`}
      alt={alt}
      width={largura}
      height={altura}
      loading="lazy"
      decoding="async"
      className="h-auto w-full"
    />
  );
}

/**
 * Imagem parada de um bloco ou de uma parede. Com `marcas`, mostra números sobre a imagem e a
 * legenda embaixo, que continua legível no celular.
 */
export function Ilustracao({
  nome,
  descricao = DESCRICAO[nome],
  marcas = [],
  className,
}: {
  nome: NomeIlustracao;
  /** Vazia quando o texto ao lado já descreve a imagem. */
  descricao?: string;
  marcas?: readonly Marca[];
  className?: string;
}) {
  const pontos = pontosDe(nome);
  return (
    <div className={className}>
      <div className="relative">
        <Imagem nome={nome} alt={descricao} />
        {marcas.map(([ponto], i) => {
          const [x, y] = pontos[ponto] ?? [];
          return (
            <Numero
              key={ponto}
              className="absolute -translate-1/2 outline-2 outline-white"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {i + 1}
            </Numero>
          );
        })}
      </div>
      {marcas.length > 0 && (
        <ol className="mt-4 grid gap-x-6 gap-y-2 text-[0.9375rem] leading-snug sm:grid-cols-2">
          {marcas.map(([ponto, texto], i) => (
            <li key={ponto} className="flex gap-2.5">
              <Numero>{i + 1}</Numero>
              <span className="pt-0.5">{texto}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function Numero({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn(
        'numeros grid size-6 shrink-0 place-content-center bg-obra text-sm leading-none font-bold text-grafite',
        className,
      )}
    >
      {children}
    </span>
  );
}

const COTAS = [
  ['comprimento', '104 cm'],
  ['altura', '54 cm'],
  ['espessura', '10 a 20 cm'],
] as const;

/** O bloco com as cotas de comprimento, altura e espessura. */
export function BlocoComMedidas({ className }: { className?: string }) {
  const { largura, altura } = imagens.vedacao;
  const pontos = pontosDe('vedacao');
  const ponto = (id: string) => {
    const [x = 0, y = 0] = pontos[id] ?? [];
    return { x: (x * largura) / 100, y: (y * altura) / 100 };
  };
  const linhas = COTAS.map(([cota, texto]) => {
    const [a, b] = [ponto(`${cota}1`), ponto(`${cota}2`)];
    const comprimento = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const meio = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    // Direção perpendicular à linha, para o texto ficar do lado de fora do desenho.
    let [nx, ny] = [(b.y - a.y) / comprimento, (a.x - b.x) / comprimento];
    if (nx * (meio.x - largura / 2) + ny * (meio.y - altura / 2) < 0) [nx, ny] = [-nx, -ny];
    return { cota, texto, a, b, meio, nx, ny };
  });
  return (
    <div className={className}>
      <div className="px-[12%] pb-[9%]">
        <div className="relative">
          <Imagem nome="vedacao" alt={`${DESCRICAO.vedacao}, com as medidas`} />
          <svg
            viewBox={`0 0 ${largura} ${altura}`}
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            {linhas.map(({ cota, a, b }) => (
              <line
                key={cota}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#20262B"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {linhas.map(({ cota, texto, meio, nx, ny }) => (
            <span
              key={cota}
              className="numeros absolute text-sm font-semibold whitespace-nowrap sm:text-base"
              style={{
                left: `${(meio.x / largura) * 100}%`,
                top: `${(meio.y / altura) * 100}%`,
                transform: `translate(calc(-50% + ${nx} * (50% + 8px)), calc(-50% + ${ny} * (50% + 8px)))`,
              }}
            >
              {texto}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const ESPESSURAS = [10, 13, 15, 20] as const;

/** As quatro espessuras, na mesma escala. */
export function BlocosPorEspessura({ className }: { className?: string }) {
  const pontos = pontosDe('espessuras');
  return (
    <div className={cn('pb-7', className)}>
      <div className="relative">
        <Imagem nome="espessuras" alt={DESCRICAO.espessuras} />
        {ESPESSURAS.map((cm) => (
          <span
            key={cm}
            className="numeros absolute top-full -translate-x-1/2 font-semibold whitespace-nowrap"
            style={{ left: `${pontos[`e${cm}`]?.[0]}%` }}
          >
            {cm} cm
          </span>
        ))}
      </div>
    </div>
  );
}
