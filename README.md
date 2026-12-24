# WARM project page

Static project page for **Learning Which Experiences to Reuse in World Action Models**.

## Preview locally

From this directory, run a static server.

```powershell
python -m http.server 4173
```

Open `http://127.0.0.1:4173/` in a browser. The site has no build step and uses only local fonts, images, and videos.

## Source of truth

Numerical claims and static paper figures follow Inscrive project `16747`, file `389600`. See `docs/data-changes.md` and `data.js` for the synchronized values. Design rules are in `docs/design-tokens.md`.

The WARM logo comes from the latest paper PDF. Grounding Labs uses the supplied local light and dark logo files. University seals and affiliated institution marks are recorded with their official source URLs in `assets/logos/SOURCE.txt`.

## Validation

The page is intended to be checked at 360, 768, 1280, and 1440 CSS pixels. Keep `prefers-reduced-motion` enabled when checking the reduced-motion path. The repository intentionally does not include datasets, checkpoints, credentials, or runtime outputs.

The final local audit is recorded in `docs/validation.md`. It covers the four viewport checks, keyboard and hover states, the axe scan, and a mobile Lighthouse run with scores of 96 for performance and 100 for accessibility, best practices, and SEO.
