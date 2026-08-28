/**
 * Editorial content for the two language versions of the page.
 *
 * Every string below is a PLACEHOLDER COPY SLOT: the structure, length budget
 * and tone are fixed, the final marketing wording and its translation are
 * supplied by the client (see HANDOVER.md → "Replacing the copy").
 */

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'fr';

/** Root-relative path of each language version. */
export const localePath: Record<Locale, string> = {
	fr: '/',
	en: '/en/'
};

/** `hreflang` / `lang` attribute value of each language version. */
export const localeTag: Record<Locale, string> = {
	fr: 'fr-FR',
	en: 'en'
};

export interface Format {
	/** Short marketing name of the workshop format. */
	name: string;
	/** Duration and group size, shown under the name. */
	meta: string;
	/** Two-sentence description — keep under ~220 characters. */
	description: string;
	/** Formatted price, currency symbol included. */
	price: string;
	/** Unit the price applies to, e.g. "per person". */
	priceUnit: string;
}

export interface Content {
	/** Title tag, ~60 characters. */
	metaTitle: string;
	/** Meta description, ~155 characters. */
	metaDescription: string;
	/** Alt text of the Open Graph preview image. */
	ogImageAlt: string;
	skipToContent: string;
	languageSwitcher: {
		/** Accessible label of the switcher group. */
		label: string;
		/** Label of the link pointing to the *other* language. */
		otherLanguage: string;
		/** `title`/`hreflang` friendly name of the other language. */
		otherLanguageName: string;
	};
	hero: {
		eyebrow: string;
		title: string;
		tagline: string;
		intro: string;
		primaryCta: string;
		secondaryCta: string;
		imageAlt: string;
	};
	artisan: {
		eyebrow: string;
		title: string;
		paragraphs: string[];
		signature: string;
		role: string;
		imageAlt: string;
	};
	formats: {
		eyebrow: string;
		title: string;
		intro: string;
		items: [Format, Format, Format];
		note: string;
	};
	contact: {
		eyebrow: string;
		title: string;
		intro: string;
		emailLabel: string;
		emailCta: string;
		addressLabel: string;
		hoursLabel: string;
		hours: string[];
	};
	footer: {
		rights: string;
		credit: string;
	};
}

const fr: Content = {
	metaTitle: 'Atelier Lumière — Ateliers de bougies artisanales à Lyon',
	metaDescription:
		'Atelier Lumière crée des bougies artisanales à Lyon et propose trois formats d’ateliers de fabrication, de la découverte en deux heures à la création de votre parfum signature.',
	ogImageAlt:
		'Bougies de cire naturelle coulées à la main sur un établi en bois de l’Atelier Lumière.',
	skipToContent: 'Aller au contenu principal',
	languageSwitcher: {
		label: 'Choix de la langue',
		otherLanguage: 'EN',
		otherLanguageName: 'English'
	},
	hero: {
		eyebrow: 'Atelier de fabrication — Lyon 1ᵉʳ',
		title: 'Atelier Lumière',
		tagline: 'Bougies coulées à la main, aux Pentes de la Croix-Rousse.',
		intro:
			'Un petit atelier où l’on apprend à couler sa propre bougie : cire de colza, mèches en coton et parfums composés à Grasse. Trois formats, six places maximum, et le temps de bien faire.',
		primaryCta: 'Découvrir les formats',
		secondaryCta: 'Nous écrire',
		imageAlt:
			'Bougies de cire naturelle en cours de refroidissement dans leurs pots de verre, sur l’établi en bois de l’atelier.'
	},
	artisan: {
		eyebrow: 'L’artisane',
		title: 'Une pratique lente, apprise à l’établi',
		paragraphs: [
			'Après dix ans passés dans la parfumerie, Camille a installé son établi dans une ancienne échoppe des Pentes. Elle y coule des bougies en petites séries et transmet, deux fois par semaine, les gestes qu’elle a mis des années à affiner.',
			'Tout part de matières simples : une cire de colza cultivée en France, des mèches de coton non traité, et des parfums composés à Grasse sans colorant ajouté. Chaque bougie est coulée, mèchée et étiquetée à la main, à l’atelier.',
			'Les ateliers se tiennent autour d’une seule grande table. Six personnes au maximum, pour que chacune reparte avec ses bougies, ses notes et de quoi recommencer chez elle.'
		],
		signature: 'Camille Roux',
		role: 'Fondatrice et cirière',
		imageAlt:
			'Camille Roux verse de la cire fondue dans un pot de verre, à l’établi de son atelier lyonnais.'
	},
	formats: {
		eyebrow: 'Les ateliers',
		title: 'Trois formats, une même table',
		intro:
			'Chaque atelier se termine avec vos bougies emballées et une fiche de fabrication à emporter. Matériel, cire et parfums compris.',
		items: [
			{
				name: 'Découverte',
				meta: '2 heures · 6 personnes max.',
				description:
					'La première rencontre avec la cire : choix du parfum dans une sélection de huit accords, coulée et mèchage. Vous repartez avec deux bougies de 180 g.',
				price: '45 €',
				priceUnit: 'par personne'
			},
			{
				name: 'Duo',
				meta: '3 heures · 2 personnes',
				description:
					'Le même établi, à deux, avec une palette élargie de seize parfums et un temps d’échange sur les accords. Quatre bougies au total, plus une boîte cadeau.',
				price: '120 €',
				priceUnit: 'pour deux'
			},
			{
				name: 'Signature',
				meta: '4 heures · 4 personnes max.',
				description:
					'La composition de votre propre accord parfumé, du pesage à l’étiquette. Vous repartez avec trois bougies et la formule de votre parfum, reproductible chez vous.',
				price: '180 €',
				priceUnit: 'par personne'
			}
		],
		note: 'Ateliers en français ou en anglais, à partir de 16 ans. Les dates sont communiquées par e-mail.'
	},
	contact: {
		eyebrow: 'Contact',
		title: 'Écrivez-nous',
		intro:
			'Pour réserver une place, offrir un atelier ou organiser une séance privée, un e-mail suffit. Nous répondons sous deux jours ouvrés.',
		emailLabel: 'E-mail',
		emailCta: 'Envoyer un e-mail',
		addressLabel: 'Adresse',
		hoursLabel: 'Ateliers',
		hours: ['Mercredi — 14 h à 20 h', 'Samedi — 10 h à 18 h']
	},
	footer: {
		rights: 'Tous droits réservés.',
		credit: 'Site statique — textes et photographies à remplacer avant mise en ligne.'
	}
};

const en: Content = {
	metaTitle: 'Atelier Lumière — Hand-poured candle workshops in Lyon',
	metaDescription:
		'Atelier Lumière makes hand-poured candles in Lyon and runs three workshop formats, from a two-hour introduction to composing your own signature fragrance.',
	ogImageAlt: 'Hand-poured natural wax candles resting on the wooden bench at Atelier Lumière.',
	skipToContent: 'Skip to main content',
	languageSwitcher: {
		label: 'Language selection',
		otherLanguage: 'FR',
		otherLanguageName: 'Français'
	},
	hero: {
		eyebrow: 'Candle workshop — Lyon 1st',
		title: 'Atelier Lumière',
		tagline: 'Hand-poured candles, on the slopes of the Croix-Rousse.',
		intro:
			'A small workshop where you pour your own candle: rapeseed wax, cotton wicks and fragrances composed in Grasse. Three formats, six seats at most, and the time to do it properly.',
		primaryCta: 'See the formats',
		secondaryCta: 'Write to us',
		imageAlt:
			'Natural wax candles cooling in their glass jars on the wooden bench of the workshop.'
	},
	artisan: {
		eyebrow: 'The maker',
		title: 'A slow craft, learned at the bench',
		paragraphs: [
			'After ten years in the fragrance industry, Camille set up her bench in a former shopfront on the Croix-Rousse slopes. She pours candles in small batches and, twice a week, passes on the gestures she spent years refining.',
			'It all starts with plain materials: rapeseed wax grown in France, untreated cotton wicks, and fragrances composed in Grasse with no added colouring. Every candle is poured, wicked and labelled by hand, in the workshop.',
			'Workshops are held around a single large table. Six people at most, so that everyone leaves with their candles, their notes, and enough to start again at home.'
		],
		signature: 'Camille Roux',
		role: 'Founder and chandler',
		imageAlt: 'Camille Roux pours melted wax into a glass jar at the bench of her Lyon workshop.'
	},
	formats: {
		eyebrow: 'The workshops',
		title: 'Three formats, one table',
		intro:
			'Every workshop ends with your candles wrapped and a making sheet to take home. Materials, wax and fragrances included.',
		items: [
			{
				name: 'Discovery',
				meta: '2 hours · 6 people max.',
				description:
					'A first encounter with wax: pick a fragrance from a selection of eight accords, then pour and wick. You leave with two 180 g candles.',
				price: '€45',
				priceUnit: 'per person'
			},
			{
				name: 'Duo',
				meta: '3 hours · 2 people',
				description:
					'The same bench, for two, with a wider palette of sixteen fragrances and time to talk through the accords. Four candles in total, plus a gift box.',
				price: '€120',
				priceUnit: 'for two'
			},
			{
				name: 'Signature',
				meta: '4 hours · 4 people max.',
				description:
					'Compose your own fragrance accord, from weighing to labelling. You leave with three candles and your formula, ready to reproduce at home.',
				price: '€180',
				priceUnit: 'per person'
			}
		],
		note: 'Workshops run in French or English, from age 16. Dates are shared by e-mail.'
	},
	contact: {
		eyebrow: 'Contact',
		title: 'Write to us',
		intro:
			'To book a seat, gift a workshop or arrange a private session, an e-mail is all it takes. We reply within two working days.',
		emailLabel: 'E-mail',
		emailCta: 'Send an e-mail',
		addressLabel: 'Address',
		hoursLabel: 'Workshops',
		hours: ['Wednesday — 2 pm to 8 pm', 'Saturday — 10 am to 6 pm']
	},
	footer: {
		rights: 'All rights reserved.',
		credit: 'Static site — copy and photography to be replaced before going live.'
	}
};

export const content: Record<Locale, Content> = { fr, en };

/** Anchor ids are shared across languages so the nav/CTAs stay identical. */
export const sectionIds = {
	hero: 'hero',
	artisan: 'artisan',
	formats: 'formats',
	contact: 'contact'
} as const;
