# GTA Foundation brand spec

Draft 1, 2026-12-13. Colours come from the logo: slate from "GT", teal from "A".

## Logo

The logo has three parts, left to right:

1. The GTA mark. "GT" is Slate 700 and "A" is Teal 500.
2. A thin vertical rule, the height of the mark.
3. The name in two lines, in IBM Plex Sans 600, uppercase and letter-spaced: "GET TECH API" in Slate 700 over "FOUNDATION" in Slate 500, set to the same width.

- The GTA mark is drawn as a vector in `gta-mark.svg` (viewBox `2.7 0.5 135 41`). It was redrawn from the supplied 200 × 200 PNG, so use the SVG, not the PNG.
- On dark backgrounds the slate parts become `#E6EBEF` and `#9AA6B1`, the rule becomes `#3A4550`, and teal stays the same.
- The large logo for the GitHub profile is `gta-logo-light.png` / `gta-logo-dark.png` in the `.github` repository: transparent background, 1626 × 204 px, shown at 560 px wide.
- In the site header the mark is 28 px high (24 px on phones) and the name is 11 px.
- `public/favicon.png` is the supplied square file.
- Do not recolour, stretch, outline or add effects.

## Colour

Each ratio is the contrast against white. Text needs 4.5:1 or more.

| Name | Hex | Contrast | Use |
| --- | --- | --- | --- |
| Slate 900 | `#1F272E` | 15.1:1 | Body text and headings |
| Slate 700 | `#36424D` | 10.3:1 | Logo "GT"; secondary text, strong rules |
| Slate 500 | `#5A6773` | 5.8:1 | Muted text, captions, labels |
| Slate 200 | `#D6DDE3` | n/a | Rules and borders; never text |
| Slate 50 | `#F3F6F8` | n/a | Quiet surfaces |
| Teal 500 | `#14BCA1` | 2.4:1 | Logo "A"; accent rules, focus rings, fills; not for text on white |
| Teal 700 | `#0A7563` | 5.6:1 | Links and accent text |
| Teal 800 | `#086B5B` | 6.4:1 | Link hover and pressed |
| Teal 50 | `#E7F7F4` | n/a | At most one tinted band per page |
| White | `#FFFFFF` | n/a | Page background |

### Dark theme

The site follows the system theme, and the header toggle overrides it (the choice is saved in the browser). Ratios are contrast against the dark background.

| Role | Hex | Contrast |
| --- | --- | --- |
| Background | `#11171C` | n/a |
| Text | `#E6EBEF` | 15.0:1 |
| Secondary text | `#C3CCD4` | 11.1:1 |
| Muted text | `#9AA6B1` | 7.3:1 |
| Rules | `#2A343D` | n/a |
| Links | `#2EC4AE` | 8.3:1 |
| Link hover | `#5FD6C3` | 10.2:1 |
| Tinted band | `#0F2724` | n/a |

Teal 500 stays the accent in both themes.

## Type

IBM Plex Sans is for words. IBM Plex Mono is for figures, collection names and branch names. Both are under the SIL Open Font License and are loaded from Google Fonts.

| Style | Font | Size / line height | Weight |
| --- | --- | --- | --- |
| Display | Plex Sans | 76 / 1.04 (mobile 44) | 500 |
| Heading | Plex Sans | 28 / 1.25 (mobile 24) | 600 |
| Subheading | Plex Sans | 19 / 1.6 | 600 |
| Body | Plex Sans | 17 / 1.6 (mobile 16) | 400 |
| Figure | Plex Mono | 52 / 1.1 (mobile 40) | 500 |
| Small | Plex Sans | 14 / 1.5 | 400 |

## Rules

- Teal is the only accent. Teal 500 marks things (rules, focus, small fills). Teal 700 is the only teal used for text.
- Use a white page with slate text. No gradients, glows, glass, blobs, grid backgrounds or emoji.
- Divide sections with 1 px rules, not cards with shadows. Corners are square or 2 px.
- Align text left. Headings are in sentence case at weight 500 to 600, never all caps.
- Copy is English, short and factual.
