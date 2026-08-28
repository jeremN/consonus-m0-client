# Direction visuelle — Atelier Lumière

Direction arrêtée pour la page : **chaleureuse et minimale**. Un seul accent
coloré, beaucoup de blanc tournant, une typographie sérif pour les titres.
Les valeurs ci-dessous sont la source de vérité ; elles sont déclarées une
seule fois dans `src/styles/global.css` (bloc `@theme` de Tailwind v4).

## Palette

| Jeton          | Valeur    | Usage                                        | Contraste sur `cream` / `wax` |
| -------------- | --------- | -------------------------------------------- | ----------------------------- |
| `cream`        | `#fbf6ef` | fond de page, sections claires                | —                             |
| `wax`          | `#f4ead9` | bandeau de section alterné, cartes            | —                             |
| `sand`         | `#e3d5c0` | filets, bordures de cartes                    | décor uniquement              |
| `clay`         | `#7a5c44` | texte secondaire, légendes                    | 5,67 / 5,12                   |
| `ember`        | `#a4441f` | accent, sur-titres, prix                      | 5,70 / 5,14                   |
| `ember-deep`   | `#7d3316` | survol des liens et boutons                   | 8,29 / 7,47                   |
| `ink`          | `#2a1f18` | titres et texte courant                       | 14,94 / 13,47                 |

Tous les couples texte/fond utilisés dans la page dépassent 4,5:1 (WCAG AA).

## Typographie

- **Titres** : pile sérif système — `ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`.
- **Texte** : pile sans-serif système — `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, …`.
- **Aucune police web n'est chargée.** C'est un choix de performance : zéro
  requête bloquante, zéro décalage de mise en page au chargement. La marche à
  suivre pour installer une police auto-hébergée figure dans `HANDOVER.md`.
- Échelle : titre 1 `2.25rem → 3.75rem`, titre 2 `1.875rem → 2.25rem`,
  titre 3 `1.5rem`, texte `1rem` (`1.125rem` en tête de page).
- Interlignage 1,7 pour le texte, 1,15 pour les titres. Largeur de lecture
  limitée à `65ch` (`max-w-prose`).

## Espacement et grille

- Base 4 px (échelle Tailwind par défaut).
- Conteneur `.shell` : largeur maximale `72rem`, gouttières `1.25rem`
  (mobile) puis `2rem` (≥ 48rem).
- Rythme vertical des sections : `3.5rem` (mobile) → `5rem` (≥ 40rem) →
  `7rem` (≥ 64rem).
- Rayons : `1rem` sur les cartes et les médias, pilules pour les boutons.
- Points de rupture utilisés : `sm` 40rem, `lg` 64rem. Le passage en
  plusieurs colonnes n'a lieu qu'à partir de `lg`, pour garder une lecture
  confortable sur tablette.
