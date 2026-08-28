/**
 * Single source of truth for the brand + contact details that are shared by
 * both language versions. Replace the placeholder values below at handover.
 */
export const site = {
	/** Brand name — rendered in the hero, the header and the document title. */
	name: 'Atelier Lumière',
	/** Absolute production origin, also declared in `astro.config.mjs`. */
	url: 'https://atelier-lumiere-lyon.fr',
	/** Contact e-mail used by the `mailto:` link in the contact block. */
	email: 'bonjour@atelier-lumiere-lyon.fr',
	/** Postal address of the workshop, rendered line by line. */
	address: {
		street: '12 rue des Capucins',
		postalCode: '69001',
		city: 'Lyon',
		country: 'France'
	},
	/** Year used in the footer notice. */
	year: 2026
} as const;

export const addressLines = [
	site.name,
	site.address.street,
	`${site.address.postalCode} ${site.address.city}`,
	site.address.country
];

/** One-line address, used for `aria-label`s and structured data. */
export const addressInline = [
	site.address.street,
	`${site.address.postalCode} ${site.address.city}`,
	site.address.country
].join(', ');
