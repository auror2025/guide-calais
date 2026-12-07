# PHARE — Mes droits, ma route

Seconde application du projet, à côté de Calais Now. Elle explique les droits
des mineurs isolés et des personnes en transit à Calais. HTML, CSS et
JavaScript purs, hors ligne, sans compte et sans collecte.

Version 1.0.0. Reconstruction complète d'après les deux documents de
conception et de spécification technique.

## Ouvrir en local

Double-cliquer sur `phare/index.html` suffit pour tester l'interface.
Le service worker ne s'active qu'en HTTPS ou sur `localhost`.

## Arborescence

- `index.html` : coquille et ordre de chargement des scripts
- `css/` : `tokens`, `base`, `components`, `screens`, `rtl`
- `shared/` : socle commun réutilisable
  - `css/reset.css`
  - `js/storage.js` (clés `phare.*` uniquement), `js/dom.js`
  - `data/cities.js`, `data/categories.js`, `data/emergency.js` (7 numéros),
    `data/places.js` (78 lieux, contrat B.3)
- `data/` : contenus PHARE
  - `version.js` : version publiée et nom de cache
  - `modules.js` : 9 fiches juridiques (contrat B.1)
  - `cards.js` : 12 cartes à montrer (contrat B.2)
  - `glossary.js`, `parcours.js` (72 h + 7 étapes MNA)
  - `orienteur-rules.js` : 5 questions, règles sans verdict d'âge
- `i18n/` : `fr`, `en`, `ar` complets ; `ps`, `prs`, `ti` partiels avec repli
  documenté sur le français
- `js/` : `store`, `i18n`, `router`, `render-place`, `render-card`,
  `render-module`, `orienteur`, `panic`, `freshness`, `team-mode`, `app`
- `sw.js` : cache `phare-v1-0-0`
- `manifest.webmanifest` : installation PWA
- `icons/` : icônes du logo validé
- `test-smoke.cjs` : test hors navigateur, sans dépendance

## Test

```
node phare/test-smoke.cjs
```

Le test charge les vrais fichiers, simule les actions et vérifie les écrans,
les 9 modules, les 78 lieux, les 12 cartes, l'orienteur, l'arabe RTL, le repli
de langue, le mode équipe, Quitter vite, ainsi que les garde-fous H-1 à H-10
(aucune ressource externe, aucune donnée nominative, cibles 48 px, texte 18 px,
fraîcheur 90 jours, etc.).

## Choix techniques

- Scripts classiques et espace de noms global `window.PHARE` plutôt que modules
  ES : `index.html` reste ouvrable par double-clic (`file://`) et le harnais de
  test `vm` continue de fonctionner. Seule déviation assumée par rapport à
  l'arborescence de la spécification.
- Aucune dépendance, aucune police distante, aucune ressource réseau.
- La langue, l'échelle de texte, le thème, la liste de documents et l'état de
  bienvenue sont les seules données locales. « Tout effacer » les supprime.
- L'orienteur calcule sur l'appareil et ne conserve aucune réponse.
- Le mode équipe s'ouvre par appui long sur le logo ou par le menu, puis un
  code à 4 chiffres. Aucune donnée nominative n'y est affichée.
- L'audio utilise la synthèse vocale du système (Web Speech API), hors ligne.

## Mise en ligne

1. Faire relire les 9 modules par un professionnel du droit.
2. Passer les modules validés de `a_reverifier` à `publie` dans `data/modules.js`.
3. Renseigner les traductions validées par un locuteur.
4. Mettre à jour `data/version.js` puis `CACHE` dans `sw.js`.
5. Déployer sur une adresse distincte de Calais Now.
6. Mettre à jour `PHARE_URL` dans `../app.js` avec l'adresse publique.

## Règles non négociables

- Aucun traqueur, cookie, compte ni ressource distante.
- Aucune promesse : l'application informe et oriente, elle ne décide pas.
- Aucune sortie ne donne un verdict sur l'âge d'une personne.
- Les fiches non vérifiées affichent un bandeau.
- Le logo et le nom restent neutres.
