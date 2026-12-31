# Site da Inova Blocos Paredes Prontas

O site institucional da franquia, em [inovablocos.com.br](https://inovablocos.com.br): o sistema, as obras, as unidades, o orçamento e o cadastro de novos franqueados.

> **Aviso legal.** Este repositório é de uso exclusivamente expositivo. O código e os conteúdos aqui presentes são propriedade da Inova Blocos. Não é permitida a reprodução, distribuição ou reutilização sem autorização formal.

## Rodar no computador

Precisa do Node 24 e do pnpm.

```bash
pnpm install
```

```bash
pnpm dev
```

O site abre em http://localhost:5180. Antes de publicar, rode `pnpm check`: ele confere o código, os tipos e os testes, e gera a versão final em `dist/`. Para ver essa versão, `pnpm preview` (http://localhost:4180).

## Onde mudar cada coisa

| O quê | Arquivo |
| --- | --- |
| Telefone, e-mail, endereço, CNPJ, redes sociais | `src/dados/empresa.ts` |
| Unidades: incluir, tirar, trocar contato | `src/dados/unidades.ts` |
| Fotos e vídeos das obras | `src/dados/obras.ts`, `public/imagens/obras/` e `public/videos/` |
| Vídeo da abertura | `public/videos/abertura-hd.*` (computador) e `abertura.*` (celular) |
| Ensaios do SENAI | `src/dados/ensaios.ts` |
| Ficha técnica, montagem e perguntas | `src/dados/sistema.ts` |
| Seções da página inicial | `src/componentes/inicio/` |
| Demais páginas | `src/paginas/` |
| Cores e letras | `src/index.css` |
| Apostila e ficha em PDF | `public/PDFs/` (mantenha o nome do arquivo) |

Uma unidade nova em `unidades.ts` já entra no mapa, na busca, no contador e ganha a própria página.

## Como funciona

React, TypeScript, Vite e Tailwind. As cenas em 3D usam three.js e só são baixadas quando vão aparecer. O build gera um HTML pronto por página, então o Google lê o conteúdo sem depender do JavaScript. Os endereços do site antigo continuam valendo.

Os três formulários abrem o WhatsApp com o texto pronto. É provisório: a conexão do EmailJS com o Gmail expirou. Para voltar ao e-mail, reconecte o Gmail no painel do EmailJS e troque `ENVIO_DOS_FORMULARIOS` para `'email'` em `src/dados/empresa.ts`.

O envio por e-mail usa o EmailJS (`src/lib/email.ts`). A chave é pública por desenho: a proteção é a lista de domínios permitidos, no painel do EmailJS. O EmailJS não leva os arquivos do orçamento; depois do envio, o cliente é levado a mandá-los pelo WhatsApp.

## Publicar

O GitHub Actions confere e publica a cada envio para a `main` (`.github/workflows/publicar.yml`).

**Antes do primeiro envio**, em Settings, Pages, troque a origem de "Deploy from a branch" para "GitHub Actions". Sem isso o GitHub publica o código-fonte e o site sai do ar.

## Pastas antigas

`legado/` guarda o site anterior e `docs/historico/`, as anotações da época. Nada ali é publicado no site.
