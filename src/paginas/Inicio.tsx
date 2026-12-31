import { Abertura } from '@/componentes/inicio/Abertura';
import { Calculadora } from '@/componentes/inicio/Calculadora';
import { Contato } from '@/componentes/inicio/Contato';
import { Ensaios } from '@/componentes/inicio/Ensaios';
import { NaObra } from '@/componentes/inicio/NaObra';
import { PorDentro } from '@/componentes/inicio/PorDentro';
import { Produtos } from '@/componentes/inicio/Produtos';
import { Rede } from '@/componentes/inicio/Rede';
import { Sobre } from '@/componentes/inicio/Sobre';
import { Vantagens } from '@/componentes/inicio/Vantagens';

export default function Inicio() {
  return (
    <>
      <Abertura />
      <Sobre />
      <PorDentro />
      <NaObra />
      <Vantagens />
      <Produtos />
      <Ensaios />
      <Calculadora />
      <Rede />
      <Contato />
    </>
  );
}
