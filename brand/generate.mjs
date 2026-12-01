#!/usr/bin/env node
// Writes every logo file in this repo from the one source of the mark: src/brand/cube.ts in BothyBox/website.
//   node brand/generate.mjs <path to a website checkout>     (Node 24+, then: uv run brand/rasterise.py)
import { writeFileSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const site = resolve(process.argv[2] ?? '../website');
const c = await import(pathToFileURL(resolve(site, 'src/brand/cube.ts')));
const here = dirname(fileURLToPath(import.meta.url));
const out = (p, s) => writeFileSync(resolve(here, '..', p), s.endsWith('\n') ? s : s + '\n');

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const { INK, PAPER, AMBER, LOCKUP, LOCKUP_WIDTH, LOCKUP_VIEWBOX } = c;
const word = (fg) =>
  `<g transform="translate(${LOCKUP.icon + LOCKUP.gap} 0)" fill="${fg}" fill-rule="evenodd">${c.wordmarkPaths()}</g>`;

// width/height so that viewers and rasterisers scale the whole drawing instead of cropping a 64 px one.
const sized = (s) => s.replace('viewBox="0 0 64 64"', 'viewBox="0 0 64 64" width="1024" height="1024"');
out('brand/logo/cube-favicon.svg', sized(c.iconSVG('favicon')));
out('brand/logo/cube-square.svg', sized(c.iconSVG('full')));
out('brand/logo/bothybox-on-dark.svg',
  `<svg ${NS} viewBox="${LOCKUP_VIEWBOX}">${c.lockupInner({ fg: PAPER, lid: AMBER, id: 'bb' })}</svg>`);
// On a light page the cube's paper faces would vanish, so it sits on its ink tile.
const tile = c.iconSVG('favicon').replace(/<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<style>.*?<\/style>/, '');
out('brand/logo/bothybox-on-light.svg',
  `<svg ${NS} viewBox="${LOCKUP_VIEWBOX}"><g transform="translate(0 ${LOCKUP.top}) scale(${LOCKUP.icon / 64})">${tile}</g>${word(INK)}</svg>`);

const w = 1280, h = 360, lw = 760, scale = lw / LOCKUP_WIDTH;
const banner = (width, height, y, line) =>
  `<svg ${NS} viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="BothyBox: ${line}">` +
  `<rect width="${width}" height="${height}" rx="24" fill="${INK}"/>` +
  `<g transform="translate(${(width - lw) / 2} ${y}) scale(${scale.toFixed(4)}) translate(0 ${-LOCKUP.top})">${c.lockupInner({ fg: PAPER, lid: AMBER, id: 'bb' })}</g>` +
  `<text x="${width / 2}" y="${y + LOCKUP.height * scale + 70}" text-anchor="middle" fill="${PAPER}" fill-opacity=".78" font-family="ui-sans-serif,system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif" font-size="30">${line}</text></svg>`;
const LINE = 'A small console for the machine you run things on';
out('profile/assets/banner.svg', banner(w, h, 84, LINE));
out('brand/logo/social-preview.svg', banner(1280, 640, 204, LINE).replace('rx="24"', 'rx="0"'));
