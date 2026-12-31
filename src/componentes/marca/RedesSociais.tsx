import { cn } from 'cn';
import { useId } from 'react';

/** Os canais oficiais da Inova Blocos, cada ícone nas cores da própria rede. */
const REDES = [
  {
    nome: 'YouTube',
    endereco: 'https://www.youtube.com/@FranquiaInovaBlocos',
    fundo: '#ff0000',
    desenho: 'M9.6 7.2v9.6l8-4.8-8-4.8Z',
  },
  {
    nome: 'Instagram',
    endereco: 'https://www.instagram.com/inovablocos',
    fundo: 'degrade',
    desenho:
      'M8.2 4.5h7.6a3.7 3.7 0 0 1 3.7 3.7v7.6a3.7 3.7 0 0 1-3.7 3.7H8.2a3.7 3.7 0 0 1-3.7-3.7V8.2a3.7 3.7 0 0 1 3.7-3.7Zm0 1.6a2.1 2.1 0 0 0-2.1 2.1v7.6c0 1.2.9 2.1 2.1 2.1h7.6a2.1 2.1 0 0 0 2.1-2.1V8.2a2.1 2.1 0 0 0-2.1-2.1H8.2Zm3.8 2.2a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4Zm0 1.6a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2Zm4-2.8a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9Z',
  },
  {
    nome: 'TikTok',
    endereco: 'https://www.tiktok.com/@inovablocos',
    fundo: '#010101',
    desenho:
      'M12.7 4.5h2.4c.2 1.7 1.2 2.8 2.9 2.9v2.4c-1.1 0-2.1-.3-2.9-.9v4.8a4.7 4.7 0 1 1-4.1-4.7v2.5a2.2 2.2 0 1 0 1.7 2.1V4.5Z',
  },
  {
    nome: 'Facebook',
    endereco: 'https://www.facebook.com/Inovablocos',
    fundo: '#1877f2',
    desenho:
      'M13.4 20v-6.9h2.3l.4-2.7h-2.7V8.7c0-.8.3-1.4 1.4-1.4h1.4V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2H8.3v2.7h2.3V20h2.8Z',
  },
];

/** As sombras ciano e vermelha do símbolo do TikTok. */
const SOMBRAS_DO_TIKTOK = [
  ['#25f4ee', -0.6],
  ['#fe2c55', 0.6],
] as const;

export function RedesSociais({ className }: { className?: string }) {
  const degrade = useId();
  return (
    <ul
      aria-label="Redes sociais da Inova Blocos"
      className={cn('flex justify-center gap-2', className)}
    >
      {REDES.map(({ nome, endereco, fundo, desenho }) => (
        <li key={nome}>
          <a
            href={endereco}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${nome} da Inova Blocos, abre em outra aba`}
            className="grid size-11 place-content-center rounded-xl transition-transform hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" fillRule="evenodd" className="size-8" aria-hidden>
              {fundo === 'degrade' && (
                <radialGradient id={degrade} cx="0.3" cy="1.05" r="1.15">
                  <stop offset="0" stopColor="#fdd45c" />
                  <stop offset="0.3" stopColor="#f9552f" />
                  <stop offset="0.6" stopColor="#d62976" />
                  <stop offset="1" stopColor="#4f5bd5" />
                </radialGradient>
              )}
              <rect
                width="24"
                height="24"
                rx="6"
                fill={fundo === 'degrade' ? `url(#${degrade})` : fundo}
              />
              {nome === 'TikTok' &&
                SOMBRAS_DO_TIKTOK.map(([cor, x]) => (
                  <path key={cor} d={desenho} fill={cor} transform={`translate(${x} ${x / 2})`} />
                ))}
              <path d={desenho} fill="#fff" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
