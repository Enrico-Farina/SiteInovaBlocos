import { cn } from 'cn';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { Input } from '@/componentes/ui/input';
import { NativeSelect } from '@/componentes/ui/native-select';
import { Textarea } from '@/componentes/ui/textarea';

function Moldura({
  id,
  rotulo,
  obrigatorio,
  className,
  children,
}: {
  id: string;
  rotulo: string;
  obrigatorio?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <label htmlFor={id} className="text-[0.9375rem] leading-snug font-semibold">
        {rotulo}
        {!obrigatorio && <span className="font-normal text-secundario"> (opcional)</span>}
      </label>
      {children}
    </div>
  );
}

type Comum = { rotulo: string; className?: string };

export function Campo({ rotulo, className, ...props }: Comum & ComponentProps<'input'>) {
  const id = useId();
  return (
    <Moldura id={id} rotulo={rotulo} obrigatorio={props.required} className={className}>
      <Input id={id} {...props} />
    </Moldura>
  );
}

export function AreaDeTexto({ rotulo, className, ...props }: Comum & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <Moldura id={id} rotulo={rotulo} obrigatorio={props.required} className={className}>
      <Textarea id={id} {...props} />
    </Moldura>
  );
}

export function Escolha({
  rotulo,
  className,
  opcoes,
  ...props
}: Comum & ComponentProps<'select'> & { opcoes: readonly string[] }) {
  const id = useId();
  return (
    <Moldura id={id} rotulo={rotulo} obrigatorio={props.required} className={className}>
      <NativeSelect id={id} defaultValue="" {...props}>
        <option value="">Selecione uma opção</option>
        {opcoes.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </NativeSelect>
    </Moldura>
  );
}
