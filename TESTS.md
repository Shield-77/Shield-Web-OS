# Validation de SHIELD OS

## Version publique 0.14.46 — 19 décembre 2026

- `python3 build.py --check` contrôle les dimensions des deux planches de sprites puis compare le résultat de la construction à `ShieldOS.html`. Le HTML fait 798 828 octets, soit 632 de moins que la 0.14.44.
- `node tests/shieldun.cjs` compare l’empreinte des 33 répliques et des 7 réponses cachées à celle de la 0.14.44. Le test vérifie les visages associés aux notifications, la recherche, la sortie du plein écran et la désactivation de Shieldun avec une interface simulée. Il utilise uniquement les modules standard de Node.js.
- Les contrôles complémentaires ont porté sur les poses de fermeture et de redémarrage, la détection des fichiers ODT et ShieldSlides, le tri de 130 pistes synthétiques et la reconnaissance des deux noms de téléchargement par l’Updater.
- Le rendu sur ChromeOS et les performances sur le Chromebook n’ont pas été mesurés pour cette version.

## Version publique 0.14.44 — 19 décembre 2026

- Le HTML de référence de la 0.13.44 correspond à l’empreinte de la précédente release. La comparaison des registres donne dix applications en 0.13.44 et quinze en 0.14.44.
- `python3 build.py --check` vérifie les 799 460 octets de la distribution. SHA-256 — `f2c6803cdd5ef5a1dd2e1100de64b70222e0ac9c2806557412de48a7abfa86a4`.
- Node.js a analysé les scripts OS et DJ. Des tests isolés ont vérifié l’association des fichiers ODT et ShieldSlides, le tri décroissant de 130 entrées audio synthétiques réparties dans deux dossiers, la séparation audio/vidéo et la limite d’imbrication de SHIELD OS.
- Un test de l’Updater a comparé 0.13.44 et 0.14.44 et reconnu les noms et URL prévus pour les deux fichiers de la release.
- Avec des éléments d’interface simulés, les contrôles de Shieldun ont couvert l’activation par profil, les notifications, les erreurs, les sept réponses cachées, le rappel de plein écran, l’arrêt et le redémarrage.
- Ces contrôles ne reproduisent pas une session complète dans Chrome. Aucune nouvelle mesure sur Chromebook ni validation de tous les codecs audio et vidéo pour cette distribution.

## Synchronisation des sources 0.13.44 (1er décembre 2026)

- Fichier autonome officiel : 646 693 octets ; SHA-256 : `3ddeb5ba90feaf37ee7488e15ab094724c4b7cf6ed266e4468b1af286341c341`, identique à l'empreinte publiée par GitHub Releases.
- Le HTML exact de la release a été séparé en modèle OS et lecteur DJ 1.59. Reconstruction locale à partir des deux composants : égalité octet pour octet avec le HTML distribué.
- Syntaxe JavaScript des scripts OS et DJ : `node --check` réussi.
- Les trois blobs Git créés ont les mêmes empreintes Git que les fichiers reconstruits localement.
- La release publique annonce des essais de développement sur Slides, audio, paroles et fenêtres, ainsi que l'approbation de SHAKE par le créateur sur ASUS CM14. Ces essais n'ont pas été réexécutés lors de cette synchronisation documentaire. Aucune nouvelle mesure de performance ni garantie d'absence de bugs n'est revendiquée.
- Les notes historiques ci-dessous restent attachées à leur version ; elles ne constituent pas une nouvelle campagne de tests 0.13.44.

## Archive des validations 0.13.5

## Contrôles de publication

- Fichier autonome validé : 555 375 octets. SHA-256 : `91e560baa316e50845271e814477359853511260a8aa3ddb839ce1ef3fc7608b`.
- Archive source contrôlée (ZIP intègre) ; reconstruction par le script Python identique octet pour octet au HTML distribué. Syntaxe des scripts OS et DJ vérifiée avec Node.
- Aucun MP3, texte de chanson, illustration DJ privée ni document utilisateur dans la distribution. Aucune nouvelle bibliothèque externe. Cette validation ne constitue pas un audit complet de sécurité ni de licence.

## Validations ciblées des candidates (Chromium)

Tests de développement documentés dans le paquet source de la candidate ; certains parcours utilisent un stockage simulé en raison de la politique du navigateur de test. Les résultats ne garantissent pas la persistance réelle de file://.

- Writer : dessin, déplacement et redimensionnement d'une zone, saisie, Ctrl+A limité à la zone active, désélection, suppression ciblée des zones vides, conservation du reste du document, ouverture des anciens ShieldDoc.
- Slides : import d'anciens fichiers, édition du titre et des zones, déplacement/redimensionnement, désélection, suppression isolée d'une zone vide, F et Échap, conservation du plein écran OS. Exports PPTX/ODP ouverts dans LibreOffice Impress. PowerPoint n'a pas été testé. DOCX/ODT Writer simplifiés : contenu des zones exporté dans le flux.
- Profils : refus du mot de passe incorrect et du nom en double, renommage avec ID conservé, changement de mot de passe avec révocation du Boot de confiance, annulation de suppression, sauvegarde chiffrée, suppression limitée au profil sélectionné. Recovery : clé incorrecte refusée, réinitialisation sans perte des brouillons, restauration, rejet d'une sauvegarde altérée. Tests cryptographiques et stockage simulé ; pas un audit complet.
- Apparence : trois styles, sélection d'accent, couleur personnalisée et relecture des préférences.
- DJ : anciens presets conservés, nouveau STUDIO conforme aux paramètres LIBRE 0,75 s, naturelle, 100 %, 100 ms ; algorithme de convolution inchangé. Glissement du volume de 25 à 66 %, puis flèches de qualité/pitch sans modification du volume. Focus clavier volontaire conservé.
- Lyrics Studio : LRC enrichi, LRC homonyme, TXT manuel, USLT/SYLT synthétiques, sauts de lecture, vitesse 2×, pause et masquage, changement de piste sans paroles résiduelles. Lecture d'un MP3 privé : 36 repères dont cinq instrumentaux, transition pendant lecture réelle. Cinq repères les plus longs de chacun des deux MP3 locaux testés aux dimensions 1536 × 960, 1536 × 791 et 1536 × 720, sans troncature au repos ; défilement pour un texte synthétique très long.
- Bureau : conservation des positions préférées lors du redimensionnement et du retour au plein écran ; déplacement volontaire. Converter : chemins Worker et repli donnant des fichiers PCM identiques dans les tests. Pulse : export du benchmark.
- Aucune erreur JavaScript observée dans ces parcours ciblés. Ces essais ne couvrent pas tous les usages ni toutes les combinaisons de réglages.

## Observations sur ASUS Chromebook CM1406CM4A

Rapport local de l'utilisateur du 29 novembre 2026 : protocole file:, 1536 × 960 CSS (DPR 1,25), 8 threads, 8 Gio indiqués, mode économie désactivé, animations activées, DJ réduit et Pulse visible.

| Mesure | Résultat |
|---|---:|
| Rappels d'animation par seconde | 60,01 |
| Intervalle moyen | 16,66 ms |
| Intervalles > 33 ms | 0 / 90 |
| Writer, nettoyage synthétique de 23 425 caractères | médiane 26,5 ms |
| Slides, aller-retour JSON de 50 diapositives | médiane 0,2 ms |
| Tas JS indicatif avant/après | 10 Mo / 10 Mo |

Observation distincte via Chrome pendant la lecture audio : environ 87 Mo pour l'onglet. Observation antérieure 0.13.4 : environ 99 Mo. Conditions non contrôlées : ce n'est pas une mesure comparative de RAM globale, de charge CPU/GPU ou d'autonomie.
