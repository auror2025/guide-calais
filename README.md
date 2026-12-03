# Guide Calais NAG

Application web du Guide des Nouveaux Arrivants de Calais.
Hors ligne par défaut, enrichie quand il y a du réseau.
HTML, CSS et JavaScript purs. Aucune dépendance, aucun build.

## Démarrer en local

Double-cliquer sur index.html suffit pour tester l'interface.
Le mode hors ligne réel (Service Worker) exige une adresse HTTPS :
déposer le dossier sur app.netlify.com/drop.

## Fichiers

- index.html  : coquille, relie tout
- style.css   : apparence, thèmes Nuit et Soleil
- data.js     : données du mois (À METTRE À JOUR CHAQUE MOIS)
- alerts.js   : alertes du jour (annulations, info)
- app.js      : logique complète
- sw.js       : cache hors ligne
- manifest.json, icon.svg : installation PWA

Outils, à ouvrir dans un navigateur :
- admin.html        : éditer les données du mois
- alerts-admin.html : publier une alerte du jour
- review.html       : valider une extraction du robot
- build.html        : générer le fichier unique WhatsApp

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
7. IMPORTANT : dans sw.js, incrémenter CACHE (calais-v1 vers calais-v2)
8. Redéployer
9. Ouvrir build.html, télécharger le fichier WhatsApp, le diffuser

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
