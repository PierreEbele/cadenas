/**
 * Messages chiffrés à copier-coller : le format « armure » d'age, du texte
 * ordinaire que l'outil age sait aussi ouvrir.
 */
const BEGIN = '-----BEGIN AGE ENCRYPTED FILE-----';
const END = '-----END AGE ENCRYPTED FILE-----';

/** Vrai si le texte commence par un message chiffré : on veut l'ouvrir, pas le chiffrer. */
export const isMessage = (text) => text.trimStart().startsWith(BEGIN);

/**
 * Retrouve un message chiffré dans un texte collé, ou null s'il n'y en a pas
 * d'entier. Les messageries changent parfois les retours à la ligne, ou
 * ajoutent du texte autour : le message est remis dans sa forme exacte.
 */
export function extractMessage(text) {
  const start = text.indexOf(BEGIN);
  const end = text.indexOf(END, start);
  if (start < 0 || end < 0) return null;
  const body = text.slice(start + BEGIN.length, end).replace(/\s+/g, '');
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(body)) return null;
  return [BEGIN, ...body.match(/.{1,64}/g), END, ''].join('\n');
}
