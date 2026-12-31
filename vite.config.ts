import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

/** Atalhos de `public/` que levam para fora do site. O GitHub Pages abre a pasta sozinho; o Vite não. */
const ATALHOS = /^\/(laudos|instalacao|materialtecnico)\/?$/;

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'atalhos',
      configureServer(servidor) {
        servidor.middlewares.use((req, _res, seguir) => {
          const atalho = ATALHOS.exec(req.url ?? '');
          if (atalho) req.url = `/${atalho[1]}/index.html`;
          seguir();
        });
      },
    },
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5180 },
  preview: { port: 4180 },
  optimizeDeps: { entries: ['index.html'], include: ['three', '@emailjs/browser'] },
  // `assets/` já é o endereço antigo da ficha técnica.
  build: { assetsDir: 'estatico', chunkSizeWarningLimit: 900 },
  test: { include: ['src/**/*.test.ts'] },
});
