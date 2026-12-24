import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as core from '../src/core.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const types = read('../src/core.d.ts');

test('les types déclarent exactement les exports de l’API', () => {
  const declared = [...types.matchAll(/^export (?:const|function|class) (\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(declared.sort(), Object.keys(core).sort());
});

test('les types connaissent chaque code d’erreur', () => {
  const codes = [...read('../src/errors.js').matchAll(/^ \* - ([A-Z_]+)/gm)].map((m) => m[1]);
  const declared = [...types.matchAll(/^ {2}\| '([A-Z_]+)'/gm)].map((m) => m[1]);
  assert.deepEqual(declared.sort(), codes.sort());
});
