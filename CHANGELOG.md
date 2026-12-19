# SHIELD OS Web 0.14.46 — Les expressions de Shieldun

Quand Chrome quitte le plein écran en plein travail, Shieldun pousse enfin le soupir qui va avec son « Pfiou… ». Depuis la [0.14.44](https://github.com/Shield-77/Shield-Web-OS/releases/tag/0.14.44), son visage change selon la situation. **Les 33 répliques et les 7 réponses cachées sont restées mot pour mot les mêmes.**

![Les onze expressions de Shieldun](https://raw.githubusercontent.com/Shield-77/Shield-Web-OS/0.14.46/docs/shieldun.png)

- **11 expressions** pour les notifications, les erreurs, le retour au plein écran et la recherche du menu SHIELD. Essayez de chercher `callie` puis `windows`.
- **3 poses** pour l’activation, le redémarrage et l’arrêt. Chaque notification garde son expression quand plusieurs messages se suivent.
- **Un HTML plus léger.** Les dessins tiennent sur deux planches intégrées, sans téléchargement supplémentaire. Le fichier passe de 799 460 à **798 828 octets**, soit 632 octets de moins.
- **Sources modifiables.** Les deux planches PNG sont dans `src/`. Le script de construction les intègre automatiquement. Un test vérifie les textes et les réactions de Shieldun.

## Mise à jour

Téléchargez **ShieldOS-0.14.46.html** pour lancer SHIELD OS dans Chrome. Gardez votre ancien fichier et exportez vos documents, votre sauvegarde Recovery et votre espace Explorer avant de changer de version. Chrome peut associer le stockage local au chemin du HTML. L’archive `.shieldspace` est indépendante de Recovery et non chiffrée.

Le ZIP **ShieldOS-0.14.46-source.zip** contient les sources, les sprites, les licences et les tests. Après extraction, lancez `python3 build.py --check` pour vérifier le HTML et `node tests/shieldun.cjs` pour tester les réactions.

SHA-256 du HTML — `d6b14d38a00b2ca9ab2c41fa7a849eea4475ed8379d2a13f269b87c6caf1264e`

[Comparer les versions](https://github.com/Shield-77/Shield-Web-OS/compare/0.14.44...0.14.46) · [Détail des tests](https://github.com/Shield-77/Shield-Web-OS/blob/0.14.46/TESTS.md)

---

# SHIELD OS Web 0.14.44 — Explorer et Shieldun

Depuis la [0.13.44](https://github.com/Shield-77/Shield-Web-OS/releases/tag/0.13.44), SHIELD OS passe de **10 à 15 applications**. On peut maintenant ouvrir un dossier dans Explorer, écouter ses morceaux dans Media Player ou DJ Lite, puis retoucher une image et l’envoyer dans Writer ou Slides. Tout tient dans un seul fichier HTML de **781 Kio**.

## Cinq nouvelles applications

- **Explorer** réunit les fichiers du profil et les dossiers locaux. Ouvrez un dossier en lecture seule pour parcourir ses sous-dossiers sans le recopier dans SHIELD. La recherche, le tri du plus récent au plus ancien et la navigation au clavier fonctionnent directement dans la fenêtre. La copie vers le disque virtuel reste un choix explicite.
- **Media Player** lit les fichiers audio et vidéo, y compris les morceaux des sous-dossiers. Il propose une file de lecture, la répétition, le mode aléatoire pour la musique et le plein écran pour la vidéo. Les pochettes et les paroles s’affichent quand elles sont disponibles.
- **Photo Studio** permet de recadrer une image au format carré ou 16:9, de la tourner, de la retourner et de régler la luminosité et le contraste. Enregistrez le résultat en PNG ou envoyez-le directement dans Writer ou Slides.
- **Developer Studio** permet d’éditer du HTML, du CSS et du JavaScript, puis de prévisualiser une page dans une fenêtre isolée.
- **App Center** lance les applications HTML locales importées. Pour ceux qui ont déjà essayé de lancer SHIELD OS dans SHIELD OS, la deuxième instance passe. À la troisième, Shieldun a son mot à dire.

## Les fichiers circulent entre les applications

- **Writer ouvre les documents ODT.** L’import reprend notamment les titres, le texte mis en forme, les listes, les tableaux et les images compatibles. La mise en page peut varier et les ODT protégés par mot de passe ne sont pas pris en charge.
- **Writer et Slides** peuvent enregistrer leurs documents dans l’espace personnel. Depuis Explorer, rouvrez un fichier `.shielddoc` ou `.shieldslides` dans son éditeur.
- **DJ Lite reste en version 1.59.** Sa bibliothèque peut maintenant se remplir automatiquement depuis Explorer quand elle est vide. Elle tient compte des sous-dossiers, des dates, des pochettes et des paroles. La bibliothèque partagée accepte jusqu’à 2 000 pistes. Le profil de réverbération Cathédrale a aussi été ajusté.

## Bureau et Shieldun

- Le menu SHIELD permet de rechercher une application et d’épingler jusqu’à neuf favoris par profil. Le bureau donne accès aux fichiers récents.
- **Shieldun**, la mascotte de LUCIOLE, fait son entrée dans SHIELD OS. Ses réactions sont facultatives. Il accompagne les notifications, les erreurs, le retour au plein écran et la fermeture de session. Sept réponses sont cachées dans la recherche. Essayez `wii u`.
- Les notifications passent en file d’attente. Leur durée dépend du texte et la lecture se met en pause au survol. Les erreurs disposent d’un code et de détails à copier.
- Les fenêtres de confirmation signalent les modifications non enregistrées avant l’arrêt ou le redémarrage. Si Chrome quitte le plein écran, une invite permet de le rétablir avec Entrée.

## Avant de changer de version

Conservez l’ancien HTML et exportez vos documents et votre sauvegarde Recovery avant de passer à la nouvelle version. Chrome peut associer le stockage local au chemin du fichier. À partir de cette version, sauvegardez aussi le disque virtuel dans Explorer. L’archive `.shieldspace` est **séparée de Recovery et non chiffrée**.

## Fichiers et vérification

Utilisez **ShieldOS-0.14.44.html** pour lancer SHIELD OS dans Chrome. L’archive **ShieldOS-0.14.44-source.zip** contient le code, les licences et le script de construction. Après extraction, lancez `python3 build.py --check` à la racine du projet pour vérifier la correspondance entre le HTML et ses sources.

SHA-256 du HTML — `f2c6803cdd5ef5a1dd2e1100de64b70222e0ac9c2806557412de48a7abfa86a4`

[Comparer les deux versions](https://github.com/Shield-77/Shield-Web-OS/compare/0.13.44...0.14.44) · [Détail des tests](https://github.com/Shield-77/Shield-Web-OS/blob/0.14.44/TESTS.md)
