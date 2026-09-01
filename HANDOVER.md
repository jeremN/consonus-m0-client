# Note de livraison — Atelier Lumière

## 1. Ce qui est livré

Une page unique, statique, en deux langues :

| Version   | URL     | Fichier généré        |
| --------- | ------- | --------------------- |
| Français  | `/`     | `dist/index.html`     |
| English   | `/en/`  | `dist/en/index.html`  |

Sections, dans l'ordre : **hero → artisane → formats d'atelier (3) →
contact**, plus un en-tête et un pied de page contenant le sélecteur de
langue.

## 2. Produire et empaqueter le build

```sh
npm install
npm run build          # écrit dist/
cd dist && zip -r ../atelier-lumiere-site.zip .
```

`dist/` ne contient que des fichiers statiques (HTML, CSS, images, XML,
SVG) : **aucun runtime serveur n'est nécessaire**. Le dossier se dépose tel
quel sur n'importe quel hébergeur de fichiers ou CDN. Deux points de
configuration côté hôte :

- servir `index.html` pour un chemin de dossier (`/en/` → `/en/index.html`) ;
- laisser les en-têtes de cache par défaut sur `/_astro/*` (noms de fichiers
  empreintés, immuables).

Build de référence : 33 fichiers, 392 Ko au total, dont une feuille de style
unique de 15,5 Ko et **aucun fichier JavaScript**.

## 3. Ce qu'il reste à remplacer avant mise en ligne

Tous les textes sont des **emplacements** : la structure, la longueur cible
et le ton sont figés, la rédaction et la traduction finales restent à
fournir (hors périmètre).

| À remplacer                              | Où                                                |
| ---------------------------------------- | ------------------------------------------------- |
| Nom de marque, e-mail, adresse postale   | `src/data/site.ts`                                |
| Tous les textes FR et EN                 | `src/data/content.ts` (objets `fr` et `en`)       |
| Titres, descriptions et alt Open Graph   | `metaTitle`, `metaDescription`, `ogImageAlt`      |
| Domaine de production                    | `site:` dans `astro.config.mjs` + `public/robots.txt` |
| Photographies                            | `src/assets/images/hero.jpg`, `artisan.jpg`       |
| Aperçus réseaux sociaux (1200 × 630)     | `public/og/og-fr.jpg`, `public/og/og-en.jpg`      |
| Favicon / icône iOS                      | `public/favicon.svg`, `public/apple-touch-icon.png` |

**Photographies** : la photographie originale était hors périmètre. La page
est livrée avec des compositions de remplacement générées
(`npm run images`, voir `scripts/generate-placeholders.mjs`) qui respectent
les cadrages définitifs — `hero.jpg` en 4:3 (1600 × 1200) et `artisan.jpg`
en 4:5 (1200 × 1500). Il suffit de déposer les vraies photos sous ces noms
et ces ratios : le build produit automatiquement les variantes AVIF, WebP et
JPEG, les attributs `width`/`height`, le `srcset` et le `sizes`. Pensez à
mettre à jour les textes alternatifs (`imageAlt`) dans les deux langues.

**Polices** : la page n'utilise que des piles système, pour un rendu immédiat
et sans requête réseau. Pour installer une police auto-hébergée, déposez les
fichiers `.woff2` dans `public/fonts/`, ajoutez les `@font-face`
(`font-display: swap`) dans `src/styles/global.css`, puis remplacez la valeur
de `--font-display` / `--font-sans`.

## 4. Contrôles effectués sur le build final

Vérifications menées sur `dist/` servi en local, avec Chromium 143 headless.

**Mise en page — aucun débordement horizontal** (`scrollWidth` = largeur de
la fenêtre, aucun élément dépassant du cadre) :

| Largeur | `/` (FR)      | `/en/` (EN)   |
| ------- | ------------- | ------------- |
| 360 px  | pas de débordement | pas de débordement |
| 768 px  | pas de débordement | pas de débordement |
| 1440 px | pas de débordement | pas de débordement |

**Lighthouse 13, préréglage `desktop`** :

| Page    | Performance | Accessibilité | Bonnes pratiques | SEO |
| ------- | ----------- | ------------- | ---------------- | --- |
| `/`     | 100         | 100           | 100              | 100 |
| `/en/`  | 100         | 100           | 100              | 100 |

**Accessibilité — points traités** : un seul `h1` par page et hiérarchie de
titres continue, lien d'évitement vers le contenu, repères `header` /
`main` / `footer`, `lang` correct par version, sélecteur de langue en `nav`
étiqueté avec `aria-current` sur la langue active, adresse balisée en
`<address>`, textes alternatifs descriptifs dans la langue de la page,
contrastes ≥ 4,5:1 (voir `DESIGN.md`), styles de focus visibles, et respect
de `prefers-reduced-motion`.

**Performance — leviers en place** : aucun JavaScript, aucune police web,
image du hero en `loading="eager"` + `fetchpriority="high"`, image de la
section artisane en `loading="lazy"`, `srcset` AVIF/WebP/JPEG avec
`width`/`height` explicites (pas de décalage de mise en page), CSS unique et
empreinté.

**SEO** : `title` et `meta description` propres à chaque langue, URL
canonique, `hreflang` `fr-FR` / `en` / `x-default`, Open Graph et Twitter
Card avec une image d'aperçu par langue, données structurées
`LocalBusiness`, `sitemap-index.xml` avec alternates, `robots.txt`.

À refaire après remplacement des photographies définitives : un passage
Lighthouse, les poids d'images étant le principal facteur de variation.

## 5. Hors périmètre (rappel)

Formulaire de contact et envoi d'e-mails, CMS, réservation ou paiement en
ligne, hébergement et déploiement, rédaction et traduction finales,
photographie et identité de marque originales, analytics et bandeau cookies,
pages supplémentaires, maintenance après livraison.
