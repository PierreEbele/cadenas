/**
 * Estimation grossière de la solidité d'un mot de passe, pour guider
 * l'utilisateur (pas une garantie). Volontairement sans dépendance.
 *
 * Le mot de passe est découpé comme le ferait un attaquant : mots, nombres,
 * symboles. Un mot compte pour un tirage dans une liste, pas pour une suite de
 * lettres au hasard, sinon « Jean-Dupont-1985 » passerait pour excellent.
 */
const WEAK_PATTERNS = [
  '123456', 'password', 'motdepasse', 'azerty', 'qwerty', 'abcdef', 'soleil',
  'bonjour', 'admin', 'secret', 'iloveyou', 'loulou', 'doudou', '000000', '111111',
];

// Coûts en bits. Un mot vaut autant que dans la liste du générateur.
const WORD = 13;
const WORD_LENGTH = 6.5; // longueur moyenne, pour les mots collés
const YEAR = 7;
const SYMBOL = 5;
const WEAK_PATTERN = 4;
const REPEATED = 1;
const NEXT_IN_SEQUENCE = 0.5;

// Au-delà, l'estimation ne change plus et l'analyse coûterait à chaque frappe.
const MAX_LENGTH = 256;

const WEAK = new RegExp(WEAK_PATTERNS.join('|'), 'g');
const TOKENS = /\p{Lu}?\p{Ll}+|\p{Lu}+|\p{L}+|\p{N}+|[^\p{L}\p{N}]/gu;
const LEET = { '@': 'a', 0: 'o', 1: 'i', 3: 'e', $: 's' };

// Niveaux 0 (très faible) à 4 (excellent) ; libellés traduits dans i18n.js.
export const LEVELS = [
  { max: 30, color: 'var(--weak)' },
  { max: 45, color: 'var(--weak)' },
  { max: 58, color: 'var(--fair)' },
  { max: 70, color: 'var(--good)' },
  { max: Infinity, color: 'var(--strong)' },
];

function letterBits(letters) {
  const { length } = [...letters];
  const capital = /\p{Lu}/u.test(letters);
  const random = length * Math.log2(capital ? 52 : 26);
  // Cinq consonnes de suite dans une longue série : des lettres au hasard.
  if (length >= 12 && /[bcdfghjklmnpqrstvwxz]{5}/i.test(letters)) return random;
  const words = Math.max(1, Math.round(length / WORD_LENGTH));
  return Math.min(random, words * WORD + (capital ? 1 : 0));
}

/** Les suites (1234, 9876, 0000) n'apportent presque rien après leur début. */
function digitBits(digits) {
  if (/^(19|20)\d\d$/.test(digits)) return YEAR;
  let bits = 0;
  let previousStep = null;
  for (let i = 0; i < digits.length; i++) {
    const step = i === 0 ? null : digits.charCodeAt(i) - digits.charCodeAt(i - 1);
    const follows = step !== null && Math.abs(step) <= 1 && step === previousStep;
    bits += follows ? NEXT_IN_SEQUENCE : Math.log2(10);
    previousStep = step;
  }
  return bits;
}

/** Retire les motifs les plus courants, même écrits « p@ssw0rd », et les compte. */
function removeWeakPatterns(password) {
  const plain = password.toLowerCase();
  const variants = [plain, plain.replace(/[@013$]/g, (c) => LEET[c])];
  // Même longueur exigée : les positions trouvées servent à découper l'original.
  const text = variants.find((v) => v.length === password.length && v.search(WEAK) >= 0);
  if (text === undefined) return { parts: [password], count: 0 };
  const parts = [];
  let end = 0;
  let count = 0;
  for (const match of text.matchAll(WEAK)) {
    parts.push(password.slice(end, match.index));
    end = match.index + match[0].length;
    count++;
  }
  parts.push(password.slice(end));
  return { parts, count };
}

/** Estime l'entropie en bits. */
export function entropyBits(password) {
  const { parts, count } = removeWeakPatterns(password.slice(0, MAX_LENGTH));
  let bits = count * WEAK_PATTERN;
  const seen = new Set();
  for (const token of parts.flatMap((part) => part.match(TOKENS) ?? [])) {
    const key = token.toLowerCase();
    if (seen.has(key)) bits += REPEATED;
    else if (/^\p{L}/u.test(token)) bits += letterBits(token);
    else if (/^\p{N}/u.test(token)) bits += digitBits(token);
    else bits += SYMBOL;
    seen.add(key);
  }
  // Peu de caractères distincts : "aaaaaaaa", "abababab"…
  const distinct = new Set(password.toLowerCase()).size;
  return distinct <= 3 ? Math.min(bits, distinct * 6) : bits;
}

/** Renvoie { bits, ratio (0..1), level (0..4), color }. */
export function assess(password) {
  const bits = entropyBits(password);
  const level = LEVELS.findIndex((l) => bits < l.max);
  return { bits, ratio: Math.min(1, bits / LEVELS.at(-2).max), level, color: LEVELS[level].color };
}
