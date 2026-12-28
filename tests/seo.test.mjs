import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scartoRoma, intervalloSchema } from '../scripts/lib/calendario.mjs';
import { origineSicura, riassunto, paginaDaIndicizzare } from '../scripts/lib/seo.mjs';

test('origineSicura porta il dominio in https e lascia stare il resto', () => {
  assert.equal(origineSicura('http://valdungeon.org'), 'https://valdungeon.org');
  assert.equal(origineSicura('https://valdungeon.org'), 'https://valdungeon.org');
  assert.equal(origineSicura('http://localhost:4321'), 'http://localhost:4321');
});

test('scartoRoma distingue ora solare e ora legale', () => {
  assert.equal(scartoRoma('2026-12-04'), '+01:00');
  assert.equal(scartoRoma('2026-07-10'), '+02:00');
});

test('intervalloSchema aggiunge il fuso e gestisce la mezzanotte', () => {
  const sera = { data: '2026-12-04', orario: { inizio: '21:00', fine: '01:00' } };
  assert.deepEqual(intervalloSchema(sera), {
    inizio: '2026-12-04T21:00:00+01:00',
    fine: '2026-12-05T01:00:00+01:00',
  });
  assert.deepEqual(intervalloSchema({ data: '2026-07-10', orario: null }), {
    inizio: '2026-07-10',
    fine: '2026-07-10',
  });
});

test('riassunto taglia a fine parola sotto il limite', () => {
  const corto = 'Una frase breve.';
  assert.equal(riassunto(corto), corto);
  const lungo = 'parola '.repeat(40).trim();
  const r = riassunto(lungo, 155);
  assert.ok(r.length <= 155, `lunghezza ${r.length}`);
  assert.ok(r.endsWith('…'));
  assert.ok(!r.includes('  '));
});

test('paginaDaIndicizzare esclude le serate passate', () => {
  const base = 'https://esempio.it/sito/';
  assert.equal(paginaDaIndicizzare(`${base}calendario/2026-12-04-game-night/`, '2026-12-16'), false);
  assert.equal(paginaDaIndicizzare(`${base}calendario/2026-12-16-game-night/`, '2026-12-16'), true);
  assert.equal(paginaDaIndicizzare(`${base}calendario/`, '2026-12-16'), true);
  assert.equal(paginaDaIndicizzare(`${base}chi-siamo/`, '2026-12-16'), true);
});
