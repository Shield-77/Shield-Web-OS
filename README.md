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

## Télécharger SHIELD OS 0.14.46

[**Télécharger le HTML autonome**](https://github.com/Shield-77/Shield-Web-OS/releases/download/0.14.46/ShieldOS-0.14.46.html) · [Sources de la 0.14.46 (ZIP)](https://github.com/Shield-77/Shield-Web-OS/releases/download/0.14.46/ShieldOS-0.14.46-source.zip) · [Toutes les versions](https://github.com/Shield-77/Shield-Web-OS/releases)

La version publique du 19 décembre 2026 réunit **15 applications** dans un fichier de 798 828 octets, soit environ 780 Kio. Le ZIP contient le modèle OS, le lecteur DJ, les sprites de Shieldun, le HTML reconstruit, le script de construction, les crédits et les licences.

SHA-256 du HTML — `d6b14d38a00b2ca9ab2c41fa7a849eea4475ed8379d2a13f269b87c6caf1264e`

**Avant la mise à jour**, exportez vos documents et votre sauvegarde Recovery depuis l’ancienne version. Chrome peut isoler les données selon le chemin du fichier HTML. Gardez l’ancien fichier jusqu’à ce que vous ayez vérifié vos données. Si vous utilisez déjà Explorer, exportez aussi votre disque virtuel en `.shieldspace`. Cette archive distincte de Recovery n’est pas chiffrée.

## Les expressions de Shieldun

![Les onze expressions de Shieldun](docs/shieldun.png)

Dans la 0.14.46, Shieldun réagit aux notifications, aux erreurs et à vos recherches avec **11 expressions**. Il a aussi trois poses pour l’activation, le redémarrage et l’arrêt. Les 33 répliques et les sept réponses cachées de la 0.14.44 sont intactes. Essayez de chercher `callie` dans le menu SHIELD.

Les sprites sont intégrés au HTML. La version complète pèse 632 octets de moins que la 0.14.44. Vous pouvez activer ou désactiver Shieldun dans le menu SHIELD pour chaque profil.

[Lire le changelog complet](CHANGELOG.md) · [Consulter les sources de la 0.14.46](https://github.com/Shield-77/Shield-Web-OS/tree/0.14.46)

## Nouveautés de la série 0.14

Explorer permet de parcourir un dossier local en lecture seule et de partager sa musique avec Media Player et DJ Lite. Photo Studio envoie les images retouchées vers Writer ou Slides. Developer Studio et App Center complètent le bureau pour écrire et lancer des applications HTML. Writer ouvre désormais les fichiers ODT compatibles et Shieldun peut accompagner vos notifications.

## Démarrage

Télécharger le HTML et l'ouvrir dans Chrome. Appuyer sur Entrée pour lancer le plein écran lorsque le navigateur l'autorise. Ctrl seul ouvre le menu SHIELD. Les combinaisons Ctrl+C, Ctrl+V et Ctrl+S restent disponibles.

## Applications

| Application | Fonction |
| --- | --- |
| SHIELD Writer | Import ODT, traitement de texte, images, tableaux, zones de texte, ShieldDoc, exports DOCX/ODT simplifiés et impression PDF |
| SHIELD DJ Lite | Lecteur audio local, effets en temps réel et Lyrics Studio |
| SHIELD Calculator | Calculatrice et historique |
| SHIELD Converter | Conversion audio vers WAV ; vidéo et images prévues |
| SHIELD Control | Paramètres, thèmes, audio, profils, Recovery et réseau interne |
| SHIELD Pulse | Gestion des fenêtres, activité observable et benchmark local |
| SHIELD History | Histoire du projet et crédits |
| SHIELD Guide | Guides rapides, complets et accompagnés, illustrés |
| SHIELD Slides | Édition visuelle, transitions, présentation plein écran, exports HTML, PPTX et ODP |
| SHIELD OS Updater | Vérification des versions GitHub et téléchargement des mises à jour |
| SHIELD Explorer | Dossiers locaux en lecture seule, disque virtuel par profil et sauvegarde .shieldspace |
| SHIELD Media Player | Audio, vidéo, file de lecture, pochettes et paroles |
| SHIELD Photo Studio | Recadrage, rotation, miroir, luminosité, contraste et export PNG |
| SHIELD Developer Studio | Édition de code et aperçu HTML isolé |
| SHIELD App Center | Gestion et lancement d’applications HTML locales |

## Historique de la 0.13.44

Cette version rassemble les développements depuis la release publique 0.13.35. Voir les [notes de release complètes](https://github.com/Shield-77/Shield-Web-OS/releases/tag/0.13.44).

### SHIELD Slides

- 29 transitions classiques, 3D et GOOFY (hors option sans animation), avec entrée et sortie indépendantes, durée de 200 ms à 7 s, aperçu et application à toutes les diapositives.
- Avion et papillon en papier, cube, portes, livre, tunnel, accordéon, éventail, tire-bouchon, boomerang, trampoline et Méga tournant. Les bruitages expérimentaux ont été retirés.
- Amélioration du placement/redimensionnement des images, visibilité indépendante du titre et de la description, annulation Ctrl+Z ou Alt+Suppr, gestion bornée de l'historique et du plein écran.
- Transitions préservées dans les exports HTML autonomes ; elles ne sont pas reproduites dans les exports PPTX/ODP.

### SHIELD DJ Lite Web 1.59

- Moteur [1.59](https://github.com/Shield-77/Shield-DJ-Lite-Web/releases/tag/v1.59), pitch et vitesse liés, sans moteur supplémentaire gourmand.
- Optimisation du pitch, de la bibliothèque, des métadonnées MP3 partagées entre paroles et pochettes, de la synchronisation des paroles et de la gestion des ressources.
- Profils CHAMBRE / PETITE PIÈCE, STUDIO, CONCERT LIVE, BACKROOMS, égaliseur AUTO, basses et Glitch Lab conservés.
- Mode SHAKE approuvé par le créateur sur ASUS CM14, selon la validation de la release.
- Volume système, préférences par profil, lecture en fenêtre réduite, visualisations suspendues hors de vue, nettoyage à la fermeture.

## Historique : nouveautés de la 0.13.5

Cette section conserve les informations historiques et les validations ciblées de la 0.13.5 ; elle ne décrit pas à elle seule la version actuelle.

### Bureautique

- Writer : dessiner, déplacer et redimensionner des zones de texte directement sur la feuille ; huit poignées de redimensionnement, déplacement par le reste de la bordure, désélection au clic extérieur et suppression isolée des zones vides avec Suppr.
- Slides : titre, description, image et jusqu'à 30 zones de texte supplémentaires par diapositive, avec position, taille, couleur, police et alignement personnalisables. Duplication des diapositives et édition visuelle.
- Présentation avec F, sortie avec F ou Échap, plein écran lorsque Chrome l'autorise, sans quitter le plein écran du bureau si celui-ci était déjà actif.
- Exports PPTX et ODP éditables, vérifiés dans LibreOffice Impress. PowerPoint lui-même n'a pas été testé. Les transitions sont conservées dans ShieldSlides et HTML autonome, pas dans les exports PPTX/ODP. Les deux formats bureautiques sont uniquement des exports.
- Les zones Writer restent positionnées dans ShieldDoc et à l'impression ; les exports DOCX/ODT simplifiés conservent le texte dans le flux plutôt que sous forme de cadres flottants.

### DJ Lite et Lyrics Studio

- Affichage local des paroles synchronisées avec la lecture : LRC classique et enrichi, certaines métadonnées MP3 ID3 USLT/SYLT, import TXT manuel et recherche de LRC homonyme dans le dossier. Animations par phrase ou par mot selon les repères disponibles, retour à la ligne et taille adaptative. Aucun service de transcription ou téléchargement de paroles.
- Preset STUDIO : 0,75 s, naturelle, mix 100 %, pré-délai 100 ms. Ancien STUDIO ROOM renommé CHAMBRE / PETITE PIÈCE : 0,30 s, naturelle, mix 100 %, pré-délai 0 ms. Algorithmes DSP inchangés.
- Correctif des curseurs à la souris : les flèches pilotent de nouveau la qualité et le pitch, sans modifier par erreur le volume précédemment sélectionné.

### Paramètres, profils et récupération

- Apparence : thèmes Clair, Sombre et Cyber, neuf accents prédéfinis et sélecteur personnalisé. Préférences locales par profil ; les documents et l'identité interne de DJ ne changent pas.
- Stockage / SHIELD Recovery : estimation du stockage de session, export individuel ou complet en `.shieldbackup` chiffré AES-256-GCM (PBKDF2-SHA256, 210 000 itérations), restauration et rappel facultatif de sauvegarde. Les données locales elles-mêmes ne sont pas chiffrées.
- Clé de secours de 128 bits : réinitialisation du mot de passe sans changer l'identifiant du profil. Conserver la clé hors de SHIELD ; elle est invalidée après utilisation. Les profils existants peuvent en générer une depuis une session ouverte. Sans clé ni autre moyen de récupération préalablement configuré, l'accès n'est pas garanti.
- Gestion du profil : modifier le nom et le mot de passe, renouveler la clé, exporter une sauvegarde et supprimer son propre profil avec authentification, proposition de sauvegarde et confirmation du nom. Les autres profils sont conservés.
- Fermer les autres onglets SHIELD avant toute restauration ou suppression. Les médias, documents déjà exportés et brouillons Writer invités doivent être conservés séparément.

### Performances et stabilité

- Grille du bureau corrigée : quitter le plein écran ne remplace plus les positions préférées des raccourcis par des positions temporaires.
- Réduction des rendus inutiles du splash, de Pulse, de la barre des tâches et des notifications. Suspension des visualisations DJ hors de vue sans interrompre la musique.
- Navigation Slides optimisée, réduction des sauvegardes et traitements redondants dans Writer et Slides.
- Encodage WAV optimisé et Web Worker ponctuel pour les gros fichiers, avec repli compatible si les Workers sont indisponibles.
- Benchmark local dans Pulse, export JSON, sans télémétrie ni test automatique permanent.
- Version du menu, du démarrage et d'Updater synchronisée avec la constante VERSION ; History actualisé.

### Premières observations sur le Chromebook

Sur l'ASUS CM1406CM4A, le rapport de benchmark 0.13.5 (fichier local, plein écran 1536 × 960 CSS, animations actives, économie désactivée, DJ réduit) indique 60,01 rappels d'animation par seconde, 16,66 ms d'intervalle moyen et aucun intervalle supérieur à 33 ms sur 90 échantillons.

Une observation séparée de Chrome pendant la lecture audio indique environ 87 Mo de mémoire pour l'onglet. Une observation antérieure sur 0.13.4 indiquait environ 99 Mo ; les conditions n'étant pas contrôlées, ces valeurs ne démontrent pas un gain global de RAM. Le tas JavaScript indicatif du benchmark n'est pas la RAM totale de Chrome. Voir [TESTS.md](TESTS.md) pour les validations ciblées et leurs limites.

## Une histoire qui commence sur Old Nintendo 3DS

À l'origine, je voulais simplement écouter de la musique sur une console portable de 2011.

C'est ainsi qu'est né [SHIELD DJ Lite](https://github.com/Shield-77/Shield-DJ-Lite), un lecteur audio développé en priorité pour les anciennes Nintendo 3DS et leurs 128 Mo de RAM.

Plus tard, face aux restrictions de mon Chromebook, j'ai adapté les concepts et les effets audio de ce lecteur au navigateur avec [SHIELD DJ Lite Web](https://github.com/Shield-77/Shield-DJ-Lite-Web). Cette version web est ensuite devenue le studio audio intégré à SHIELD OS.

Et voilà comment un lecteur MP3 pour Nintendo 3DS a indirectement participé à la naissance d'un environnement de bureau pour Chromebook.

Le Chromebook cible possède 8 Go de RAM. Pourtant, les habitudes d'optimisation acquises sur Old 3DS sont restées : utiliser les API déjà disponibles, éviter les dépendances inutiles, suspendre les visualisations invisibles et ne solliciter les ressources que lorsque c'est nécessaire.

À l'époque de la version 0.13.4, SHIELD OS réunissait dix applications, des animations de démarrage et d'extinction, un gestionnaire de fenêtres et un studio audio dans un fichier de moins de 450 Ko. Lors d'un premier essai sur mon Chromebook, Chrome indiquait environ 99 Mo de mémoire utilisée. Cette observation ponctuelle n'est pas un benchmark complet et la consommation varie selon les applications ouvertes et les fichiers utilisés.

Tout ça parce que je voulais écouter un MP3.

**Prendre le problème à l'envers.**

## Matériel cible

ASUS Chromebook CM1406CM4A, MediaTek Kompanio 540, Mali-G57 MC2, 8 Go de RAM, écran 1920 × 1200, clavier AZERTY. Le CPU BOOT affiche la version et cette cible déclarée, sans prétendre détecter le modèle. D'autres appareils compatibles avec les API du navigateur peuvent fonctionner, sans garantie.

## Vie privée et limites

- Priorité au fonctionnement hors ligne, sans publicité ni télémétrie.
- Les profils locaux ne constituent pas un coffre chiffré. Seuls les fichiers de sauvegarde Recovery sont chiffrés. Le Boot de confiance réduit la protection de l'accès local.
- Le stockage et le plein écran dépendent du navigateur et des politiques de l'appareil.
- Le mode réseau interne ne contrôle pas le Wi-Fi de ChromeOS.
- Les exports bureautiques avancés et la pagination restent expérimentaux.
- Aucun contenu musical, document personnel ou illustration DJ privée n'est destiné à la distribution.
- Projet indépendant, sans affiliation avec Google, ASUS, Nintendo, LibreOffice ou un établissement scolaire.

## Sources et construction

[Le modèle OS](src/ShieldOS.template.html), [DJ Lite](src/dj.html) et les deux planches PNG sont assemblés par [build.py](build.py). Python et Node.js servent au développement. Seul le fichier HTML est nécessaire pour utiliser SHIELD OS.

| Commande à la racine du dépôt | Fonction |
| --- | --- |
| `python3 build.py` | Reconstruire `ShieldOS.html` à partir de `src/` |
| `python3 build.py --check` | Vérifier le HTML octet par octet sans l’écraser |
| `node tests/shieldun.cjs` | Vérifier les répliques, les notifications, la recherche et le retour au plein écran |

Pour modifier Shieldun, gardez les [11 visages](src/shieldun-faces.png) sur une colonne de cases de 24 × 24 pixels et les [3 poses](src/shieldun-poses.png) sur une colonne de cases de 36 × 36 pixels. L’ordre des cases de haut en bas correspond aux réactions définies dans le modèle OS. [Détail des tests](TESTS.md).

## Crédits et licences

- **Shield-77 / SHIELD Technologies** : concept, identité visuelle, direction, fonctionnalités, expérimentations et tests sur matériel réel.
- **ChatGPT et OpenAI Codex** : assistance à la programmation, aux corrections et à la documentation.
- [SHIELD DJ Lite Web](https://github.com/Shield-77/Shield-DJ-Lite-Web) : moteur audio intégré, version 1.59, adaptée au gestionnaire de fenêtres, au volume système et à la visibilité.
- [SHIELD DJ Lite](https://github.com/Shield-77/Shield-DJ-Lite) et [SHIELD Theme Maker](https://github.com/Shield-77/Shield-Theme-Maker) : provenance de concepts audio et de l'algorithme de rééchantillonnage Q16 PCM16, selon les crédits amont.
- **LibreOffice** : utilisé uniquement pour vérifier l'ouverture des exports DOCX, ODT, PPTX et ODP. Aucun composant ni code LibreOffice ou Microsoft Office n'est intégré.
- API natives HTML, CSS, JavaScript, Canvas et Web Audio : fournies par le navigateur, non redistribuées.

La distribution combinée est sous **GNU GPL-3.0-only**, avec conservation de la notice MIT du noyau et de toutes les notices GPL d'origine. Le texte GPL est disponible sur [gnu.org](https://www.gnu.org/licenses/gpl-3.0.html). Les fichiers LICENSE, LICENSE-MIT.txt, CREDITS.md, NOTICE.md et les notices amont accompagnent le dépôt et les archives source. Les droits sur les contenus importés restent à leurs titulaires.

Merci aux équipes de devkitPro, Luma3DS, Aroma, Tiramisu, Pretendo et à la communauté homebrew. Ces remerciements ne signifient pas que leur code est inclus dans SHIELD OS.

SHIELD OS est fourni sans garantie. Les bugs et suggestions sont bienvenus dans [Issues](https://github.com/Shield-77/Shield-Web-OS/issues).

**SHIELD | Prendre le problème à l'envers.**
> [!NOTE]
> ### SHIELD: The Undefined End
>
> Active development is on hold until summer 2027
> (July/August) at the earliest, for personal and
> financial reasons.
>
> All SHIELD projects remain free and open source.
> Community contributions are still welcome.
>
> No confirmed return date.
>
> — Shield-77 
