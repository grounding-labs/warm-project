# Project page implementation notes

## Information architecture

1. Overview and real-robot reel
2. Authors, affiliations, and project links
3. Demonstrations with camera switching and task-stage playback
4. Method with paper figure tabs and a guided decision walkthrough
5. Results with benchmark switching, web-native charts, paper evidence and exact data tables
6. Analysis with bank, selection, refinement, distraction, gate and cost studies

## Existing functionality retained

- Sticky section navigation and current-section highlighting
- Light and dark theme toggle
- Hero reel, external and wrist camera switch, chapters, playback speed and previous or next clip controls
- Trial-stage comparison and sequence playback
- Method figure tabs, enlarge and zoom, and guided walkthrough
- Benchmark metric tabs and scrollable score tables
- Analysis study tabs, expandable detailed tables and figure zoom
- Keyboard focus styles, skip link, dialogs, `aria-label` coverage and reduced-motion handling

## Interaction upgrades

- Paper figures outside the first screen use lazy loading and can be enlarged without leaving the page.
- Benchmark metrics and evidence bars expose exact values on hover and focus.
- The method walkthrough supports step buttons, previous and next controls, replay and touch swipes.
- Cards use short press and hover feedback within the 120 to 240 ms target.
- The hero keeps a poster on the first render and primes its videos after the initial screen settles.
- Responsive layouts are tested at 360, 768, 1280 and 1440 CSS pixels.
