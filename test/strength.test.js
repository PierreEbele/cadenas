import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { assess, entropyBits } from '../web/strength.js';
import { loadWordlist } from '../src/passphrase.js';

const [VERY_WEAK, WEAK, FAIR, , EXCELLENT] = [0, 1, 2, 3, 4];

describe('solidité estimée', () => {
  test('mot de passe vide : 0 bit', () => assert.equal(entropyBits(''), 0));

  test('noms, dates et motifs courants restent faibles, même longs', () => {
    for (const password of [
      'Jean-Dupont-1985', 'JeanDupont1985!', 'marseille-2024!', 'jetaimemonchat', 'P@ssw0rd2026!',
      'motdepasse123456', 'azertyazertyazerty', 'Bonjour!Bonjour!Bonjour!', 'Ab1!Ab1!Ab1!Ab1!',
      '123-456-789-000-', '98765432109876543210', 'aaaaaaaaaaaaaaaaaaaa', 'abababababababab', 'élève',
    ]) {
      const { level, bits } = assess(password);
      assert.ok(level <= WEAK, `${password} : niveau ${level}, ${bits} bits`);
    }
    assert.equal(assess('Printemps2026!').level, VERY_WEAK);
  });

  test('un mot de passe aléatoire garde sa valeur', () => {
    assert.ok(assess('xK9#mQ2$vL7p').level >= FAIR);
    assert.equal(assess('xK9#mQ2$vL7pR4&z').level, EXCELLENT);
    assert.equal(assess('qhxvzkwptrmdlqbnsf').level, EXCELLENT);
  });

  test('cinq mots de la liste, tous différents : excellent', async () => {
    for (const lang of ['fr', 'en']) {
      const common = /soleil|bonjour|admin|secret|loulou|doudou|password|abcdef/;
      const list = (await loadWordlist(lang)).filter((word) => !common.test(word));
      for (let i = 0; i + 5 <= list.length; i += 5) {
        const passphrase = list.slice(i, i + 5).join('-');
        assert.equal(assess(passphrase).level, EXCELLENT, passphrase);
      }
    }
  });

  test('un texte très long est estimé sans délai', () => {
    const start = performance.now();
    assert.equal(assess('aB3$'.repeat(100_000)).ratio <= 1, true);
    assert.ok(entropyBits('🔒🔑') > 0);
    assert.ok(performance.now() - start < 1000);
  });
});
