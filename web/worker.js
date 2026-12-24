/**
 * Worker de chiffrement : la dérivation de clé et le chiffrement tournent ici
 * pour ne jamais figer la page.
 *
 * Message reçu :
 *   { mode: 'encrypt' | 'decrypt', password, format,
 *     armor?: boolean,           // format age : résultat en texte, à copier-coller
 *     files: [{ file, path }],   // un seul fichier, ou plusieurs à archiver
 *     archive: boolean,          // regrouper les fichiers dans un .zip, avant
 *                                // chiffrement ou après déchiffrement
 *     handle?,                   // FileSystemFileHandle : écrire directement sur le disque
 *     port? }                    // MessagePort vers le service worker : téléchargement en flux
 * Messages émis :
 *   { type: 'phase', phase: 'key' | 'process' }
 *   { type: 'stream' }           // le flux est prêt : la page lance le téléchargement
 *   { type: 'progress', done, total }
 *   { type: 'done', blob | saved: true, size, format }
 *   { type: 'error', code, file? } // file : le fichier en cause, s'il y en a plusieurs
 */
import { CadenasError, archiveSize, createArchive, decrypt, decryptedName, encrypt, prepareEntries } from '../src/core.js';

self.onmessage = async ({ data: job }) => {
  let current; // fichier en cours, quand il y en a plusieurs à déchiffrer
  try {
    self.postMessage({ type: 'phase', phase: 'key' });
    let size;
    let output;
    let format = job.format;
    if (job.mode === 'decrypt' && job.archive) {
      size = job.files.reduce((sum, { file }) => sum + file.size, 0);
      output = await decryptMany(job, size, (path) => {
        current = path;
      });
    } else {
      const source = openInput(job);
      size = source.size;
      const input = withProgress(source.stream, size);
      if (job.mode === 'encrypt') output = await encrypt(input, job.password, { format, armor: job.armor });
      else ({ stream: output, format } = await decrypt(input, job.password));
    }

    self.postMessage({ type: 'phase', phase: 'process' });
    if (job.port) {
      // Téléchargement en flux via le service worker : les blocs partent au
      // rythme où le navigateur les écrit sur le disque.
      self.postMessage({ type: 'stream' });
      const written = await pipeToPort(output, job.port);
      self.postMessage({ type: 'progress', done: size, total: size });
      self.postMessage({ type: 'done', saved: true, size: written, format });
      return;
    }
    if (job.handle) {
      // Écriture directe sur le disque (File System Access) : mémoire constante,
      // quelle que soit la taille. En cas d'erreur, pipeTo annule l'écriture et
      // le navigateur supprime le fichier temporaire.
      let written = 0;
      const counter = new TransformStream({
        transform(chunk, controller) {
          written += chunk.length;
          controller.enqueue(chunk);
        },
      });
      await output.pipeThrough(counter).pipeTo(await job.handle.createWritable());
      self.postMessage({ type: 'progress', done: size, total: size });
      self.postMessage({ type: 'done', saved: true, size: written, format });
      return;
    }

    const parts = [];
    const reader = output.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
    }
    const blob = new Blob(parts, { type: 'application/octet-stream' });
    self.postMessage({ type: 'progress', done: size, total: size });
    self.postMessage({ type: 'done', blob, size: blob.size, format });
  } catch (err) {
    if (!(err instanceof CadenasError)) console.error(err);
    self.postMessage({ type: 'error', code: err instanceof CadenasError ? err.code : 'INTERNAL', file: current });
  }
};

/** Flux d'entrée : le fichier seul, ou l'archive .zip de tous les fichiers. */
function openInput({ files, archive }) {
  if (!archive) return { stream: files[0].file.stream(), size: files[0].file.size };
  const entries = prepareEntries(
    files.map(({ file, path }) => ({
      path,
      size: file.size,
      lastModified: new Date(file.lastModified),
      open: () => file.stream(),
    })),
  );
  return { stream: createArchive(entries), size: archiveSize(entries) };
}

/**
 * Déchiffre plusieurs fichiers, avec le même mot de passe, dans une archive
 * .zip produite en flux. Un seul fichier en erreur fait échouer l'ensemble :
 * `onFile` indique lequel est en cours.
 */
async function decryptMany({ files, password }, total, onFile) {
  const count = progressCounter(total);
  const open = async ({ file, path }) => {
    onFile(path);
    return (await decrypt(file.stream().pipeThrough(count()), password)).stream;
  };
  // Le premier est ouvert tout de suite : un mot de passe faux est signalé
  // avant de commencer un téléchargement.
  const first = await open(files[0]);
  const entries = files.map((item, i) => ({
    path: item.path.replace(/[^/]*$/, decryptedName),
    lastModified: new Date(item.file.lastModified),
    open: () => (i === 0 ? first : open(item)),
  }));
  return createArchive(prepareEntries(entries));
}

/**
 * Envoie un flux au service worker, un bloc à chaque demande (« pull »).
 * Résout avec le nombre d'octets envoyés ; rejette si le téléchargement est
 * annulé ou si le flux échoue (le service worker fait alors échouer le
 * téléchargement, et aucun fichier incomplet n'est présenté comme valide).
 */
function pipeToPort(stream, port) {
  const reader = stream.getReader();
  let written = 0;
  return new Promise((resolve, reject) => {
    port.onmessage = async ({ data }) => {
      if (data === 'cancel') {
        reader.cancel().catch(() => {});
        port.close();
        return reject(new CadenasError('DOWNLOAD_CANCELLED', 'Téléchargement annulé.'));
      }
      if (data !== 'pull') return;
      try {
        const { done, value } = await reader.read();
        if (done) {
          port.postMessage({ done: true });
          port.close();
          return resolve(written);
        }
        written += value.length;
        // Copie : une vue sur un tampon plus grand l'enverrait en entier.
        const chunk = value.slice();
        port.postMessage({ chunk }, [chunk.buffer]);
      } catch (err) {
        port.postMessage({ error: true });
        port.close();
        reject(err);
      }
    };
  });
}

/** Relaie un flux en signalant régulièrement le nombre d'octets lus. */
const withProgress = (stream, total) => stream.pipeThrough(progressCounter(total)());

/** Compteur commun à plusieurs flux : chaque appel donne un relais pour l'un d'eux. */
function progressCounter(total) {
  let done = 0;
  let lastReport = 0;
  return () =>
    new TransformStream({
      transform(chunk, controller) {
        done += chunk.length;
        const now = performance.now();
        if (now - lastReport > 80) {
          lastReport = now;
          self.postMessage({ type: 'progress', done, total });
        }
        controller.enqueue(chunk);
      },
    });
}
