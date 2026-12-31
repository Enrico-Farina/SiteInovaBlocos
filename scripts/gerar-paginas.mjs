/**
 * Depois do build, grava um HTML pronto para cada página: o Google e as prévias de link leem o
 * conteúdo sem JavaScript, e os endereços `.html` do site antigo continuam valendo.
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(raiz, 'dist');
const { desenhar, FICHA_TECNICA, MUDARAM, PAGINAS, SITE, tituloDe } = await import(
  pathToFileURL(path.join(raiz, '.ssr/entrada-servidor.js')).href
);
const molde = await readFile(path.join(dist, 'index.html'), 'utf8');

/** O GitHub Pages não deixa mandar cabeçalhos, então a política de segurança vai no próprio HTML. */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com",
  "connect-src 'self' https://api.emailjs.com",
  'frame-src https://www.youtube-nocookie.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const escapar = (t) =>
  t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const cabeca = ({ caminho, titulo, descricao }) =>
  [
    `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
    '<meta name="referrer" content="strict-origin-when-cross-origin" />',
    `<title>${escapar(titulo)}</title>`,
    ...(descricao
      ? [
          `<meta name="description" content="${escapar(descricao)}" />`,
          `<link rel="canonical" href="${SITE}${caminho}" />`,
          '<meta property="og:type" content="website" />',
          '<meta property="og:locale" content="pt_BR" />',
          `<meta property="og:url" content="${SITE}${caminho}" />`,
          `<meta property="og:title" content="${escapar(titulo)}" />`,
          `<meta property="og:description" content="${escapar(descricao)}" />`,
          `<meta property="og:image" content="${SITE}/imagens/marca/compartilhar.jpg" />`,
          '<meta name="twitter:card" content="summary_large_image" />',
        ]
      : ['<meta name="robots" content="noindex" />']),
  ].join('\n    ');

async function gravar(arquivo, conteudo) {
  const destino = path.join(dist, arquivo);
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, conteudo);
}

const montar = (pagina) =>
  molde
    .replace(/<!--cabeca-->[\s\S]*<!--\/cabeca-->/, () => cabeca(pagina))
    .replace('<div id="root"><!--pagina--></div>', () => {
      return `<div id="root" data-rota="${pagina.caminho}">${desenhar(pagina.caminho)}</div>`;
    });

if (!molde.includes('<div id="root"><!--pagina--></div>')) {
  throw new Error('O index.html mudou: falta a marca <!--pagina-->.');
}

await Promise.all([
  ...PAGINAS.map((p) =>
    gravar(p.caminho === '/' ? 'index.html' : `${p.caminho.slice(1)}.html`, montar(p)),
  ),
  gravar('404.html', montar({ caminho: '/404', titulo: tituloDe('/404') })),
  ...Object.entries(MUDARAM).map(([de, para]) =>
    gravar(
      `${de.slice(1)}.html`,
      `<!doctype html><html lang="pt-BR"><meta charset="UTF-8"><title>Página movida</title><meta http-equiv="refresh" content="0; url=${para}"><link rel="canonical" href="${SITE}${para}"><a href="${para}">Esta página mudou de endereço</a></html>\n`,
    ),
  ),
  gravar(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGINAS.map((p) => `  <url><loc>${SITE}${p.caminho}</loc></url>`).join('\n')}\n</urlset>\n`,
  ),
  gravar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`),
  gravar('.nojekyll', ''),
  // O endereço antigo da ficha técnica entrega sempre a edição atual.
  mkdir(path.join(dist, 'assets'), { recursive: true }).then(() =>
    copyFile(path.join(raiz, 'public', FICHA_TECNICA), path.join(dist, 'assets/ficha_tecnica.pdf')),
  ),
]);
await rm(path.join(raiz, '.ssr'), { recursive: true });
console.log(`${PAGINAS.length} páginas prontas em dist/`);
