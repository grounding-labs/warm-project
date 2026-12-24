# Validation record

## Automated browser checks

- Viewports checked at 360, 768, 1280 and 1440 CSS pixels
- Document and body widths matched the viewport at all four sizes
- Missing image alt text count was zero
- Metric tabs returned three benchmark panels
- Analysis tabs returned four study panels
- Hover readout returned `WARM · Observe + pick up · 33%`
- Axe WCAG 2A and 2AA scan returned zero violations after the interaction state was rendered
- Dark theme at 390px retained zero horizontal overflow and zero axe violations
- The affiliation section rendered five institution cards at desktop and stacked cleanly on mobile
- All seven new WebP logo delivery files returned HTTP 200 from the local server
- The latest layout audit found no document or body overflow at 360, 768, 1280 or 1440 CSS pixels
- Figure 3A keeps the close WARM points on their measured x positions and offsets the labels to separate rows
- Figure C.2 title and chart labels remain inside their cards at 360px and 390px
- Figure 4 preserves its source 1447:1120 aspect ratio at every checked viewport
- The analysis tabs render zero duplicated paper-evidence crops because their web-native charts carry the same paper-authoritative values
- Light results use the WARM lavender, sky and mint surface system with purple as the primary accent. Dark mode retains the same semantic palette

## Lighthouse mobile

Run on the local static server with Edge 2026-12-25.

| Category | Score |
| --- | ---: |
| Performance | 96 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

The final run reported CLS `0`, LCP about `2.51 s`, and total blocking time about `24 ms`. The hero videos use poster-first loading and are primed after the initial render so the first screen does not compete with the evidence section for bandwidth.

## Interaction states captured

- `docs/screenshots/desktop-hero.png`
- `docs/screenshots/mobile-hero.png`
- `docs/screenshots/desktop-rmbench.png`
- `docs/screenshots/desktop-distractors.png`
- `docs/screenshots/desktop-affiliations.png`
- `docs/screenshots/desktop-affiliations-dark.png`
- `docs/screenshots/mobile-affiliations.png`
- `docs/screenshots/desktop-results-layout.png`
- `docs/screenshots/desktop-figure4-layout.png`
- `docs/screenshots/desktop-analysis-layout.png`
- `docs/screenshots/desktop-analysis-layout-dark.png`
- `docs/screenshots/desktop-bank-analysis-layout.png`
- `docs/screenshots/mobile-analysis-layout.png`

The screenshots show the paper logo, benchmark switching, the web-native charts, the aspect-preserved Figure 4 layout, the updated affiliation row and the light/dark WARM palette.
