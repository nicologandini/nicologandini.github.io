# Reference teardown: joinember.it

Source: https://joinember.it/?ref=li-ember, explored in a real browser on 2026-12-10 (desktop 1440×900 and mobile 390×844).
This is the site the user asked to replicate "not fully, but most of it. The concept must be the same."
Ember's logo, photo, video, sounds and copy belong to Ember: we copy the **mechanics and grammar**, never the assets.
Local screenshots and the site's CSS/JS for study are in `captures/` (git-ignored, not published).

## The three-state flow

| # | State | What happens | Our version |
|---|-------|--------------|-------------|
| 1 | **Still** (`#state-still`) | Full-bleed surreal photo: a white cube room cut into a snow peak, a man at a CRT, a fireplace, under a deep blue sky. One CTA, `[ join ember ]`, centred near the top, fading in after 1.5 s (`rgba(255,255,255,.85)`, VT323 1.1rem, tracking .15em). | Symmetric white corridor drawn in CSS 3D, hanging sign `[ clock in ]`. |
| 2 | **Zoom video** (`#state-video`) | Click → a video zooms the camera into the CRT. `[ skip ]` bottom-right (black at .45 alpha because the corner stays snow-white). Esc skips. The fireplace audio ramps with the video. | Camera dolly down the corridor (3.6 s, ease-in-out cubic, faint footstep bob), `[ skip ]` chip, Esc skips. |
| 3 | **Terminal** (`#state-terminal`) | The CRT screen fills the window: DOS blue, scanlines, phosphor glow, auto-typed lines, numbered menu. | Terminal grows out of the CRT glass with a `clip-path` expand (0.8 s), MDR navy + cyan. |

States are stacked `position: fixed` layers that cross-fade (`opacity 1s ease`).

## Terminal anatomy (home)

```
[logo cube]                                   FIRE [▮▮ switch]

EMBER / COHORT ONE / FEB–MAR 2027
EARLY APPLICATIONS OPEN, DON'T BE SHY
█[1] APPLY█                       ← active item, inverse block
 [2] WTF IS EMBER
 [3] COHORT ZERO > LORENZO AND IVAN.MOV   ← dim hint, cycles names
 [4] EVENTS
┌ backed cohort zero ─────────────── [x] ┐  ← pixel-chrome window
│  partner logos                          │
└─────────────────────────────────────────┘
──────────────────────────────────────────────
      [ INSTAGRAM ]   [ LINKEDIN ]   [ PRIVACY ]
                                              ▪ ← dead pixel (right edge, 38%)
```

## Tokens read from their CSS

| Token | Value | Use |
|-------|-------|-----|
| Screen | `#0000AA` (CGA/DOS blue) | Whole terminal ground, also behind header/footer bars |
| Ink | `#FFFFFF` | Text, borders, inverse fills |
| Muted ink | `rgba(255,255,255,.62)` | Footer links, sound toggle off; commented as 5.32:1 on the blue (AA) |
| Faint rules | `rgba(255,255,255,.12)` | Footer top border, anchor bar border |
| Glow | `0 0 2px rgba(255,255,255,.95), 0 0 8px rgba(200,220,255,.7), 0 0 20px rgba(160,190,255,.3)` | text-shadow on all terminal text |
| Scanlines | `repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0,0,0,.25) 2px 4px)` on `#crt-screen::before`, z-index 10 over everything | CRT texture |
| Image veil | `saturate(.72) contrast(1.06)` + scanlines + `rgba(0,0,170,.16)` overlay | Photos inside the screen (event cards) |
| Type | VT323 only, self-hosted, `font-display: block` | Everything on the terminal |
| Size | `clamp(20px, 2.2vw, 30px)`, desktop `clamp(18px, min(2.2vw, 3.3vh), 30px)` | Body follows width *and* height so short laptops fit the menu |
| Leading | 1.75 | Terminal body |
| Content width | `max-width: 1100px`, padding `clamp(32px,4vw,60px)` | Left-aligned column, right side left empty |

## Components and behaviours

- **Typing**: `autotype(lines, container, cb, charDelay = 22, lineDelay = 120)`. A blinking block cursor (`0.6em × 1em`, `blink 1s step-end`) follows the text.
- **Keyclick sound**, synthesized in Web Audio: a 12 ms noise burst through a bandpass at 3200 Hz (Q 1.4, gain .14), plus a 190 Hz click (8 ms). **Select sound**: a 350 Hz sine for 80 ms plus a 20 ms noise transient.
- **Ambient sound**: a looping fireplace mp3 that starts on the first interaction, with a ramp tied to the intro video. **FIRE toggle**: a label plus a switch whose knob jumps in `steps(3)` "like a physical switch". When switched off, pixel smoke puffs (five 3×3 px squares) rise from it.
- **Menu items**: `padding: .3em .5em`. On hover or active: background white, text blue, no glow. Number keys select. The first item starts active.
- **Supporter window**: 2 px white border. Title bar 28 px, white, with blue lowercase text over faint stripes. Close box with a 5×5 pixel X (SVG, `shape-rendering: crispEdges`). The body has **no fill**: the blue and the scanlines show through, "so it reads as a cut-out of the screen rather than an object on top". It reserves its space before it appears so nothing jumps.
- **Footer**: `[ INSTAGRAM ] [ LINKEDIN ] [ PRIVACY ]`, centred, 14–18 px, tracking .08em, muted ink.
- **Dead pixel**: an 11 px square at the right edge, 38% down, opacity .55, flickering on a 7 s `steps(1)` loop. It sits above the scanlines.
- **Anchor bar (subpages)**: a sticky row of section links at .55 opacity, ending with a `[ APPLY ]` CTA.
- **Section titles**: `▒▒▒▒ MANIFESTO ▒▒▒▒`, blocks filling a fixed 16.5em width on both sides.
- **List items**: `> ` prefix with a hanging indent (`padding-left: 3ch; text-indent: -3ch`).
- **FAQ**: an accordion. The question underlines on hover; the answer is indented at .85 opacity.
- **Apply form**: terminal inputs with `> LABEL *` prompts, a dashed placeholder line, and a block `caret-shape`. Week picker: `FEB [ ] 01 02 …` rows that invert on hover. Radio rows: `( ) …`. A sticky `[ SEND ] [ BACK ]` bar.
- **Events archive**: bordered cards (`1px rgba(255,255,255,.5)`). A 172 px thumbnail veiled with blue and scanlines; the date is tracked at .5 opacity; then the title, a short 3.2em rule, the body at .75, meta at .42, and `[ event page → ]`. On hover the border brightens and glows (no inverse, because the card itself is not a link).
- **Cohort Zero**: the menu hint cycles resident names, and hovering previews a muted video in a white-bordered window (`c0-peek`). Opening it gives a folder of `.mov` "files" in the same window device.
- **Crawl copy**: the full text sits in a hidden `<main>` for search engines and LLMs, generated from the site copy.
- **Accessibility**: 44 px tap targets via the padding/negative-margin trick, contrast ratios noted in comments, `prefers-reduced-motion` respected.

## Voice

Short, uppercase status lines; first person, candid, a little irreverent ("DON'T BE SHY", "What the fuck is Ember?", "No slides, just the facts"). Labels are commands or files (`LORENZO AND IVAN.MOV`).

## What we kept, adapted, dropped

| Ember | Us | Why |
|-------|----|-----|
| Photo + video intro | CSS 3D corridor + dolly | No photo or video assets of our own. The corridor is the Severance image the user asked for |
| DOS blue | MDR navy `#04101c` + cyan phosphor `#c4f5ff` | User choice, 2026-12-10 |
| Fireplace | Office "HUM" (brown noise + 120/240 Hz tube buzz) | The severed floor's ambience |
| Cube logo | Michroma wordmark in a capsule | Our own identity, no copy of their mark |
| Supporter window | "now refining" window | Same device, our content |
| Events cards | (not used yet) | A candidate pattern for a future projects list or blog |
| Apply form | (not used) | A personal site has no application flow |
| Lavender dead pixel | Orange dead pixel | The one warm colour, per the Severance palette logic |
