import { ExternalLinkIcon } from 'lucide-react';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';
import {
  APOSTILA,
  EMAIL,
  FICHA_TECNICA,
  LAUDOS_COMPLETOS,
  MATERIAL_TECNICO,
  VIDEOS_DE_INSTALACAO,
  linkWhatsapp,
} from '@/dados/empresa';

const MATERIAIS = [
  ['Material técnico', 'Manuais e ficha técnica, na pasta da franqueadora.', MATERIAL_TECNICO],
  ['Laudos do SENAI', 'Os relatórios completos dos ensaios.', LAUDOS_COMPLETOS],
  ['Vídeos de instalação', 'A playlist para treinar a equipe de montagem.', VIDEOS_DE_INSTALACAO],
  ['Apostila do sistema', 'O PDF para apresentar a clientes e engenheiros.', APOSTILA],
  ['Ficha técnica', 'Medidas, composição e consumo em PDF.', FICHA_TECNICA],
] as const;

/** Ainda sem login: um acesso de verdade precisa de servidor. Aqui só entra material aberto. */
export default function AreaFranqueado() {
  return (
    <>
      <Topo
        titulo="Área do franqueado"
        texto="Os materiais da rede em um lugar só. O acesso com senha ainda está em implantação."
      />
      <div className="moldura grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[1.7fr_1fr] lg:py-24">
        <ul className="divide-y divide-concreto-medio border-y-2 border-grafite">
          {MATERIAIS.map(([titulo, texto, href]) => (
            <li key={titulo}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-5"
              >
                <span>
                  <span className="block text-xl font-bold group-hover:underline">{titulo}</span>
                  <span className="text-secundario">{texto}</span>
                </span>
                <ExternalLinkIcon className="size-6 shrink-0" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <aside className="self-start rounded-xl bg-inova-fundo p-6 lg:p-8">
          <h2 className="titulo text-2xl">Precisa de suporte?</h2>
          <p className="mt-3">Fale com a franqueadora sobre pedidos, treinamento e materiais.</p>
          <Button asChild variant="escuro" className="mt-5">
            <a
              href={linkWhatsapp('Olá! Sou franqueado e preciso de suporte.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeWhatsapp className="size-5" />
              Falar com o suporte
            </a>
          </Button>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 block font-semibold break-all underline underline-offset-4"
          >
            {EMAIL}
          </a>
        </aside>
      </div>
    </>
  );
}
