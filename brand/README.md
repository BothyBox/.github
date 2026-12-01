# The brand

**One mark, two names.** The Cube (an isometric box, a B on each visible side, an amber lid) is the only icon.
**BothyBox** is the organisation and the website. **Bothy** is the product, written with its own wordmark.

| Use | File |
|---|---|
| Browser tab, small sizes | `logo/cube-favicon.svg` |
| Square avatar, app icon | `logo/cube-square.svg`, `png/avatar-1024.png`, `png/icon-512.png` |
| BothyBox lockup on a dark page | `logo/bothybox-on-dark.svg` |
| BothyBox lockup on a light page | `logo/bothybox-on-light.svg` |
| Bothy product wordmark | `logo/bothy-wordmark-on-dark.svg`, `logo/bothy-wordmark-on-light.svg` |
| Link preview card (1280×640) | `png/social-preview-1280x640.png` |

| Colour | Hex | Where |
|---|---|---|
| Ink | `#09090c` | Backgrounds, the Bs |
| Paper | `#f3f2ee` | The lit face, text on ink |
| Amber | `#ffd58a` | The lid, and focus on the website. Not a general accent colour |

Rules: use the files as they are; keep half a cap height of clear space around a lockup; do not draw a lockup
narrower than 96 px; on a light background the cube sits on its ink tile.

**The source of the geometry** is `src/brand/cube.ts` in [BothyBox/website](https://github.com/BothyBox/website).
Do not edit the generated files by hand:

```sh
node brand/generate.mjs ../website && uv run brand/rasterise.py
```
