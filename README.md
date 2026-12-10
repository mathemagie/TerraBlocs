# TerraBlocs 🌍

TerraBlocs est un jeu de géographie en français, inspiré de TerraGuessr et de l'univers des blocs. Il aide les enfants à apprendre à reconnaître les pays sur un globe interactif.

**[Jouer à TerraBlocs](https://mathemagie.github.io/terrablocs/)**

## Comment jouer ?

1. Observe le pays coloré en doré sur le globe.
2. Choisis son nom parmi les quatre réponses proposées.
3. Découvre son drapeau et une information sur le pays, puis passe au suivant.

Une partie comporte **15 pays différents**, choisis parmi les 62 disponibles. Tu peux demander un indice, faire tourner le globe, zoomer et recentrer le pays s'il disparaît. Un mode plein écran est disponible sur les navigateurs compatibles.

Sur ordinateur, les touches **1 à 4** permettent aussi de choisir un pays. Après une réponse, **Pause** laisse le temps de lire la correction. En fin de partie, **Pays à revoir** rassemble les pays manqués.

## Jouer à la manette PS4

Connecte une manette DualShock 4 en USB ou en Bluetooth, ouvre le jeu dans un navigateur compatible et appuie sur un bouton pour l’activer. Les commandes apparaissent à l’écran une fois la manette reconnue.

- **Croix directionnelle** : choisir une réponse ; **✕** : valider, passer à la suite ou rejouer.
- **Joystick gauche** : tourner le globe ; **L1 / R1** : dézoomer / zoomer.
- **△** : afficher l’indice ; **□** : mettre le décompte en pause ou le reprendre.

Le navigateur doit reconnaître la manette avec le mapping standard. Le clavier, la souris et le tactile restent disponibles.

## Lancer le jeu sur son ordinateur

Ouvre simplement `index.html` dans un navigateur moderne. Le jeu ne nécessite ni installation de dépendances ni serveur.

Tu peux aussi lancer un serveur local avec Python :

```bash
python3 -m http.server 8000
```

Puis ouvre [localhost:8000](http://localhost:8000/) dans ton navigateur.

## Structure du projet

- `index.html` : structure de la page.
- `style.css` : apparence et adaptation aux écrans.
- `app.js` : pays, règles du jeu et globe interactif.
- `gamepad.js` : commandes des manettes compatibles.
- `world-data.js` : données géographiques utilisées pour dessiner les pays.
- `AGENTS.md` : guide de contribution.

Pour vérifier la syntaxe JavaScript :

```bash
node --check app.js
```

## Crédits

Le jeu s'inspire de [TerraGuessr](https://terraguessr.org/). Les données géographiques proviennent de [Natural Earth](https://www.naturalearthdata.com/) et sont dans le domaine public.
