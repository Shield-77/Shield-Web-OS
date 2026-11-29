# SHIELD OS

*Free software, old hardware, questionable planning.*

**Prendre le problème à l'envers.**

SHIELD OS est un environnement de bureau web gratuit créé par [Shield-77](https://github.com/Shield-77), principalement pour les Chromebook scolaires. Il fonctionne depuis un fichier HTML local, sans installation, serveur, compte externe ni droits administrateur. Ce n'est pas un système d'exploitation natif et il ne contourne pas les restrictions de ChromeOS.

## Pourquoi SHIELD OS existe

Le point de départ n'est pas l'envie de créer un système d'exploitation pour le plaisir. C'est mon expérience avec le Chromebook qui m'a été fourni par la région Île-de-France dans le cadre de ma scolarité.

Je trouve cette initiative utile : donner accès à un ordinateur aux lycéens, y compris à ceux qui n'auraient pas forcément les moyens de s'en acheter un. Et le matériel est loin d'être mauvais : un Kompanio 540, 8 Go de RAM et un bel écran de 1920 × 1200.

Mais sur mon appareil, le Play Store était pratiquement inutilisable, les applications étaient très largement bloquées, Linux était désactivé et je ne pouvais même pas changer le fond d'écran.

Un fond d'écran. Sérieusement.

Le plus gênant, ce n'était pas de ne pas pouvoir installer des jeux. C'était de manquer d'outils pour travailler correctement. L'éditeur de texte à ma disposition ressemblait davantage à un éditeur de code : du texte brut sur fond sombre, sans les fonctions de mise en page, d'illustration et de mise en forme dont j'avais besoin pour un document scolaire. Je ne disposais pas non plus d'un éditeur de diaporamas local adapté à mes besoins.

Je comprends la nécessité de sécuriser un parc informatique scolaire. Mais à mes yeux, des restrictions aussi étendues peuvent finir par limiter l'intérêt pédagogique du matériel distribué. Dans mon cas, Chrome était essentiellement le seul outil que j'utilisais.

Alors, plutôt que de modifier ChromeOS, de désactiver son administration ou de chercher à franchir ses protections, j'ai décidé d'exploiter les fonctionnalités déjà disponibles dans le navigateur.

C'est la véritable raison d'être de SHIELD OS : **apporter les outils qui me manquaient, sans toucher aux restrictions du système hôte.** Un traitement de texte pour rédiger et illustrer mes travaux, un éditeur de diaporamas pour les présentations, un studio audio, un bureau personnalisable à l'intérieur de la page et des utilitaires accessibles hors ligne.

Ce projet indépendant ne prétend pas modifier la configuration du Chromebook ni garantir son autorisation dans tous les établissements. Il fonctionne dans les limites imposées par le navigateur et les règles d'utilisation de l'appareil.

Pourquoi avoir un ordinateur aussi capable pour ne presque rien en faire ?

**Prendre le problème à l'envers.**

## Téléchargements : SHIELD OS 0.13.4

> Préversion publique expérimentale.

| Fichier | Description |
| --- | --- |
| [ShieldOS-0.13.4.html](https://github.com/Shield-77/Shield-Web-OS/releases/download/0.13.4/ShieldOS-0.13.4.html) | Version autonome (440 459 octets, environ 430 Kio) : télécharger puis ouvrir dans Chrome. |
| [Code source (ZIP de main)](https://github.com/Shield-77/Shield-Web-OS/archive/refs/heads/main.zip) | Archive GitHub contenant le HTML, les sources modifiables, le script de construction, les crédits et les licences. |

[Voir toutes les releases](https://github.com/Shield-77/Shield-Web-OS/releases)

## Démarrage

Télécharger le HTML et l'ouvrir dans Chrome. Appuyer sur Entrée pour lancer le plein écran lorsque le navigateur l'autorise. Ctrl seul ouvre le menu SHIELD ; les combinaisons Ctrl+C, Ctrl+V et Ctrl+S restent disponibles.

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
| SHIELD Slides | Création de diaporamas, transitions, mode présentation et export HTML |
| SHIELD OS Updater | Vérification des versions GitHub et téléchargement des mises à jour |

## Une histoire qui commence sur Old Nintendo 3DS

À l'origine, je voulais simplement écouter de la musique sur une console portable de 2011.

C'est ainsi qu'est né [SHIELD DJ Lite](https://github.com/Shield-77/Shield-DJ-Lite), un lecteur audio développé en priorité pour les anciennes Nintendo 3DS et leurs 128 Mo de RAM.

Plus tard, face aux restrictions de mon Chromebook, j'ai adapté les concepts et les effets audio de ce lecteur au navigateur avec [SHIELD DJ Lite Web](https://github.com/Shield-77/Shield-DJ-Lite-Web). Cette version web est ensuite devenue le studio audio intégré à SHIELD OS.

Et voilà comment un lecteur MP3 pour Nintendo 3DS a indirectement participé à la naissance d'un environnement de bureau pour Chromebook.

Le Chromebook cible possède 8 Go de RAM. Pourtant, les habitudes d'optimisation acquises sur Old 3DS sont restées : utiliser les API déjà disponibles, éviter les dépendances inutiles, suspendre les visualisations invisibles et ne solliciter les ressources que lorsque c'est nécessaire.

La version 0.13.4 réunit dix applications, des animations de démarrage et d'extinction, un gestionnaire de fenêtres et un studio audio dans un fichier de moins de 450 Ko. Lors d'un premier essai sur mon Chromebook, Chrome indiquait environ 99 Mo de mémoire utilisée. Cette observation ponctuelle n'est pas un benchmark complet et la consommation varie selon les applications ouvertes et les fichiers utilisés.

Tout ça parce que je voulais écouter un MP3.

**Prendre le problème à l'envers.**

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

Le dépôt contient `src/ShieldOS.template.html`, `src/dj.html` et `build.py`. Après extraction de l'archive source, exécuter `python3 build.py` pour reconstruire `ShieldOS.html`. Python n'est pas nécessaire pour utiliser le HTML final.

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
