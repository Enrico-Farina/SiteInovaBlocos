import type { ChangeEvent } from 'react';

export function mascararTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, '');
  // Colado ou preenchido pelo navegador com o código do país: sai o 55.
  const d = (digitos.length > 11 ? digitos.replace(/^55/, '') : digitos).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.length > corte ? `${d.slice(2, corte)}-${d.slice(corte)}` : d.slice(2)}`;
}

/** Formata só com o cursor no fim, para não pular em correções. Avisa quando falta número. */
export function aoDigitarTelefone(e: ChangeEvent<HTMLInputElement>) {
  const campo = e.target;
  if (campo.selectionStart === campo.value.length) campo.value = mascararTelefone(campo.value);
  const digitos = campo.value.replace(/\D/g, '').length;
  campo.setCustomValidity(digitos > 0 && digitos < 10 ? 'Informe o telefone com DDD.' : '');
}
