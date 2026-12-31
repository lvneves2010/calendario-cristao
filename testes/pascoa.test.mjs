import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ANO_MAXIMO,
  ANO_MINIMO,
  calcularDatasReligiosas,
  calcularPascoa,
  proximaCelebracao
} from '../src/app/services/pascoa.ts';

const iso = data => data.toISOString().slice(0, 10);

test('datas conhecidas da Páscoa', () => {
  const conhecidas = ['2000-04-23', '2024-03-31', '2025-04-20', '2026-04-05', '2027-03-28', '2038-04-25', '2285-03-22'];
  for (const esperada of conhecidas) {
    assert.equal(iso(calcularPascoa(Number(esperada.slice(0, 4)))), esperada);
  }
});

test('em todos os anos a Páscoa é um domingo entre 22/03 e 25/04', () => {
  for (let ano = ANO_MINIMO; ano <= ANO_MAXIMO; ano++) {
    const data = calcularPascoa(ano);
    const mesDia = iso(data).slice(5);
    assert.equal(data.getUTCDay(), 0, iso(data));
    assert.ok(mesDia >= '03-22' && mesDia <= '04-25', iso(data));
  }
});

test('dias da semana das celebrações de 2027', () => {
  const dias = Object.fromEntries(calcularDatasReligiosas(2027).map(c => [c.nome, c.data.getUTCDay()]));
  assert.equal(dias['Carnaval'], 2);
  assert.equal(dias['Quarta-feira de Cinzas'], 3);
  assert.equal(dias['Ascensão'], 4);
  assert.equal(dias['Corpus Christi'], 4);
  assert.equal(dias['Sagrado Coração de Jesus'], 5);
});

test('próxima celebração passa para o ano seguinte', () => {
  const proxima = proximaCelebracao(new Date(Date.UTC(2026, 11, 30)));
  assert.equal(proxima.nome, 'Carnaval');
  assert.equal(iso(proxima.data), '2027-02-09');
});
