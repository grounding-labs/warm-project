# WARM project page design tokens

These tokens are sampled from the latest arXiv 16747 figures, especially `fig/overview.pdf` and `fig/architecture.pdf`. The page uses the same semantic colors for retrieval, effects, history, gating and comparison throughout.

## Color

| Token | Hex | Use |
| --- | --- | --- |
| `--paper-ink` | `#24313C` | Figure ink and primary text |
| `--paper-blue` | `#284B66` | History, context and structural lines |
| `--paper-blue-deep` | `#305D77` | Emphasis and links |
| `--paper-purple` | `#63449A` | Required effects, WARM emphasis and selected states |
| `--paper-teal` | `#33886E` | View retrieval and positive structure |
| `--paper-orange` | `#DE7E35` | Action proposals and predicted effects |
| `--paper-coral` | `#AC3D55` | Gate and caution states |
| `--paper-sky` | `#E0EEF7` | Soft blue surface |
| `--paper-mint` | `#F1FAF7` | Soft teal surface |
| `--paper-lavender` | `#F7F5FC` | Soft purple surface |
| `--paper-cream` | `#FFF6E9` | Soft action surface |
| `--paper-white` | `#FFFFFF` | Figure and card surface |
| `--page-muted` | `#4B6170` | Body annotations on the light page |

The cover uses an indigo-purple base with blue, mint and orange ambient glows. The light results surface combines lavender, sky and mint washes, while dark mode uses the same hues on deep purple, blue and green surfaces. No semantic distinction depends on red and green alone.

## Typography

- Display headings use `Georgia`, `Times New Roman` and the existing local serif fallbacks.
- Body copy uses the bundled DM Sans subset with `Noto Sans CJK SC`, `Microsoft YaHei` and sans-serif fallbacks.
- Data labels and code-like values use the bundled Geist Mono subset.
- All metrics use `font-variant-numeric: tabular-nums lining-nums`.
- Local WOFF2 fonts use `font-display: swap`.

## Geometry and motion

- Content width is capped at 1260px with a 5.5vw minimum side rhythm.
- Cards use 16 to 24px radii, 1px figure borders and soft paper-like shadows.
- Core hand-drawn emphasis uses a double stroke with a 2px primary line and a 1px offset echo. The effect is limited to the method and retrieval focal cards.
- Micro-interactions use 160 to 240ms cubic-bezier transitions. The guided method walkthrough is disabled under `prefers-reduced-motion`.
- Images outside the first screen are lazy-loaded. Hero videos use poster-first loading and are primed after the initial render.
- Web-native charts use the paper palette, direct labels, tabular numbers and a compact hover readout. Analysis tabs use these redraws without duplicating the paper crops. Photographic and execution-sequence evidence remains available where the web chart cannot preserve the visual evidence, including Figure 4 and the method viewer.

## Semantic mapping

| Meaning | Color |
| --- | --- |
| View and visual retrieval | `--paper-teal` |
| Required or predicted effect | `--paper-purple` and `--paper-orange` |
| Action proposal | `--paper-orange` |
| Shared gate | `--paper-coral` |
| Episode history and context | `--paper-blue` |
| WARM and selected result | `--paper-purple` |
