import { cn } from 'cn';
import { ChevronDownIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

export function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative" data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        className={cn(
          'h-12 appearance-none w-full min-w-0 rounded-lg border-[1.5px] border-input bg-white pr-10 pl-3.5 text-base text-grafite transition-colors placeholder:text-secundario hover:border-grafite disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-2 aria-invalid:border-acima',
          className,
        )}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  );
}
