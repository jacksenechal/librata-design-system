# Librata — fonts

The product uses two webfonts, self-hosted in this repo as WOFF2 files:

| Family | Weights shipped | Used for |
|---|---|---|
| **Cormorant Garamond** | 300 (Light), 300 italic (Light Italic), 400 (Regular), 500 (Medium) | Wordmark, display headings, numerals, card pips, court letters |
| **Manrope** | 400 (Regular), 500 (Medium), 600 (SemiBold) | All UI text — buttons, menus, labels, captions |

## How fonts are loaded

`colors_and_type.css` opens with:

```css
@import url('./fonts/_self-hosted.css');
```

`_self-hosted.css` declares the `@font-face` rules below, pointing at the WOFF2 files in this folder — no CDN, no runtime dependency on Google Fonts.

```
fonts/
├── cormorant/
│   ├── CormorantGaramond-Light.woff2
│   ├── CormorantGaramond-LightItalic.woff2
│   ├── CormorantGaramond-Regular.woff2
│   └── CormorantGaramond-Medium.woff2
└── manrope/
    ├── Manrope-Regular.woff2
    ├── Manrope-Medium.woff2
    └── Manrope-SemiBold.woff2
```

Both families are SIL Open Font License — licensed for redistribution:

- **Cormorant Garamond** — https://fonts.google.com/specimen/Cormorant+Garamond
- **Manrope** — https://fonts.google.com/specimen/Manrope

## Products vendoring these fonts

Librata Zazen (github.com/jacksenechal/librata-zazen) already ships this exact self-hosted approach, though it currently loads only 5 of the 7 weights above (it doesn't use Cormorant Light Italic or Medium in its own UI). This repo ships the complete 7-weight set so any future Librata product can draw on the full type scale without a separate font-hunting pass.

**Flagged substitution:** Cormorant Garamond and Manrope are designer-pick choices drawn from Google Fonts because no licensed font files were provided in the original brief. If the studio has a preferred display serif or UI sans, replace the files here and update `_self-hosted.css` accordingly.
