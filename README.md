# Florence Bouchard-Bédard – architecte

[Voir le site](https://florencebouchardbedard.github.io/)

## Publication

GitHub Pages publie automatiquement le dossier `docs/` de la branche `main`.
Le fichier `docs/index.html` est la page d’accueil. Le fichier `docs/.nojekyll`
permet de publier les fichiers tels quels.

Pour préparer une modification sans la publier, travailler sur une branche distincte.
La fusion dans `main` déclenche le déploiement. Son état est visible dans
[l’onglet Actions](https://github.com/florencebouchardbedard/florencebouchardbedard.github.io/actions).

## Aperçu local

Depuis la racine du dépôt, lancer `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`
puis ouvrir [l’aperçu](http://127.0.0.1:8000/).

## Avant le lancement

- Retirer la balise `noindex` de la page d’attente quand le site sera prêt à être référencé.
- Vérifier le domaine personnalisé dans GitHub avant de le configurer dans Pages.

Tous les fichiers et leur historique sont publics sur GitHub.
Garder les documents de travail confidentiels hors du dépôt.
