# Utiliser le site

Adresse : **[getcadenas.com](https://getcadenas.com/)**

## Chiffrer un fichier

1. Déposez un fichier, plusieurs fichiers ou un dossier entier. Plusieurs
   fichiers ou un dossier sont réunis dans une archive `.zip` avant d'être
   chiffrés.
2. Saisissez un mot de passe, ou cliquez sur **Générer une phrase de passe**
   pour en obtenir une de 6 mots tirés au hasard.
3. Téléchargez le résultat : `rapport.pdf` devient `rapport.pdf.cadenas`.

## Déchiffrer un fichier

Déposez le fichier `.cadenas` ou `.age`, tapez le mot de passe, téléchargez le
fichier d'origine. cadenas reconnaît tout seul si un fichier est à chiffrer ou
à déchiffrer.

Vous pouvez aussi déposer plusieurs fichiers chiffrés avec le même mot de passe :
ils sont déchiffrés d'un coup et réunis dans une archive `.zip`. Si l'un d'eux
pose problème, cadenas dit lequel.

Si le mot de passe est faux, ou si le fichier a été modifié ou tronqué,
cadenas le dit et ne produit aucun fichier.

::: tip Vous avez reçu un fichier chiffré ?
La page **[getcadenas.com/#dechiffrer](https://getcadenas.com/#dechiffrer)**
ne fait qu'une chose : ouvrir des fichiers chiffrés. C'est l'adresse à donner à
votre destinataire (voir [Envoyer un fichier chiffré](./sharing)).
:::

## Chiffrer un texte

Pour un code, un identifiant ou une note, inutile de créer un fichier : cliquez
sur **Écrire un texte**. cadenas donne un bloc de texte chiffré, à coller dans un
e-mail ou une messagerie.

Pour l'ouvrir, votre destinataire va sur
[getcadenas.com/#dechiffrer](https://getcadenas.com/#dechiffrer), clique sur
**Coller un message chiffré** et tape le mot de passe. Le message est au format
age : enregistré dans un fichier, il s'ouvre aussi avec `cadenas unlock` ou
`age -d`.

## Hors ligne et installation

Après une première visite, **le site fonctionne hors ligne**. Il peut aussi
s'installer comme une application : menu du navigateur, puis « Installer
cadenas » ou « Ajouter à l'écran d'accueil ».

Une fois installé sur Chrome ou Edge, cadenas apparaît dans « Ouvrir avec »
pour les fichiers `.cadenas` et `.age`.

## Gros fichiers

Il n'y a pas de limite fixe : les fichiers sont traités par blocs de 64 Kio.
Les résultats de plus de 256 Mio ne sont jamais gardés en mémoire : Chrome et
Edge les écrivent directement sur le disque, Firefox et Safari les
téléchargent au fur et à mesure.

## Langue

Le site est en français, en anglais, en espagnol ou en allemand, selon la langue
du navigateur. La liste en bas de page permet d'en changer. En espagnol et en
allemand, les phrases de passe générées utilisent des mots anglais.

## Vérifier que rien n'est envoyé

La page s'interdit elle-même toute connexion réseau, grâce à sa politique de
sécurité du contenu (`connect-src 'none'`). Pour le constater :

- ouvrez les outils de développement du navigateur, onglet **Réseau**, puis
  chiffrez un fichier : aucune requête ne part ailleurs qu'à l'adresse du
  site, qui charge seulement ses propres scripts ;
- ou coupez Internet après la première visite : le site continue de
  fonctionner.

Des tests automatiques vérifient cette interdiction dans Chromium, Firefox et
WebKit à chaque modification du code. Le détail des protections est dans
l'[argumentaire de sécurité](/reference/assurance).
