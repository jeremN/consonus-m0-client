// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static one-page marketing site — no server runtime is required to host `dist/`.
// `site` is used for canonical URLs, hreflang alternates and Open Graph absolute URLs.
export default defineConfig({
	site: 'https://atelier-lumiere-lyon.fr',
	output: 'static',
	integrations: [
		sitemap({
			// Emits `<xhtml:link rel="alternate" hreflang="…">` for both versions.
			i18n: {
				defaultLocale: 'fr',
				locales: { fr: 'fr-FR', en: 'en' }
			}
		})
	],
	trailingSlash: 'always',
	build: {
		format: 'directory',
		inlineStylesheet: 'auto'
	},
	compressHTML: true,
	vite: {
		plugins: [tailwindcss()]
	}
});
