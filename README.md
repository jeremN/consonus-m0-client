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

## Site vitrine statique — Le Fournil des Terreaux

Le dossier [`site/`](./site) contient un site vitrine statique d'une page
(HTML5, CSS3, JavaScript natif — aucun back-end, aucune étape de build).
Ouvrir `site/index.html` directement, ou lancer un serveur local :

```sh
npm run preview:site   # http://localhost:4173
```

Les instructions pour remplacer les textes, les prix, les horaires et les images
se trouvent dans [`site/README.md`](./site/README.md).
