import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MESSAGES } from '../bin/messages.js';

const script = (name) => fileURLToPath(new URL(`../completions/${name}`, import.meta.url));

test('chaque commande et chaque option de l’aide est complétée dans chaque shell', () => {
  const options = [...MESSAGES.en.help.matchAll(/^ +(?:-\w, )?--([a-z-]+)/gm)].map((m) => m[1]);
  assert.ok(options.length >= 10);
  for (const name of ['cadenas.bash', '_cadenas', 'cadenas.fish']) {
    const source = readFileSync(script(name), 'utf8');
    for (const command of ['lock', 'unlock', 'verify', 'rekey', 'passphrase']) assert.ok(source.includes(command), `${name} : ${command}`);
    for (const option of options) {
      assert.match(source, new RegExp(`(--|-l )${option}\\b`), `${name} : --${option}`);
    }
  }
});

// Windows : le « bash » trouvé peut être celui de WSL, sans accès à ces chemins.
describe('bash', { skip: process.platform === 'win32' }, () => {
  let dir;
  before(() => {
    dir = mkdtempSync(join(tmpdir(), 'cadenas-completion-'));
    for (const name of ['a b.cadenas', 'x.age', 'clair.txt']) writeFileSync(join(dir, name), '');
    mkdirSync(join(dir, 'dossier'));
  });
  after(() => rmSync(dir, { recursive: true, force: true }));

  /** Propositions pour une ligne de commande dont le dernier mot est en cours. */
  function complete(...words) {
    const code = 'source "$1"; shift; COMP_WORDS=("$@"); COMP_CWORD=$(($# - 1)); _cadenas; printf "%s\\n" "${COMPREPLY[@]}"';
    const result = spawnSync('bash', ['-c', code, 'bash', script('cadenas.bash'), 'cadenas', ...words], { cwd: dir, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.split('\n').filter(Boolean).sort();
  }

  test('commandes et options', () => {
    assert.deepEqual(complete(''), ['lock', 'passphrase', 'rekey', 'unlock', 'verify']);
    assert.deepEqual(complete('un'), ['unlock']);
    assert.deepEqual(complete('verify', '--'), ['--help', '--password-file', '--password-stdin']);
    assert.deepEqual(complete('passphrase', '--lang', ''), ['en', 'fr']);
  });

  test('unlock et verify ne proposent que les fichiers chiffrés et les dossiers', () => {
    for (const command of ['unlock', 'verify']) {
      assert.deepEqual(complete(command, ''), ['a b.cadenas', 'dossier', 'x.age']);
    }
    assert.deepEqual(complete('lock', ''), ['a b.cadenas', 'clair.txt', 'dossier', 'x.age']);
    assert.deepEqual(complete('lock', '--password-file', 'c'), ['clair.txt']);
  });
});
