/**
 * Generates the *placeholder* imagery shipped with the site.
 *
 * The brief excludes original photography, so the page is delivered with
 * neutral, warm-toned compositions that hold the exact aspect ratios of the
 * final assets. Drop real photographs in `src/assets/images/` (same file names
 * and ratios) and the build picks them up with no further change.
 *
 * Run with: `npm run images`
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const palette = {
	cream: '#fbf6ef',
	wax: '#f4ead9',
	sand: '#e3d5c0',
	clay: '#7a5c44',
	ember: '#a4441f',
	ink: '#2a1f18'
};

/** A single candle: soft halo, jar, wick and flame, drawn from primitives. */
function candle({ x, baseY, width, height, glow = 1, id }) {
	const jarTop = baseY - height;
	const wickX = x + width / 2;
	const flameH = width * 0.5;
	const haloR = width * 2.4 * glow;
	return `
	<g>
		<radialGradient id="glow-${id}" cx="50%" cy="50%" r="50%">
			<stop offset="0%" stop-color="${palette.ember}" stop-opacity="${0.2 * glow}" />
			<stop offset="55%" stop-color="${palette.ember}" stop-opacity="${0.06 * glow}" />
			<stop offset="100%" stop-color="${palette.ember}" stop-opacity="0" />
		</radialGradient>
		<circle cx="${wickX}" cy="${jarTop - flameH * 0.9}" r="${haloR}" fill="url(#glow-${id})" />
		<ellipse cx="${wickX}" cy="${baseY}" rx="${width * 0.62}" ry="${width * 0.06}"
			fill="${palette.ink}" opacity="0.08" />
		<rect x="${x}" y="${jarTop}" width="${width}" height="${height}" rx="${width * 0.12}"
			fill="${palette.sand}" />
		<rect x="${x}" y="${jarTop}" width="${width * 0.26}" height="${height}" rx="${width * 0.12}"
			fill="${palette.cream}" opacity="0.5" />
		<rect x="${x + width * 0.78}" y="${jarTop}" width="${width * 0.22}" height="${height}"
			rx="${width * 0.12}" fill="${palette.clay}" opacity="0.12" />
		<rect x="${x}" y="${jarTop + height * 0.66}" width="${width}" height="${height * 0.05}"
			fill="${palette.clay}" opacity="0.2" />
		<rect x="${wickX - width * 0.018}" y="${jarTop - flameH * 0.4}" width="${width * 0.036}"
			height="${flameH * 0.44}" fill="${palette.ink}" opacity="0.7" />
		<path d="M ${wickX} ${jarTop - flameH * 1.45}
			C ${wickX + width * 0.13} ${jarTop - flameH * 0.9},
			  ${wickX + width * 0.1} ${jarTop - flameH * 0.34},
			  ${wickX} ${jarTop - flameH * 0.34}
			C ${wickX - width * 0.1} ${jarTop - flameH * 0.34},
			  ${wickX - width * 0.13} ${jarTop - flameH * 0.9},
			  ${wickX} ${jarTop - flameH * 1.45} Z"
			fill="${palette.ember}" opacity="0.8" />
	</g>`;
}

function scene({ width, height, candles, benchRatio = 0.72, grain = true }) {
	const benchY = Math.round(height * benchRatio);
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
	<defs>
		<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="${palette.cream}" />
			<stop offset="100%" stop-color="${palette.wax}" />
		</linearGradient>
		<linearGradient id="bench" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="${palette.sand}" />
			<stop offset="100%" stop-color="${palette.clay}" stop-opacity="0.85" />
		</linearGradient>
		<radialGradient id="halo" cx="50%" cy="42%" r="60%">
			<stop offset="0%" stop-color="${palette.ember}" stop-opacity="0.16" />
			<stop offset="100%" stop-color="${palette.ember}" stop-opacity="0" />
		</radialGradient>
	</defs>
	<rect width="${width}" height="${height}" fill="url(#sky)" />
	<rect width="${width}" height="${height}" fill="url(#halo)" />
	<rect x="0" y="${benchY}" width="${width}" height="${height - benchY}" fill="url(#bench)" />
	<rect x="0" y="${benchY}" width="${width}" height="${Math.max(2, height * 0.004)}"
		fill="${palette.cream}" opacity="0.5" />
	${candles.map((c, i) => candle({ ...c, id: `${width}-${i}`, baseY: benchY })).join('\n')}
	${
		grain
			? `<rect width="${width}" height="${height}" fill="${palette.clay}" opacity="0.03" />`
			: ''
	}
</svg>`;
}

/** @type {{ file: string; width: number; height: number; svg: string; format: 'jpeg' | 'png' }[]} */
const targets = [];

const heroW = 1600;
const heroH = 1200;
targets.push({
	file: 'src/assets/images/hero.jpg',
	format: 'jpeg',
	width: heroW,
	height: heroH,
	svg: scene({
		width: heroW,
		height: heroH,
		benchRatio: 0.74,
		candles: [
			{ x: heroW * 0.2, width: heroW * 0.13, height: heroH * 0.2, glow: 1 },
			{ x: heroW * 0.42, width: heroW * 0.16, height: heroH * 0.29, glow: 1.4 },
			{ x: heroW * 0.66, width: heroW * 0.11, height: heroH * 0.15, glow: 0.8 }
		]
	})
});

const artW = 1200;
const artH = 1500;
targets.push({
	file: 'src/assets/images/artisan.jpg',
	format: 'jpeg',
	width: artW,
	height: artH,
	svg: scene({
		width: artW,
		height: artH,
		benchRatio: 0.78,
		candles: [
			{ x: artW * 0.16, width: artW * 0.18, height: artH * 0.16, glow: 0.9 },
			{ x: artW * 0.45, width: artW * 0.22, height: artH * 0.24, glow: 1.5 }
		]
	})
});

for (const locale of ['fr', 'en']) {
	const w = 1200;
	const h = 630;
	targets.push({
		file: `public/og/og-${locale}.jpg`,
		format: 'jpeg',
		width: w,
		height: h,
		svg: scene({
			width: w,
			height: h,
			benchRatio: 0.8,
			candles: [
				{ x: w * 0.24, width: w * 0.1, height: h * 0.22, glow: 1 },
				{ x: w * 0.44, width: w * 0.12, height: h * 0.34, glow: 1.5 },
				{ x: w * 0.64, width: w * 0.09, height: h * 0.18, glow: 0.8 }
			]
		})
	});
}

targets.push({
	file: 'public/apple-touch-icon.png',
	format: 'png',
	width: 180,
	height: 180,
	svg: `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
	<rect width="32" height="32" rx="7" fill="${palette.cream}" />
	<rect x="12" y="14" width="8" height="13" rx="1.6" fill="${palette.sand}" />
	<rect x="15.6" y="10.5" width="0.8" height="3.5" fill="${palette.ink}" />
	<path d="M16 4.5c3.4 3.2 4.6 5.4 4.6 7.3a4.6 4.6 0 0 1-9.2 0c0-1.9 1.2-4.1 4.6-7.3Z"
		fill="${palette.ember}" />
</svg>`
});

for (const target of targets) {
	const out = resolve(root, target.file);
	await mkdir(dirname(out), { recursive: true });
	const pipeline = sharp(Buffer.from(target.svg), { density: 144 }).resize(
		target.width,
		target.height
	);
	const buffer =
		target.format === 'jpeg'
			? await pipeline.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toBuffer()
			: await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer();
	await writeFile(out, buffer);
	console.log(`${target.file} — ${target.width}×${target.height}, ${(buffer.length / 1024).toFixed(1)} kB`);
}
