# The brand

**One mark, one name.** The Cube (an isometric box, a B on each visible side, an amber lid) is the only icon, and
**BothyBox** is the name of the organisation, the product and the website. `bothy` is only an identifier: the
command, the repository and the container names.

## The words

Three lines, each with one job. They are set in `animations.mjs`; do not write a new one beside them.

| Line | Job |
|---|---|
| **One box. Nothing hidden.** | The tagline: banners, preview cards, the website's front page |
| **Home for everything you run.** | The description: repository and page descriptions, manifests |
| **The list writes itself.** | The proof: wherever discovery is shown |

## Files

| Use | File |
|---|---|
| Browser tab, small sizes | `logo/cube-favicon.svg` |
| Square avatar, app icon | `logo/cube-square.svg`, `png/avatar-1024.png`, `png/icon-512.png` |
| BothyBox lockup on a dark page | `logo/bothybox-on-dark.svg` |
| BothyBox lockup on a light page | `logo/bothybox-on-light.svg` |
| Link preview card (1280×640) | `png/social-preview-1280x640.png` |
| Animated README header, divider, feature strip, repository cards | `../profile/assets/*.svg` |

| Colour | Hex | Where |
|---|---|---|
| Ink | `#09090c` | Backgrounds, the Bs |
| Paper | `#f3f2ee` | The lit face, text on ink |
| Amber | `#ffd58a` | The lid, and focus on the website. Not a general accent colour |

Rules: use the files as they are; keep half a cap height of clear space around a lockup; do not draw a lockup
narrower than 96 px; on a light background the cube sits on its ink tile.

**The source of the geometry** is `src/brand/cube.ts` in [BothyBox/website](https://github.com/BothyBox/website);
the animations are in `animations.mjs` here. Every generated file, in all three repositories, comes from one
command. Do not edit the generated files by hand:

```sh
node brand/generate.mjs ../website ../bothy && uv run brand/rasterise.py
```

The animations are self-contained SVG with CSS keyframes only (GitHub runs no script in an image), their resting
state is the finished picture, and `prefers-reduced-motion` stops them.

**Who may use the mark.** The BothyBox name and the Cube are not licensed for reuse: use them only to refer to
BothyBox itself (a link, a review, an article). See [LICENSE](../LICENSE).
