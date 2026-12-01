#!/usr/bin/env node
// Writes every brand file in all three repositories from the one source of the mark: src/brand/cube.ts in
// BothyBox/website (the words are in animations.mjs). Node 24+, then: uv run brand/rasterise.py
//   node brand/generate.mjs <website checkout> [<product checkout>]
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import * as art from './animations.mjs';

const site = resolve(process.argv[2] ?? '../website');
const c = await import(pathToFileURL(resolve(site, 'src/brand/cube.ts')));
const here = dirname(fileURLToPath(import.meta.url));
const product = process.argv[3] ? resolve(process.argv[3]) : null;
const into = (root) => (p, s) => {
  const file = resolve(root, p);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, s.endsWith('\n') ? s : s + '\n');
};
const out = into(resolve(here, '..'));

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const { INK, PAPER, AMBER, LOCKUP, LOCKUP_VIEWBOX } = c;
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
const onLight = `<svg ${NS} viewBox="${LOCKUP_VIEWBOX}"><g transform="translate(0 ${LOCKUP.top}) scale(${LOCKUP.icon / 64})">${tile}</g>${word(INK)}</svg>`;
out('brand/logo/bothybox-on-light.svg', onLight);

// The animated README images.
out('brand/logo/social-preview.svg', art.social(c));
for (const name of ['banner', 'divider', 'features', 'repos']) out(`profile/assets/${name}.svg`, art[name](c));

const web = into(site);
for (const name of ['banner', 'divider']) web(`.github/assets/${name}.svg`, art[name](c));

if (product) {
  const app = into(product);
  for (const name of ['banner', 'divider', 'features', 'discovery']) app(`docs/assets/brand/${name}.svg`, art[name](c));
  app('docs/brand/cube.svg', sized(c.iconSVG('favicon')).replace('width="1024" height="1024"', 'width="96" height="96"'));
  app('docs/brand/logo-dark.svg', `<svg ${NS} viewBox="${LOCKUP_VIEWBOX}">${c.lockupInner({ fg: PAPER, lid: AMBER, id: 'bb' })}</svg>`);
  app('docs/brand/logo-light.svg', onLight);
  // The console's wordmark: the letters alone, in the colour of whatever it sits on.
  const { width } = c.layoutWord();
  app('apps/bothy-web/web/public/wordmark.svg',
    `<svg ${NS} viewBox="0 0 ${width} 126" width="${width}" height="126" fill="currentColor" fill-rule="evenodd">${c.wordmarkPaths()}</svg>`);
}
