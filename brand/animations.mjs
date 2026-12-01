// The animated README images: self-contained SVG, CSS keyframes only. No script, no external file, nothing fetched.
// Every element's resting style is its finished state and the motion starts from elsewhere (`both` fill), so a viewer
// with reduced motion, or a renderer that does not animate, sees the complete picture.

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const SANS = "ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
const GREEN = '#34d399';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

/** The words, each with one job. Change them here and regenerate; no file repeats them by hand. */
export const TAGLINE = 'One box. Nothing hidden.';
export const DESCRIPTION = 'Home for everything you run.';
export const PROOF = 'The list writes itself.';

const svg = (w, h, label, style, body) =>
  `<svg ${NS} viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">` +
  `<style>${style}${STILL}</style>${body}</svg>`;

/** The cube with the light inside it, and the lid on its own element so that it can open. */
function cube(c, id) {
  const body = c.cubeBody({ fg: c.PAPER, lid: c.AMBER, id, lidClass: 'lid' });
  // The inside of the box, seen once the lid is up: dark, with a smaller warm floor, so it does not read as a second lid.
  const opening =
    `<path fill="#3b2f18" d="${c.CUBE_LID}"/><path fill="${c.AMBER}" opacity=".35" d="M32 18L44 24L32 30L20 24Z"/>`;
  return body.replace('<path class="lid"', `${opening}<path class="lid"`);
}

/** The header: the cube lands, its lid opens, two Bs climb out and the name assembles round them. */
export function banner(c) {
  const W = 1200;
  const H = 430;
  const word = 660;
  const s = word / c.LOCKUP_WIDTH;
  const x0 = (W - word) / 2;
  const y0 = 58;
  const textX = c.LOCKUP.icon + c.LOCKUP.gap;
  const { letters } = c.layoutWord();
  // Where the cube's opening is, in the lockup's own units.
  const mouthX = c.LOCKUP.icon / 2;
  const mouthY = c.LOCKUP.top + (18 * c.LOCKUP.icon) / 64;
  let rest = 0;
  const glyphs = letters
    .map((l) => {
      const path = `<path d="${l.d}"/>`;
      if (l.ch === 'B') {
        const dx = (mouthX - (textX + l.x + l.w / 2)).toFixed(1);
        const dy = (mouthY - 50).toFixed(1);
        const delay = l.x === 0 ? 1.35 : 1.6;
        return (
          `<g transform="translate(${textX + l.x} 0)"><g class="b" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s">` +
          `${path}</g></g>`
        );
      }
      const delay = (2.15 + 0.07 * rest++).toFixed(2);
      return `<g transform="translate(${textX + l.x} 0)"><g class="l" style="animation-delay:${delay}s">${path}</g></g>`;
    })
    .join('');

  const found = ['traefik', 'grafana', 'postgres', 'keycloak', 'loki', 'your-app'];
  const pw = 150;
  const gap = 16;
  const px = (W - (found.length * pw + (found.length - 1) * gap)) / 2;
  const pills = found
    .map((name, i) => {
      const d = (3.9 + 0.35 * i).toFixed(2);
      return (
        `<g transform="translate(${px + i * (pw + gap)} 358)"><g class="pill" style="animation-delay:${d}s">` +
        `<rect width="${pw}" height="38" rx="19" fill="${c.PAPER}" fill-opacity=".06" stroke="${c.PAPER}" stroke-opacity=".16"/>` +
        `<circle class="dot" style="animation-delay:${d}s" cx="22" cy="19" r="5" fill="${GREEN}"/>` +
        `<text x="38" y="24" font-family="${MONO}" font-size="15" fill="${c.PAPER}" fill-opacity=".82">${name}</text></g></g>`
      );
    })
    .join('');

  const style =
    '.cube{animation:drop .9s cubic-bezier(.2,.9,.25,1.15) .1s both}' +
    '@keyframes drop{from{opacity:0;transform:translateY(-70px)}to{opacity:1;transform:none}}' +
    '.lid{animation:open 9s cubic-bezier(.3,.7,.2,1) .9s infinite both}' +
    '@keyframes open{0%{transform:none}5%,19%{transform:translateY(-11px)}26%,100%{transform:none}}' +
    '.glow{animation:breathe 9s ease-in-out .9s infinite both}' +
    '@keyframes breathe{0%,40%,100%{opacity:.45}8%,20%{opacity:1}}' +
    '.b{transform-box:fill-box;transform-origin:center;animation:climb 1.1s cubic-bezier(.2,.75,.2,1) both}' +
    '@keyframes climb{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}' +
    '25%{opacity:1;transform:translate(var(--dx),calc(var(--dy) - 46px)) scale(.45)}100%{opacity:1;transform:none}}' +
    '.l{animation:rise .6s cubic-bezier(.2,.7,.2,1) both}' +
    '.t1{animation:rise .8s ease 2.9s both}.t2{animation:rise .8s ease 3.3s both}' +
    '@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
    '.pill{animation:rise .5s ease both}' +
    '.dot{animation:on 6s ease-in-out infinite both}' +
    '@keyframes on{0%{opacity:.15}8%,70%{opacity:1}85%,100%{opacity:.45}}';

  const body =
    `<defs><radialGradient id="glow"><stop offset="0" stop-color="${c.AMBER}" stop-opacity=".30"/>` +
    `<stop offset="1" stop-color="${c.AMBER}" stop-opacity="0"/></radialGradient></defs>` +
    `<rect width="${W}" height="${H}" rx="24" fill="${c.INK}"/>` +
    `<ellipse class="glow" cx="${(x0 + mouthX * s).toFixed(1)}" cy="${y0 + 40}" rx="210" ry="150" fill="url(#glow)"/>` +
    `<g transform="translate(${x0} ${y0}) scale(${s.toFixed(4)}) translate(0 ${-c.LOCKUP.top})">` +
    `<g class="cube"><g transform="translate(0 ${c.LOCKUP.top}) scale(${c.LOCKUP.icon / 64})">${cube(c, 'bb')}</g></g>` +
    `<g fill="${c.PAPER}" fill-rule="evenodd">${glyphs}</g></g>` +
    `<g text-anchor="middle" font-family="${SANS}" fill="${c.PAPER}">` +
    `<text class="t1" x="${W / 2}" y="262" font-size="40" font-weight="700" letter-spacing="-.5">${TAGLINE}</text>` +
    `<text class="t2" x="${W / 2}" y="306" font-size="23" fill-opacity=".7">${DESCRIPTION}</text></g>${pills}` +
    `<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="23.25" fill="none" stroke="${c.AMBER}" stroke-opacity=".28"/>`;
  return svg(W, H, `BothyBox. ${TAGLINE} ${DESCRIPTION}`, style, body);
}

/** A thin line with an amber light travelling along it. */
export function divider(c) {
  const style =
    '.s{animation:s 6s ease-in-out infinite}@keyframes s{0%,100%{transform:translateX(-380px)}50%{transform:translateX(380px)}}';
  const body =
    `<defs><linearGradient id="d" x1="0" x2="1"><stop offset="0" stop-color="${c.AMBER}" stop-opacity="0"/>` +
    `<stop offset=".5" stop-color="#e0a83a"/><stop offset="1" stop-color="${c.AMBER}" stop-opacity="0"/></linearGradient>` +
    `<radialGradient id="o"><stop offset="0" stop-color="#e0a83a"/><stop offset="1" stop-color="#e0a83a" stop-opacity="0"/></radialGradient></defs>` +
    `<rect x="60" y="9" width="1080" height="2" rx="1" fill="url(#d)" opacity=".7"/>` +
    `<g class="s"><ellipse cx="600" cy="10" rx="70" ry="7" fill="url(#o)"/><rect x="560" y="9" width="80" height="2" rx="1" fill="url(#d)"/></g>`;
  return `<svg ${NS} viewBox="0 0 1200 20" width="1200" height="20" aria-hidden="true"><style>${style}${STILL}</style>${body}</svg>`;
}

/** What the product does today (docs/guide), scrolling. */
export const FEATURES = [
  'Finds what Docker runs',
  'Start, stop, restart',
  'Your files and notes',
  'Dashboards',
  'Logs',
  'Roles and sign-in',
  'Shared database',
  'Backups',
  'Updates',
  'Themes',
  'The bothy command',
];

export function features(c) {
  let x = 0;
  const chips = FEATURES.map((name) => {
    // An estimate per letter shape at 17 px semibold, so textLength fits any system font without visible squeezing.
    const text = Math.round(
      [...name].reduce((n, ch) => n + (/[iljtfr .,]/.test(ch) ? 6.4 : /[mwMW]/.test(ch) ? 14.5 : /[A-Z]/.test(ch) ? 11.8 : 10), 0),
    );
    const w = text + 52;
    const chip =
      `<g transform="translate(${x} 12)"><rect width="${w}" height="38" rx="19" fill="${c.PAPER}" fill-opacity=".06" stroke="${c.AMBER}" stroke-opacity=".35"/>` +
      `<circle cx="20" cy="19" r="4" fill="${c.AMBER}"/>` +
      `<text x="34" y="25" textLength="${text}" lengthAdjust="spacingAndGlyphs">${esc(name)}</text></g>`;
    x += w + 14;
    return chip;
  }).join('');
  // Enough copies that the strip is never short of the 1200 px window while it moves by one set.
  const copies = Math.ceil(1200 / x) + 1;
  const strip = Array.from({ length: copies }, (_, i) => `<g transform="translate(${i * x} 0)">${chips}</g>`).join('');
  const style =
    `text{font:600 17px ${SANS};fill:${c.PAPER}}.t{animation:slide ${Math.round(x / 40)}s linear infinite}` +
    `@keyframes slide{to{transform:translateX(-${x}px)}}`;
  const body =
    `<defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff"/>` +
    `<stop offset=".92" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<mask id="m"><rect width="1200" height="62" fill="url(#f)"/></mask></defs>` +
    `<rect width="1200" height="62" rx="14" fill="${c.INK}"/><g mask="url(#m)"><g class="t">${strip}</g></g>`;
  return svg(1200, 62, FEATURES.join(', '), style, body);
}

/** A card with an outline of light running round it. */
function card(c, x, w, h, delay, kicker, name, lines) {
  const rect = `x="${x}" y="30" width="${w}" height="${h}" rx="22"`;
  return (
    `<rect ${rect} fill="${c.INK}" stroke="${c.PAPER}" stroke-opacity=".14"/>` +
    `<rect ${rect} fill="none" stroke="${c.AMBER}" stroke-width="2.5" pathLength="1" stroke-dasharray=".16 .84" class="sweep" style="animation-delay:${delay}s"/>` +
    `<circle class="dot" style="animation-delay:${delay}s" cx="${x + 50}" cy="82" r="6" fill="${c.AMBER}"/>` +
    `<text x="${x + 68}" y="89" class="k">${esc(kicker)}</text><text x="${x + 34}" y="148" class="h">${esc(name)}</text>` +
    lines.map((l, i) => `<text x="${x + 34}" y="${190 + 30 * i}" class="p">${esc(l)}</text>`).join('')
  );
}

export function repos(c) {
  const style =
    `.h{font:800 44px ${SANS};fill:${c.PAPER};letter-spacing:-1px}.k{font:600 18px ${SANS};fill:${c.AMBER};letter-spacing:1.5px}` +
    `.p{font:500 21px ${SANS};fill:#b9b8b4}.sweep{animation:sw 6s linear infinite}@keyframes sw{to{stroke-dashoffset:-1}}` +
    '.dot{animation:p 2.4s ease-in-out infinite}@keyframes p{0%,100%{opacity:.35}50%{opacity:1}}';
  const body =
    card(c, 20, 560, 270, 0, 'PRODUCT', 'bothy', ['The console and the bothy command', 'The stacks and the updater', 'One tag, one release']) +
    card(c, 620, 560, 270, 1.4, 'BOTHYBOX.COM', 'website', ['The story, install and docs', 'Built from the released product', 'Static pages on GitHub Pages']);
  return svg(1200, 330, 'Two repositories: bothy, the product; website, the site at bothybox.com', style, body);
}

/** Containers start on the left; each one appears on the console on the right, with nobody typing it in. */
export function discovery(c) {
  const rows = ['grafana', 'postgres', 'keycloak', 'your-app'];
  const T = 12;
  // Each row has its own keyframes, because they all leave together at the end of the loop.
  const keys = (cls, at) =>
    `.${cls}{animation:${cls} ${T}s ease infinite both}@keyframes ${cls}{0%,${at}%{opacity:0;transform:translateX(-14px)}` +
    `${at + 4}%,90%{opacity:1;transform:none}96%,100%{opacity:0;transform:none}}`;
  let style =
    `.m{font:500 19px ${MONO};fill:${c.PAPER}}.d{font:500 19px ${MONO};fill:#8f8e8a}.n{font:700 21px ${SANS};fill:${c.PAPER}}` +
    `.s{font:500 15px ${SANS};fill:#a9a8a4}.k{font:600 15px ${SANS};fill:${c.AMBER};letter-spacing:1.5px}` +
    `.q{font:700 30px ${SANS};fill:${c.PAPER}}` +
    '.fly{animation:fly 3s linear infinite}@keyframes fly{to{stroke-dashoffset:-40}}';
  let body =
    `<rect width="1200" height="470" rx="24" fill="${c.INK}"/>` +
    `<rect x="40" y="40" width="500" height="334" rx="16" fill="#121216" stroke="${c.PAPER}" stroke-opacity=".14"/>` +
    `<text x="68" y="76" class="k">YOUR TERMINAL</text>` +
    `<rect x="660" y="40" width="500" height="334" rx="16" fill="#121216" stroke="${c.PAPER}" stroke-opacity=".14"/>` +
    `<text x="688" y="76" class="k">BOTHYBOX</text>`;
  rows.forEach((name, i) => {
    const y = 100 + i * 66;
    const at = 6 + i * 15;
    style += keys(`cmd${i}`, at) + keys(`card${i}`, at + 7);
    body +=
      `<g class="cmd${i}"><text x="68" y="${y + 33}" class="d">$</text><text x="90" y="${y + 33}" class="m">docker compose up ${name}</text></g>` +
      `<g class="card${i}"><path class="fly" d="M548 ${y + 27}H652" stroke="${c.AMBER}" stroke-width="2" stroke-dasharray="4 6" fill="none"/>` +
      `<rect x="684" y="${y}" width="452" height="54" rx="12" fill="${c.PAPER}" fill-opacity=".05" stroke="${c.PAPER}" stroke-opacity=".14"/>` +
      `<circle cx="712" cy="${y + 27}" r="6" fill="${GREEN}"/><text x="734" y="${y + 34}" class="n">${name}</text>` +
      `<text x="1114" y="${y + 33}" class="s" text-anchor="end">running, found by asking Docker</text></g>`;
  });
  body += `<text x="600" y="430" class="q" text-anchor="middle">${PROOF}</text>`;
  return svg(1200, 470, `${PROOF} Containers started in a terminal appear on the BothyBox console by themselves.`, style, body);
}

/** The still card for link previews, 1280 x 640. */
export function social(c) {
  const lw = 760;
  const s = lw / c.LOCKUP_WIDTH;
  const body =
    `<rect width="1280" height="640" fill="${c.INK}"/>` +
    `<g transform="translate(${(1280 - lw) / 2} 150) scale(${s.toFixed(4)}) translate(0 ${-c.LOCKUP.top})">${c.lockupInner({ fg: c.PAPER, lid: c.AMBER, id: 'bb' })}</g>` +
    `<g text-anchor="middle" font-family="${SANS}" fill="${c.PAPER}">` +
    `<text x="640" y="402" font-size="52" font-weight="700">${TAGLINE}</text>` +
    `<text x="640" y="460" font-size="30" fill-opacity=".72">${DESCRIPTION}</text>` +
    `<text x="640" y="566" font-size="24" fill="${c.AMBER}">bothybox.com</text></g>`;
  return `<svg ${NS} viewBox="0 0 1280 640" width="1280" height="640" role="img" aria-label="BothyBox. ${TAGLINE} ${DESCRIPTION}">${body}</svg>`;
}
