import { Abertura } from '@/componentes/inicio/Abertura';
import { Calculadora } from '@/componentes/inicio/Calculadora';
import { Chamada } from '@/componentes/inicio/Chamada';
import { Contato } from '@/componentes/inicio/Contato';
import { DoChaoAoAcabamento } from '@/componentes/inicio/DoChaoAoAcabamento';
import { DoAlto } from '@/componentes/inicio/DoAlto';
import { Ensaios } from '@/componentes/inicio/Ensaios';
import { NaObra } from '@/componentes/inicio/NaObra';
import { Produtos } from '@/componentes/inicio/Produtos';
import { Rede } from '@/componentes/inicio/Rede';
import { Sobre } from '@/componentes/inicio/Sobre';
import { Vantagens } from '@/componentes/inicio/Vantagens';

export default function Inicio() {
  return (
    <>
      <Abertura />
      <Sobre />
      <NaObra />
      <DoChaoAoAcabamento />
      <Vantagens />
      <Produtos />
      <Ensaios />
      <Chamada />
      <DoAlto />
      <Calculadora />
      <Rede />
      <Contato />
    </>
  );
}
