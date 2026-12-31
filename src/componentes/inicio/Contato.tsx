import type { ReactNode } from 'react';
import { Campo, AreaDeTexto } from '@/componentes/formularios/Campo';
import { Enviado, Formulario } from '@/componentes/formularios/Formulario';
import { EMAIL, ENDERECO, HORARIO, TELEFONE, linkWhatsapp } from '@/dados/empresa';
import { emTexto } from '@/lib/email';
import { aoDigitarTelefone } from '@/lib/telefone';

export function Contato() {
  return (
    <section id="contato" className="bg-concreto py-20 lg:py-28">
      <div className="moldura grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="titulo text-[2rem] lg:text-5xl">Fale com a gente</h2>
          <dl className="mt-8 grid gap-5 text-lg">
            <Linha nome="WhatsApp">
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {TELEFONE}
              </a>
            </Linha>
            <Linha nome="E-mail">
              <a href={`mailto:${EMAIL}`} className="break-all underline underline-offset-4">
                {EMAIL}
              </a>
            </Linha>
            <Linha nome="Atendimento">{HORARIO}</Linha>
            <Linha nome="Endereço">{ENDERECO}</Linha>
          </dl>
        </div>
        <Formulario
          className="rounded-xl bg-white p-6 lg:p-9"
          botao="Enviar mensagem"
          montar={(ler) => ({
            name: ler('name'),
            email: ler('email'),
            phone: ler('phone'),
            subject: ler('subject'),
            message: emTexto([
              ['Nome', ler('name')],
              ['E-mail', ler('email')],
              ['Telefone', ler('phone')],
              ['Mensagem', ler('message')],
            ]),
          })}
          confirmacao={(outro) => (
            <Enviado titulo="Mensagem enviada" outro={outro}>
              <p>Recebemos o seu contato e vamos responder no e-mail informado.</p>
            </Enviado>
          )}
        >
          <Campo rotulo="Nome" name="name" autoComplete="name" required />
          <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
          <Campo
            rotulo="Telefone"
            name="phone"
            type="tel"
            autoComplete="tel"
            onChange={aoDigitarTelefone}
          />
          <Campo rotulo="Assunto" name="subject" required />
          <AreaDeTexto rotulo="Mensagem" name="message" required className="sm:col-span-2" />
        </Formulario>
      </div>
    </section>
  );
}

const Linha = ({ nome, children }: { nome: string; children: ReactNode }) => (
  <div>
    <dt className="text-[0.9375rem] text-secundario">{nome}</dt>
    <dd className="font-semibold">{children}</dd>
  </div>
);
