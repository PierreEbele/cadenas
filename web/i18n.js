/**
 * Traductions de l'interface (français, anglais, espagnol, allemand).
 *
 * Dans le HTML : data-i18n="clé" remplace le texte, data-i18n-html="clé" le
 * contenu HTML (chaînes constantes de ce fichier uniquement), et
 * data-i18n-attr="attribut:clé" un attribut.
 */
export const MESSAGES = {
  fr: {
    'meta.title': 'cadenas — chiffrer un fichier avec un mot de passe',
    'meta.description':
      "Chiffrez et déchiffrez un fichier avec un mot de passe, directement dans votre navigateur. Rien n'est envoyé sur Internet. Open source.",
    tagline: 'Chiffrez un fichier avec un mot de passe. Rien ne quitte votre navigateur.',
    'tagline.decrypt': 'Ouvrez un fichier chiffré avec son mot de passe. Rien ne quitte votre navigateur.',
    'drop.titleDecrypt': 'Déposez ici le fichier chiffré que vous avez reçu',
    'drop.hintDecrypt': 'fichier .cadenas ou .age · <span class="link-like">parcourir</span>',
    'switch.toDecryptText': 'Vous avez reçu un fichier chiffré ?',
    'switch.toDecrypt': 'Ouvrez-le ici',
    'switch.toEncryptText': 'Vous voulez protéger un fichier ?',
    'switch.toEncrypt': 'Chiffrer un fichier',
    'switch.hash': '#dechiffrer',
    'drop.title': 'Déposez des fichiers ou un dossier ici',
    'drop.hint': 'ou <span class="link-like">parcourez vos fichiers</span>',
    'drop.folder': 'Choisir un dossier entier',
    'text.open': 'Écrire un texte',
    'text.openDecrypt': 'Coller un message chiffré',
    'text.label': 'Texte à chiffrer',
    'text.labelDecrypt': 'Message chiffré',
    'text.leave': 'Choisir un fichier',
    'text.encrypted': 'Message chiffré',
    'text.decrypted': 'Message déchiffré',
    'text.hint': 'Copiez tout le bloc, puis collez-le dans un e-mail ou une messagerie.',
    'text.copy': 'Copier le message',
    'text.copied': 'Message copié ✓',
    'text.selected': 'Message sélectionné, copiez-le',
    'text.restart': 'Recommencer',
    'text.sharePassword': 'Envoyez-lui le mot de passe par un autre moyen que le message.',
    'file.change': 'Changer',
    'file.badge': 'fichier',
    'file.willEncrypt': '{size} · sera chiffré',
    'file.willArchive': '{count} fichiers · {size} · réunis dans une archive .zip puis chiffrés',
    'file.willDecrypt': '{size} · fichier chiffré',
    'file.willDecryptMany':
      '{count} fichiers chiffrés · {size} · réunis dans une archive .zip une fois déchiffrés',
    'password.label': 'Mot de passe',
    'password.generate': 'Générer une phrase de passe',
    'password.show': 'Afficher le mot de passe',
    'password.hide': 'Masquer le mot de passe',
    'generated.note': 'Notez cette phrase de passe maintenant : elle ne pourra pas être retrouvée.',
    'generated.copy': 'Copier',
    'generated.copied': 'Copiée ✓',
    'generated.selected': 'Sélectionnée, copiez-la',
    'confirm.label': 'Confirmez le mot de passe',
    'format.label': 'Format',
    'format.recommended': 'Recommandé',
    'format.compatible': 'Compatible age',
    'hideName.label': 'Masquer le nom du fichier',
    'hideName.hint': 'Le nom d’origine est rangé à l’intérieur du fichier chiffré, qui reçoit un nom neutre.',
    hint:
      'Astuce : une phrase de 5 ou 6 mots est facile à retenir et très solide. Un mot de passe oublié ne peut pas être récupéré.',
    'action.encrypt': 'Chiffrer',
    'action.decrypt': 'Déchiffrer',
    'progress.key': 'Préparation de la clé…',
    'progress.keyDetail': 'Cette étape prend volontairement une à quelques secondes.',
    'progress.encrypting': 'Chiffrement…',
    'progress.decrypting': 'Déchiffrement…',
    'progress.of': '{done} sur {total}',
    'progress.percent': '{n} %',
    cancel: 'Annuler',
    'result.encrypted': 'Fichier chiffré',
    'result.decrypted': 'Fichier déchiffré',
    'result.decryptedMany': '{count} fichiers déchiffrés',
    'result.download': 'Télécharger {name}',
    'result.restart': 'Traiter un autre fichier',
    'result.restartDecrypt': 'Ouvrir un autre fichier',
    'result.share': 'Pour l’ouvrir, votre destinataire va sur',
    'result.sharePassword': 'Envoyez-lui le mot de passe par un autre moyen que le fichier.',
    'result.zipHint': 'C’est une archive .zip : ouvrez-la pour retrouver vos fichiers.',
    'result.saved': 'Enregistré : {name} · {size}',
    'file.largeHint':
      'Fichier volumineux : ce navigateur garde le résultat en mémoire jusqu’au téléchargement. Pour plusieurs Go, préférez Chrome ou Edge, qui l’écrivent directement sur le disque, ou la ligne de commande.',
    'facts.label': 'Garanties',
    'facts.local.title': '100 % local',
    'facts.local.text': "Le chiffrement a lieu dans votre navigateur. Aucun fichier ni mot de passe n'est envoyé, et le site fonctionne même hors ligne.",
    'facts.solid.title': 'Solide',
    'facts.solid.text': 'Argon2id et XChaCha20-Poly1305 : toute modification du fichier chiffré est détectée.',
    'facts.open.title': 'Ouvert',
    'facts.open.text':
      'Code source libre, format documenté, compatible avec l\'outil <a href="https://age-encryption.org" rel="noopener noreferrer">age</a>.',
    'update.text': 'Une nouvelle version de cadenas est disponible.',
    'update.reload': 'Mettre à jour',
    'footer.source': 'Code source',
    'footer.format': 'Format',
    'footer.formatUrl': 'https://docs.getcadenas.com/reference/format',
    'footer.securityUrl': 'https://docs.getcadenas.com/reference/security',
    'footer.security': 'Sécurité',
    'footer.license': 'Licence MIT',
    'footer.language': 'Langue',
    'strength.0': 'Très faible',
    'strength.1': 'Faible',
    'strength.2': 'Correct',
    'strength.3': 'Fort',
    'strength.4': 'Excellent',
    'error.noPassword': 'Saisissez un mot de passe.',
    'error.noText': 'Saisissez un texte.',
    'error.notMessage':
      'Aucun message chiffré entier dans ce texte. Collez tout le bloc, de « -----BEGIN » à « END AGE ENCRYPTED FILE----- ».',
    'error.notEncrypted':
      'Ce n’est pas un fichier chiffré. Choisissez un fichier .cadenas ou .age, ou cliquez sur « Chiffrer un fichier ».',
    'error.mismatch': 'Les deux mots de passe ne correspondent pas.',
    'error.emptySelection': 'Aucun fichier à chiffrer : le dossier est vide.',
    'error.inFile': '{file} : {message}',
    'error.WRONG_PASSWORD': 'Mot de passe incorrect.',
    'error.CORRUPTED': 'Le fichier chiffré est endommagé ou a été modifié.',
    'error.TOO_LARGE': 'Ce fichier est trop volumineux pour être ouvert dans ce navigateur.',
    'error.TRUNCATED': 'Le fichier chiffré est incomplet.',
    'error.DOWNLOAD_CANCELLED': 'Le téléchargement a été annulé : le fichier n’a pas été enregistré.',
    framed: 'Pour votre sécurité, cadenas ne fonctionne pas intégré à une autre page. Ouvrir cadenas',
    'error.damagedEncrypted':
      'Ce fichier porte l’extension {ext}, mais son contenu n’est pas celui d’un fichier chiffré : il est peut-être endommagé. Il n’a pas été chiffré une seconde fois.',
    'error.UNKNOWN_FORMAT': 'Ce fichier n’est ni un fichier .cadenas ni un fichier .age.',
    'error.UNSUPPORTED_VERSION': 'Ce fichier a été créé par une version plus récente de cadenas. Rechargez la page.',
    'error.UNSUPPORTED_AGE':
      'Ce fichier age est chiffré pour une clé publique, pas avec un mot de passe : cadenas ne peut pas l’ouvrir.',
    'error.INVALID_PARAMS': 'Ce fichier contient des paramètres invalides : il est probablement endommagé.',
    'error.EMPTY_PASSWORD': 'Le mot de passe ne peut pas être vide.',
    'error.INTERNAL':
      'Une erreur inattendue est survenue. Le fichier est peut-être trop volumineux pour ce navigateur.',
    units: ['octets', 'Ko', 'Mo', 'Go', 'To'],
  },
  en: {
    'meta.title': 'cadenas — encrypt a file with a password',
    'meta.description':
      'Encrypt and decrypt a file with a password, right in your browser. Nothing is sent over the Internet. Open source.',
    tagline: 'Encrypt a file with a password. Nothing leaves your browser.',
    'tagline.decrypt': 'Open an encrypted file with its password. Nothing leaves your browser.',
    'drop.titleDecrypt': 'Drop the encrypted file you received here',
    'drop.hintDecrypt': '.cadenas or .age file · <span class="link-like">browse</span>',
    'switch.toDecryptText': 'Received an encrypted file?',
    'switch.toDecrypt': 'Open it here',
    'switch.toEncryptText': 'Want to protect a file?',
    'switch.toEncrypt': 'Encrypt a file',
    'switch.hash': '#decrypt',
    'drop.title': 'Drop files or a folder here',
    'drop.hint': 'or <span class="link-like">browse your files</span>',
    'drop.folder': 'Choose a whole folder',
    'text.open': 'Write a text',
    'text.openDecrypt': 'Paste an encrypted message',
    'text.label': 'Text to encrypt',
    'text.labelDecrypt': 'Encrypted message',
    'text.leave': 'Choose a file',
    'text.encrypted': 'Message encrypted',
    'text.decrypted': 'Message decrypted',
    'text.hint': 'Copy the whole block, then paste it into an email or a chat.',
    'text.copy': 'Copy the message',
    'text.copied': 'Message copied ✓',
    'text.selected': 'Message selected, copy it',
    'text.restart': 'Start over',
    'text.sharePassword': 'Send them the password some other way than the message.',
    'file.change': 'Change',
    'file.badge': 'file',
    'file.willEncrypt': '{size} · will be encrypted',
    'file.willArchive': '{count} files · {size} · bundled into a .zip archive, then encrypted',
    'file.willDecrypt': '{size} · encrypted file',
    'file.willDecryptMany':
      '{count} encrypted files · {size} · bundled into a .zip archive once decrypted',
    'password.label': 'Password',
    'password.generate': 'Generate a passphrase',
    'password.show': 'Show password',
    'password.hide': 'Hide password',
    'generated.note': 'Write this passphrase down now: it cannot be recovered.',
    'generated.copy': 'Copy',
    'generated.copied': 'Copied ✓',
    'generated.selected': 'Selected, copy it',
    'confirm.label': 'Confirm password',
    'format.label': 'Format',
    'format.recommended': 'Recommended',
    'format.compatible': 'age compatible',
    'hideName.label': 'Hide the file name',
    'hideName.hint': 'The original name is stored inside the encrypted file, which gets a neutral name.',
    hint: 'Tip: a phrase of 5 or 6 words is easy to remember and very strong. A forgotten password cannot be recovered.',
    'action.encrypt': 'Encrypt',
    'action.decrypt': 'Decrypt',
    'progress.key': 'Preparing the key…',
    'progress.keyDetail': 'This step deliberately takes one to a few seconds.',
    'progress.encrypting': 'Encrypting…',
    'progress.decrypting': 'Decrypting…',
    'progress.of': '{done} of {total}',
    'progress.percent': '{n}%',
    cancel: 'Cancel',
    'result.encrypted': 'File encrypted',
    'result.decrypted': 'File decrypted',
    'result.decryptedMany': '{count} files decrypted',
    'result.download': 'Download {name}',
    'result.restart': 'Process another file',
    'result.restartDecrypt': 'Open another file',
    'result.share': 'To open it, the recipient goes to',
    'result.sharePassword': 'Send them the password some other way than the file.',
    'result.zipHint': 'This is a .zip archive: open it to get your files back.',
    'result.saved': 'Saved: {name} · {size}',
    'file.largeHint':
      'Large file: this browser keeps the result in memory until you download it. For several GB, prefer Chrome or Edge, which write it straight to disk, or the command line.',
    'facts.label': 'Guarantees',
    'facts.local.title': '100% local',
    'facts.local.text': 'Encryption happens in your browser. No file or password is ever sent, and the site even works offline.',
    'facts.solid.title': 'Strong',
    'facts.solid.text': 'Argon2id and XChaCha20-Poly1305: any change to the encrypted file is detected.',
    'facts.open.title': 'Open',
    'facts.open.text':
      'Free software, documented format, compatible with the <a href="https://age-encryption.org" rel="noopener noreferrer">age</a> tool.',
    'update.text': 'A new version of cadenas is available.',
    'update.reload': 'Update',
    'footer.source': 'Source code',
    'footer.format': 'Format',
    'footer.formatUrl': 'https://docs.getcadenas.com/en/reference/format',
    'footer.securityUrl': 'https://docs.getcadenas.com/en/reference/security',
    'footer.security': 'Security',
    'footer.license': 'MIT license',
    'footer.language': 'Language',
    'strength.0': 'Very weak',
    'strength.1': 'Weak',
    'strength.2': 'Fair',
    'strength.3': 'Strong',
    'strength.4': 'Excellent',
    'error.noPassword': 'Enter a password.',
    'error.noText': 'Enter a text.',
    'error.notMessage':
      'No complete encrypted message in this text. Paste the whole block, from “-----BEGIN” to “END AGE ENCRYPTED FILE-----”.',
    'error.notEncrypted':
      'This is not an encrypted file. Choose a .cadenas or .age file, or click “Encrypt a file”.',
    'error.mismatch': 'The two passwords do not match.',
    'error.emptySelection': 'Nothing to encrypt: the folder is empty.',
    'error.inFile': '{file}: {message}',
    'error.WRONG_PASSWORD': 'Wrong password.',
    'error.CORRUPTED': 'The encrypted file is damaged or has been modified.',
    'error.TOO_LARGE': 'This file is too large to be opened in this browser.',
    'error.TRUNCATED': 'The encrypted file is incomplete.',
    'error.DOWNLOAD_CANCELLED': 'The download was cancelled: the file was not saved.',
    framed: 'For your security, cadenas does not run inside another page. Open cadenas',
    'error.damagedEncrypted':
      'This file has the {ext} extension, but its content is not that of an encrypted file: it may be damaged. It was not encrypted a second time.',
    'error.UNKNOWN_FORMAT': 'This file is neither a .cadenas nor an .age file.',
    'error.UNSUPPORTED_VERSION': 'This file was created by a newer version of cadenas. Reload the page.',
    'error.UNSUPPORTED_AGE':
      'This age file is encrypted to a public key, not with a password: cadenas cannot open it.',
    'error.INVALID_PARAMS': 'This file contains invalid parameters: it is probably damaged.',
    'error.EMPTY_PASSWORD': 'The password cannot be empty.',
    'error.INTERNAL': 'An unexpected error occurred. The file may be too large for this browser.',
    units: ['bytes', 'kB', 'MB', 'GB', 'TB'],
  },
  es: {
    'meta.title': 'cadenas — cifrar un archivo con una contraseña',
    'meta.description':
      'Cifra y descifra un archivo con una contraseña, directamente en tu navegador. No se envía nada por Internet. Código abierto.',
    tagline: 'Cifra un archivo con una contraseña. Nada sale de tu navegador.',
    'tagline.decrypt': 'Abre un archivo cifrado con su contraseña. Nada sale de tu navegador.',
    'drop.titleDecrypt': 'Suelta aquí el archivo cifrado que has recibido',
    'drop.hintDecrypt': 'archivo .cadenas o .age · <span class="link-like">examinar</span>',
    'switch.toDecryptText': '¿Has recibido un archivo cifrado?',
    'switch.toDecrypt': 'Ábrelo aquí',
    'switch.toEncryptText': '¿Quieres proteger un archivo?',
    'switch.toEncrypt': 'Cifrar un archivo',
    'switch.hash': '#decrypt',
    'drop.title': 'Suelta aquí archivos o una carpeta',
    'drop.hint': 'o <span class="link-like">examina tus archivos</span>',
    'drop.folder': 'Elegir una carpeta entera',
    'text.open': 'Escribir un texto',
    'text.openDecrypt': 'Pegar un mensaje cifrado',
    'text.label': 'Texto que se cifrará',
    'text.labelDecrypt': 'Mensaje cifrado',
    'text.leave': 'Elegir un archivo',
    'text.encrypted': 'Mensaje cifrado',
    'text.decrypted': 'Mensaje descifrado',
    'text.hint': 'Copia todo el bloque y pégalo en un correo o un chat.',
    'text.copy': 'Copiar el mensaje',
    'text.copied': 'Mensaje copiado ✓',
    'text.selected': 'Mensaje seleccionado, cópialo',
    'text.restart': 'Empezar de nuevo',
    'text.sharePassword': 'Envíale la contraseña por un medio distinto al del mensaje.',
    'file.change': 'Cambiar',
    'file.badge': 'archivo',
    'file.willEncrypt': '{size} · se cifrará',
    'file.willArchive': '{count} archivos · {size} · se reunirán en un archivo .zip y se cifrarán',
    'file.willDecrypt': '{size} · archivo cifrado',
    'file.willDecryptMany':
      '{count} archivos cifrados · {size} · se reunirán en un archivo .zip una vez descifrados',
    'password.label': 'Contraseña',
    'password.generate': 'Generar una frase de contraseña',
    'password.show': 'Mostrar la contraseña',
    'password.hide': 'Ocultar la contraseña',
    'generated.note': 'Anota ahora esta frase de contraseña (en inglés): no se podrá recuperar.',
    'generated.copy': 'Copiar',
    'generated.copied': 'Copiada ✓',
    'generated.selected': 'Seleccionada, cópiala',
    'confirm.label': 'Confirma la contraseña',
    'format.label': 'Formato',
    'format.recommended': 'Recomendado',
    'format.compatible': 'Compatible con age',
    'hideName.label': 'Ocultar el nombre del archivo',
    'hideName.hint': 'El nombre original se guarda dentro del archivo cifrado, que recibe un nombre neutro.',
    hint: 'Consejo: una frase de 5 o 6 palabras es fácil de recordar y muy segura. Una contraseña olvidada no se puede recuperar.',
    'action.encrypt': 'Cifrar',
    'action.decrypt': 'Descifrar',
    'progress.key': 'Preparando la clave…',
    'progress.keyDetail': 'Este paso tarda, a propósito, entre uno y varios segundos.',
    'progress.encrypting': 'Cifrando…',
    'progress.decrypting': 'Descifrando…',
    'progress.of': '{done} de {total}',
    'progress.percent': '{n} %',
    cancel: 'Cancelar',
    'result.encrypted': 'Archivo cifrado',
    'result.decrypted': 'Archivo descifrado',
    'result.decryptedMany': '{count} archivos descifrados',
    'result.download': 'Descargar {name}',
    'result.restart': 'Procesar otro archivo',
    'result.restartDecrypt': 'Abrir otro archivo',
    'result.share': 'Para abrirlo, el destinatario debe ir a',
    'result.sharePassword': 'Envíale la contraseña por un medio distinto al del archivo.',
    'result.zipHint': 'Es un archivo .zip: ábrelo para recuperar tus archivos.',
    'result.saved': 'Guardado: {name} · {size}',
    'file.largeHint':
      'Archivo grande: este navegador guarda el resultado en memoria hasta que lo descargues. Para varios GB, usa mejor Chrome o Edge, que lo escriben directamente en el disco, o la línea de comandos.',
    'facts.label': 'Garantías',
    'facts.local.title': '100 % local',
    'facts.local.text':
      'El cifrado se hace en tu navegador. No se envía ningún archivo ni contraseña, y el sitio funciona incluso sin conexión.',
    'facts.solid.title': 'Sólido',
    'facts.solid.text': 'Argon2id y XChaCha20-Poly1305: se detecta cualquier modificación del archivo cifrado.',
    'facts.open.title': 'Abierto',
    'facts.open.text':
      'Software libre, formato documentado, compatible con la herramienta <a href="https://age-encryption.org" rel="noopener noreferrer">age</a>.',
    'update.text': 'Hay una nueva versión de cadenas disponible.',
    'update.reload': 'Actualizar',
    'footer.source': 'Código fuente',
    'footer.format': 'Formato',
    'footer.formatUrl': 'https://docs.getcadenas.com/en/reference/format',
    'footer.securityUrl': 'https://docs.getcadenas.com/en/reference/security',
    'footer.security': 'Seguridad',
    'footer.license': 'Licencia MIT',
    'footer.language': 'Idioma',
    'strength.0': 'Muy débil',
    'strength.1': 'Débil',
    'strength.2': 'Aceptable',
    'strength.3': 'Fuerte',
    'strength.4': 'Excelente',
    'error.noPassword': 'Introduce una contraseña.',
    'error.noText': 'Introduce un texto.',
    'error.notMessage':
      'No hay ningún mensaje cifrado completo en este texto. Pega todo el bloque, desde «-----BEGIN» hasta «END AGE ENCRYPTED FILE-----».',
    'error.notEncrypted':
      'No es un archivo cifrado. Elige un archivo .cadenas o .age, o haz clic en «Cifrar un archivo».',
    'error.mismatch': 'Las dos contraseñas no coinciden.',
    'error.emptySelection': 'No hay nada que cifrar: la carpeta está vacía.',
    'error.inFile': '{file}: {message}',
    'error.WRONG_PASSWORD': 'Contraseña incorrecta.',
    'error.CORRUPTED': 'El archivo cifrado está dañado o ha sido modificado.',
    'error.TOO_LARGE': 'Este archivo es demasiado grande para abrirlo en este navegador.',
    'error.TRUNCATED': 'El archivo cifrado está incompleto.',
    'error.DOWNLOAD_CANCELLED': 'La descarga se ha cancelado: el archivo no se ha guardado.',
    framed: 'Por tu seguridad, cadenas no funciona dentro de otra página. Abrir cadenas',
    'error.damagedEncrypted':
      'Este archivo tiene la extensión {ext}, pero su contenido no es el de un archivo cifrado: puede que esté dañado. No se ha cifrado una segunda vez.',
    'error.UNKNOWN_FORMAT': 'Este archivo no es ni un archivo .cadenas ni un archivo .age.',
    'error.UNSUPPORTED_VERSION': 'Este archivo se creó con una versión más reciente de cadenas. Recarga la página.',
    'error.UNSUPPORTED_AGE':
      'Este archivo age está cifrado para una clave pública, no con una contraseña: cadenas no puede abrirlo.',
    'error.INVALID_PARAMS': 'Este archivo contiene parámetros no válidos: probablemente esté dañado.',
    'error.EMPTY_PASSWORD': 'La contraseña no puede estar vacía.',
    'error.INTERNAL': 'Se ha producido un error inesperado. Puede que el archivo sea demasiado grande para este navegador.',
    units: ['bytes', 'kB', 'MB', 'GB', 'TB'],
  },
  de: {
    'meta.title': 'cadenas — eine Datei mit einem Passwort verschlüsseln',
    'meta.description':
      'Dateien mit einem Passwort ver- und entschlüsseln, direkt im Browser. Es wird nichts über das Internet gesendet. Open Source.',
    tagline: 'Verschlüsseln Sie eine Datei mit einem Passwort. Nichts verlässt Ihren Browser.',
    'tagline.decrypt': 'Öffnen Sie eine verschlüsselte Datei mit ihrem Passwort. Nichts verlässt Ihren Browser.',
    'drop.titleDecrypt': 'Legen Sie die erhaltene verschlüsselte Datei hier ab',
    'drop.hintDecrypt': '.cadenas- oder .age-Datei · <span class="link-like">durchsuchen</span>',
    'switch.toDecryptText': 'Verschlüsselte Datei erhalten?',
    'switch.toDecrypt': 'Hier öffnen',
    'switch.toEncryptText': 'Möchten Sie eine Datei schützen?',
    'switch.toEncrypt': 'Datei verschlüsseln',
    'switch.hash': '#decrypt',
    'drop.title': 'Legen Sie Dateien oder einen Ordner hier ab',
    'drop.hint': 'oder <span class="link-like">durchsuchen Sie Ihre Dateien</span>',
    'drop.folder': 'Ganzen Ordner auswählen',
    'text.open': 'Text schreiben',
    'text.openDecrypt': 'Verschlüsselte Nachricht einfügen',
    'text.label': 'Zu verschlüsselnder Text',
    'text.labelDecrypt': 'Verschlüsselte Nachricht',
    'text.leave': 'Datei auswählen',
    'text.encrypted': 'Nachricht verschlüsselt',
    'text.decrypted': 'Nachricht entschlüsselt',
    'text.hint': 'Kopieren Sie den ganzen Block und fügen Sie ihn in eine E-Mail oder einen Chat ein.',
    'text.copy': 'Nachricht kopieren',
    'text.copied': 'Nachricht kopiert ✓',
    'text.selected': 'Nachricht markiert, bitte kopieren',
    'text.restart': 'Von vorn beginnen',
    'text.sharePassword': 'Senden Sie das Passwort auf einem anderen Weg als die Nachricht.',
    'file.change': 'Ändern',
    'file.badge': 'Datei',
    'file.willEncrypt': '{size} · wird verschlüsselt',
    'file.willArchive': '{count} Dateien · {size} · werden in einem .zip-Archiv zusammengefasst und verschlüsselt',
    'file.willDecrypt': '{size} · verschlüsselte Datei',
    'file.willDecryptMany':
      '{count} verschlüsselte Dateien · {size} · werden nach dem Entschlüsseln in einem .zip-Archiv zusammengefasst',
    'password.label': 'Passwort',
    'password.generate': 'Passphrase erzeugen',
    'password.show': 'Passwort anzeigen',
    'password.hide': 'Passwort verbergen',
    'generated.note':
      'Notieren Sie diese (englische) Passphrase jetzt: Sie kann nicht wiederhergestellt werden.',
    'generated.copy': 'Kopieren',
    'generated.copied': 'Kopiert ✓',
    'generated.selected': 'Markiert, bitte kopieren',
    'confirm.label': 'Passwort bestätigen',
    'format.label': 'Format',
    'format.recommended': 'Empfohlen',
    'format.compatible': 'age-kompatibel',
    'hideName.label': 'Dateinamen verbergen',
    'hideName.hint':
      'Der ursprüngliche Name wird in der verschlüsselten Datei gespeichert, die einen neutralen Namen erhält.',
    hint: 'Tipp: Eine Passphrase aus 5 oder 6 Wörtern ist leicht zu merken und sehr sicher. Ein vergessenes Passwort kann nicht wiederhergestellt werden.',
    'action.encrypt': 'Verschlüsseln',
    'action.decrypt': 'Entschlüsseln',
    'progress.key': 'Schlüssel wird vorbereitet…',
    'progress.keyDetail': 'Dieser Schritt dauert absichtlich eine bis einige Sekunden.',
    'progress.encrypting': 'Wird verschlüsselt…',
    'progress.decrypting': 'Wird entschlüsselt…',
    'progress.of': '{done} von {total}',
    'progress.percent': '{n} %',
    cancel: 'Abbrechen',
    'result.encrypted': 'Datei verschlüsselt',
    'result.decrypted': 'Datei entschlüsselt',
    'result.decryptedMany': '{count} Dateien entschlüsselt',
    'result.download': '{name} herunterladen',
    'result.restart': 'Weitere Datei verarbeiten',
    'result.restartDecrypt': 'Weitere Datei öffnen',
    'result.share': 'Zum Öffnen geht der Empfänger auf',
    'result.sharePassword': 'Senden Sie das Passwort auf einem anderen Weg als die Datei.',
    'result.zipHint': 'Dies ist ein .zip-Archiv: Öffnen Sie es, um Ihre Dateien zu erhalten.',
    'result.saved': 'Gespeichert: {name} · {size}',
    'file.largeHint':
      'Große Datei: Dieser Browser behält das Ergebnis bis zum Herunterladen im Arbeitsspeicher. Verwenden Sie für mehrere GB besser Chrome oder Edge, die es direkt auf die Festplatte schreiben, oder die Befehlszeile.',
    'facts.label': 'Garantien',
    'facts.local.title': '100 % lokal',
    'facts.local.text':
      'Die Verschlüsselung findet in Ihrem Browser statt. Weder Dateien noch Passwörter werden gesendet, und die Website funktioniert sogar offline.',
    'facts.solid.title': 'Sicher',
    'facts.solid.text': 'Argon2id und XChaCha20-Poly1305: Jede Änderung an der verschlüsselten Datei wird erkannt.',
    'facts.open.title': 'Offen',
    'facts.open.text':
      'Freie Software, dokumentiertes Format, kompatibel mit dem Tool <a href="https://age-encryption.org" rel="noopener noreferrer">age</a>.',
    'update.text': 'Eine neue Version von cadenas ist verfügbar.',
    'update.reload': 'Aktualisieren',
    'footer.source': 'Quellcode',
    'footer.format': 'Format',
    'footer.formatUrl': 'https://docs.getcadenas.com/en/reference/format',
    'footer.securityUrl': 'https://docs.getcadenas.com/en/reference/security',
    'footer.security': 'Sicherheit',
    'footer.license': 'MIT-Lizenz',
    'footer.language': 'Sprache',
    'strength.0': 'Sehr schwach',
    'strength.1': 'Schwach',
    'strength.2': 'Mittel',
    'strength.3': 'Stark',
    'strength.4': 'Ausgezeichnet',
    'error.noPassword': 'Geben Sie ein Passwort ein.',
    'error.noText': 'Geben Sie einen Text ein.',
    'error.notMessage':
      'Keine vollständige verschlüsselte Nachricht in diesem Text. Fügen Sie den ganzen Block ein, von „-----BEGIN“ bis „END AGE ENCRYPTED FILE-----“.',
    'error.notEncrypted':
      'Dies ist keine verschlüsselte Datei. Wählen Sie eine .cadenas- oder .age-Datei oder klicken Sie auf „Datei verschlüsseln“.',
    'error.mismatch': 'Die beiden Passwörter stimmen nicht überein.',
    'error.emptySelection': 'Nichts zu verschlüsseln: Der Ordner ist leer.',
    'error.inFile': '{file}: {message}',
    'error.WRONG_PASSWORD': 'Falsches Passwort.',
    'error.CORRUPTED': 'Die verschlüsselte Datei ist beschädigt oder wurde verändert.',
    'error.TOO_LARGE': 'Diese Datei ist zu groß, um in diesem Browser geöffnet zu werden.',
    'error.TRUNCATED': 'Die verschlüsselte Datei ist unvollständig.',
    'error.DOWNLOAD_CANCELLED': 'Der Download wurde abgebrochen: Die Datei wurde nicht gespeichert.',
    framed: 'Zu Ihrer Sicherheit funktioniert cadenas nicht innerhalb einer anderen Seite. cadenas öffnen',
    'error.damagedEncrypted':
      'Diese Datei hat die Endung {ext}, aber ihr Inhalt ist nicht der einer verschlüsselten Datei: Sie ist möglicherweise beschädigt. Sie wurde nicht ein zweites Mal verschlüsselt.',
    'error.UNKNOWN_FORMAT': 'Diese Datei ist weder eine .cadenas- noch eine .age-Datei.',
    'error.UNSUPPORTED_VERSION':
      'Diese Datei wurde mit einer neueren Version von cadenas erstellt. Laden Sie die Seite neu.',
    'error.UNSUPPORTED_AGE':
      'Diese age-Datei ist für einen öffentlichen Schlüssel verschlüsselt, nicht mit einem Passwort: cadenas kann sie nicht öffnen.',
    'error.INVALID_PARAMS': 'Diese Datei enthält ungültige Parameter: Sie ist wahrscheinlich beschädigt.',
    'error.EMPTY_PASSWORD': 'Das Passwort darf nicht leer sein.',
    'error.INTERNAL': 'Ein unerwarteter Fehler ist aufgetreten. Die Datei ist möglicherweise zu groß für diesen Browser.',
    units: ['Byte', 'kB', 'MB', 'GB', 'TB'],
  },
};

/** Nom de chaque langue dans cette langue, pour le sélecteur du pied de page. */
export const LANGUAGE_NAMES = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch' };

export const LANGUAGES = Object.keys(MESSAGES);
const STORAGE_KEY = 'cadenas.lang';

let current = detectLanguage();

/** Langue choisie par l'utilisateur, sinon celle du navigateur, sinon l'anglais. */
function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // Stockage indisponible (navigation privée…) : on ignore.
  }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = String(tag).slice(0, 2).toLowerCase();
    if (LANGUAGES.includes(base)) return base;
  }
  return 'en';
}

export const getLanguage = () => current;

export function setLanguage(lang) {
  if (!LANGUAGES.includes(lang)) return;
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Préférence non mémorisée : sans gravité.
  }
  applyTranslations();
}

/** Traduit une clé, en remplaçant les {paramètres}. */
export function t(key, params = {}) {
  const message = MESSAGES[current][key] ?? MESSAGES.fr[key] ?? key;
  return typeof message === 'string'
    ? message.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`)
    : message;
}

/** Applique les traductions aux éléments marqués du document. */
export function applyTranslations(root = document) {
  document.documentElement.lang = current;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll('[data-i18n-html]')) el.innerHTML = t(el.dataset.i18nHtml);
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':');
      el.setAttribute(attr.trim(), t(key.trim()));
    }
  }
}
