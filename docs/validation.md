# Validation record

## Automated browser checks

- Viewports checked at 360, 768, 1280 and 1440 CSS pixels
- Document and body widths matched the viewport at all four sizes
- Missing image alt text count was zero
- Metric tabs returned three benchmark panels
- Analysis tabs returned four study panels
- Hover readout returned `WARM - Observe + pick up - 33%`
- Axe WCAG 2A and 2AA scan returned zero violations after the interaction state was rendered
- Dark theme at 390px retained zero horizontal overflow and zero axe violations
- The affiliation section rendered five institution cards at desktop and stacked cleanly on mobile
- All seven new WebP logo delivery files returned HTTP 200 from the local server
- The latest layout audit found no document or body overflow at 360, 768, 1280 or 1440 CSS pixels
- Figure 3A uses an explicit 50-100% success scale, places all four markers on their row baselines, and uses separate colors for base and expanded banks
- Figure C.2 title and chart labels remain inside their cards at 360px and 390px
- Figure 4 execution evidence preserves the cropped 486:281 sequence aspect ratio from the source PDF
- Method, C.3 and Figure 4 paper graphics load from PDF-derived SVG assets. Raster images remain only where the source evidence itself contains photographs or video stills.
- The real-robot result panel shows the success totals once in the web-native card, hides the duplicate table and keeps only the execution sequence crop below
- Gate behavior renders its median and cropped 50-100% SR charts as two equal-width cards on desktop
- The Attention tab loads `read_mask.svg` with no architecture `srcset` remaining on the image element
- The analysis tabs render zero duplicated paper-evidence crops because their web-native charts carry the same paper-authoritative values
- Light results use the WARM lavender, sky and mint surface system with purple as the primary accent. Dark mode retains the same semantic palette

## Lighthouse mobile

Run on the local static server with Edge 2026-12-25.

| Category | Score |
| --- | ---: |
| Performance | 90 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

The final run reported CLS `0`, LCP about `3.53 s`, total blocking time about `13 ms` and an initial transfer of about `0.73 MB`. The PDF-derived paper figures stay deferred until their sections are reached, while the hero wordmark is preloaded for the first screen.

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
- `docs/screenshots/mobile-bank-analysis-layout.png`
- `docs/screenshots/mobile-analysis-layout.png`
- `docs/screenshots/desktop-real-results-layout.png`
- `docs/screenshots/desktop-sequences-layout.png`
- `docs/screenshots/desktop-gate-analysis-layout.png`
- `docs/screenshots/desktop-selection-analysis-layout.png`
- `docs/screenshots/desktop-distractors-analysis-layout.png`
- `docs/screenshots/desktop-attention-layout.png`

The screenshots show the paper logo, benchmark switching, the web-native charts, the aspect-preserved Figure 4 layout, the updated affiliation row and the light/dark WARM palette.
