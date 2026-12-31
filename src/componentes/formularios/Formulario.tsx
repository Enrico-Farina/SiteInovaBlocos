import { cn } from 'cn';
import { SendIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Button } from '@/componentes/ui/button';
import { EMAIL, ENVIO_DOS_FORMULARIOS, linkWhatsapp } from '@/dados/empresa';
import { enviarEmail, textoDaConversa, type Mensagem } from '@/lib/email';

type Estado = 'preenchendo' | 'enviando' | 'enviado' | 'falhou' | 'na-conversa';

const PELO_WHATSAPP = ENVIO_DOS_FORMULARIOS === 'whatsapp';

/** Lê o valor de um campo pelo nome. */
export type Leitor = (nome: string) => string;

/**
 * Envio dos três formulários do site, por e-mail ou pelo WhatsApp (`ENVIO_DOS_FORMULARIOS`).
 *
 * No WhatsApp, abre a conversa com o texto pronto. O site não tem como saber se a pessoa tocou em
 * enviar, então não diz que enviou, e o formulário continua preenchido. Por e-mail, só diz que enviou depois que o serviço confirma; se falhar,
 * o que foi digitado continua na tela e pode seguir pelo WhatsApp.
 */
export function Formulario({
  montar,
  botao,
  confirmacao,
  anexar,
  className,
  children,
}: {
  montar: (ler: Leitor) => Mensagem;
  botao: string;
  /** O que aparece no lugar do formulário depois do envio. */
  confirmacao: (outro: () => void) => ReactNode;
  /** Nomes dos arquivos que a pessoa precisa anexar na conversa. */
  anexar?: readonly string[];
  className?: string;
  children: ReactNode;
}) {
  const [estado, setEstado] = useState<Estado>('preenchendo');
  const [texto, setTexto] = useState('');
  const aviso = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (estado !== 'preenchendo' && estado !== 'enviando') aviso.current?.focus();
  }, [estado]);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === 'enviando') return;
    const dados = new FormData(e.currentTarget);
    const ler: Leitor = (nome) => String(dados.get(nome) ?? '');
    const mensagem = montar(ler);
    const conversa = textoDaConversa(mensagem);
    setTexto(conversa);
    // Campo invisível: só robôs preenchem.
    if (ler('site')) return setEstado('enviado');
    if (PELO_WHATSAPP) {
      window.open(linkWhatsapp(conversa), '_blank', 'noopener,noreferrer');
      setEstado('na-conversa');
      return;
    }
    setEstado('enviando');
    try {
      await enviarEmail(mensagem);
      setEstado('enviado');
    } catch {
      setEstado('falhou');
    }
  }

  if (estado === 'enviado') {
    return (
      <div ref={aviso} tabIndex={-1} role="status" className={className}>
        {confirmacao(() => setEstado('preenchendo'))}
      </div>
    );
  }
  return (
    <form onSubmit={enviar} className={cn('grid gap-5 sm:grid-cols-2', className)}>
      {children}
      <div aria-hidden className="absolute -left-[999rem]">
        <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-label="Não preencha" />
      </div>
      {estado === 'na-conversa' && (
        <div
          ref={aviso}
          tabIndex={-1}
          role="status"
          className="rounded-lg border-2 border-inova-escuro bg-inova-fundo p-4 sm:col-span-2"
        >
          <p className="font-bold">Falta tocar em enviar no WhatsApp.</p>
          <p className="mt-1">
            Abrimos a conversa com o seu texto pronto. Se ela não apareceu,{' '}
            <a
              href={linkWhatsapp(texto)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              abra por aqui
            </a>
            .
          </p>
          {!!anexar?.length && (
            <p className="mt-2">
              Depois, anexe na mesma conversa: <strong>{anexar.join(', ')}</strong>.
            </p>
          )}
        </div>
      )}
      {estado === 'falhou' && (
        <div
          ref={aviso}
          tabIndex={-1}
          role="alert"
          className="rounded-lg border-2 border-acima p-4 sm:col-span-2"
        >
          <p className="font-bold">Não conseguimos enviar agora.</p>
          <p className="mt-1">
            Nada foi perdido. Tente de novo ou{' '}
            <a
              href={linkWhatsapp(texto)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              mande o mesmo texto pelo WhatsApp
            </a>
            .
          </p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <Button type="submit" size="lg" disabled={estado === 'enviando'} className="max-sm:w-full">
          {PELO_WHATSAPP ? (
            <IconeWhatsapp className="size-5" />
          ) : (
            <SendIcon className="size-5" aria-hidden />
          )}
          {estado === 'enviando' ? 'Enviando…' : PELO_WHATSAPP ? `${botao} pelo WhatsApp` : botao}
        </Button>
        <p className="max-w-[40ch] text-sm text-secundario">
          {PELO_WHATSAPP
            ? 'Abre uma conversa com a Inova Blocos, com as suas respostas já escritas.'
            : 'Seus dados vão por e-mail para a equipe da Inova Blocos, só para responder a você.'}
        </p>
      </div>
    </form>
  );
}

export function Enviado({
  titulo,
  outro,
  children,
}: {
  titulo: string;
  outro: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-xl bg-inova-fundo p-6 lg:p-8">
      <p className="titulo text-2xl lg:text-3xl">{titulo}</p>
      <div className="mt-3 max-w-[56ch] text-lg">{children}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="escuro">
          <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">
            <IconeWhatsapp className="size-5" />
            Falar no WhatsApp
          </a>
        </Button>
        <Button variant="contorno" onClick={outro}>
          Enviar outra mensagem
        </Button>
      </div>
      <p className="mt-5 text-[0.9375rem] text-secundario">
        Se preferir, escreva para{' '}
        <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
          {EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
