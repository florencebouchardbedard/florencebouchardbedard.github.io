# Florence Bouchard-Bédard – architecte

Le site est entièrement statique. Il fonctionne sans installation, sans compilation et sans service externe pour les images ou la typographie.

## Voir la version de travail

Ouvrir `docs/index.html` dans un navigateur. Sur téléphone, la mise en page s’adapte à la largeur de l’écran. Pour simuler le téléphone sur ordinateur, utiliser le mode responsive du navigateur.

Pour vérifier le site avec un serveur local, lancer la commande suivante depuis la racine du dossier puis ouvrir [l’aperçu local](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Modifier la page

Tout le contenu est dans `docs/index.html`. Rechercher les identifiants suivants dans le fichier.

| Identifiant | Contenu |
| --- | --- |
| `selection` | Chaque lien contient une image. Déplacer un lien entier pour changer l’ordre de la sélection. |
| `residence-lemesurier` | L’ordre des images dans l’article détermine la séquence du projet. La première ouvre toujours la série. Le texte, les crédits et le titre sont dans le bloc `aside`. |
| `a-propos` | Approche, pratique et formation. |
| `contact` | Texte et coordonnées. Mettre à jour le texte visible et les destinations des liens. |

Le fichier `docs/site.css` définit la mise en page. Le fichier `docs/site.js` gère la navigation, les légendes et le défilement.

## Remplacer une photo

Les six photos actuelles se trouvent dans `docs/images/lemesurier/`. Si le nom du fichier et ses dimensions restent identiques, remplacer simplement le fichier. Sinon, mettre à jour les attributs `src`, `width` et `height` de chaque occurrence dans `docs/index.html`. Adapter le texte alternatif `alt` au nouveau cadrage. La même photo peut apparaître dans la sélection et dans la série du projet.

## Ajouter un projet

1. Créer son dossier dans `docs/images/` et y placer les images destinées au Web.
2. Dupliquer le bloc complet `<article>…</article>` de Lemesurier. Choisir un identifiant unique et sans espaces, par exemple `sillery`. Donner au titre un identifiant distinct, par exemple `titre-sillery`, et reporter cet identifiant dans `aria-labelledby`.
3. Remplacer le titre, les textes, les crédits et les images. Dans le lien de retour en haut, inscrire `href="#sillery"`.
4. Dans la sélection, dupliquer un lien avec son image pour chaque vue souhaitée et lier chacun à `#sillery`. La légende reprend le titre du projet automatiquement.
5. Vérifier l’ouverture du projet, le retour dans la sélection et la lisibilité des crédits sur un téléphone.

## Publication

GitHub Pages publie automatiquement le dossier `docs/` de la branche `main`. Le domaine est défini par `docs/CNAME`. Le fichier `docs/.nojekyll` permet de servir les fichiers tels quels.

Le dépôt GitHub et son historique sont publics. Avant de fusionner la branche dans `main`, valider les textes, les coordonnées, les crédits et les photos. Retirer la balise `noindex` si le site doit être référencé.
