# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.17.0 create --template minimal --types ts --install npm consonus-m0-toy
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Site statique « Café des Trois Moulins »

Le dossier `site/` contient une page unique, écrite à la main, sans JavaScript ni
aucune ressource externe (pas d'image, pas d'icône, pas de police distante) :

- `site/index.html` — document HTML5 sémantique (hero, horaires, boissons, contact) ;
- `site/styles.css` — feuille de style unique, palette chaude et variables CSS,
  mise en page « mobile first » avec points de rupture à 40rem et 64rem.

Il suffit d'ouvrir `site/index.html` directement dans un navigateur : aucun
serveur ni étape de build n'est nécessaire.
