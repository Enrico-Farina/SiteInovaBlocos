import { cn } from 'cn';
import { FileIcon, UploadIcon, XIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Button } from '@/componentes/ui/button';
import { linkWhatsapp } from '@/dados/empresa';

const TIPOS = /\.(pdf|docx?|jpe?g|png|gif|dwg)$/i;
const LIMITE = 25 * 1024 * 1024;

export const tamanho = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;

/** Separa o que pode ser enviado do que não pode, com o motivo. */
export function conferir(novos: readonly File[], atuais: readonly File[]) {
  const aceitos: File[] = [];
  const recusados: string[] = [];
  for (const f of novos) {
    if (!TIPOS.test(f.name)) recusados.push(`${f.name}: formato não aceito.`);
    else if (f.size > LIMITE) recusados.push(`${f.name}: passa de 25 MB.`);
    else if (![...atuais, ...aceitos].some((a) => a.name === f.name && a.size === f.size))
      aceitos.push(f);
  }
  return { aceitos, recusados };
}

export function Anexos({
  arquivos,
  aoMudar,
  className,
}: {
  arquivos: readonly File[];
  aoMudar: (arquivos: readonly File[]) => void;
  className?: string;
}) {
  const id = useId();
  const [recusados, setRecusados] = useState<readonly string[]>([]);
  const [sobre, setSobre] = useState(false);
  const incluir = (lista: FileList | null) => {
    const r = conferir([...(lista ?? [])], arquivos);
    setRecusados(r.recusados);
    if (r.aceitos.length) aoMudar([...arquivos, ...r.aceitos]);
  };
  return (
    <div className={className}>
      <p id={`${id}-t`} className="mb-1.5 text-[0.9375rem] font-semibold">
        Projeto, planta ou fotos <span className="font-normal text-secundario">(opcional)</span>
      </p>
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setSobre(true);
        }}
        onDragLeave={() => setSobre(false)}
        onDrop={(e) => {
          e.preventDefault();
          setSobre(false);
          incluir(e.dataTransfer.files);
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 border-dashed border-secundario p-6 text-center transition-colors focus-within:outline-3 focus-within:outline-offset-3 hover:border-grafite hover:bg-concreto',
          sobre && 'border-grafite bg-inova-fundo',
        )}
      >
        <UploadIcon className="size-7" aria-hidden />
        <span className="font-semibold">Escolha os arquivos ou arraste para cá</span>
        <span className="text-sm text-secundario">
          PDF, DWG, DOC, JPG, PNG ou GIF, com até 25 MB cada
        </span>
        <input
          id={id}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.dwg"
          aria-labelledby={`${id}-t`}
          className="sr-only"
          onChange={(e) => {
            incluir(e.target.files);
            e.target.value = '';
          }}
        />
      </label>
      {recusados.length > 0 && (
        <ul role="alert" className="mt-2 text-[0.9375rem] font-semibold text-acima">
          {recusados.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      )}
      {arquivos.length > 0 && (
        <>
          <ul className="mt-3 divide-y divide-concreto-medio border-y border-concreto-medio">
            {arquivos.map((f) => (
              <li key={`${f.name}-${f.size}`} className="flex items-center gap-3 py-1.5">
                <FileIcon className="size-5 shrink-0" aria-hidden />
                <span className="min-w-0 grow truncate">{f.name}</span>
                <span className="numeros shrink-0 text-sm text-secundario">{tamanho(f.size)}</span>
                <button
                  type="button"
                  aria-label={`Tirar ${f.name}`}
                  onClick={() => aoMudar(arquivos.filter((a) => a !== f))}
                  className="grid size-11 shrink-0 place-content-center rounded-lg hover:bg-concreto"
                >
                  <XIcon className="size-5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-secundario">
            Os arquivos seguem pelo WhatsApp, no passo seguinte ao envio do pedido.
          </p>
        </>
      )}
    </div>
  );
}

/** Depois do pedido: abre o compartilhamento do aparelho ou, sem ele, a conversa no WhatsApp. */
export function EnviarAnexos({ arquivos, nome }: { arquivos: readonly File[]; nome: string }) {
  const texto = `Olá! Sou ${nome || 'cliente do site'} e acabei de pedir um orçamento pelo site. Seguem os arquivos do projeto.`;
  const files = [...arquivos];
  const compartilha = typeof navigator !== 'undefined' && !!navigator.canShare?.({ files });
  return (
    <div className="mt-5 rounded-lg bg-white p-5">
      <p className="font-bold">
        Falta enviar {files.length === 1 ? 'o arquivo' : `os ${files.length} arquivos`}
      </p>
      <p className="mt-1 text-base">
        Abra a conversa e anexe: {files.map((f) => f.name).join(', ')}.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button asChild>
          <a href={linkWhatsapp(texto)} target="_blank" rel="noopener noreferrer">
            <IconeWhatsapp className="size-5" />
            Abrir a conversa
          </a>
        </Button>
        {compartilha && (
          <Button
            variant="contorno"
            onClick={() => void navigator.share({ files, text: texto }).catch(() => undefined)}
          >
            Compartilhar os arquivos
          </Button>
        )}
      </div>
    </div>
  );
}
