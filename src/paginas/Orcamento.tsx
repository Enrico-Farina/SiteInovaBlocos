import { useEffect, useRef, useState } from 'react';
import { Anexos, EnviarAnexos } from '@/componentes/formularios/Anexos';
import { AreaDeTexto, Campo, Escolha } from '@/componentes/formularios/Campo';
import { Enviado, Formulario } from '@/componentes/formularios/Formulario';
import { IconeWhatsapp } from '@/componentes/Icones';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';
import { EMAIL, HORARIO, TELEFONE, linkWhatsapp } from '@/dados/empresa';
import { emTexto } from '@/lib/email';
import { aoDigitarTelefone } from '@/lib/telefone';

const PROPRIO = 'Meu próprio projeto';

export default function Orcamento() {
  const [arquivos, setArquivos] = useState<readonly File[]>([]);
  const [nome, setNome] = useState('');
  const caixa = useRef<HTMLDivElement>(null);

  // O que a pessoa já escolheu na página inicial chega preenchido, sem apagar o que ela digitou.
  useEffect(() => {
    const busca = new URLSearchParams(window.location.search);
    const parede = Number(busca.get('parede'));
    const preencher = (campo: string, valor: string) => {
      const el = caixa.current?.querySelector<HTMLInputElement>(`[name="${campo}"]`);
      if (el && !el.value) el.value = valor;
    };
    if (parede > 0 && parede < 100000) {
      preencher(
        'descricao',
        `Parede de ${parede.toLocaleString('pt-BR')} m², sem descontar portas e janelas.`,
      );
    }
  }, []);

  return (
    <>
      <Topo
        titulo="Orçamento em 24 horas"
        texto="Conte o que você vai construir. Quanto mais detalhes, mais certo sai o valor."
      />
      <div className="moldura grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[1.9fr_1fr] lg:py-24">
        <div ref={caixa}>
          <Formulario
            botao="Pedir orçamento"
            montar={(ler) => {
              setNome(ler('nome'));
              return {
                name: ler('nome'),
                email: ler('email'),
                phone: ler('telefone'),
                subject: `Orçamento pelo site: ${ler('cidade')}`,
                message: emTexto([
                  ['Nome', ler('nome')],
                  ['E-mail', ler('email')],
                  ['Telefone', ler('telefone')],
                  ['Cidade/Estado', ler('cidade')],
                  ['Tipo de obra', ler('tipo')],
                  ['Projeto', ler('projeto')],
                  ['Área aproximada (m²)', ler('area')],
                  ['Prazo desejado', ler('prazo')],
                  ['Descrição', ler('descricao')],
                  ['Observações', ler('observacoes')],
                  [
                    'Arquivos que o cliente vai mandar pelo WhatsApp',
                    arquivos.map((a) => a.name).join(', '),
                  ],
                ]),
              };
            }}
            confirmacao={(outro) => (
              <Enviado
                titulo="Pedido enviado"
                outro={() => {
                  setArquivos([]);
                  outro();
                }}
              >
                <p>Vamos responder em até 24 horas, no e-mail ou no telefone informado.</p>
                {arquivos.length > 0 && <EnviarAnexos arquivos={arquivos} nome={nome} />}
              </Enviado>
            )}
          >
            <Campo rotulo="Nome completo" name="nome" autoComplete="name" required />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
            <Campo
              rotulo="Telefone"
              name="telefone"
              type="tel"
              autoComplete="tel"
              required
              onChange={aoDigitarTelefone}
            />
            <Campo rotulo="Cidade e estado" name="cidade" required />
            <Escolha
              rotulo="Tipo de obra"
              name="tipo"
              required
              opcoes={['Residencial', 'Comercial', 'Industrial', 'Outro']}
            />
            <Escolha
              rotulo="Projeto"
              name="projeto"
              opcoes={[PROPRIO, 'Ainda não tenho projeto']}
            />
            <Campo
              rotulo="Área aproximada, em m²"
              name="area"
              type="number"
              min={1}
              inputMode="numeric"
            />
            <Escolha
              rotulo="Prazo desejado"
              name="prazo"
              opcoes={[
                'Urgente (até 1 semana)',
                'Rápido (1 a 2 semanas)',
                'Normal (2 a 4 semanas)',
                'Flexível (mais de 1 mês)',
              ]}
            />
            <AreaDeTexto
              rotulo="Descrição do projeto"
              name="descricao"
              required
              placeholder="Medidas das paredes, espessura, etapa da obra…"
              className="sm:col-span-2"
            />
            <Anexos arquivos={arquivos} aoMudar={setArquivos} className="sm:col-span-2" />
            <AreaDeTexto rotulo="Observações" name="observacoes" className="sm:col-span-2" />
          </Formulario>
        </div>
        <aside className="self-start rounded-xl bg-obra p-6 lg:sticky lg:top-[calc(var(--altura-topo)+2rem)] lg:p-8">
          <h2 className="titulo text-2xl lg:text-3xl">Prefere conversar?</h2>
          <p className="mt-3">Mande a planta ou as medidas direto para a gente. {HORARIO}.</p>
          <Button asChild variant="escuro" className="mt-5 w-full">
            <a
              href={linkWhatsapp(
                'Olá! Gostaria de solicitar um orçamento de paredes termoacústicas.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconeWhatsapp className="size-5" />
              {TELEFONE}
            </a>
          </Button>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 block font-semibold break-all underline underline-offset-4"
          >
            {EMAIL}
          </a>
        </aside>
      </div>
    </>
  );
}
