# Symbols, type and style rules

The vocabulary of this site. Drawings of each symbol are in [symbols/](symbols/). They are our own SVGs and safe to publish.
The binding system, with tokens, lives in [`/DESIGN.md`](../../DESIGN.md). This page is the quick visual index.

## Type

| Voice | Face | Where | Settings |
|-------|------|-------|----------|
| Terminal | **VT323** (OFL, self-hosted in `assets/fonts/`) | Everything on the CRT and the welcome screen | `clamp(18px, min(2.05vw, 3.25vh), 28px)`, line-height 1.3, `font-variant-ligatures: none` (VT323 otherwise joins fi/fl and breaks the character grid) |
| Signage | **Michroma** (OFL, self-hosted). A free Microgramma-style extended face, like Lumon's Manifold Extended | Names on the hardware: the REFINEX maker's mark, the welcome emblem | Uppercase, tracking .3–.42em |

Not used, and why: Space Mono and IBM Plex (generic "tech" defaults); Eurostile and Microgramma (commercial); Input Sans and Forma DJR (commercial; noted in [02-severance.md](02-severance.md) for reference).

## Symbols

| Symbol | File | Rule |
|--------|------|------|
| Bracketed control `[ LABEL ]` | (text) | Every action is a bracketed word, inverse on hover/focus. `[ GITHUB ]`, `[ CODE ]`, `[ CLOCK OUT ]` |
| Numbered menu `[1] PROJECTS > hint` | (text) | The number is the keyboard shortcut. The active row is an inverse block. `[0] BACK` / Esc goes home |
| Item prefix `> ` | (text) | Hanging indent (`padding-left: 2ch; text-indent: -2ch`). Sub-bullets use `- ` at 4ch |
| Hatched view title | [hatch-bar.svg](symbols/hatch-bar.svg) | `▒▒ TITLE ▒▒` built from CSS stripes (2px ink, 2px gap) on both sides |
| Inverse sub-heading | (CSS) | `WORK`, `SCHOOL`: ink block, navy text, no glow |
| Pixel-chrome window | [window-chrome.svg](symbols/window-chrome.svg) | 2px border, inverted striped title bar in lowercase, close box with the pixel X. The body has no fill (the screen shows through), except the file window, which is opaque so text stays readable over the number field. Reveals with `steps(6)` |
| Pixel X | [pixel-x.svg](symbols/pixel-x.svg) | 5×5 grid, `crispEdges`, inverts on hover |
| Stepped meter | [meter.svg](symbols/meter.svg) | Blocks of 0.5em with 0.14em gaps. Fills in `steps(8)` |
| MDR bin | [bin.svg](symbols/bin.svg) | Number, name, meter. Inverts when hot. Receives digits when a project is refined |
| Wordmark capsule | [wordmark-capsule.svg](symbols/wordmark-capsule.svg) | `GANDINI` in Michroma inside a pill. Home link |
| HUM switch | [hum-switch-on.svg](symbols/hum-switch-on.svg), [hum-switch-off.svg](symbols/hum-switch-off.svg) | Knob jumps in `steps(3)` like a physical switch. Off = muted ink |
| Block cursor | [cursor-block.svg](symbols/cursor-block.svg) | Follows the typing, blinks `steps(1)` |
| Favicon | [`/assets/favicon.svg`](../../assets/favicon.svg) | The wordmark pill with the orange pixel inside |

Never: emoji or unicode glyphs standing in for icons; the Lumon name, the water-drop "O", the cut "R". Exception, by the owner's decision: the welcome emblem is a hand-drawn homage to the Lumon oval with GANDINI inside (see 02-severance.md).

## Style rules (the short version)

1. **Cold world, one warm glint.** White, sage green, navy and cyan carry everything. Orange (`#ff6a2b` / `#e2552c`) is reserved for the human trace: on this site, only the favicon's pixel.
2. **Everything is a terminal or a sign.** Text on the CRT is typed. Names on the hardware are pressed into the plastic.
3. **Steps, not easing, on the screen.** UI state changes snap (`steps()`). Only the CRT power-on and the pour into a crate ease.
4. **Sound is synthesized and optional.** Keyclicks, a select blip on every control, a refine chime and a quiet background chord, all behind one toggle and only after a gesture.
5. **Readable first.** No view takes more than about 2.2s to type. Any key or click finishes it. Reduced motion shows everything at once. Without JavaScript the full record reads as a plain page.
6. **Homage, not costume.** Severance vocabulary (refine, outie, clock in) yes. Its trademarks no.
