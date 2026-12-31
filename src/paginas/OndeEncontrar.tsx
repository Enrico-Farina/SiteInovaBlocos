import { LocateFixedIcon, SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { CartaoDaUnidade } from '@/componentes/CartaoDaUnidade';
import { Mapa } from '@/componentes/Mapa';
import { Topo } from '@/componentes/Topo';
import { Button } from '@/componentes/ui/button';
import { Input } from '@/componentes/ui/input';
import { NativeSelect } from '@/componentes/ui/native-select';
import { ESTADOS, UNIDADES, type Uf } from '@/dados/unidades';
import { distancia } from '@/lib/distancia';
import { buscarUnidades } from '@/lib/busca';

const UFS = [...new Set(UNIDADES.map((u) => u.uf))].sort((a, b) =>
  ESTADOS[a].localeCompare(ESTADOS[b], 'pt'),
);

type Local = readonly [number, number];

export default function OndeEncontrar() {
  const [texto, setTexto] = useState('');
  const [uf, setUf] = useState<Uf | ''>('');
  const [escolhida, setEscolhida] = useState<string | null>(null);
  const [local, setLocal] = useState<Local | null>(null);
  const [aviso, setAviso] = useState('');
  const lista = useRef<HTMLUListElement>(null);

  const unidades = useMemo(() => {
    const achadas = buscarUnidades(texto, uf).map((u) => ({
      u,
      km: local && u.ponto ? distancia(local, u.ponto) : null,
    }));
    return local ? achadas.sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity)) : achadas;
  }, [texto, uf, local]);

  useEffect(() => {
    if (!escolhida) return;
    lista.current
      ?.querySelector(`[data-unidade="${escolhida}"]`)
      ?.scrollIntoView({ block: 'center' });
  }, [escolhida]);

  // A posição fica no aparelho: serve só para ordenar a lista.
  function localizar() {
    if (!('geolocation' in navigator)) {
      setAviso('Este navegador não informa a localização. Busque pelo nome da cidade.');
      return;
    }
    setAviso('Procurando a sua posição…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocal([coords.latitude, coords.longitude]);
        setTexto('');
        setUf('');
        setAviso('As unidades estão em ordem de distância, em linha reta.');
      },
      () => setAviso('Não deu para ver a sua localização. Busque pelo nome da cidade.'),
      { timeout: 10000, maximumAge: 600000 },
    );
  }

  return (
    <>
      <Topo
        titulo="Onde encontrar"
        texto={`${UNIDADES.length} unidades para atender a sua obra. Fale direto com o responsável pela sua região.`}
      />
      <div className="moldura grid gap-x-12 gap-y-10 py-16 lg:grid-cols-[1fr_1.15fr] lg:py-20">
        <div className="lg:sticky lg:top-[calc(var(--altura-topo)+2rem)] lg:self-start">
          <Mapa
            uf={uf}
            escolhida={escolhida}
            aoEscolher={(u) => setEscolhida(u.slug)}
            className="mx-auto w-full max-w-[min(36rem,70svh)]"
          />
        </div>
        <section aria-label="Unidades">
          <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
            <div className="relative">
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2"
                aria-hidden
              />
              <Input
                type="search"
                aria-label="Buscar por cidade ou responsável"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Busque a sua cidade"
                className="pl-11"
              />
            </div>
            <NativeSelect
              aria-label="Filtrar por estado"
              value={uf}
              onChange={(e) => {
                setUf(e.target.value as Uf | '');
                setEscolhida(null);
              }}
            >
              <option value="">Todos os estados</option>
              {UFS.map((u) => (
                <option key={u} value={u}>
                  {ESTADOS[u]}
                </option>
              ))}
            </NativeSelect>
          </div>
          <Button variant="contorno" size="sm" onClick={localizar} className="mt-3">
            <LocateFixedIcon className="size-5" aria-hidden />
            Mostrar as mais próximas de mim
          </Button>
          <p role="status" className="mt-3 text-[0.9375rem] text-secundario">
            {aviso} {unidades.length === 1 ? '1 unidade.' : `${unidades.length} unidades.`}
          </p>
          {unidades.length === 0 && (
            <div className="mt-6 rounded-xl bg-inova-fundo p-6">
              <p className="text-lg font-bold">Ainda não temos unidade com esse nome.</p>
              <p className="mt-1">
                Limpe a busca e veja o mapa: uma unidade próxima pode atender a sua cidade.
              </p>
              <Button
                variant="escuro"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setTexto('');
                  setUf('');
                }}
              >
                Limpar a busca
              </Button>
            </div>
          )}
          <ul ref={lista} className="mt-4 grid gap-3 sm:grid-cols-2">
            {unidades.map(({ u, km }) => (
              <li key={u.slug} data-unidade={u.slug}>
                <CartaoDaUnidade unidade={u} km={km} destaque={u.slug === escolhida} />
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="bg-obra py-14 lg:py-16">
        <div className="moldura flex flex-wrap items-center justify-between gap-8">
          <h2 className="titulo max-w-[22ch] text-[2rem] lg:text-5xl">
            Não encontrou uma unidade na sua região?
          </h2>
          <Button asChild variant="escuro" size="lg">
            <Link to="/seja-franqueado">Quero ser um franqueado</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
