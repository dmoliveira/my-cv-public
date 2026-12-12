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
- The portrait is the tracked real headshot derivative. Regenerate its high-density WebP with `cwebp -q 88 -resize 720 720 assets/photos/dmz-2.png -o assets/photos/dmz-2-720.webp`.

Reproducible export from the repository root:

1. Serve the repository on `http://127.0.0.1:4174`.
2. Open `/artifacts/design/cv-social-card-1200x630.svg` in headless Chrome with a 1200×630 viewport.
3. Wait for `document.fonts.ready` and capture an exact 1200×630 PNG screenshot.
4. Convert it with `sips -s format jpeg -s formatOptions 88` to the published path.

The production JPEG must be RGB, exactly 1200×630, and no larger than 400,000 bytes.

## Portrait icon derivatives

- Source: `../../assets/photos/dmz-2.png` (square, 1024×1024)
- Browser favicon: `../../assets/icons/diego-64.png`
- Apple touch icon: `../../assets/icons/diego-180.png`

Reproducible exports from the repository root on macOS:

```sh
mkdir -p assets/icons
sips -z 64 64 assets/photos/dmz-2.png --out assets/icons/diego-64.png
sips -z 180 180 assets/photos/dmz-2.png --out assets/icons/diego-180.png
sips -g format -g pixelWidth -g pixelHeight assets/icons/diego-64.png assets/icons/diego-180.png
```

Both outputs must remain square RGB PNGs at their named dimensions. They are deterministic derivatives of the tracked real portrait, not generated likenesses.
