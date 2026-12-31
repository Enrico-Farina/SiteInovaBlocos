import { Link } from 'react-router';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';

export default function NaoEncontrada() {
  return (
    <Topo
      titulo="Falta um bloco aqui"
      texto="Esta página não existe ou mudou de endereço."
      className="min-h-[60svh]"
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="escuro" size="lg">
          <Link to="/">Ir para o início</Link>
        </Button>
        <Button asChild variant="contorno" size="lg">
          <Link to="/onde-encontrar">Ver as unidades</Link>
        </Button>
      </div>
    </Topo>
  );
}
