# Racines Communes — site vitrine statique

Page unique (one-pager) présentant une association fictive à but non lucratif :
identité, mission, activités et bloc de contact. HTML5 et CSS3 écrits à la main,
**sans étape de build, sans serveur et sans JavaScript**.

## Ouvrir le site

Double-cliquez sur `index.html`, ou ouvrez-le depuis le navigateur
(`Fichier > Ouvrir…`). Tous les chemins sont relatifs : la page fonctionne
en `file://` comme sur n'importe quel hébergement statique — il suffit d'y
déposer le contenu de ce dossier tel quel.

## Contenu du dossier

```
site/
├── index.html              page unique (header, hero, mission, activités, contact, footer)
├── css/
│   ├── base.css            jetons de design (couleurs, échelle typographique, espacements),
│   │                       remise à zéro et styles de base
│   └── components.css      composants, grilles et media queries
├── images/                 visuels d'habillage au format SVG (placeholders)
│   ├── favicon.svg
│   ├── logo.svg
│   ├── hero-jardin.svg
│   ├── mission-mains.svg
│   └── activite-jardin.svg, activite-cuisine.svg, activite-atelier.svg
└── README.md
```

## Mise en page responsive

Approche *mobile first* : la mise en page d'une colonne est la base, les media
queries n'ajoutent que des colonnes.

| Palier | Largeur | Mise en page |
| --- | --- | --- |
| Mobile | < 640 px (`40em`) | une colonne, navigation qui passe à la ligne |
| Tablette | ≥ 640 px | cartes et blocs sur deux colonnes |
| Tablette paysage / petit desktop | ≥ 896 px (`56em`) | héros et mission sur deux colonnes, cartes sur trois |
| Desktop | ≥ 1152 px (`72em`) | espacements élargis, conteneur plafonné à `72rem` |

Aucune largeur fixe n'est utilisée sur les conteneurs : la page ne défile pas
horizontalement de 320 px à 1920 px.

## Palette et typographie

Les couleurs sont définies comme variables CSS dans `css/base.css`.
Chaque couple texte/fond utilisé a été mesuré et dépasse le seuil WCAG AA
(4,5:1) — du plus faible au plus fort : vert de marque sur sable 6,59:1,
texte secondaire sur sable 5,84:1, feuille sur bloc de contact 7,13:1,
encre sur papier 14,58:1.

La typographie repose sur une échelle fluide (`clamp()`) allant de `--step--1`
à `--step-4`, avec une pile de polices système afin d'éviter toute ressource
externe.

## Accessibilité

- un seul `h1`, hiérarchie de titres séquentielle (h1 → h2 → h3, sans saut) ;
- lien d'évitement « Aller au contenu principal » visible au clavier ;
- repères sémantiques `header` / `nav` / `main` / `section` / `footer`,
  sections nommées par `aria-labelledby` ;
- toutes les images portent un `alt` descriptif ; le focus clavier est visible
  (`:focus-visible`) et `prefers-reduced-motion` est respecté ;
- tous les liens d'ancre internes pointent vers une section existante.

## Compatibilité navigateurs

Les propriétés employées (Flexbox, CSS Grid, variables CSS, `clamp()`,
`aspect-ratio`, propriétés logiques, `:focus-visible`) sont supportées par les
versions courantes de Chrome, Firefox et Safari, ainsi que par Safari 15+ sur
iOS. `text-wrap: balance` est le seul ajout récent et se dégrade sans effet de
bord sur les navigateurs qui l'ignorent. Aucun préfixe fournisseur n'est
nécessaire.

## Contenus

Nom, textes, coordonnées, liens sociaux et visuels sont des **exemples de
démonstration** destinés à valider la mise en page. Le bloc de contact est
volontairement statique : adresse, courriel, téléphone et liens, sans
formulaire ni envoi de message.
