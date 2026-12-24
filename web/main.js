import { DETECT_SIZE, detectFormat } from '../src/detect.js';
import { EXTENSIONS, archiveName, decryptedName, encryptedName } from '../src/names.js';
import { version } from '../package.json';
import { collectDrop, collectInput, entriesFromDrop } from './files.js';
import { LANGUAGE_NAMES, applyTranslations, getLanguage, setLanguage, t } from './i18n.js';
import { assess } from './strength.js';
import { extractMessage, isMessage } from './text.js';

const $ = (id) => document.getElementById(id);

// Dans une iframe, la page refuse de fonctionner : un autre site pourrait
// l'habiller ou pousser l'utilisateur à y saisir un mot de passe. Sur
// GitHub Pages, la CSP n'arrive que par <meta>, où frame-ancestors est ignoré
// (l'image Docker, elle, l'envoie en en-tête).
if (window.top !== window.self) {
  const link = document.createElement('a');
  link.href = location.href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = t('framed');
  document.body.replaceChildren(link);
  throw new Error('cadenas ne fonctionne pas dans une iframe.');
}

// Au-delà de cette taille, le résultat est écrit directement sur le disque
// quand le navigateur le permet (File System Access), plutôt qu'en mémoire.
const LARGE_FILE = 256 * 1024 * 1024;
const canSaveDirectly = typeof window.showSaveFilePicker === 'function';

// Adresses de la version « déchiffrer » de la page, à partager avec la
// personne qui reçoit un fichier chiffré.
const DECRYPT_HASHES = ['#dechiffrer', '#decrypt'];

const ui = {
  form: $('form'),
  tagline: $('tagline'),
  dropTitle: $('drop-title'),
  dropHint: $('drop-hint'),
  viewSwitch: $('view-switch'),
  viewSwitchText: $('view-switch-text'),
  viewSwitchButton: $('view-switch-button'),
  share: $('share'),
  shareLink: $('share-link'),
  sharePassword: $('share-password'),
  dropzone: $('dropzone'),
  fileInput: $('file'),
  folderInput: $('folder'),
  pickFolder: $('pick-folder'),
  altPick: $('alt-pick'),
  writeText: $('write-text'),
  textField: $('text-field'),
  textLabel: $('text-label'),
  text: $('text'),
  leaveText: $('leave-text'),
  emptyView: document.querySelector('.dropzone-empty'),
  fileView: document.querySelector('.dropzone-file'),
  fileBadge: $('file-badge'),
  fileName: $('file-name'),
  fileInfo: $('file-info'),
  options: $('options'),
  password: $('password'),
  reveal: $('reveal'),
  generate: $('generate'),
  generated: $('generated'),
  copy: $('copy'),
  strength: $('strength'),
  strengthFill: $('strength-fill'),
  strengthLabel: $('strength-label'),
  confirmField: $('confirm-field'),
  confirm: $('confirm'),
  formatField: $('format-field'),
  hideName: $('hide-name'),
  hideNameField: $('hide-name-field'),
  hint: $('password-hint'),
  largeHint: $('large-hint'),
  submit: $('submit'),
  progress: $('progress'),
  progressBar: $('progress-bar'),
  progressFill: $('progress-fill'),
  progressLabel: $('progress-label'),
  progressDetail: $('progress-detail'),
  cancel: $('cancel'),
  result: $('result'),
  resultTitle: $('result-title'),
  resultDetail: $('result-detail'),
  resultHint: $('result-hint'),
  resultText: $('result-text'),
  download: $('download'),
  copyResult: $('copy-result'),
  restart: $('restart'),
  error: $('error'),
  lang: $('lang'),
  update: $('update'),
  updateReload: $('update-reload'),
};

const state = {
  items: [], // [{ file, path }] choisis
  folder: null, // nom du dossier choisi, s'il n'y en a qu'un
  archive: false, // plusieurs fichiers (ou un dossier) → archive .zip
  file: null, // le fichier, s'il n'y en a qu'un
  text: false, // un texte saisi, au lieu d'un fichier
  view: DECRYPT_HASHES.includes(location.hash) ? 'decrypt' : 'encrypt', // page d'accueil : chiffrer ou déchiffrer
  mode: 'encrypt', // 'encrypt' | 'decrypt' : ce que le fichier choisi déclenche
  sourceFormat: null, // format détecté si le fichier est déjà chiffré
  worker: null,
  stream: null, // téléchargement en flux en cours : { id, port, keepAlive, frame }
  downloadUrl: null,
  downloaded: false,
  result: null, // { encrypting, name, size } du dernier résultat affiché
  error: null, // { key, params, file } de l'erreur affichée, pour la retraduire
  copyKey: 'generated.copy',
  copyResultKey: 'text.copy',
};

ui.fileInput.value = '';
$('version').textContent = `v${version}`;
for (const [code, name] of Object.entries(LANGUAGE_NAMES)) {
  const option = new Option(name, code);
  option.lang = code;
  ui.lang.append(option);
}
render();

// ---------------------------------------------------------------------------
// Hors ligne (service worker, uniquement sur le site construit)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  let waiting = null;
  let updating = false;
  // Une nouvelle version s'installe en arrière-plan, mais ne prend la main
  // qu'avec l'accord de l'utilisateur : jamais au milieu d'un chiffrement.
  const offerUpdate = (worker) => {
    if (!worker || !navigator.serviceWorker.controller) return;
    waiting = worker;
    ui.update.hidden = false;
  };
  navigator.serviceWorker
    .register('./sw.js')
    .then((registration) => {
      offerUpdate(registration.waiting);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed') offerUpdate(worker);
        });
      });
    })
    .catch(() => {
      // Hors ligne indisponible (navigation privée…) : le site marche quand même.
    });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updating) location.reload();
  });
  ui.updateReload.addEventListener('click', () => {
    if (isBusy() || !waiting) return;
    updating = true;
    waiting.postMessage('SKIP_WAITING');
  });
}

// ---------------------------------------------------------------------------
// Langue

ui.lang.addEventListener('change', () => {
  setLanguage(ui.lang.value);
  render();
});

/** Réapplique tous les textes (statiques et dépendant de l'état). */
function render() {
  renderView();
  applyTranslations();
  ui.lang.value = getLanguage();
  setRevealed(ui.password.type === 'text');
  updateStrength();
  ui.copy.textContent = t(state.copyKey);
  if (state.items.length > 0) renderFile();
  if (state.text) renderText();
  if (state.result) renderResult();
  if (state.error) renderError();
}

// ---------------------------------------------------------------------------
// Chiffrer ou déchiffrer : la version « déchiffrer » ne montre que ce qui sert
// à ouvrir des fichiers reçus (pas de dossier).

/** Choisit les textes selon la vue ; appliqués ensuite par applyTranslations(). */
function renderView() {
  const decrypt = state.view === 'decrypt';
  ui.tagline.dataset.i18n = decrypt ? 'tagline.decrypt' : 'tagline';
  ui.dropTitle.dataset.i18n = decrypt ? 'drop.titleDecrypt' : 'drop.title';
  ui.dropHint.dataset.i18nHtml = decrypt ? 'drop.hintDecrypt' : 'drop.hint';
  ui.viewSwitchText.dataset.i18n = decrypt ? 'switch.toEncryptText' : 'switch.toDecryptText';
  ui.viewSwitchButton.dataset.i18n = decrypt ? 'switch.toEncrypt' : 'switch.toDecrypt';
  ui.restart.dataset.i18n = decrypt ? 'result.restartDecrypt' : 'result.restart';
  ui.pickFolder.hidden = decrypt;
  ui.writeText.dataset.i18n = decrypt ? 'text.openDecrypt' : 'text.open';
}

function setView(view) {
  if (state.view === view) return;
  // Pendant un traitement, ou avec un résultat pas encore téléchargé, on
  // reste sur place : changer de vue effacerait ce résultat.
  if (isBusy() || (state.downloadUrl && !state.downloaded)) {
    history.replaceState(null, '', state.view === 'decrypt' ? t('switch.hash') : location.pathname + location.search);
    return;
  }
  state.view = view;
  const url = view === 'decrypt' ? t('switch.hash') : location.pathname + location.search;
  history.replaceState(null, '', url);
  reset();
  render();
}

ui.viewSwitchButton.addEventListener('click', () => setView(state.view === 'decrypt' ? 'encrypt' : 'decrypt'));
window.addEventListener('hashchange', () => setView(DECRYPT_HASHES.includes(location.hash) ? 'decrypt' : 'encrypt'));

// ---------------------------------------------------------------------------
// Choix du fichier

ui.fileInput.addEventListener('change', () => {
  if (ui.fileInput.files.length > 0) selectItems(collectInput(ui.fileInput.files));
});
ui.pickFolder.addEventListener('click', () => ui.folderInput.click());
ui.folderInput.addEventListener('change', () => {
  // Un dossier vide ne déclenche parfois aucun fichier : on le signale.
  selectItems(collectInput(ui.folderInput.files));
});

for (const type of ['dragenter', 'dragover']) {
  ui.dropzone.addEventListener(type, (event) => {
    event.preventDefault();
    ui.dropzone.classList.add('is-dragging');
  });
}
for (const type of ['dragleave', 'drop']) {
  ui.dropzone.addEventListener(type, () => ui.dropzone.classList.remove('is-dragging'));
}
// Un fichier lâché n'importe où sur la page (zone comprise) est pris en compte,
// et ne doit jamais remplacer la page.
window.addEventListener('dragover', (event) => event.preventDefault());
window.addEventListener('drop', (event) => {
  event.preventDefault();
  if (isBusy() || !ui.result.hidden || !event.dataTransfer) return;
  const dropped = entriesFromDrop(event.dataTransfer); // synchrone, avant tout await
  collectDrop(dropped).then(selectItems);
});

async function selectItems({ items, folder }) {
  hideError();
  if (items.length === 0) return showError('error.emptySelection');

  const archive = items.length > 1 || folder !== null;
  // Plusieurs fichiers chiffrés déposés ensemble : on les déchiffre tous.
  const encryptedExts = Object.values(EXTENSIONS);
  const allEncrypted = archive && items.every(({ file }) => encryptedExts.some((ext) => file.name.toLowerCase().endsWith(ext)));

  let sourceFormat = null;
  if (!archive) {
    const { file } = items[0];
    sourceFormat = detectFormat(new Uint8Array(await file.slice(0, DETECT_SIZE).arrayBuffer()));
    // Extension de fichier chiffré, contenu non reconnu : sans doute un
    // fichier endommagé, qu'il ne faut pas chiffrer une seconde fois.
    const ext = encryptedExts.find((e) => file.name.toLowerCase().endsWith(e));
    if (!sourceFormat && ext) return showError('error.damagedEncrypted', { ext });
  }
  if (state.view === 'decrypt' && !sourceFormat && !allEncrypted) return showError('error.notEncrypted');
  if (state.text) closeText();
  Object.assign(state, { items, folder, archive, file: archive ? null : items[0].file, sourceFormat });
  state.mode = sourceFormat || allEncrypted ? 'decrypt' : 'encrypt';
  ui.password.value = '';
  ui.confirm.value = '';
  ui.generated.hidden = true;
  renderFile();
  updateStrength();
  ui.password.focus();
}

function renderFile() {
  const { file, items, archive, folder, mode } = state;
  const encrypting = mode === 'encrypt';
  const total = totalSize();
  const size = formatSize(total);
  ui.largeHint.hidden = canSaveDirectly || canStream() || total < LARGE_FILE;

  ui.dropzone.classList.add('has-file');
  ui.emptyView.hidden = true;
  ui.fileView.hidden = false;
  ui.altPick.hidden = true;
  ui.viewSwitch.hidden = true;
  if (archive) {
    ui.fileName.textContent = archiveName(folder);
    ui.fileBadge.textContent = 'zip';
    ui.fileInfo.textContent = t(encrypting ? 'file.willArchive' : 'file.willDecryptMany', { count: items.length, size });
  } else {
    ui.fileName.textContent = file.name;
    ui.fileBadge.textContent = encrypting ? extensionOf(file.name) : '🔒';
    ui.fileInfo.textContent = encrypting
      ? t('file.willEncrypt', { size })
      : t('file.willDecrypt', { size });
  }

  renderOptions();
}

/** Ne montre que les options utiles à ce qui est choisi. */
function renderOptions() {
  const encrypting = state.mode === 'encrypt';
  ui.options.disabled = false;
  ui.confirmField.hidden = !encrypting;
  ui.formatField.hidden = !encrypting || state.text;
  ui.hideNameField.hidden = !encrypting || state.text;
  ui.hint.hidden = !encrypting;
  ui.strength.hidden = !encrypting;
  ui.generate.hidden = !encrypting;
  ui.password.autocomplete = encrypting ? 'new-password' : 'current-password';
  ui.submit.textContent = t(encrypting ? 'action.encrypt' : 'action.decrypt');
}

// ---------------------------------------------------------------------------
// Texte saisi : chiffré en un message à copier-coller (voir text.js), ou
// message reçu à ouvrir. Reconnu tout seul, comme pour un fichier.

ui.writeText.addEventListener('click', () => {
  hideError();
  state.text = true;
  ui.dropzone.hidden = true;
  ui.altPick.hidden = true;
  ui.viewSwitch.hidden = true;
  ui.textField.hidden = false;
  renderText();
  updateStrength();
  ui.text.focus();
});
ui.leaveText.addEventListener('click', () => reset());
ui.text.addEventListener('input', () => {
  clearInvalid();
  renderText();
});

function renderText() {
  state.mode = state.view === 'decrypt' || isMessage(ui.text.value) ? 'decrypt' : 'encrypt';
  ui.textLabel.dataset.i18n = state.mode === 'encrypt' ? 'text.label' : 'text.labelDecrypt';
  ui.textLabel.textContent = t(ui.textLabel.dataset.i18n);
  renderOptions();
}

function closeText() {
  state.text = false;
  ui.text.value = '';
  ui.textField.hidden = true;
  ui.dropzone.hidden = false;
}

function submitText(password) {
  const encrypting = state.mode === 'encrypt';
  const content = encrypting ? ui.text.value : extractMessage(ui.text.value);
  const file = new File([content], 'message.txt');
  run({ files: [{ file, path: file.name }], archive: false, password, mode: state.mode, format: 'age', armor: encrypting }, file.name);
}

/** Erreur à signaler avant de demander un mot de passe, ou null. */
function textError() {
  if (!ui.text.value.trim()) return 'error.noText';
  if (state.mode === 'decrypt' && !extractMessage(ui.text.value)) return 'error.notMessage';
  return null;
}

ui.copyResult.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ui.resultText.value);
    state.copyResultKey = 'text.copied';
  } catch {
    ui.resultText.select();
    state.copyResultKey = 'text.selected';
  }
  ui.copyResult.textContent = t(state.copyResultKey);
});

// ---------------------------------------------------------------------------
// Mot de passe

ui.reveal.addEventListener('click', () => setRevealed(ui.password.type === 'password'));

function setRevealed(show) {
  for (const input of [ui.password, ui.confirm]) input.type = show ? 'text' : 'password';
  ui.reveal.setAttribute('aria-pressed', String(show));
  ui.reveal.setAttribute('aria-label', t(show ? 'password.hide' : 'password.show'));
}

ui.password.addEventListener('input', () => {
  updateStrength();
  clearInvalid();
  ui.generated.hidden = true;
});
ui.confirm.addEventListener('input', clearInvalid);

// La liste de mots (~60 Ko) n'est chargée qu'au premier clic, en français ou, pour
// les autres langues de l'interface, en anglais.
ui.generate.addEventListener('click', async () => {
  const { generatePassphrase } = await import('../src/passphrase.js');
  const { passphrase } = await generatePassphrase({ lang: getLanguage() === 'fr' ? 'fr' : 'en' });
  ui.password.value = passphrase;
  ui.confirm.value = passphrase;
  setRevealed(true);
  updateStrength();
  clearInvalid();
  setCopyLabel('generated.copy');
  ui.generated.hidden = false;
});

ui.copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ui.password.value);
    setCopyLabel('generated.copied');
  } catch {
    ui.password.select();
    setCopyLabel('generated.selected');
  }
});

function setCopyLabel(key) {
  state.copyKey = key;
  ui.copy.textContent = t(key);
}

function updateStrength() {
  const value = ui.password.value;
  const { ratio, level, color } = assess(value);
  ui.strength.style.setProperty('--strength-color', color);
  ui.strengthFill.style.width = value ? `${Math.max(6, ratio * 100)}%` : '0';
  ui.strengthLabel.textContent = value ? t(`strength.${level}`) : '';
}

function clearInvalid() {
  ui.password.removeAttribute('aria-invalid');
  ui.confirm.removeAttribute('aria-invalid');
  ui.text.removeAttribute('aria-invalid');
  hideError();
}

// ---------------------------------------------------------------------------
// Chiffrement / déchiffrement

ui.form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if ((state.items.length === 0 && !state.text) || isBusy()) return;
  const password = ui.password.value;
  const encrypting = state.mode === 'encrypt';

  const invalidText = state.text ? textError() : null;
  if (invalidText) {
    ui.text.setAttribute('aria-invalid', 'true');
    ui.text.focus();
    return showError(invalidText);
  }
  if (!password) {
    ui.password.setAttribute('aria-invalid', 'true');
    ui.password.focus();
    return showError('error.noPassword');
  }
  if (encrypting && password !== ui.confirm.value) {
    ui.confirm.setAttribute('aria-invalid', 'true');
    ui.confirm.focus();
    return showError('error.mismatch');
  }

  if (state.text) return submitText(password);

  const format = encrypting ? ui.form.elements.format.value : null;
  // Nom masqué : même un fichier seul est rangé dans une archive, qui garde
  // son nom à l'intérieur ; le résultat reçoit un nom neutre, daté.
  const hideName = encrypting && ui.hideName.checked;
  const archive = state.archive || hideName;
  const sourceName = archive ? archiveName(hideName ? null : state.folder) : state.file.name;
  const outputName = encrypting ? encryptedName(sourceName, format) : state.archive ? sourceName : decryptedName(sourceName);

  // Gros volume : on demande où enregistrer avant de commencer (le dialogue
  // doit s'ouvrir tant que le clic de l'utilisateur est « récent »).
  let handle;
  if (canSaveDirectly && totalSize() >= LARGE_FILE) {
    try {
      handle = await window.showSaveFilePicker({ suggestedName: outputName });
    } catch (err) {
      if (err.name === 'AbortError') return; // l'utilisateur a fermé le dialogue
      handle = undefined; // refusé (politique, iframe…) : on garde le résultat en mémoire
    }
  }

  // Firefox, Safari : un gros résultat est servi en flux par le service
  // worker, au lieu d'être gardé entier en mémoire.
  const stream = !handle && canStream() && totalSize() >= LARGE_FILE ? await openStream(outputName) : null;

  run({ files: state.items, archive, password, mode: state.mode, format, handle, port: stream?.port }, outputName, stream);
});

const totalSize = () => state.items.reduce((sum, item) => sum + item.file.size, 0);

// ---------------------------------------------------------------------------
// Téléchargement en flux (voir sw-template.js)

const canStream = () => !canSaveDirectly && Boolean(navigator.serviceWorker?.controller);

/**
 * Demande au service worker de préparer un téléchargement : il répond sur un
 * port dédié, qui sera confié au worker de chiffrement. null si le service
 * worker ne répond pas (le résultat est alors gardé en mémoire, comme avant).
 */
async function openStream(name) {
  const id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const { port1, port2 } = new MessageChannel();
  let timeout;
  const ready = new Promise((resolve) => {
    port1.onmessage = ({ data }) => resolve(data === 'ready');
    timeout = setTimeout(() => resolve(false), 3000);
  });
  navigator.serviceWorker.controller.postMessage({ type: 'download', id, name }, [port2]);
  const ok = await ready;
  clearTimeout(timeout);
  if (!ok) {
    port1.close();
    return null;
  }
  // Plus rien n'arrive sur ce port avant que le navigateur ne lise le
  // téléchargement, donc avant que le worker ne l'ait reçu.
  port1.onmessage = null;
  return { id, port: port1, keepAlive: null };
}

/**
 * Lance le téléchargement : le service worker le sert au fil du chiffrement.
 * Par une iframe cachée, qui navigue vers le téléchargement :
 * - pas un lien « download » : Safari ne le fait pas passer par le service
 *   worker ;
 * - pas une navigation de la page : WebKit interromprait alors ses lectures
 *   en cours, dont celle du fichier à chiffrer.
 */
function startStream(stream) {
  stream.frame = document.createElement('iframe');
  stream.frame.hidden = true;
  stream.frame.src = `./__download__/${stream.id}`;
  document.body.append(stream.frame);
  // Un service worker inactif peut être arrêté par le navigateur : un message
  // régulier le garde actif pendant tout le téléchargement.
  stream.keepAlive = setInterval(() => navigator.serviceWorker.controller?.postMessage({ type: 'keepalive' }), 10_000);
}

function endStream(stream, { abort }) {
  clearInterval(stream.keepAlive);
  if (abort) navigator.serviceWorker.controller?.postMessage({ type: 'abort', id: stream.id });
  // Laissée en place un instant : le navigateur finit d'écrire le fichier.
  const { frame } = stream;
  if (frame) setTimeout(() => frame.remove(), 60_000);
}

function run(job, outputName, stream = null) {
  hideError();
  ui.form.hidden = true;
  ui.progress.hidden = false;
  setProgress(null, t('progress.key'), t('progress.keyDetail'));

  const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  state.worker = worker;
  state.stream = stream;
  const verb = t(job.mode === 'encrypt' ? 'progress.encrypting' : 'progress.decrypting');

  worker.onmessage = ({ data }) => {
    switch (data.type) {
      case 'phase':
        if (data.phase === 'process') setProgress(0, verb, '');
        break;
      case 'stream':
        startStream(stream);
        break;
      case 'progress':
        if (!ui.progressBar.classList.contains('is-indeterminate')) {
          const ratio = data.total ? data.done / data.total : 1;
          setProgress(
            ratio,
            `${verb} ${t('progress.percent', { n: Math.floor(ratio * 100) })}`,
            t('progress.of', { done: formatSize(data.done), total: formatSize(data.total) }),
          );
        }
        break;
      case 'done':
        if (state.stream) endStream(state.stream, { abort: false });
        state.stream = null;
        stopWorker();
        showResult(job, outputName, data);
        break;
      case 'error':
        stopWorker();
        showFailure(data.code, data.file);
        break;
    }
  };
  worker.onerror = (event) => {
    event.preventDefault();
    stopWorker();
    showFailure('INTERNAL');
  };
  worker.postMessage(job, job.port ? [job.port] : []);
}

function setProgress(ratio, label, detail) {
  const indeterminate = ratio === null;
  ui.progressBar.classList.toggle('is-indeterminate', indeterminate);
  ui.progressFill.style.width = indeterminate ? '' : `${ratio * 100}%`;
  if (indeterminate) ui.progressBar.removeAttribute('aria-valuenow');
  else ui.progressBar.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
  ui.progressLabel.textContent = label;
  ui.progressDetail.textContent = detail;
}

async function showResult(job, name, { blob, saved, size }) {
  const encrypting = job.mode === 'encrypt';
  const text = state.text ? await readText(blob) : null;
  if (text !== null) return showTextResult(encrypting, text);
  // Déjà sur le disque : rien à télécharger, rien à perdre en quittant la page.
  state.downloadUrl = saved ? null : URL.createObjectURL(blob);
  state.downloaded = Boolean(saved);
  state.result = { encrypting, name, size, saved: Boolean(saved), count: encrypting || !job.archive ? 1 : job.files.length };

  ui.progress.hidden = true;
  ui.result.hidden = false;
  ui.download.hidden = Boolean(saved);
  if (!saved) {
    ui.download.href = state.downloadUrl;
    ui.download.download = name;
  }
  renderResult();
  clearPasswords();
  (saved ? ui.restart : ui.download).focus();
}

/** Contenu en texte, ou null : un message peut aussi contenir un fichier quelconque. */
async function readText(blob) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(await blob.arrayBuffer());
  } catch {
    return null;
  }
}

function showTextResult(encrypting, text) {
  state.result = { encrypting, text };
  state.copyResultKey = 'text.copy';
  ui.progress.hidden = true;
  ui.result.hidden = false;
  ui.download.hidden = true;
  ui.resultText.value = text;
  ui.text.value = '';
  clearPasswords();
  renderResult();
  ui.copyResult.focus();
}

function clearPasswords() {
  ui.password.value = '';
  ui.confirm.value = '';
  setRevealed(false);
  ui.generated.hidden = true;
  updateStrength();
}

function renderResult() {
  const isText = state.result.text !== undefined;
  ui.resultText.hidden = !isText;
  ui.copyResult.hidden = !isText;
  ui.copyResult.textContent = t(state.copyResultKey);
  ui.resultDetail.hidden = isText && !state.result.encrypting;
  ui.restart.textContent = t(isText ? 'text.restart' : ui.restart.dataset.i18n);
  ui.sharePassword.textContent = t(isText ? 'text.sharePassword' : 'result.sharePassword');
  if (isText) {
    ui.resultTitle.textContent = t(state.result.encrypting ? 'text.encrypted' : 'text.decrypted');
    ui.resultDetail.textContent = t('text.hint');
    ui.resultHint.hidden = true;
    renderShare();
    return;
  }
  const { encrypting, name, size, saved, count } = state.result;
  ui.resultTitle.textContent = encrypting ? t('result.encrypted') : t(count > 1 ? 'result.decryptedMany' : 'result.decrypted', { count });
  ui.resultDetail.textContent = saved
    ? t('result.saved', { name, size: formatSize(size) })
    : `${name} · ${formatSize(size)}`;
  ui.download.textContent = t('result.download', { name });
  ui.resultHint.hidden = encrypting || !name.toLowerCase().endsWith('.zip');
  ui.resultHint.textContent = t('result.zipHint');
  renderShare();
}

/** Après un chiffrement : l'adresse où le destinataire pourra l'ouvrir. */
function renderShare() {
  ui.share.hidden = !state.result.encrypting;
  const shareUrl = location.origin + location.pathname + t('switch.hash');
  ui.shareLink.href = shareUrl;
  ui.shareLink.textContent = shareUrl.replace(/^https?:\/\//, '');
}

/** `file` : le fichier en cause, quand il y en a plusieurs. */
function showFailure(code, file) {
  ui.progress.hidden = true;
  ui.form.hidden = false;
  showError(`error.${code}`, {}, file);
  if (code === 'WRONG_PASSWORD') {
    ui.password.setAttribute('aria-invalid', 'true');
    ui.password.select();
  }
  ui.password.focus();
}

ui.restart.addEventListener('click', reset);

// Annuler : le worker est arrêté net, rien n'est conservé.
ui.cancel.addEventListener('click', () => {
  stopWorker();
  ui.progress.hidden = true;
  ui.form.hidden = false;
  ui.password.focus();
});

ui.download.addEventListener('click', () => {
  state.downloaded = true;
});

// Prévient avant de quitter la page pendant un traitement, ou si le résultat
// n'a pas encore été téléchargé : il serait perdu.
window.addEventListener('beforeunload', (event) => {
  if (isBusy() || (state.downloadUrl && !state.downloaded)) {
    event.preventDefault();
    event.returnValue = '';
  }
});

function reset() {
  stopWorker();
  if (state.downloadUrl) URL.revokeObjectURL(state.downloadUrl);
  Object.assign(state, {
    items: [],
    folder: null,
    archive: false,
    file: null,
    mode: 'encrypt',
    sourceFormat: null,
    downloadUrl: null,
    downloaded: false,
    result: null,
  });
  ui.fileInput.value = '';
  ui.folderInput.value = '';
  closeText();
  ui.resultText.value = '';
  clearPasswords();
  ui.altPick.hidden = false;
  ui.viewSwitch.hidden = false;
  ui.download.hidden = false;
  ui.largeHint.hidden = true;
  ui.dropzone.classList.remove('has-file');
  ui.emptyView.hidden = false;
  ui.fileView.hidden = true;
  ui.options.disabled = true;
  ui.result.hidden = true;
  ui.progress.hidden = true;
  ui.form.hidden = false;
  hideError();
  ui.fileInput.focus();
}

/** Arrête le worker ; un téléchargement en flux inachevé est interrompu. */
function stopWorker() {
  state.worker?.terminate();
  state.worker = null;
  if (state.stream) endStream(state.stream, { abort: true });
  state.stream = null;
}

const isBusy = () => state.worker !== null;

// ---------------------------------------------------------------------------
// Fichiers ouverts depuis le système : site installé, puis « Ouvrir avec
// cadenas » sur un fichier .cadenas ou .age (Chrome et Edge sur ordinateur).
// Après les déclarations ci-dessus : le navigateur peut appeler la fonction
// dès setConsumer().

if ('launchQueue' in window) {
  window.launchQueue.setConsumer(async ({ files }) => {
    if (!files?.length || isBusy() || !ui.result.hidden) return;
    const opened = await Promise.all(files.map((handle) => handle.getFile()));
    selectItems({ items: opened.map((file) => ({ file, path: file.name })), folder: null });
  });
}

// ---------------------------------------------------------------------------
// Utilitaires

function showError(key, params, file) {
  state.error = { key, params, file };
  renderError();
  ui.error.hidden = false;
}

function renderError() {
  const { key, params, file } = state.error;
  const message = t(key, params);
  ui.error.textContent = file ? t('error.inFile', { file, message }) : message;
}

function hideError() {
  state.error = null;
  ui.error.hidden = true;
  ui.error.textContent = '';
}

function extensionOf(name) {
  const match = /\.([a-z0-9]{1,5})$/i.exec(name);
  return match ? match[1] : t('file.badge');
}

function formatSize(bytes) {
  const units = t('units');
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit++;
  }
  const number = new Intl.NumberFormat(getLanguage(), { maximumFractionDigits: 1 }).format(value);
  return `${number} ${units[unit]}`;
}
