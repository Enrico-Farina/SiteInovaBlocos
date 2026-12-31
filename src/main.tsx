import './index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { normalizar } from './rotas';

const { pathname, search, hash } = window.location;
const caminho = normalizar(pathname);
if (caminho !== pathname) window.history.replaceState(null, '', caminho + search + hash);

const raiz = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Aproveita o HTML do build só quando ele é o desta página. O 404 serve qualquer endereço.
if (raiz.dataset['rota'] === caminho) hydrateRoot(raiz, app);
else {
  raiz.textContent = '';
  createRoot(raiz).render(app);
}
