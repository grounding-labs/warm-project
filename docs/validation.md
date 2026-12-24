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

## Lighthouse mobile

Run on the local static server with Edge 2026-12-24.

| Category | Score |
| --- | ---: |
| Performance | 96 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

The final run reported CLS `0`, LCP about `2.52 s`, and total blocking time below `50 ms`. The hero videos use poster-first loading and are primed after the initial render so the first screen does not compete with the evidence section for bandwidth.

## Interaction states captured

- `docs/screenshots/desktop-hero.png`
- `docs/screenshots/mobile-hero.png`
- `docs/screenshots/desktop-rmbench.png`
- `docs/screenshots/desktop-distractors.png`
- `docs/screenshots/desktop-affiliations.png`
- `docs/screenshots/desktop-affiliations-dark.png`
- `docs/screenshots/mobile-affiliations.png`

The screenshots show the paper logo, benchmark switching, the web-native distraction chart, and the updated affiliation row with the latest paper values.