/**
 * Types de l'API publique (src/core.js). test/types.test.js vérifie que chaque
 * export y est déclaré.
 */
export type Format = 'cadenas' | 'age';

/** Codes stables des erreurs, documentés dans errors.js. */
export type CadenasErrorCode =
  | 'EMPTY_PASSWORD'
  | 'UNKNOWN_FORMAT'
  | 'UNSUPPORTED_VERSION'
  | 'UNSUPPORTED_AGE'
  | 'INVALID_PARAMS'
  | 'WRONG_PASSWORD'
  | 'TRUNCATED'
  | 'CORRUPTED'
  | 'TOO_LARGE';

export class CadenasError extends Error {
  constructor(code: CadenasErrorCode, message: string, options?: ErrorOptions);
  readonly name: 'CadenasError';
  readonly code: CadenasErrorCode;
}

export interface EncryptOptions {
  /** « cadenas » par défaut. */
  format?: Format;
  /** Format age seulement : résultat en texte, à copier-coller (petits contenus). */
  armor?: boolean;
}

/** Chiffre un flux ; se résout une fois la clé dérivée. */
export function encrypt(
  input: ReadableStream<Uint8Array>,
  password: string,
  options?: EncryptOptions,
): Promise<ReadableStream<Uint8Array>>;

/** Déchiffre un flux .cadenas ou .age, reconnu d'après ses premiers octets. */
export function decrypt(
  input: ReadableStream<Uint8Array>,
  password: string,
): Promise<{ format: Format; stream: ReadableStream<Uint8Array> }>;

/** Lit un flux entier en mémoire. */
export function readAll(stream: ReadableStream<Uint8Array>): Promise<Uint8Array>;
export function streamFromBytes(bytes: Uint8Array): ReadableStream<Uint8Array>;

/** Nombre d'octets à passer à detectFormat(). */
export const DETECT_SIZE: number;
export function detectFormat(head: Uint8Array): Format | null;

export const EXTENSIONS: Readonly<Record<Format, string>>;
/** photo.jpg → photo.jpg.cadenas */
export function encryptedName(name: string, format?: Format): string;
/** photo.jpg.cadenas → photo.jpg */
export function decryptedName(name: string): string;
/** photos → photos.zip ; sans dossier : cadenas-AAAA-MM-JJ.zip */
export function archiveName(folder?: string | null, date?: Date): string;

export interface ArchiveEntry {
  /** Chemin relatif dans l'archive. */
  path: string;
  /** Taille en octets ; nécessaire seulement pour archiveSize(). */
  size?: number;
  lastModified?: Date;
  /** Appelé seulement au moment d'écrire ce fichier. */
  open: () => ReadableStream<Uint8Array> | Promise<ReadableStream<Uint8Array>>;
}

/** Nettoie les chemins et les rend uniques. */
export function prepareEntries<T extends ArchiveEntry>(entries: T[]): T[];
export function archiveSize(entries: { path: string; size: number }[]): number;
/** Archive .zip en flux ; entrées déjà passées par prepareEntries(). */
export function createArchive(entries: ArchiveEntry[]): ReadableStream<Uint8Array>;
