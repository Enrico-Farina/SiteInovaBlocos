import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Cabecalho } from './componentes/marca/Cabecalho';
import { Rodape } from './componentes/marca/Rodape';
import { WhatsappFlutuante } from './componentes/marca/WhatsappFlutuante';
import AreaFranqueado from './paginas/AreaFranqueado';
import Franquia from './paginas/Franquia';
import Inicio from './paginas/Inicio';
import NaoEncontrada from './paginas/NaoEncontrada';
import Obras from './paginas/Obras';
import OndeEncontrar from './paginas/OndeEncontrar';
import Orcamento from './paginas/Orcamento';
import SejaFranqueado from './paginas/SejaFranqueado';
import Sistema from './paginas/Sistema';
import { MUDARAM, tituloDe } from './rotas';

/** Cada página abre no alto, ou na seção pedida. Ao voltar ou trocar um filtro, a posição fica. */
function AoNavegar() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();
  useEffect(() => {
    document.title = tituloDe(pathname);
  }, [pathname]);
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else if (tipo === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key, tipo]);
  return null;
}

export function App() {
  return (
    <>
      <AoNavegar />
      <Cabecalho />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sistema" element={<Sistema />} />
          <Route path="/obras" element={<Obras />} />
          <Route path="/onde-encontrar" element={<OndeEncontrar />} />
          <Route path="/seja-franqueado" element={<SejaFranqueado />} />
          <Route path="/orcamento" element={<Orcamento />} />
          <Route path="/area-franqueado" element={<AreaFranqueado />} />
          {Object.entries(MUDARAM).map(([de, para]) => (
            <Route key={de} path={de} element={<Navigate to={para} replace />} />
          ))}
          <Route path="/franquias/:slug" element={<Franquia />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <WhatsappFlutuante />
    </>
  );
}
