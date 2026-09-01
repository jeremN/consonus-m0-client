# Atelier Lumière — site vitrine statique

Page unique de présentation d'un atelier de bougies artisanales à Lyon,
disponible en français (`/`) et en anglais (`/en/`).

- **Stack** : Astro (build Vite) + Tailwind CSS v4, HTML5 / CSS3.
- **Sortie** : fichiers statiques uniquement, aucun runtime serveur.
- **JavaScript** : aucun script applicatif n'est produit ; la page est
  entièrement lisible sans JS.

## Commandes

| Commande        | Effet                                                 |
| --------------- | ----------------------------------------------------- |
| `npm install`   | installe les dépendances                              |
| `npm run dev`   | serveur de développement sur `http://localhost:4321`  |
| `npm run build` | génère le site statique dans `dist/`                  |
| `npm run preview` | prévisualise le contenu de `dist/`                  |
| `npm run check` | vérification de types Astro / TypeScript              |
| `npm run images` | régénère les visuels de remplacement                 |

## Arborescence

```
src/
  assets/images/     visuels sources (optimisés au build par astro:assets)
  components/        Hero, Artisan, Formats, Contact, Header, Footer, LanguageSwitcher
  data/site.ts       marque, e-mail, adresse postale
  data/content.ts    contenu éditorial FR + EN (emplacements de texte)
  layouts/           gabarit HTML, métadonnées SEO / Open Graph / hreflang
  pages/index.astro     version française  (/)
  pages/en/index.astro  version anglaise   (/en/)
  styles/global.css  jetons de design et styles de base
public/              favicon, icône iOS, images Open Graph, robots.txt
scripts/             génération des visuels de remplacement
```

Voir `DESIGN.md` pour la direction visuelle et `HANDOVER.md` pour la
livraison, le remplacement des textes et des photos, et les résultats des
contrôles d'accessibilité et de performance.
