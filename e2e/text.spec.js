import { expect, test } from '@playwright/test';
import { chooseFiles, decryptInNode, download, encryptInNode, submit } from './helpers.js';

const SECRET = 'Wi-Fi : été-2026\n<b>pas du HTML</b>';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

test('un texte devient un message, ouvert par le destinataire', async ({ page }) => {
  await page.locator('#write-text').click();
  await expect(page.locator('#text')).toBeFocused();
  await expect(page.locator('#format-field')).toBeHidden();
  await page.locator('#text').fill(SECRET);
  await submit(page, 'secret');
  await expect(page.locator('#result-title')).toHaveText('Message chiffré', { timeout: 60_000 });
  await expect(page.locator('#download')).toBeHidden();
  await expect(page.locator('#share')).toContainText('par un autre moyen que le message');
  const message = await page.locator('#result-text').inputValue();
  expect(message).toMatch(/^-----BEGIN AGE ENCRYPTED FILE-----\n/);
  expect((await decryptInNode(Buffer.from(message), 'secret')).bytes.toString()).toBe(SECRET);

  // Le destinataire, sur la page de déchiffrement : du texte autour, et des
  // retours à la ligne perdus par la messagerie.
  await page.locator('#restart').click();
  await expect(page.locator('#dropzone')).toBeVisible();
  await page.goto('./#dechiffrer');
  await page.reload();
  await expect(page.locator('#write-text')).toHaveText('Coller un message chiffré');
  await page.locator('#write-text').click();
  await page.locator('#text').fill(`Salut ! ${message.replaceAll('\n', ' ')} À plus`);
  await submit(page, 'faux', { confirm: false });
  await expect(page.locator('#error')).toHaveText('Mot de passe incorrect.', { timeout: 60_000 });
  await submit(page, 'secret', { confirm: false });
  await expect(page.locator('#result-title')).toHaveText('Message déchiffré', { timeout: 60_000 });
  await expect(page.locator('#result-text')).toHaveValue(SECRET);
  await expect(page.locator('#share')).toBeHidden();

  // Rien ne reste dans la page ensuite.
  await page.locator('#restart').click();
  await expect(page.locator('#result-text')).toHaveValue('');
  await expect(page.locator('#text')).toHaveValue('');
});

test('un message collé sur la page d’accueil est reconnu', async ({ page }) => {
  await page.locator('#write-text').click();
  await page.locator('#text').fill('-----BEGIN AGE ENCRYPTED FILE-----\nabc');
  await expect(page.locator('#submit')).toHaveText('Déchiffrer');
  await expect(page.locator('#text-label')).toHaveText('Message chiffré');
  await submit(page, 'secret', { confirm: false });
  await expect(page.locator('#error')).toContainText('Aucun message chiffré entier');

  await page.locator('#text').fill('   ');
  await expect(page.locator('#submit')).toHaveText('Chiffrer');
  await submit(page, 'secret');
  await expect(page.locator('#error')).toHaveText('Saisissez un texte.');
});

test('après un texte, un fichier est traité normalement', async ({ page }) => {
  await page.locator('#write-text').click();
  await page.locator('#text').fill('brouillon');
  await page.locator('#leave-text').click();
  await expect(page.locator('#text')).toBeHidden();
  await chooseFiles(page, [{ name: 'note.txt.cadenas', content: await encryptInNode('contenu', 'secret') }]);
  await submit(page, 'secret', { confirm: false });
  const { name, bytes } = await download(page);
  expect(name).toBe('note.txt');
  expect(bytes.toString()).toBe('contenu');
  await expect(page.locator('#result-text')).toBeHidden();
  await expect(page.locator('#copy-result')).toBeHidden();
});
