# Production design sources

## CV downloads

The three PDFs in `cv/pdf/` are exports of the HTML print layouts. Regenerate the matching download after a content or print CSS change. Serve the repository locally and open the page in Chrome. Choose **CV formats → Print CV → Save as PDF**, A4, 100% scale, default margins, headers and footers off. `cv/print.css` sets the margins and page breaks.

| Source | Output under `cv/pdf/` | Pages |
|---|---|---|
| `cv/human/` | `Diego-Marinho-de-Oliveira-CV.pdf` | 2 |
| `cv/human/detailed/` | `Diego-Marinho-de-Oliveira-Detailed-CV.pdf` | 3 |
| `cv/ats/` | `Diego-Marinho-de-Oliveira-ATS-CV.pdf` | 2 |

For headless Chrome, the equivalent Playwright `page.pdf` options are `format: "A4"`, `preferCSSPageSize: true`, `displayHeaderFooter: false` and `tagged: true`. Check the page count with `pdfinfo`, the contact and publication links with `pdfinfo -url`, and the ATS reading order with `pdftotext`.

## Recruiter CV social card

- Source: `cv-social-card-1200x630.svg`
- Published export: `../../assets/social/diego-cv-1200x630.jpg`
- Critical text and portrait stay inside a 64 px safe zone.
- The site and card use local Latin variable fonts [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Newsreader](https://fonts.google.com/specimen/Newsreader). Their SIL Open Font Licences are in `assets/fonts/`.
- The card combines the original headshot, the DM mark and the large optical-glass illustration. Regenerate the website’s high-density portrait with `cwebp -q 88 -resize 720 720 assets/photos/dmz-2.png -o assets/photos/dmz-2-720.webp`.

Reproducible export from the repository root:

1. Serve the repository on `http://127.0.0.1:4174`.
2. Open `/artifacts/design/cv-social-card-1200x630.svg` in headless Chrome with a 1200×630 viewport and `deviceScaleFactor: 2`.
3. Wait for `document.fonts.ready` and capture the 2400×1260 PNG screenshot as `social.png`.
4. Run `sips -z 630 1200 -s format jpeg -s formatOptions 92 social.png --out assets/social/diego-cv-1200x630.jpg`.

The production JPEG must be RGB, exactly 1200×630, and no larger than 400,000 bytes.

## Website artwork

The WebP illustrations and project icons were generated with `codex-image` using the Codex provider, then cropped, colour-graded and compressed. All labels, charts and controls are HTML or SVG. Keep the illustrations out of the print layouts.

The shared palette lives in `cv/site.css`. Use `--ink` for headings, `--accent` for links, `--prism` for blue-to-violet type and buttons, and the brighter `--spectrum` for decorative rules. Use `--ice` and `--lilac` on `--night` surfaces. Keep the headshot and employer marks in their original colours. The print layouts use solid ink and blue accents.

- `assets/illustrations/atlas.webp` and `atlas-small.webp`: 1344×896 and 720×480 versions of the same optical-glass artwork. The portrait and text are separate layers. Align the two light paths in `.atlas-signal` to the 720×480 version when changing the crop.
- `melbourne.webp` and `neighbourhood.webp`: 960×320 panoramas, aligned to the top and bottom of the walkthrough canvas respectively.
- `solar-home.webp` and `timber-interior.webp`: 960×620 scenes. Their SVG overlays use a 480×310 viewBox. Check all four labels and their leader lines after any crop change.
- `model-layers.webp`: 660×440 illustration for the GDG talk. Keep the focal point centred for the narrow layout.
- `assets/icons/ml-projects.webp`: 384×384 sheet with four 192×192 tiles, ordered left to right, then top to bottom: tracing, inference, embeddings and ranking.
- `assets/icons/toolkit.webp`: 576×384 sheet with six 192×192 tiles: team, generative AI, inference, search, research and infrastructure.
- `orbit.webp`: 1248×832 sky with the brightest detail near the edges. The globe, orbits, geographic points and labels are rendered separately.

## Screen motion

Edit `cv/motion.css` to tune the shared timing: `--quick` (180 ms) for hover feedback, `--settle` (340 ms) for panels, `--arrive` (560 ms) for entrances and `--beat` (65 ms) between related items. Use `--ease-out` for settling, `--ease-travel` for movement along a route and `--spring` for small icon and pointer responses. Keep the timing of individual diagrams next to the graphic in the component stylesheet.

- Add `data-reveal` to a heading or short block for a single entrance. Set `--order: 1` on a sibling to delay it by one beat. Start with fully visible HTML, keep text selectable and animate opacity or position without changing line breaks.
- Add `data-glow` to a card for a local light that follows the mouse and centres on keyboard focus. It uses the card’s `::after` and accepts a translucent `--glow` colour. Keep an independent focus outline.
- `assets/icons/pointer.svg` and `spark.svg` are hand-drawn SVGs. The browser positions the 24×26 pointer at hotspot `(3, 3)`. The spark draws a single curved trail up to 54 px long, then stops requesting frames when it settles. The click ripple and trail ignore hit testing. Keep both icons and `cv/motion.{css,js}` in the offline package.
- The hero’s light paths and miniature globe run only while the hero is in view. The full globe’s polar lights, ocean and particle rings share its clock. Check that pausing the globe freezes the whole scene.
- Load `motion.js` before the component scripts. Read `window.cvMotion.enabled` and listen for `change`. Use `html[data-motion]` for screen effects so that CSS and JavaScript respect the same choice. The globe uses `cvMotion.globe` and `globechange` for its independent control.
- Motion starts automatically unless the reader prefers reduced motion. **CV formats → Page animations** overrides that default for this site; **Animate globe** can override just the globe. A page-wide choice resets the globe to match. The browser stores overrides under `diego-cv-motion` and `diego-cv-globe`. The [animated preview](https://dmoliveira.github.io/my-cv-public/cv/human/?motion=on#capabilities) opts in once and removes the parameter so a subsequent pause survives reload.

Check a fresh visit, a direct project link and scrolling back up: text should enter once, and plots should replay on demand. Check the 100→114 reveal, the separate 5–10× range and 12× peak, and the same job highlighted at both ends of a ranking curve. Hover directly over a curve: the highlight should travel without flickering or losing the pointer. Try Tab, touch, a drag on the globe, a mid-animation opt-out and a reload. Verify that print, offline and no-script readers can still see the results.

## Globe geography

The globe uses two 2048×1024 equirectangular textures. `assets/diagrams/land.png` masks the continents. In `assets/diagrams/relief.webp`, grey values encode land and ocean relief around a midpoint of 128; inverse alpha carries the lights of populated places. Preserve the alpha channel and the common extent (180° W to 180° E, north at the top). See the [geographic sources and offline instructions](../../docs/cv-evidence-sources.md#visual-policy-decision).

Check the `#seek-markets` view with animation off: Australia should point to Melbourne, New Zealand to Auckland and Hong Kong to the south China coast. Verify the same alignment in the expanded view and with WebGL disabled.

## Browser and home screen icons

`assets/icons/dm.svg` adapts the navigation monogram for small sizes. Render it at 64×64 on transparency for `diego-64.png`. For `diego-180.png`, use a square background without rounded corners and wrap the two letter paths in `<g transform="translate(4 4) scale(.875)">` before rasterising at 180×180. The device applies its own icon mask.
