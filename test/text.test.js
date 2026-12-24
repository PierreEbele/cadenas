import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decrypt, encrypt, readAll, streamFromBytes } from '../src/core.js';
import { extractMessage, isMessage } from '../web/text.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const seal = async (text) =>
  decoder.decode(await readAll(await encrypt(streamFromBytes(encoder.encode(text)), 'secret', { format: 'age', armor: true, workFactor: 10 })));
const unseal = async (message) => decoder.decode(await readAll((await decrypt(streamFromBytes(encoder.encode(message)), 'secret')).stream));

test('encrypt({ armor: true }) donne un message en texte, que decrypt() ouvre', async () => {
  const message = await seal('code : 4711 ✓');
  assert.match(message, /^-----BEGIN AGE ENCRYPTED FILE-----\n[\w+/=\n]+-----END AGE ENCRYPTED FILE-----\n$/);
  assert.equal(await unseal(message), 'code : 4711 ✓');
});

test('un message abîmé par une messagerie est remis en forme', async () => {
  const message = await seal('x'.repeat(500));
  const variants = [
    message,
    message.replaceAll('\n', '\r\n'),
    message.replaceAll('\n', ' '),
    message.replaceAll('\n', ''),
    `Bonjour, voici le code :\n\n${message.replaceAll('\n', '\n  ')}\nÀ bientôt`,
  ];
  for (const variant of variants) {
    assert.equal(extractMessage(variant), message);
    assert.equal(await unseal(extractMessage(variant)), 'x'.repeat(500));
  }
});

test('texte sans message entier : null', async () => {
  const message = await seal('x');
  for (const text of ['', 'bonjour', message.slice(0, -40), message.replace(/^.*\n/, ''), `${message.slice(0, 60)}<b>${message.slice(60)}`]) {
    assert.equal(extractMessage(text), null);
  }
});

test('isMessage : seulement si le texte commence par un message', async () => {
  const message = await seal('x');
  assert.ok(isMessage(message));
  assert.ok(isMessage(`\n  ${message}`));
  assert.ok(!isMessage(`Voici : ${message}`));
});
