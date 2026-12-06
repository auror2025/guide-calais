# Calais Now

Application web Calais Now, basée sur le Guide des Nouveaux Arrivants de Calais.
Hors ligne par défaut, enrichie quand il y a du réseau.
HTML, CSS et JavaScript purs. Aucune dépendance, aucun build.

Version en cours : décembre 2026 (`data.v = "2026-12"`).
Source de vérité : le PDF de décembre 2026. Les données de mai/juin sont périmées.

## Démarrer en local

Double-cliquer sur index.html suffit pour tester l'interface.
Le mode hors ligne réel (Service Worker) exige une adresse HTTPS :
déposer le dossier sur app.netlify.com/drop.

## Fichiers

- index.html : coquille, relie tout
- style.css : apparence, thèmes Nuit et Soleil
- data.js : données du mois (À METTRE À JOUR CHAQUE MOIS)
- alerts.js : alertes du jour (annulations, info)
- app.js : logique complète
- sw.js : cache hors ligne (version actuelle : calais-v6)
- NAG-Calais-2026-12.html : fichier unique hors ligne, à jour
- manifest.json, icon.svg, icon-maskable.svg, icon-mono.svg, icon-192.png,
  icon-512.png, apple-touch-icon.png : installation PWA
- phare/ : seconde application PHARE (droits des mineurs isolés), voir
  phare/README.md
- phare-icon.png : icône de la passerelle PHARE dans Calais Now

Outils, à ouvrir dans un navigateur :

- admin.html : éditer les données du mois
- alerts-admin.html : publier une alerte du jour
- review.html : valider une extraction du robot
- build.html : générer le fichier unique WhatsApp

## Ordre de chargement, à ne pas modifier

data.js, puis alerts.js, puis app.js.
app.js lit les variables définies par les deux autres.

## Mise à jour mensuelle

1. Ouvrir admin.html
2. Charger le data.js du mois précédent
3. Cliquer "Dupliquer pour le mois suivant"
4. Corriger ce qui a changé dans le PDF source (lc.cx/calais)
5. Cliquer "Vérifier", corriger les erreurs
6. Cliquer "Exporter data.js", remplacer le fichier
7. IMPORTANT : dans sw.js, incrémenter CACHE (calais-v5 vers calais-v6)
8. Redéployer
9. Ouvrir build.html, télécharger le fichier WhatsApp, le diffuser

## Passerelle PHARE

L'accueil de Calais Now affiche un bandeau vers `phare/index.html`.
Avant publication, remplacer `PHARE_URL` dans `app.js` par l'adresse
publique de PHARE. Le snapshot désactive ce lien (`PHARE_URL = ""`),
car un fichier unique ne peut pas ouvrir l'autre application.

## Robot de veille (proposition, pas publication)

`.github/workflows/watch-nag.yml` tourne chaque jour à 07:00 UTC.

1. `robot/watch.mjs` liste le dossier Drive et détecte un PDF plus récent.
2. Il télécharge la référence dans `robot/downloads/` (non versionné).
3. `robot/extract.mjs` extrait le texte et produit `robot/proposal-data.js` au format `data.js`.
4. `robot/check.mjs` bloque la proposition si : schéma invalide, catégorie inconnue, moins de 60 % des services actuels, plus de 25 % de suppressions, ou numéros d'urgence modifiés.
5. Le workflow pousse une branche `proposition/<mois>` et ouvre une issue de validation.

Le robot ne modifie jamais `data.js`, `sw.js` ni le snapshot. Après validation humaine :

1. comparer la proposition au PDF source ;
2. reporter les changements utiles dans `data.js` ;
3. incrémenter `sw.js` ;
4. régénérer le snapshot (`build.html`) ;
5. commit puis déploiement.

Variables GitHub : `GDRIVE_API_KEY` (optionnel), `LLM_API_KEY`, `LLM_API_URL`, `LLM_MODEL`.
Si les numéros d'urgence changent réellement, relancer le contrôle avec `ALLOW_EMERGENCY_CHANGE=1` après vérification du PDF.

## Accueil « Ma journée »

L'accueil ne répète plus l'heure dans chaque ligne. Il affiche :

- Matin, Après-midi, Soir : une entrée par libellé, moment et horaire.
  Un même service présent à plusieurs lieux ouvre une vue groupe.
- À tout moment : services sans horaire fixe mais avec un lieu.
- Un champ `grp` commun regroupe plusieurs lieux sous une seule carte
  (ex. toilettes). La vue groupe garde chaque lieu et son descriptif.
- Ressources & contacts : aide à distance (email, site, téléphone).
- Tout voir : liste complète des services, sans exception.

Les entrées passées restent visibles, en style discret avec la mention « passé ».
Aucune information du guide n'est supprimée.

## Champs de data.js

- `d` description, `g` étiquettes, `x` fermetures exceptionnelles
- `em` email, `url` site web, `wa` WhatsApp
- `u` public (m, w, c, min), `t` téléphone, `w` WiFi
- `res` force la rubrique « Ressources & contacts »
- horaire `na` : sans horaire fixe (affiché dans « À tout moment »)

## Règles non négociables

- Aucun traqueur, aucune statistique, aucun cookie, aucune police externe.
- La position GPS n'est jamais envoyée ni enregistrée.
- Un numéro d'urgence modifié se vérifie à la main dans le PDF source.
- Rien n'est publié sans relecture humaine.
- Mentionner la source sur chaque écran : le guide reste celui des associations.

## Source des données

Dossier public : lc.cx/calais
Le PDF le plus récent, toutes langues confondues, fait foi pour les horaires.
Les autres langues ne servent qu'aux traductions.

## Licence et crédit

Les données proviennent du Guide des Nouveaux Arrivants de Calais,
produit par les associations locales. Toujours créditer la source.
Tous les services décrits sont gratuits.
