export const MARCA = 'Inova Blocos Paredes Prontas';
export const SITE = 'https://inovablocos.com.br';

export const TELEFONE = '(19) 99932-2002';
export const WHATSAPP = '5519999322002';
export const EMAIL = 'franquiainovablocos@gmail.com';
export const ENDERECO =
  'Rua Dr. Mario Natividade, 936, Bloco 1-141, Taquaral, Campinas/SP, CEP 13076-112';
export const CNPJ = '55.413.649/0001-26';
export const HORARIO = 'Segunda a sexta, das 8h às 18h';

export const APOSTILA = '/PDFs/Apostila Informativa Inova Blocos Paredes Prontas.pdf';
export const FICHA_TECNICA = '/PDFs/Ficha Técnica Inova Blocos Paredes Prontas.pdf';

/**
 * Por onde os três formulários enviam. Está no WhatsApp porque a conexão do EmailJS com o Gmail
 * expirou. Para voltar ao e-mail: reconecte o Gmail no painel do EmailJS e troque para 'email'.
 */
export const ENVIO_DOS_FORMULARIOS: 'email' | 'whatsapp' = 'whatsapp';

/** Atalhos em `public/`. O destino de cada um muda lá, sem mexer no site. */
export const LAUDOS_COMPLETOS = '/laudos/';
export const MATERIAL_TECNICO = '/materialtecnico/';
export const VIDEOS_DE_INSTALACAO = '/instalacao/';

export const linkWhatsapp = (mensagem?: string, numero = WHATSAPP) =>
  `https://wa.me/${numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`;
