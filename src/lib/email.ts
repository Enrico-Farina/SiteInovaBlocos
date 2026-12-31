/**
 * Envio pelo EmailJS, o mesmo serviço e modelo que o site já usava. A chave é pública por desenho:
 * quem protege a conta é a lista de domínios permitidos, no painel do EmailJS.
 */
const SERVICO = 'service_mpge6tm';
const MODELO = 'template_hycqvl4';
const CHAVE = '7xvKtfgNultZvCa_E';

export interface Mensagem {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function enviarEmail(mensagem: Mensagem): Promise<void> {
  const { default: emailjs } = await import('@emailjs/browser');
  await emailjs.send(
    SERVICO,
    MODELO,
    { ...mensagem },
    { publicKey: CHAVE, limitRate: { id: 'site', throttle: 5000 } },
  );
}

/** O mesmo conteúdo do e-mail, pronto para a conversa no WhatsApp. */
export const textoDaConversa = (m: Mensagem) => `${m.subject}\n\n${m.message}`;

/** Junta as respostas em um texto só, porque o modelo do e-mail tem um único campo de mensagem. */
export const emTexto = (linhas: readonly (readonly [rotulo: string, valor: string])[]) =>
  linhas
    .filter(([, valor]) => valor.trim())
    .map(([rotulo, valor]) => `${rotulo}: ${valor.trim()}`)
    .join('\n');
