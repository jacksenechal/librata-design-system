# Librata — Brand Identity & Visual Design System

> **Librata** is a family of contemplative mobile and tablet apps. The name derives from the Latin *libratus* — "exactly balanced," "poised," "leveled." Librata treats software as a public utility and a digital sanctuary, designing tools that respect user attention and data sovereignty.

Products in the family:

- **Librata Freecell** (prototype) — a physical card game rendered in pure light, designed for patient play. No accounts. No tracking. No ads. Completely offline.
- **Librata Zazen** (shipped) — a quiet meditation timer. The first product to ship, and the source of the field notes in §11.

This document is the canonical reference for the visual system. Read this and `colors_and_type.css` together — the CSS is the source of truth for tokens; this file is the source of truth for *meaning*.

---

## 1 · Brand strategy & philosophy

### Core positioning

- **Poise in motion — reclaiming attention.** Librata reverses the hyper-stimulated, gamified loops of modern mobile gaming and wellness in favor of self-paced, contemplative mechanics.
- **On-device sovereignty.** Zero accounts, zero external tracking, zero cloud synchronization. All data — a game layout, a chart, a journal reflection — resides encrypted locally on the device.
- **Auditable transparency.** The complete codebase is published under the GNU Affero General Public License (AGPLv3), ensuring Librata remains a permanent, non-enclosable resource in the digital commons.
- **Inclusive accessibility.** Equal visual and functional priority is given to modern OLED smartphone screens and e-paper tablet displays. This is why the system has four themes — not for cosmetic preference but because they answer to genuinely different physical media and lighting conditions.

### Dual-layer messaging

Librata speaks in two registers depending on audience.

**Layer A — Poetic Simplicity (the front gate).** Landing pages, the Play Store description, public marketing. Calm, literary, second-person-implied. Example:

> **Librata Freecell**
> A clean hand. A quiet mind.
> There are no flashing lights here. No daily check-ins, no aggressive push notifications, and no ads. Librata Freecell is a physical card game rendered in pure light, designed for patient play. It requires no accounts, runs completely offline, and leaves your attention entirely to you.
> Simply open, play, and breathe.

**Layer B — The Technical Specification (the bedrock).** Direct APK downloads, developer forums, the technical block on the website. Monospace, system-audit voice. Example:

```
+------------------------------------------------------------------------+
|  SYSTEM AUDITABILITY SPECIFICATIONS                                    |
|  - License:       GNU AGPLv3 (Fully Copyleft, Non-Enclosable Source)   |
|  - Telemetry:     0.00% Tracking SDKs, 0.00% Third-Party Network Calls |
|  - Analytics:     Cookieless, GDPR-compliant Plausible Web Analytics   |
|  - Infrastructure: Zero-Knowledge, Serverless SQLite Local Storage     |
|  - Connectivity:  100% Offline-Capable (No server handshake required)  |
|  - Version Control: Openly auditable via GitHub/Librata                |
+------------------------------------------------------------------------+
```

Both registers are correct. Never blend them inside a single block of copy.

---

## 2 · The four themes

Librata ships with four visual themes. They are **not** four design languages — Carta, E-Ink, and Night are all the Dawn system with a single variable swapped: colour. Pick one per surface based on the display medium and lighting.

| Dimension | **Dawn** (canonical phone mode) | **Carta** (e-ink / grayscale mode) | **E-Ink** (Carta, flattened) | **Night** (deep night sky / quiet dark mode) |
|---|---|---|---|---|
| Canvas | Midnight → Indigo → Dawn sky gradient | Same gradient shape, recoloured to warm, light paper | Flat — pure white, no gradient | Dawn's own ramp, held at its darkest end, with static stars |
| Display type | Cormorant Garamond Light (300) | **Same** — Cormorant Light, in ink | **Same** — Cormorant Light, in ink | **Same** — Cormorant Light, in pearl |
| UI type | Manrope 400 / 500 / 600 | **Same** — Manrope 400 / 500 / 600 | **Same** — Manrope 400 / 500 / 600 | **Same** — Manrope 400 / 500 / 600 |
| Visual depth | Frosted glass overlays & subtle pearl glows | **Same** — glass + shadows kept, recoloured neutral grey | None — no shadows, no blur, no gradients | **Same** — glass + shadows inherited from Dawn unchanged |
| Corner radius | 6px cards · 14px CTAs · 20px sheets | **Same** — radii inherited wholesale | **Same** — radii inherited wholesale | **Same** — radii inherited wholesale |
| Card face | Warm ivory, hairline indigo border (~12%) | Clean white, hairline grey border (~12%) | **Same as Carta** — clean white, hairline grey border | **Same as Dawn** — warm ivory, hairline indigo border |
| Suit color | Hearts/Diamonds ember, Clubs/Spades slate | Two greys — medium (`#6E6E70`) + near-black (`#1C1C1E`) | **Same as Carta** — two greys | **Same as Dawn** — ember + slate |
| Empty slots | Dashed hairline placeholders | **Same** — dashed, in faint grey (`#A8A8A8`) | **Same** — dashed, in faint grey | **Same** — dashed hairline placeholders |
| Bloom | Chromatic dawn shimmer overlay | Retired — neutral luminance only | Retired entirely — no overlay at all | Retired — a whisper of cool luminance near the top |
| Primary button | Pearl glass, soft drop shadow | **Same as Dawn**, recoloured neutral | Outlined ink on white — no shadow to lean on | **Same as Dawn**, pearl glass |
| Transitions | Fluid 360ms ease-out (`cubic-bezier(0.22, 0.61, 0.36, 1)`) | **Same** — easing & durations inherited | **Same tokens** — real e-ink runtimes are expected to skip them | **Same** — easing & durations inherited |
| Wordmark | Cormorant Light, tracked 0.32em, pearl on indigo | **Same** Cormorant 0.32em, in ink on paper | **Same** Cormorant 0.32em, in ink on paper | **Same** Cormorant 0.32em, pearl on the dark ramp |
| When to use | Phone, OLED tablet, any colour display | Onyx Boox, Supernote, Boox Palma, e-paper (reference) | Real e-paper hardware — where Carta's greys and shadows band or ghost | Low-light phone use, a quiet dark-mode preference — no separate hardware target |

Night is Dawn's own midnight-to-sunrise gradient with the daylight end trimmed off: the ramp never lightens past a dark navy, and a dozen quiet, static stars sit in the upper sky. Because pearl foregrounds were already designed to read against Dawn's darkest zenith, Night needs no foreground, glass, or shadow overrides at all — only the sky changes. Librata Zazen (github.com/jacksenechal/librata-zazen), the shipped product, currently realizes this exact look through its `[data-theme="dawn"]` setting rather than a distinct `"night"` attribute value — see §11 for why, and treat `colors_and_type.css`'s `[data-theme="night"]` block here as the canonical, correctly-named version to converge on.

### How to opt into Carta

Set `data-theme="carta"` on `<html>`, `<body>`, or any wrapper. The entire theme is a **palette recolour** living in the `[data-theme="carta"]` token block of `colors_and_type.css` — the dawn sky becomes a warm, light paper gradient, foregrounds become ink, the two suit colours become two greys, and the chromatic bloom retires. No structure, radii, shadows, glass, type, or motion are touched.

```html
<html data-theme="carta">
  <!-- Identical components — they re-render in grayscale. -->
</html>
```

You can also scope Carta to a single screen for previews and split-screen comparisons by setting the attribute on a wrapper `<div>` rather than `<html>`.

### What Carta is *not*

- **Not a separate design language.** It is Dawn recoloured. If you find yourself changing a radius, a shadow, a font, or a transition for Carta, stop — that's a structural change, and structure is shared.
- **Not pure black-and-white.** E Ink panels render greyscale happily. Carta uses a full neutral ramp (paper → ink with greys between), and the two suits read as two distinct greys, not one ink.
- **Not a dark theme.** E Ink is reflective and reads best as light paper with dark ink, so Carta leans light — the way a printed page does.
- **Not low-stakes.** Carta is where Librata's accessibility and sovereignty promises become tangible — long-battery, glare-free reading hardware. Designs that ignore Carta cut out the users who care most.

### E-Ink — Carta flattened for real e-paper panels

Carta was designed to be the e-ink theme, but its grey gradients and soft shadows don't survive contact with real reflective e-paper: the narrow grey ramp bands on panels with no antialiasing, and shadows either vanish or ghost after a partial refresh. **E-Ink** takes Carta's exact palette and removes every trace of depth — pure white ground, no gradients or shadows, no glass blur. Depth becomes outlines: anything that leaned on a shadow for definition, the primary button chief among them, becomes outlined or solid-filled instead.

Set `data-theme="eink"` on `<html>`, `<body>`, or any wrapper. The theme lives in its own self-contained `[data-theme="eink"]` block in `colors_and_type.css` (it duplicates Carta's values as a base rather than relying on cascade, since attribute selectors don't inherit from one another) — radii, type, and motion are untouched.

```html
<html data-theme="eink">
  <!-- Identical components — flat, outlined, ready for a real e-paper refresh. -->
</html>
```

### How to opt into Night

Set `data-theme="night"` on `<html>`, `<body>`, or any wrapper. Like Carta, the entire theme lives in one token block — `[data-theme="night"]` in `colors_and_type.css` — and changes only the sky ramp, the star field, and the bloom overlay. Foregrounds, glass, shadows, radii, type, and motion are inherited from Dawn's `:root` defaults untouched, because Dawn's pearl foregrounds were already designed to read against its own darkest zenith.

```html
<html data-theme="night">
  <!-- Identical components — the sky just stays dark. -->
</html>
```

---

## 3 · Content fundamentals

Librata speaks **quietly**. Copy is sparing, calm, and slightly literary. Never marketing-speak, never gamified ("Crush! Smash! Combo!"), never cute.

### Voice
- **Calm and observational, not promotional.** Headlines feel like the first line of a short essay.
- **Second person, but rarely.** "Pick up where you left off." not "YOU left a game running!" — the *you* is implied more often than stated.
- **No exclamation marks.** Ever. Even on win screens.
- **Numerals over words for in-game data** (`52 cards`, `Move 14`), but spelled-out numbers in prose ("a quiet hand of four free cells").

### Tone & casing
- **Sentence case everywhere.** Buttons, menus, headings: `New game`, not `New Game` or `NEW GAME`. The single exception: the wordmark `LIBRATA` (small-caps tracking).
- **Periods on labels are optional** — short labels get none (`Resume`), full sentences get them (`Your game is saved.`).
- **Em dash over colon** for tonal pauses — "Librata — a quiet game of patience."
- **No emoji.** Not in product, not in copy, not in notifications. The visual language carries all the warmth.
- **No exclamation, no all-caps urgency, no "Tap to…" hand-holding.** Trust the player.

### Vibe — specific examples

| Don't write | Write instead |
|---|---|
| `🎉 You Won! Play Again?` | `A clean hand. Play again` |
| `START NEW GAME` | `New game` |
| `Oops! No more moves.` | `Nothing left to move.` |
| `Welcome back, player!` | `Welcome back.` |
| `Tap any card to begin` | `Begin` (or no instruction at all) |
| `🏆 Personal Best!` | `Your fastest yet — 4:17` |
| `Settings ⚙️` | `Settings` |
| `Pro Tip: You can drag stacks!` | `Stacks of the same suit drag as one.` |

### Microcopy patterns
- **Empty states use full sentences.** `No games yet. Begin one.`
- **Confirmations are gentle.** `Start a new game? Your current hand will be lost.` → buttons `Start new` / `Keep playing`
- **Time and stats are presented bare.** `4:17 · 84 moves · 1 undo` — middle dot separators, no labels needed when context is clear.
- **Errors are diagnoses, not apologies.** `No moves available.` not `Sorry, you can't do that!`

---

## 4 · Visual foundations — DAWN

The brief collapses to one rule: **the dawn sky is the surface.** The play field is the sky; cards are objects placed against it; UI floats over it like a thin pane of frosted glass.

### Color

A two-axis palette: a **vertical sky gradient** (midnight → dawn → cream) and a small set of **chromatic accents** drawn from the aurora-bloom overlay. See `colors_and_type.css` for tokens.

- **Sky stack** (`--sky-midnight` → `--sky-indigo` → `--sky-dawn` → `--sky-mist` → `--sky-cream`): the primary background. Always vertical, always in this order. Composited as `var(--gradient-sky)`.
- **Dawn bloom** (`--overlay-dawn-bloom`): a soft chromatic shimmer (violet, periwinkle, rose, amber, mint) painted at low opacity with `mix-blend-mode: screen` to give the horizon its faint colour-cast. Use the `.sky-with-bloom` helper class.
- **Foreground:** off-white pearl (`--fg-pearl`) on the dark end; deep indigo (`--fg-indigo`) on the light end. Never pure white, never pure black.
- **Suits:** clubs/spades use `--slate-suit` (a desaturated indigo), hearts/diamonds use `--ember` (a warm muted red — not pillarbox red).
- **Accents:** the chromatic accents (`--accent-violet`, `--accent-periwinkle`, `--accent-mint`, `--accent-rose`, `--accent-amber`) replace what used to be a single gold. Gold is demoted to a special-occasion highlight (win bloom, currentColor for sparkles).

### Typography

- **Display — Cormorant Garamond.** High-contrast transitional serif. Used for the wordmark, big stats, in-game numerals, and headline copy. Almost always at **light weight (300)** with generous letter-spacing.
- **UI — Manrope.** Geometric humanist sans. Used for buttons, menus, in-game labels, captions. **Weights 400 / 500 / 600.** Never bold/black.
- **Hierarchy is achieved through size and tracking,** not weight. A heading is `clamp(36px, 5vw, 56px)` Cormorant Light with `letter-spacing: 0.02em`. Body is 16px Manrope Regular.
- **Wordmark tracking is `0.32em`** — flanked by a pearl dot on either side, with the "FREECELL" subtitle in Manrope Medium small-caps below.

### Backgrounds & imagery

- **The dawn gradient is always present.** Even in menus and settings. It anchors the whole product.
- **Starfield as subtle texture.** A sparse SVG starfield (`assets/backgrounds/starfield.svg`) layered over the upper half at `mix-blend-mode: screen` and ~40% opacity. Stars are *not* animated by default — they twinkle only on the title screen, very slowly.
- **No repeating patterns. No grain. No noise.** The gradient is the only texture.
- **Mountains appear only on the title and win screens** — a thin SVG silhouette pinned to the bottom edge. Part of the brand, not a recurring UI element.

### Borders, radii, shadows

- **Radii:** cards `--radius-card` (6px). Primary/secondary buttons `--radius-lg` (14px) — slightly rounded rectangles, **never pills**. Pills only for circular icon buttons and badges.
- **Borders:** mostly absent. When present, 1px hairline at `--border-hairline-light` (`rgba(242,239,230,0.12)`) over dark, or `--border-hairline-dark` over light. Those two are for structural dividers (row separators, section rules) only — a quiet interactive control (bell circle, radio mark, stepper, slider, toggle) must use `--control-edge` / `--control-edge-strong` for its border and `--control-fill` / `--control-fill-active` for its resting/active fill instead. The hairline tokens are directional and read as invisible on the wrong ground; the control-surface set is tuned to read on every ground a theme paints.
- **Shadows:** `--shadow-card` for cards at rest (soft, low, slightly indigo). `--shadow-card-lifted` + `--shadow-glow-pearl` for picked-up cards. **Glows are pearl, never gold.** The warm tones come from the sky itself.
- **Transparency:** `backdrop-filter: blur(20px) saturate(140%)` over `var(--glass-dark)` for floating panels (top bar, menu sheet, settings).

### Motion

- **Easing:** `var(--ease-poise)` = `cubic-bezier(0.22, 0.61, 0.36, 1)` — a long, gentle ease-out. No bounces, no spring overshoot, no elastic.
- **Durations:** `--dur-quick` (180ms) state changes, `--dur-base` (360ms) card placements, `--dur-slow` (720ms) screen transitions. The win sequence takes 1600ms total, on a single curve.
- **Card pickup:** lifts 6px on Y and gains `--shadow-glow-pearl` over 180ms. Does **not** scale.
- **Win celebration:** a single slow bloom of dawn-gold from the foundation row over 1600ms. No particles, no falling cards.
- **Hover (tablet pointer):** opacity 1.0 → 0.86 over 120ms. Nothing scales on hover.
- **Press:** the pressed surface darkens by ~6% lightness for 120ms. Nothing scales on press either.

---

## 5 · Visual foundations — CARTA

Carta is Dawn rendered in grayscale for reflective E Ink displays. It inherits Dawn's structure wholesale and changes **only colour**. Read §4 first — all of it applies. This section covers just the deltas.

### What carries over from Dawn (do not change)

- **The sky gradient** — same vertical top-to-bottom gradient, recoloured to a warm, light paper ramp (`#E9E6E0` zenith → `#FFFFFF` base). Warm, not grey — a faint cream cast, never yellow.
- **All radii** — 6px cards, 14px CTAs, 20px sheets, pill icon buttons.
- **Soft elevation shadows** — kept, recoloured from indigo to neutral grey.
- **Frosted-glass panels** — top bar, menu sheet, modals keep their `backdrop-blur`; only the chroma in `saturate()` is dialled down.
- **Dashed empty-slot placeholders** — identical, drawn in faint grey.
- **Cormorant Garamond serif** — wordmark, display, headlines and card pips. **The serif stays.** Cormorant renders cleanly at display sizes on modern 300dpi e-paper, so there's no reason to drop it — and keeping it means the wordmark and pips are pixel-identical to Dawn.
- **Manrope** — UI labels and captions, unchanged.
- **Motion** — the full 180 / 360 / 720ms ease-out tiers. Carta animates exactly like Dawn.

### What changes (colour only)

- The dawn sky's chromatic bands become a warm, light paper ramp (not neutral grey).
- Pearl and indigo foregrounds become ink (`#181818`) and grey rungs.
- The chromatic **bloom retires** — replaced by a faint neutral luminance so the sky isn't dead-flat.
- The two suit colours become **two greys** (see below).
- The warm-ivory card face neutralises to clean white; the card back becomes mid-grey.
- Accents, shimmer and the special-occasion gold all collapse to a graded grey set.

### Carta palette

**The neutral ramp** (foreground & surfaces):

| Token | Hex | Role |
|---|---|---|
| `--paper` / `--card-face` | `#FFFFFF` | Canvas, card faces |
| `--fg-pearl` / `--fg-indigo` | `#181818` / `#141414` | Primary text, wordmark |
| `--ink-soft` | `#1A1A1A` | Body copy (anti-banding) |
| `--ink-quiet` | `#6B6B6B` | Captions, secondary |
| `--ink-faint` | `#A8A8A8` | Empty-slot dashes, disabled |
| `--paper-edge` | `#E5E5E5` | Inter-section hairlines |

**The two suit greys:**

| Token | Hex | Role |
|---|---|---|
| `--slate-suit` | `#1C1C1E` | Clubs & spades — near-black |
| `--ember` | `#6E6E70` | Hearts & diamonds — medium grey |
| `--card-back` | `#4A4A4C` | Reverse of a card |

The red/black distinction survives entirely through these two greys — no colour required, and no collapse to a single ink.

### Carta motion & e-paper refresh

Carta keeps Dawn's motion in the design tokens because the same component tree drives both phone and e-paper builds. On a **native Android e-paper build**, the runtime is expected to honour the device's own refresh policy — e.g. triggering a full E Ink refresh via the Onyx SDK `EpdController` at natural transition points (new game dealt, settings opened/closed, every ~30 moves) and letting the controller decide how to present the CSS transitions. The *design system* doesn't zero out motion; the *e-paper runtime* manages it. In the HTML prototypes, the gentle 360ms transitions simply play as they do in Dawn.

---

## 6 · Visual foundations — E-INK

E-Ink is Carta with all depth removed, built for real reflective e-paper panels rather than as a design reference. Read §5 first — everything there about structure, radii, and motion carries forward. This section covers just the flattening.

### What carries over from Carta (do not change)

- **The neutral ramp** — same paper/ink tokens, same two suit greys, same faint-grey empty-slot dashes.
- **All radii, type, and motion** — inherited wholesale, same as Carta inherits from Dawn.
- **Cormorant Garamond serif and Manrope** — unchanged.

### What flattens (depth only)

- **The sky gradient becomes a flat white** — no top-to-bottom ramp at all, just `#FFFFFF`.
- **Every shadow token drops to `none`** — card, lifted-card, glow, glass, and modal shadows all retire. E-paper doesn't render soft elevation cleanly, and a real panel's partial-refresh cycle can ghost a shadow that never clears.
- **Glass becomes solid** — `backdrop-filter` blur is removed; frosted panels (`.menu-sheet`, `.glass-panel`) fall back to solid white with a hairline ink border instead.
- **The bloom overlay is gone entirely** — not even the faint neutral luminance Carta keeps; a real panel has no benefit from it.
- **The primary button is outlined, not shadow-lifted.** `.btn-primary` loses its box-shadow and backdrop blur and gains a 1px ink border on a white fill instead — depth reads as an outline, not elevation.
- **Control edges bump up slightly** — e-ink has no antialiasing subtlety, so `--control-edge` / `--control-edge-strong` alphas are nudged from Carta's 0.28 / 0.42 to 0.35 / 0.50 so hairlines hold on a reflective panel.

### E-Ink palette deltas from Carta

| Token | Carta | E-Ink |
|---|---|---|
| `--gradient-sky` / `--gradient-sky-night` | Soft grey ramp | Flat `#FFFFFF` |
| `--overlay-dawn-bloom` | Faint neutral luminance | `none` |
| `--shadow-card` / `-lifted` / `-glow-pearl` / `-glass` / `-modal` | Recoloured neutral grey shadows | `none` |
| `--glass-dark` / `--glass-light` | Translucent light frost | Solid `#FFFFFF` |
| `--glass-blur` | `blur(18px) saturate(102%)` | `none` |
| `--scrim` | `rgba(48, 48, 52, 0.26)` | `rgba(0, 0, 0, 0.18)` — still a light flat wash |

---

## 7 · Iconography

Librata uses **Phosphor Icons — Thin (1px stroke)** loaded from the **jsDelivr CDN** with `crossorigin="anonymous"`. The thin stroke matches the elegant, restrained type and avoids the chunky-cartoon feel that defines most mobile-game icons. Phosphor is MIT-licensed — free for commercial use.

- **Source:** `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/thin/style.css`
- **Loaded via:** a single `<link rel="stylesheet" crossorigin="anonymous">` tag in each HTML entry.
- **Class usage:** `<i class="ph-thin ph-house"></i>`
- **Stroke color:** always `currentColor`. We tint via CSS color, never via a colored SVG.
- **Sizing:** 24px standard; 20px in dense rows; 32px in the menu sheet. Never below 16px.
- **Carta:** the same Phosphor Thin set reads cleanly on E Ink in grayscale — strokes are `currentColor`, which resolves to ink on Carta's light paper.
- **E-Ink:** the same set again — `currentColor` resolves to the same ink as Carta, on a flat white ground instead of a grey ramp. No separate icon treatment is needed.
- **Night:** the same set again — `currentColor` resolves to pearl on the dark ramp, identical to Dawn. No separate icon treatment is needed.

### Fallback — inline SVG

A self-hosted backup at **`assets/icons/librata-icons.jsx`** ships a 12-icon `Icon` React component with paths drawn to match Phosphor Thin's stroke weight. Use it when you need offline rendering, when the CDN is unreachable, or in environments where icon fonts don't render. Drop the Phosphor `<link>` and import the JSX instead.

### Icon roles

| Phosphor name | Use |
|---|---|
| `ph-list` | Menu trigger (top-left) |
| `ph-arrow-counter-clockwise` | Undo |
| `ph-arrow-clockwise` | Redo / new deal |
| `ph-lightbulb` | Hint |
| `ph-pause` | Pause |
| `ph-play` | Resume |
| `ph-trophy` | Statistics |
| `ph-gear-six` | Settings |
| `ph-info` | About |
| `ph-x` | Close |
| `ph-mountains` | Title-screen mark / About icon |
| `ph-sparkle` | Subtle accent — win screen only |

### What we don't use

- **No emoji.** Anywhere. Too saturated and culturally noisy.
- **No filled / duotone weights.** The thin weight is canonical.
- **No Material Icons, no Font Awesome, no Lucide** as the primary set.
- **No custom-drawn UI icons beyond the fallback set.** Card suit pips (♠ ♥ ♦ ♣) and the wordmark are the only hand-drawn glyphs outside Phosphor / `librata-icons.jsx`.

---

## 8 · Logo system

- **`assets/logo/librata-wordmark.svg`** — `LIBRATA` set in Cormorant Garamond Light, all caps, `letter-spacing: 0.32em`, with a small pearl dot on either side. The "FREECELL" subtitle (for the Freecell product) is set in Manrope Medium small-caps below the wordmark on title screens.
- **`assets/logo/librata-mark.svg`** — the launcher mark: a single rising-sun arc with three pinpoint stars above. Transparent background; designed to sit against either the dawn gradient (Dawn theme) or paper (Carta theme).
- **`assets/logo/librata-app-icon.svg`** — Android adaptive launcher icon: the mark composited against the full dawn-gradient background.

Both `librata-mark.svg` and `librata-wordmark.svg` draw their fills and strokes in `currentColor`, so they re-tint per theme through CSS `color` alone — set `color: var(--fg-pearl)` (or `--ink-soft` under Carta) on a wrapper and the mark follows. For Carta surfaces this resolves to ink (`#181818`) rather than pearl — the marks sit on light paper instead of the dark sky. Night needs no separate treatment at all: it inherits Dawn's `--fg-pearl`, so the marks render exactly as they do under Dawn. There is no separate Carta or Night SVG file; the same paths simply re-tint. `librata-app-icon.svg` is the one exception — it keeps a literal gradient fill (an Android adaptive launcher icon can't inherit `currentColor` from the OS shell that hosts it).

---

## 9 · Index — what lives in this project

This repo is the canonical, redistributable core of the design system: tokens, brand reference, fonts, and brand-critical assets. It does not include the interactive prototypes, per-concept preview cards, or the source inspiration photo — those stay in the claude.ai design project, since they're exploratory rather than canonical.

| Path | Purpose |
|---|---|
| `README.md` | This file. Brand context, content & visual fundamentals, iconography, logo. |
| `SKILL.md` | Agent-skill manifest. Read this first if invoking as a Claude Code skill. |
| `colors_and_type.css` | All design tokens — Dawn defaults + Carta, E-Ink, and Night overrides under `[data-theme="carta"]` / `[data-theme="eink"]` / `[data-theme="night"]`. |
| `fonts/README.md` | How the webfonts are self-hosted in this repo. |
| `fonts/_self-hosted.css` | The `@font-face` block `colors_and_type.css` imports, pointing at the WOFF2s below. |
| `fonts/cormorant/*.woff2` | Cormorant Garamond — Light, Light Italic, Regular, Medium. |
| `fonts/manrope/*.woff2` | Manrope — Regular, Medium, SemiBold. |
| `assets/backgrounds/starfield.svg` | The layered starfield (Dawn's title-screen texture). |
| `assets/backgrounds/mountains.svg` | The mountain silhouette pinned to Dawn's title/win screens. |
| `assets/logo/librata-wordmark.svg` | The LIBRATA wordmark (`currentColor`). |
| `assets/logo/librata-mark.svg` | The launcher mark — sun-arc + three stars (`currentColor`). |
| `assets/logo/librata-app-icon.svg` | Android adaptive launcher icon (literal gradient, does not re-tint). |
| `assets/icons/librata-icons.jsx` | Inline-SVG icon set (12 icons). Phosphor Thin fallback. |

**Remains in the claude.ai design project, not vendored here:** `assets/inspiration/starfield-sunrise.jpg` (the source brief photo), `preview/` (Design System tab cards), and `ui_kits/freecell-android/` (the interactive phone/tablet prototypes). Pull from the design project directly if you need those.

---

## 10 · Substitutions flagged

- **Cormorant Garamond and Manrope are self-hosted in this repo** as WOFF2 files under `fonts/`, loaded via `fonts/_self-hosted.css` (imported at the top of `colors_and_type.css`). Earlier design-project drafts loaded both from the Google Fonts CDN — that `@import` has been replaced for offline-first production use, matching what Librata Zazen already ships.
- **Icons are self-hosted inline SVG** at `assets/icons/librata-icons.jsx` (Phosphor Thin-style fallback). The Phosphor CDN remains the primary source.
- **No real product copy was provided**, so the voice section above is a *proposed* voice derived from the brief. Please review and adjust before production.
- **No app icon source asset was provided**, so `assets/logo/librata-mark.svg` and `assets/logo/librata-app-icon.svg` are originals drawn to fit the brand. Replace if you have existing icon work.

---

## 11 · Implementation notes from the field (Zazen)

Librata Zazen is the first product to ship, and building it against this system surfaced a handful of lessons worth carrying back here.

- **`data-theme` is a reserved HTML attribute — never make it a value-carrying data attribute on a control.** A radio `<input>` styled with `data-theme="carta"` to indicate *which theme it selects* will also restyle *itself*, because the browser doesn't distinguish "this is app state" from "this is a real theme attribute" — they're the same attribute. Keep theme-selector controls' own state in a different attribute (`data-value`, `aria-checked`, anything not `data-theme`).
- **Carta-only tokens are undefined under Dawn or Night.** `--ink-quiet`, `--ink-faint`, `--paper-edge`, and `--paper` only exist inside the `[data-theme="carta"]` block (and, duplicated, inside `[data-theme="eink"]`). Anywhere a component might render under any of the four themes, reference them with a fallback: `var(--ink-quiet, var(--fg-pearl-soft))`, `var(--paper-edge, var(--border-hairline-dark))`, and so on — never bare.
- **Touch targets need to be ≥48px even when the visual element is smaller.** Zazen's stepper carets, bell-circle toggles, and reorder buttons all stay at their designed visual size (22–32px) and expand their actual hit area with an absolutely-positioned `::before` layer sized to the touch-target minimum. The visual doesn't change; only the tap area does.
- **On mobile, use `100dvh` plus `env(safe-area-inset-*)`, and let the page itself never scroll.** Each screen owns exactly one internal scroll region (fixed header/footer stay put as flex children of their natural size; one child gets `flex: 1 1 auto; overflow-y: auto`). Scrolling the whole document breaks the illusion of a native app shell.
- **Sliders and other draggables need `touch-action: none`, and must not trigger store-driven rerenders mid-gesture.** Without `touch-action: none`, a touch-drag starting on a slider thumb can be claimed by the page as a vertical scroll and cancelled — the first drag does nothing, and it reads as "needs a double-tap." Separately, if a drag handler dispatches to a store that triggers a full rerender on every move event, the DOM node being dragged can be replaced mid-gesture, silently ending the drag.
- **All numerals render in Cormorant Light (`--fw-light`) with lining tabular numbers — the `.numeric` utility's 400 default is not enough on its own.** Apply `font-weight: var(--fw-light)` explicitly wherever numerals appear (timers, durations, stats); don't rely on `.numeric` alone to get the light weight the brand calls for.
- **A control's edge and fill need their own token set, not a directional hairline.** Zazen's bell circles, sound-list radio marks, and duration/gap steppers were built on `--border-hairline-dark`, which is tuned for a line over Carta's light paper — on Dawn's dark sky it reads as invisible. The fix wasn't a per-theme override (that was tried twice, on the volume slider and the toggle, before the pattern was named); it was `--control-edge` / `--control-edge-strong` / `--control-fill` / `--control-fill-active`, a set tuned to read on every ground a theme paints. Reach for those on any quiet interactive control; save `--border-hairline-*` for structural dividers.
- **There is no reliable feature signal for "this is an e-ink panel."** Zazen's `Auto` theme setting tries `matchMedia('(update: slow)')` (a slow-refresh display) and `matchMedia('(monochrome)')` (a greyscale display) before falling back to `prefers-color-scheme`, routing either match to `eink`. Both queries are honest on some Android e-ink browsers, but most Onyx Boox / Supernote / Boox Palma stock browsers still self-report as a normal fast, color LCD — the underlying hardware doesn't expose itself through `matchMedia` reliably. Treat this as a bonus for the browsers that DO report honestly, never as a substitute for letting the user pick Carta or E-ink explicitly in Settings; say so in the UI (Zazen's Auto row carries a caption noting the behavior) rather than promising detection that can't be guaranteed.
