import { cn } from 'cn';
import type { ComponentProps } from 'react';

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'min-h-28 py-3 w-full min-w-0 rounded-lg border-[1.5px] border-input bg-white px-3.5 text-base text-grafite transition-colors placeholder:text-secundario hover:border-grafite disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-2 aria-invalid:border-acima',
        className,
      )}
      {...props}
    />
  );
}
