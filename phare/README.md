# PHARE — Mes droits, ma route

Seconde application du projet, à côté de Calais Now. Elle explique les droits
des mineurs isolés et des personnes en transit à Calais. HTML, CSS et
JavaScript purs, hors ligne, sans compte et sans collecte.

Version 0.1 (coque + contenus à valider). Rien n'est publié avant relecture
juridique.

## Ouvrir en local

Double-cliquer sur `phare/index.html` suffit pour tester l'interface.
Le service worker ne s'active qu'en HTTPS ou sur `localhost`.

## Fichiers

- `index.html` : coquille, ordre de chargement `data.js`, `rights.js`, `app.js`
- `style.css` : thème marine / indigo / jaune, mode sombre automatique, RTL
- `data.js` : annuaire extrait de Calais Now (78 services, 24 lieux),
  généré depuis `../data.js` ; à migrer vers `shared/data/` (étape S3)
- `rights.js` : 9 modules, 7 étapes, cartes à montrer, glossaire, documents.
  Tous les modules sont au statut `a_valider`
- `app.js` : navigation, langues FR / EN / AR, horaires, « ouvert maintenant »,
  texte plus grand, Quitter vite
- `sw.js` : cache `phare-v5`
- `manifest.json` : installation PWA
- `icons/` : icônes dérivées du logo validé (192, 512, maskable, Apple,
  favicons)
- `test-smoke.cjs` : test hors navigateur, sans dépendance

## Test

```
node phare/test-smoke.cjs
```

Le test charge les vrais fichiers, simule les clics et vérifie : écrans 0 à 16,
9 modules, 77 fiches de services, cartes, documents, glossaire, arabe RTL,
texte plus grand, Quitter vite.

## Mise en ligne

1. Faire relire les 9 modules par un professionnel du droit.
2. Passer chaque module validé de `a_valider` à `valide` dans `rights.js`.
3. Renseigner les traductions validées par un locuteur (FR seulement pour v0).
4. Incrémenter `CACHE` dans `sw.js`.
5. Déployer sur une adresse distincte de Calais Now (sous-domaine ou site
   statique séparé). Ne pas partager le stockage local.
6. Mettre à jour `PHARE_URL` dans `../app.js` avec l'adresse publique.

## Choix de la version 0

- Trois langues : français, anglais, arabe. Les autres langues arrivent après
  relecture par un locuteur.
- « Où aller » : Calais seulement. Les autres villes sont annoncées.
- Pas de carte dessinée : bouton Itinéraire vers OpenStreetMap, qui exige du
  réseau. Les adresses restent lisibles hors ligne.
- Le menu secondaire contient : texte plus grand, documents, glossaire,
  Calais Now, à propos.
- Aucun historique de navigation n'est créé : Quitter vite remplace l'écran
  par une page météo neutre.

## Règles non négociables

- Aucun traqueur, cookie, compte, police externe ni ressource distante.
- La langue et la liste de documents sont les seules données locales.
  « Tout effacer » les supprime.
- Aucune promesse : l'application informe et oriente, elle ne décide pas.
- Les fiches non validées affichent un bandeau de validation.
- Le logo et le nom restent neutres.

## Reste à faire

- Orienteur « Ma situation » (5 questions, sans stockage)
- Parcours « situation incertaine ou adulte »
- Mode équipe (sans données nominatives)
- Traductions pachto, dari, tigrinya + audio
- Annuaire Boulogne-sur-Mer, Dunkerque, Grande-Synthe
- Socle commun `shared/` et extraction de Calais Now (étapes S1 à S9)
