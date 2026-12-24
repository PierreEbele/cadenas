# Feuille de route

[English](ROADMAP.md) · **Français**

Ce que cadenas prévoit de faire, et de ne pas faire, d'ici fin 2027. Les
priorités peuvent changer : les discussions ont lieu dans les
[issues](https://github.com/PierreEbele/cadenas/issues).

## Prévu

### Confiance et sécurité

- Faire relire le format `.cadenas` et son implémentation par des
  spécialistes indépendants, et publier le rapport. Périmètre et questions :
  [docs/AUDIT.fr.md](docs/AUDIT.fr.md).

### Qualité

- Parcours complet au lecteur d'écran (NVDA, VoiceOver), vérifié à la main :
  l'audit axe et le parcours au clavier sont déjà testés automatiquement.

### Fonctionnalités

- Installation avec winget : le manifeste est soumis à
  [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs/pull/444448).

## Pas prévu

Ces choix découlent des [principes du projet](CONTRIBUTING.fr.md#principes-du-projet) :

- **Aucun serveur ni compte** : pas de stockage, de partage ni de
  synchronisation de fichiers en ligne. Le site ne fera jamais de
  connexion réseau.
- **Aucune télémétrie**, aucun outil de mesure d'audience.
- **Pas de chiffrement par clé publique** : pour cela, utilisez
  [age](https://age-encryption.org) directement. cadenas reste centré sur
  le mot de passe.
- **Pas de « Partager vers cadenas » sur Android** : si le service worker
  manquait, le navigateur enverrait le fichier en clair à l'hébergeur du site.
- **Pas de fichier HTML qui se déchiffre tout seul** : il habituerait à taper
  son mot de passe dans une page reçue par e-mail.
- **Pas de récupération de mot de passe**, par principe.
- **Pas de nouvelle primitive cryptographique ni de format maison
  supplémentaire** : une éventuelle version 2 du format ne ferait
  qu'assembler des primitives éprouvées, et la lecture de la v1 serait
  conservée.
