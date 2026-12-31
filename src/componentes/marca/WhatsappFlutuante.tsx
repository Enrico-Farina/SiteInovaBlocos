import { IconeWhatsapp } from '@/componentes/Icones';
import { linkWhatsapp } from '@/dados/empresa';

export function WhatsappFlutuante() {
  return (
    <a
      href={linkWhatsapp('Olá! Vim pelo site e quero saber mais sobre as paredes prontas.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp, abre em outra aba"
      className="fixed right-4 bottom-4 z-30 grid size-15 place-content-center rounded-full border-2 border-white bg-[#128c4b] text-white shadow-lg shadow-grafite/40 transition-transform hover:-translate-y-1 lg:right-6 lg:bottom-6"
    >
      <IconeWhatsapp className="size-8" />
    </a>
  );
}
