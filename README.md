# SHIELD OS

*Free software, old hardware, questionable planning.*

**Prendre le problème à l'envers.**

SHIELD OS est un environnement de bureau web gratuit créé par [Shield-77](https://github.com/Shield-77), principalement pour les Chromebook scolaires. Il fonctionne depuis un fichier HTML local, sans installation, serveur, compte externe ni droits administrateur. Ce n'est pas un système d'exploitation natif et il ne contourne pas les restrictions de ChromeOS.

## Téléchargements — SHIELD OS 0.13.2

> Version expérimentale. Les deux fichiers sont prêts, mais la release n'est pas encore publiée. Les liens directs ci-dessous seront actifs après la publication du tag `0.13.2` et l'ajout des fichiers portant exactement ces noms.

| Fichier | Description |
| --- | --- |
| [ShieldOS-0.13.2.html](https://github.com/Shield-77/Shield-Web-OS/releases/download/0.13.2/ShieldOS-0.13.2.html) | Version autonome : télécharger puis ouvrir dans Chrome. |
| [ShieldOS-0.13.2-source.zip](https://github.com/Shield-77/Shield-Web-OS/releases/download/0.13.2/ShieldOS-0.13.2-source.zip) | Archive complète : HTML, sources modifiables, script de construction, crédits et licences. |

[Voir toutes les releases](https://github.com/Shield-77/Shield-Web-OS/releases)

## Démarrage

Une fois le HTML disponible, ouvrir le fichier dans Chrome. Appuyer sur Entrée pour lancer le plein écran lorsque le navigateur l'autorise. Ctrl seul ouvre le menu SHIELD ; les combinaisons Ctrl+C, Ctrl+V et Ctrl+S restent disponibles.

## Applications

| Application | Fonction |
| --- | --- |
| SHIELD Writer | Traitement de texte, images, tableaux, ShieldDoc, exports DOCX/ODT simplifiés et impression PDF |
| SHIELD DJ Lite | Lecteur audio local et effets en temps réel |
| SHIELD Calculator | Calculatrice et historique |
| SHIELD Converter | Conversion audio vers WAV ; vidéo et images prévues |
| SHIELD Control | Paramètres, personnalisation, audio, profils et réseau interne |
| SHIELD Pulse | Gestion des fenêtres et activité observable des applications |
| SHIELD History | Histoire du projet et crédits |
| SHIELD Guide | Guides rapides, complets et accompagnés, illustrés |

## Matériel cible

ASUS Chromebook CM1406CM4A, MediaTek Kompanio 540, Mali-G57 MC2, 8 Go de RAM, écran 1920 × 1200, clavier AZERTY. Le CPU BOOT affiche la version et cette cible déclarée, sans prétendre détecter le modèle. D'autres appareils compatibles avec les API du navigateur peuvent fonctionner, sans garantie.

## Vie privée et limites

- Priorité au fonctionnement hors ligne, sans publicité ni télémétrie.
- Les profils locaux ne constituent pas un coffre chiffré. Le Boot de confiance réduit la protection de l'accès local.
- Le stockage et le plein écran dépendent du navigateur et des politiques de l'appareil.
- Le mode réseau interne ne contrôle pas le Wi-Fi de ChromeOS.
- Les exports bureautiques avancés et la pagination restent expérimentaux.
- Aucun contenu musical, document personnel ou illustration DJ privée n'est destiné à la distribution.
- Projet indépendant, sans affiliation avec Google, ASUS, Nintendo, LibreOffice ou un établissement scolaire.

## Sources et construction

Le paquet source préparé contient `src/ShieldOS.template.html`, `src/dj.html` et `build.py`. Une fois le paquet ajouté au dépôt, exécuter `python3 build.py` pour reconstruire `ShieldOS.html`. Python n'est pas nécessaire pour utiliser le HTML final.

## Crédits et licences

- **Shield-77 / SHIELD Technologies** : concept, identité visuelle, direction, fonctionnalités, expérimentations et tests sur matériel réel.
- **ChatGPT et OpenAI Codex** : assistance à la programmation, aux corrections et à la documentation.
- [SHIELD DJ Lite Web](https://github.com/Shield-77/Shield-DJ-Lite-Web) : moteur audio intégré, version 1.56 MASTER STUDIO, adapté au gestionnaire de fenêtres, au volume système et à la visibilité.
- [SHIELD DJ Lite](https://github.com/Shield-77/Shield-DJ-Lite) et [SHIELD Theme Maker](https://github.com/Shield-77/Shield-Theme-Maker) : provenance de concepts audio et de l'algorithme de rééchantillonnage Q16 PCM16, selon les crédits amont.
- **LibreOffice** : utilisé uniquement pour vérifier l'ouverture des exports DOCX et ODT. Aucun composant ni code LibreOffice n'est intégré à SHIELD Writer.
- API natives HTML, CSS, JavaScript, Canvas et Web Audio : fournies par le navigateur, non redistribuées.

La distribution combinée est sous **GNU GPL-3.0-only**, avec conservation de la notice MIT du noyau et de toutes les notices GPL d'origine. Le texte GPL est disponible sur [gnu.org](https://www.gnu.org/licenses/gpl-3.0.html). Les fichiers LICENSE, LICENSE-MIT.txt, CREDITS.md, NOTICE.md et les notices amont accompagnent le paquet source préparé. Les droits sur les contenus importés restent à leurs titulaires.

Merci aux équipes de devkitPro, Luma3DS, Aroma, Tiramisu, Pretendo et à la communauté homebrew. Ces remerciements ne signifient pas que leur code est inclus dans SHIELD OS.

SHIELD OS est fourni sans garantie. Les bugs et suggestions sont bienvenus dans [Issues](https://github.com/Shield-77/Shield-Web-OS/issues).

**SHIELD | Prendre le problème à l'envers.**
