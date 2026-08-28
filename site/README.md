# Le Fournil des Terreaux — site vitrine statique

Site vitrine d'une page pour une boulangerie artisanale lyonnaise.
HTML5 + CSS3 + JavaScript natif, **sans back-end, sans build, sans dépendance à installer**.

---

## 1. Aperçu local

Le dossier `site/` **est** la livraison : il n'y a rien à compiler.

* **Le plus simple** : double-cliquer sur `site/index.html` (ouverture en `file://`).
* **Avec un petit serveur** (recommandé, comportement identique à l'hébergement) :

```sh
# depuis la racine du dépôt
python3 -m http.server 4173 --directory site
# puis ouvrir http://localhost:4173
```

Ou, via npm : `npm run preview:site`.

## 2. Mise en ligne

Copier le **contenu** du dossier `site/` à la racine de n'importe quel hébergement
statique (Netlify, Cloudflare Pages, GitHub Pages, OVH, o2switch, un simple FTP…).
Aucune configuration serveur n'est nécessaire.

## 3. Arborescence

```
site/
├── index.html                 page unique (toutes les sections)
├── README.md                  ce document
└── assets/
    ├── css/styles.css         palette, typographie, mise en page responsive
    ├── js/main.js             menu mobile, état « ouvert / fermé », année
    └── img/                   visuels de démonstration (SVG) + favicon
```

Sections de la page, dans l'ordre : **hero → produits → horaires → adresse → contact → pied de page**.

---

## 4. Remplacer les textes

Tous les textes sont écrits en clair dans `index.html`. Ouvrir le fichier dans
n'importe quel éditeur, chercher le texte affiché à l'écran, le remplacer.

| À changer | Où, dans `index.html` |
|---|---|
| Nom de la boulangerie | Balise `<title>`, `.wordmark__name` (en-tête **et** pied de page), `<h1 class="hero__title">`, mentions légales du pied de page |
| Baseline / accroche | `<p class="hero__tagline">` |
| Paragraphe de présentation | `<p class="hero__intro">` |
| Titres de section | Les balises `<h2 class="section__title">` / `<h2 class="card__title">` |
| Mentions légales, SIRET | `<p class="site-footer__legal">` |

**À retirer avant mise en ligne** : la phrase « Textes, prix et photographies de
démonstration — à remplacer avant mise en ligne. » dans le pied de page.

Astuce : pour un nom long, le wordmark se compose de deux lignes
(`.wordmark__name` = nom, `.wordmark__sub` = complément « des Terreaux · Lyon »).
Les initiales de la pastille ronde se modifient dans `.wordmark__mark` (deux
lettres conseillées) et dans `assets/img/favicon.svg`.

## 5. Modifier les produits et les prix

Chaque produit est un bloc `<li class="produit">` dans la liste `<ul class="produits">` :

```html
<li class="produit">
  <img class="produit__img" src="assets/img/produit-baguette.svg" width="800" height="600" loading="lazy"
       alt="Baguette de tradition à la croûte dorée et grignée, posée sur un plan de travail fariné.">
  <div class="produit__body">
    <h3 class="produit__nom">Baguette de tradition</h3>
    <p class="produit__desc">Pétrissage lent, pointage de 18 h, croûte fine et mie crème.</p>
    <p class="produit__prix"><span class="produit__prix-label">Prix indicatif :</span> 1,30 € <span class="produit__unite">/ pièce</span></p>
  </div>
</li>
```

* **Prix** : modifier uniquement le montant (`1,30 €`). Conserver le `<span class="produit__prix-label">`,
  invisible à l'écran mais lu par les lecteurs d'écran, et le `<span class="produit__unite">`
  pour l'unité (`/ pièce`, `/ 1 kg`, `/ part`…).
* **Ajouter un produit** : dupliquer un bloc `<li class="produit">` complet et l'adapter.
  La grille s'ajuste seule (1 colonne en mobile, 2 en tablette, 4 en bureau).
* **Retirer un produit** : supprimer le bloc `<li>` entier. Garder **au moins six produits**
  pour respecter la maquette validée.
* Le `&nbsp;` avant `€` et `%` est une espace insécable : la conserver pour la typographie française.

## 6. Modifier les horaires

Les horaires apparaissent à **deux endroits** — pensez à les mettre à jour ensemble :

1. le tableau `<table class="horaires">` dans `index.html` (ce qui est affiché) ;
2. l'objet `HORAIRES` en haut de `assets/js/main.js` (qui calcule la pastille
   « Ouvert maintenant / Fermé actuellement » du hero).

```js
var HORAIRES = {
  0: [['07:30', '13:00']],                       // dimanche
  1: [],                                         // lundi — fermé
  2: [['07:00', '13:00'], ['15:30', '19:30']],   // mardi
  // …
};
```

Index `0` = dimanche … `6` = samedi. Un tableau vide signifie « fermé ».
Si vous ne souhaitez pas de pastille, supprimez la ligne
`<p class="hero__status" id="statut-ouverture" hidden></p>` : le reste continue de fonctionner.

## 7. Modifier l'adresse et les contacts

* **Adresse** : bloc `<address class="adresse">` de la section « Nous trouver »,
  une ligne par `<span class="adresse__ligne">`. Le bloc « accès » (métro, bus, vélo)
  se trouve juste en dessous, dans `<ul class="acces">`. Le pied de page reprend
  l'adresse en version courte — à modifier aussi.
* **Téléphone** : remplacer **les deux parties** du lien, l'attribut et le texte affiché.
  L'attribut `href` s'écrit au format international sans espaces :

  ```html
  <a class="contact__link" href="tel:+33478000000">04&nbsp;78&nbsp;00&nbsp;00&nbsp;00</a>
  ```

  Le numéro apparaît trois fois : bouton du hero, section contact, pied de page.
* **Courriel** : idem avec `mailto:` — `<a href="mailto:bonjour@exemple.fr">bonjour@exemple.fr</a>`,
  dans la section contact et dans le pied de page.

> Le site ne contient **aucun formulaire** ni service tiers de formulaire, et
> **aucune carte interactive** : ce sont des choix de cadrage, à ne pas réintroduire
> sans nouvelle demande.

## 8. Remplacer les images

Les visuels livrés sont des **illustrations SVG de démonstration créées pour ce projet**
(donc libres de droits, aucune redevance, aucune attribution requise). Elles sont
destinées à être remplacées par les photographies définitives de la boulangerie.

Pour chaque remplacement :

1. Déposer la photo dans `assets/img/` (format **JPEG** ou **WebP** pour les photos).
2. Dimensions conseillées : **1600 × 900 px** pour la photo du hero,
   **800 × 600 px** (ratio 4/3) pour les produits, **1200 × 800 px** pour la photo du fournil.
3. Compresser avant mise en ligne (viser < 200 ko par image) — par exemple avec
   [Squoosh](https://squoosh.app) ou `cwebp -q 80 photo.jpg -o photo.webp`.
4. Dans `index.html`, mettre à jour `src`, `width`, `height` **et** surtout `alt`.

**L'attribut `alt` est obligatoire** : décrire ce que l'on voit en une phrase
(« Miche ronde de pain au levain scarifiée en croix… »), sans commencer par
« Photo de… ». Une image purement décorative se marque `alt=""`.

Vérifier également que les photos utilisées sont bien libres de droits ou que la
boulangerie en détient les droits d'usage.

## 9. Modifier les couleurs et la typographie

Tout est centralisé en haut de `assets/css/styles.css`, dans le bloc `:root` :
palette « pain & blé » (`--c-cream`, `--c-wheat`, `--c-accent`, `--c-heading`…)
et échelle typographique (`--t-base`, `--t-xl`, `--t-3xl`…).

Les contrastes texte / fond ont été vérifiés au niveau **WCAG AA** (tous ≥ 4,5:1,
le plus faible étant 5,77:1). Si vous changez une couleur, revérifiez le contraste
avec un outil comme le *WebAIM Contrast Checker*.

Les polices (**Fraunces** pour les titres, **Karla** pour le texte) sont chargées
depuis Google Fonts dans le `<head>`. Des polices système équivalentes prennent le
relais hors ligne ; pour se passer totalement de Google Fonts, supprimer les trois
balises `<link>` correspondantes — le site reste parfaitement lisible.

## 10. SEO et favicon

* `<title>`, `<meta name="description">`, `<link rel="canonical">` et les balises
  Open Graph / Twitter Card sont à mettre à jour avec le vrai nom, la vraie
  description et le vrai nom de domaine.
* L'image de partage (`og:image`) doit idéalement être un JPEG/PNG de 1200 × 630 px.
* Le favicon est `assets/img/favicon.svg` (SVG, s'adapte à toutes les tailles).

## 11. Vérifications effectuées

Contrôles passés sur la livraison :

* **Structure** : HTML sémantique (`header`, `main`, `section`, `address`, `footer`),
  hiérarchie `h1 → h2 → h3` sans saut, `lang="fr"`, lien d'évitement, aucun `id` en double,
  toutes les ancres internes résolues, aucune balise non fermée.
* **Ressources** : les 10 images, la feuille de style et le script répondent en 200
  via un serveur statique et se chargent aussi en `file://` (chemins relatifs).
  Poids total du site : environ 65 ko, images comprises.
* **Accessibilité** : `alt` descriptif sur les 10 images, libellé masqué « Prix indicatif »
  sur chaque prix, tableau d'horaires avec `caption` et `<th scope="row">`,
  bouton de menu avec `aria-expanded` / `aria-controls`, focus visible.
* **Contrastes** : toutes les combinaisons texte / fond calculées, minimum **5,77:1**
  (exigence WCAG AA : 4,5:1).
* **JavaScript** : syntaxe validée, logique « ouvert / fermé » testée sur les sept jours
  et les créneaux de coupure ; aucune erreur de console (tous les accès au DOM sont gardés).
* **Cadrage** : aucun formulaire, aucun service tiers de formulaire, aucune carte interactive,
  aucun script tiers hors Google Fonts, une seule page.

## 12. Recette navigateurs — à repasser après remplacement des contenus

Une fois vos textes et photos en place, dérouler cette liste dans chaque navigateur
(Chrome, Firefox, Safari, Edge, plus iOS Safari et Chrome Android) :

| # | Vérification | Attendu |
|---|---|---|
| 1 | Largeur **375 px** | Une colonne de produits, menu replié derrière le bouton « Menu », aucun débordement horizontal |
| 2 | Largeur **768 px** | Deux colonnes de produits, horaires et adresse côte à côte |
| 3 | Largeur **1440 px** | Quatre colonnes de produits, navigation dépliée dans l'en-tête |
| 4 | Console du navigateur | Aucune erreur, aucun 404 dans l'onglet réseau |
| 5 | Appui sur le numéro (mobile) | Ouverture du composeur téléphonique |
| 6 | Clic sur le courriel | Ouverture du client de messagerie |
| 7 | Navigation au clavier (Tab) | Lien d'évitement en premier, focus toujours visible |
| 8 | Zoom navigateur à 200 % | Textes lisibles, pas de contenu tronqué |
| 9 | Images | Chargement complet, `alt` cohérent avec la photo affichée |
