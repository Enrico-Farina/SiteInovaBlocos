import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { conferir } from './componentes/formularios/Anexos';
import { OBRAS, TIPOS, VIDEOS } from './dados/obras';
import { ESTADOS, UNIDADES } from './dados/unidades';
import { buscarUnidades } from './lib/busca';
import { emTexto } from './lib/email';
import { LADO_DO_MAPA, noMapa } from './lib/mapa-do-brasil';
import { calcularParede, desenharParede } from './lib/parede';
import { mascararTelefone } from './lib/telefone';
import { MUDARAM, PAGINAS, normalizar } from './rotas';

describe('unidades', () => {
  it('não repete endereço e cai dentro do mapa', () => {
    expect(new Set(UNIDADES.map((u) => u.slug)).size).toBe(UNIDADES.length);
    for (const u of UNIDADES) {
      if (!u.ponto) continue;
      for (const v of noMapa(ESTADOS[u.uf], ...u.ponto)) {
        expect(v, u.cidade).toBeGreaterThan(-6);
        expect(v, u.cidade).toBeLessThan(LADO_DO_MAPA + 8);
      }
    }
  });
  it('o telefone mostrado é o mesmo do WhatsApp, com ou sem o nono dígito', () => {
    for (const u of UNIDADES.filter((x) => x.whatsapp)) {
      const d = u.telefone!.replace(/\D/g, '');
      expect([`55${d}`, `55${d.slice(0, 2)}${d.slice(3)}`], u.cidade).toContain(u.whatsapp);
    }
  });
  it('acha sem acento, por estado e por responsável', () => {
    expect(buscarUnidades('foz do iguacu').map((u) => u.slug)).toEqual(['foz-do-iguacu']);
    expect(buscarUnidades('sapucai mirim')).toHaveLength(1);
    expect(buscarUnidades('', 'PR').every((u) => u.uf === 'PR')).toBe(true);
    expect(buscarUnidades('xyz')).toEqual([]);
  });
});

describe('endereços do site antigo', () => {
  const antigos = readdirSync('legado', { recursive: true, encoding: 'utf8' }).filter((f) =>
    f.endsWith('.html'),
  );
  it.each(antigos)('%s continua abrindo', (arquivo) => {
    const caminho = normalizar(`/${arquivo}`);
    expect(PAGINAS.some((p) => p.caminho === caminho) || caminho in MUDARAM).toBe(true);
  });
  it('mantém os atalhos e o domínio', () => {
    for (const f of ['laudos', 'instalacao', 'materialtecnico']) {
      expect(readFileSync(`public/${f}/index.html`, 'utf8')).toContain('window.location.replace');
    }
    expect(readFileSync('public/CNAME', 'utf8').trim()).toBe('inovablocos.com.br');
  });
});

describe('calculadora', () => {
  it('segue o consumo da ficha técnica', () => {
    expect(calcularParede(10, 1).blocos).toBe(18);
    expect(calcularParede(5, 2).blocos).toBe(18);
    expect(calcularParede(100, 1).blocos).toBe(178);
    expect(calcularParede(1, 1)).toEqual({ area: 1, blocos: 2, peso: [68, 76] });
  });
  it('desenha a parede sem sair das medidas', () => {
    for (const [c, a] of [
      [6, 2.75],
      [1, 1.1],
      [12, 5.5],
    ] as const) {
      const pecas = desenharParede(c, a);
      expect(new Set(pecas.map((p) => p.id)).size).toBe(pecas.length);
      for (const p of pecas) {
        expect(p.largura).toBeGreaterThan(0);
        expect(p.x + p.largura).toBeLessThanOrEqual(c + 1e-9);
        expect(p.y).toBeGreaterThanOrEqual(-1e-9);
      }
    }
  });
});

describe('formulários', () => {
  it('formata o telefone', () => {
    expect(mascararTelefone('5519999322002')).toBe('(19) 99932-2002');
    expect(mascararTelefone('1932943588')).toBe('(19) 3294-3588');
  });
  it('recusa formato e tamanho errados e não repete arquivo', () => {
    const planta = new File(['a'], 'planta.PDF');
    const grande = new File([new Uint8Array(26 * 1024 * 1024)], 'grande.jpg');
    const r = conferir([planta, planta, new File(['a'], 'virus.exe'), grande], []);
    expect(r.aceitos).toEqual([planta]);
    expect(r.recusados).toHaveLength(2);
    expect(conferir([planta], [planta]).aceitos).toEqual([]);
  });
  it('monta a mensagem só com o que foi respondido', () => {
    expect(
      emTexto([
        ['Nome', ' Ana '],
        ['Prazo', ''],
        ['Área', '80'],
      ]),
    ).toBe('Nome: Ana\nÁrea: 80');
  });
});

it('toda categoria de obra tem foto e todo vídeo tem capa', () => {
  for (const { nome } of TIPOS)
    expect(
      OBRAS.some((o) => o.tipos.includes(nome)),
      nome,
    ).toBe(true);
  for (const nome of [...VIDEOS.map((v) => v.nome), 'abertura', 'abertura-hd'])
    for (const fim of ['mp4', 'webp'])
      expect(existsSync(`public/videos/${nome}.${fim}`), nome).toBe(true);
});

it('toda foto de obra existe nos dois tamanhos', () => {
  for (const { arquivo } of OBRAS)
    for (const fim of ['', '-p'])
      expect(existsSync(`public/imagens/obras/${arquivo}${fim}.webp`), arquivo).toBe(true);
});
