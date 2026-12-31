import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';

export { MUDARAM, PAGINAS, tituloDe } from './rotas';
export { FICHA_TECNICA, SITE } from './dados/empresa';

export const desenhar = (caminho: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={caminho}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
