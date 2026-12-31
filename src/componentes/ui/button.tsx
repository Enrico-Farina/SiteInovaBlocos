import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full text-center font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-obra text-grafite hover:bg-[#f2b600]',
        escuro: 'bg-grafite text-white hover:bg-[#333c43]',
        contorno: 'border-2 border-grafite bg-transparent text-grafite hover:bg-grafite/8',
        claro: 'bg-white text-grafite hover:bg-inova',
        discreto:
          'text-grafite underline decoration-concreto-medio decoration-2 underline-offset-4 hover:decoration-grafite',
      },
      size: {
        default: 'min-h-12 px-5 py-2.5',
        sm: 'min-h-11 px-3.5 py-2 text-[0.9375rem]',
        lg: 'min-h-14 px-7 py-3 text-lg',
        icon: 'size-11',
        texto: 'min-h-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button';
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
