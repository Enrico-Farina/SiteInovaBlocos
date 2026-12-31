import type { ReactNode } from 'react';
import { Link } from 'react-router';
import {
  APOSTILA,
  CNPJ,
  EMAIL,
  ENDERECO,
  FICHA_TECNICA,
  HORARIO,
  LAUDOS_COMPLETOS,
  MATERIAL_TECNICO,
  TELEFONE,
  VIDEOS_DE_INSTALACAO,
  linkWhatsapp,
} from '@/dados/empresa';
import { Logo } from './Logo';
import { RedesSociais } from './RedesSociais';

const LINK =
  'inline-block py-1.5 underline decoration-white/35 underline-offset-4 hover:decoration-obra';

const SITE = [
  ['/#sobre', 'Sobre nós'],
  ['/#vantagens', 'Vantagens'],
  ['/#produtos', 'Produtos'],
  ['/sistema', 'Sistema IBPP'],
  ['/obras', 'Obras executadas'],
  ['/onde-encontrar', 'Onde encontrar'],
  ['/seja-franqueado', 'Seja um franqueado'],
  ['/orcamento', 'Orçamento em 24 horas'],
  ['/area-franqueado', 'Área do franqueado'],
] as const;

export function Rodape() {
  return (
    <footer className="sobre-escuro bg-grafite pt-14 pb-24 text-white lg:pb-10">
      <div className="moldura grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.3fr_1fr_1.3fr]">
        <div>
          <div className="w-fit bg-white p-3">
            <Logo className="h-36" />
          </div>
          <RedesSociais className="mt-6 -ml-1.5 justify-start" />
        </div>
        <Coluna titulo="Site" className="columns-2 gap-6">
          {SITE.map(([para, texto]) => (
            <li key={para}>
              <Link to={para} className={LINK}>
                {texto}
              </Link>
            </li>
          ))}
        </Coluna>
        <Coluna titulo="Para baixar e consultar">
          <Externo href={APOSTILA} baixar>
            Apostila do sistema (PDF)
          </Externo>
          <Externo href={FICHA_TECNICA} baixar>
            Ficha técnica (PDF)
          </Externo>
          <Externo href={LAUDOS_COMPLETOS}>Laudos do SENAI</Externo>
          <Externo href={MATERIAL_TECNICO}>Material técnico</Externo>
          <Externo href={VIDEOS_DE_INSTALACAO}>Vídeos de instalação</Externo>
        </Coluna>
        <Coluna titulo="Contato">
          <Externo href={linkWhatsapp()}>WhatsApp {TELEFONE}</Externo>
          <li>
            <a href={`mailto:${EMAIL}`} className={`${LINK} break-all`}>
              {EMAIL}
            </a>
          </li>
          <li className="py-1.5 text-white/80">{HORARIO}</li>
          <li className="py-1.5 text-white/80">{ENDERECO}</li>
        </Coluna>
      </div>
      <p className="moldura mt-10 text-sm text-white/75">
        <span className="block border-t border-white/20 pt-6">
          © {new Date().getFullYear()} Franquia Inova Blocos Ltda. CNPJ {CNPJ}. Todos os direitos
          reservados.
        </span>
      </p>
    </footer>
  );
}

function Coluna({
  titulo,
  className,
  children,
}: {
  titulo: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="font-bold">{titulo}</h2>
      <ul className={`mt-1.5 text-[0.9875rem] ${className ?? ''}`}>{children}</ul>
    </div>
  );
}

function Externo({
  href,
  baixar,
  children,
}: {
  href: string;
  baixar?: boolean;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        className={LINK}
        {...(baixar ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    </li>
  );
}
