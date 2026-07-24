---
name: librata-design
description: Use this skill to generate well-branded interfaces and assets for Librata — a family of contemplative mobile/tablet apps that treat software as a public utility (zero accounts, zero tracking, AGPLv3, offline-first). The system ships four themes that share one structure: DAWN (a midnight-to-sunrise sky gradient with Cormorant serif headlines and frosted glass, for OLED phones), CARTA (the same design language rendered in a warm, light paper palette — grayscale suits and ink text, but a warm paper sky rather than neutral grey — for e-ink tablets like the Onyx Boox or Supernote), E-INK (Carta with all depth removed — flat white, no gradients or shadows, outlined buttons — for real reflective e-paper panels), and NIGHT (Dawn's own sky held at its darkest end, with quiet static stars — a dark-mode option for phones). First product is Librata Freecell (prototype); Librata Zazen has shipped. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, then explore the other available files. Start with `colors_and_type.css` for tokens and `ui_kits/freecell-android/` for component patterns.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out of `assets/` and reference them in static HTML files. The brand-critical assets are:

- `assets/backgrounds/starfield.svg` — the layered starfield (use with `mix-blend-mode: screen`).
- `assets/backgrounds/mountains.svg` — pinned to the bottom edge of Dawn title / win screens.
- `assets/logo/librata-wordmark.svg` — the LIBRATA wordmark.
- `assets/logo/librata-mark.svg` — the launcher mark (rising-sun arc + three stars).
- `assets/logo/librata-app-icon.svg` — Android adaptive launcher icon.
- `assets/icons/librata-icons.jsx` — the inline-SVG icon set (12 icons, 1px stroke, currentColor).
- `fonts/_self-hosted.css` — drop-in `@font-face` block when WOFF2s are present in `fonts/`.

If working on production code, copy assets and read the rules in `README.md` and `colors_and_type.css` to become an expert in designing with this brand.

Note: the source brief photo (`assets/inspiration/starfield-sunrise.jpg`) is not vendored in this repo — it remains in the claude.ai design project.

If invoked without further guidance, ask the user what they want to build, ask a few clarifying questions (which theme — Dawn, Carta, E-Ink, Night, or a combination?), and act as an expert designer outputting HTML artifacts *or* production code.

## Choosing a theme

- **Dawn** (default) — phones, OLED tablets, anywhere colour and gradients render correctly. The sky is the surface.
- **Carta** — e-paper devices, used as a design reference (Onyx Boox, Supernote, Boox Palma). Opt in by setting `data-theme="carta"` on `<html>`, `<body>`, or a wrapper. Same component tree re-renders flat.
- **E-Ink** — real e-paper hardware. Opt in by setting `data-theme="eink"`. Carta's exact palette with every trace of depth removed — flat white ground, no gradients, no shadows, no glass blur; the primary button becomes outlined instead of shadow-lifted.
- **Night** — a quiet dark-mode option for phones and OLED tablets, not tied to any specific hardware. Opt in by setting `data-theme="night"`. Dawn's own gradient held at its darkest end, with static stars; foregrounds, glass, and shadows are inherited from Dawn unchanged.
- **Any combination** — when designing a comparison, place multiple themed surfaces side-by-side in one document. They share structure, so the same markup works across all four.

## Quick rules of thumb — DAWN

- **The dawn sky is the surface.** Use `var(--gradient-sky)` as the page background. Layer the dawn-bloom overlay (`var(--overlay-dawn-bloom)` with `mix-blend-mode: screen`) for richness — never as the only background.
- **Product name on title screens:** "LIBRATA" large in Cormorant Light + "FREECELL" small in Manrope small-caps below.
- **Type:** Cormorant Garamond Light for display, wordmark, numerals, and card pips. Manrope 400/500/600 for UI. No bold/black weights.
- **Sentence case everywhere.** "New game", not "New Game". No emoji. No exclamation marks.
- **Primary CTA is `.btn-primary`** — a pearl-glass slightly-rounded rectangle. Never a pill. Never a solid gold fill.
- **Glows are pearl/white, never gold or yellow.** The warm tones come from the sky gradient itself.
- **Motion:** `var(--ease-poise)` = `cubic-bezier(0.22, 0.61, 0.36, 1)`. 180ms / 360ms / 720ms tiers. Never bounce.
- **Icons:** Phosphor Thin via jsDelivr CDN (MIT). Link the stylesheet with `crossorigin="anonymous"` and use `<i class="ph-thin ph-house"></i>`. Inline-SVG fallback at `assets/icons/librata-icons.jsx`.

## Quick rules of thumb — CARTA

Carta is **Dawn rendered in grayscale**. It inherits every structural rule above — radii, soft shadows, frosted glass, dashed placeholders, the Cormorant serif, the 180/360/720ms motion. Apply all the Dawn rules of thumb, then layer these colour-only deltas:

- **It's a recolour, not a redesign.** The whole theme lives in the `[data-theme="carta"]` token block of `colors_and_type.css`. If you're changing a radius, shadow, font, or transition for Carta, stop — structure is shared.
- **Keep the serif.** Cormorant stays for wordmark, display, and pips. Do **not** swap to Manrope; Cormorant renders cleanly at display sizes on 300dpi e-paper.
- **The sky stays a gradient** — same vertical shape, recoloured to a warm, light paper ramp (`#E9E6E0` → `#FFFFFF`) — warm, not grey. Foregrounds become ink (`#181818`).
- **Two suit greys, not black-and-white.** Clubs/spades `--slate-suit` `#1C1C1E`; hearts/diamonds `--ember` `#6E6E70`. The red/black distinction survives as two greys — never collapse to one ink.
- **Bloom retires; shadows stay (recoloured neutral).** No chroma anywhere, but the soft elevation and frosted glass are kept.
- **Rounded corners + dashed slot placeholders are preserved** — they're a big part of why Carta still feels like Librata.
- **One gotcha:** `.btn-primary` borrows `--sky-midnight` for its label colour (dark at Dawn's zenith). Carta's zenith is light, so the CSS repoints the primary label to ink — keep that override if you fork the button.

## Quick rules of thumb — E-INK

E-Ink is **Carta with all depth removed**, built for real e-paper hardware rather than as a reference target. Apply the Carta rules of thumb above, then flatten:

- **It's a flattening, not a redesign.** The whole theme lives in the `[data-theme="eink"]` token block of `colors_and_type.css`, self-contained (it duplicates Carta's values rather than cascading from `[data-theme="carta"]`). Radii, type, and motion stay untouched.
- **The sky is flat white.** No gradient at all — `--gradient-sky` resolves to `#FFFFFF`.
- **Every shadow token is `none`.** Card, glow, glass, and modal shadows all retire — a real e-ink panel doesn't render soft elevation cleanly.
- **Glass becomes solid white, no blur.** `.menu-sheet`, `.glass-panel`, and similar surfaces fall back to a solid white fill with a hairline ink border.
- **`.btn-primary` is outlined, not shadow-lifted.** With shadows gone, the primary button gets a 1px ink border on white instead — keep that override if you fork the button.
- **Control edges are bumped slightly darker than Carta's** (`--control-edge` / `--control-edge-strong` at ~0.35 / 0.50 alpha) — e-ink has no antialiasing subtlety, so hairlines need a touch more contrast to hold.

## Quick rules of thumb — NIGHT

Night is **Dawn's sky held at its darkest end** — not a new design language, and much smaller a delta than Carta.

- **The whole theme lives in `[data-theme="night"]`.** It overrides only the sky ramp, `--gradient-sky` (which carries a dozen static-star radial-gradients), `--gradient-sky-night`, and the bloom overlay (retired to a whisper of cool luminance).
- **Everything else is inherited from Dawn's `:root` on purpose** — foregrounds, glass, shadows, accents, suits, radii, type, and motion. Pearl foregrounds were already designed to read against Dawn's own darkest zenith, so Night asks nothing new of them.
- **Stars are static — no twinkle, no parallax.** This is a quiet brand, not a screensaver.
- **Mountains, unlike under Carta, are not hidden.** Night keeps the full Dawn scene; only the sky's colour changes.

## Voice — all themes

Librata is **quiet**. Calm, observational, second-person-implied. No exclamation marks, no emoji, no all-caps urgency, no "Tap to…" hand-holding. Sentence case for everything except the wordmark. The dual-layer messaging (poetic for marketing, monospace-spec for technical) is documented in `README.md` § 1.

When in doubt, prefer restraint. This brand is quieter than you think.
