---
name: Nicolò Gandini · Personnel File
description: A severed-floor workstation. Clock in down a white corridor, enter the CRT, read the record on an MDR terminal.
colors:
  navy: "#04101c"
  navy-lift: "#0b2338"
  navy-deep: "#020910"
  ink: "#c4f5ff"
  ink-dim: "rgba(196, 245, 255, 0.64)"
  ink-faint: "rgba(196, 245, 255, 0.16)"
  cyan: "#62d8f7"
  orange: "#ff6a2b"
  wall: "#edf1ef"
  end-wall: "#f3f6f5"
  ceiling: "#dfe5e3"
  skirting: "#ccd5d1"
  carpet: "#42604c"
  plastic: "#e8e2d3"
  divider: "#9fb4a9"
  chair: "#e2552c"
  trackball: "#25363c"
  trackball-highlight: "#5f7a82"
  plaque-paper: "#f8faf9"
  plaque-ink: "#22332f"
  sign-ink: "#52645e"
  lobby-ink: "#0f2a31"
  lobby-ink-lit: "#163d47"
  lobby-paper: "#e9f6f8"
  sign-wire: "#a9b6b2"
typography:
  terminal:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(18px, min(2.05vw, 3.25vh), 28px)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
    fontFeature: "\"liga\" 0, \"clig\" 0"
  terminal-meta:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.84em"
    fontWeight: 400
    lineHeight: 1.3
  terminal-label:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(15px, 1.25vw, 18px)"
    fontWeight: 400
    letterSpacing: "0.08em"
  window-bar:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.72em"
    fontWeight: 400
    letterSpacing: "0.06em"
  record-body:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.5
  lobby-sign:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(22px, 2vw, 30px)"
    fontWeight: 400
    letterSpacing: "0.14em"
  wordmark:
    fontFamily: "Michroma, Eurostile, Microgramma, sans-serif"
    fontSize: "clamp(12px, 1.05vw, 16px)"
    fontWeight: 400
    letterSpacing: "0.34em"
  plaque:
    fontFamily: "Michroma, Eurostile, Microgramma, sans-serif"
    fontSize: "25px"
    fontWeight: 400
    letterSpacing: "0.3em"
  end-wall-mark:
    fontFamily: "Michroma, Eurostile, Microgramma, sans-serif"
    fontSize: "58px"
    fontWeight: 400
    letterSpacing: "0.42em"
rounded:
  none: "0px"
  capsule: "999px"
  crt-glass: "14px / 18px"
  crt-aperture: "16px"
spacing:
  pad-x: "clamp(18px, 4vw, 60px)"
  hang: "2ch"
  line: "1em"
  item: "1.1em"
  section: "2.2em"
  window-top: "1.8em"
components:
  menu-item:
    textColor: "{colors.ink}"
    typography: "{typography.terminal}"
    rounded: "{rounded.none}"
    padding: "0.28em 0.5em"
  menu-item-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  button-bracket:
    textColor: "{colors.ink}"
    typography: "{typography.terminal}"
    rounded: "{rounded.none}"
    padding: "0.15em 0.35em"
  button-bracket-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  footer-link:
    textColor: "{colors.ink-dim}"
    typography: "{typography.terminal-label}"
    padding: "0.3em 0.2em"
  footer-link-hover:
    textColor: "{colors.ink}"
  heading-inverse:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
    padding: "0 0.45em"
  window-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
    typography: "{typography.window-bar}"
    padding: "0.04em 0.4em 0.04em 0.5em"
  window-file:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ink}"
    width: "min(36em, 100%)"
  bin:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.2em 0.5em 0.4em"
  bin-hot:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
    rounded: "{rounded.capsule}"
    padding: "0.55em 0.3em 0.55em 0.64em"
  wordmark-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  lobby-sign:
    backgroundColor: "{colors.lobby-ink}"
    textColor: "{colors.lobby-paper}"
    typography: "{typography.lobby-sign}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  lobby-sign-hover:
    backgroundColor: "{colors.lobby-ink-lit}"
    textColor: "{colors.ink}"
  plaque:
    backgroundColor: "{colors.plaque-paper}"
    textColor: "{colors.plaque-ink}"
    typography: "{typography.plaque}"
    rounded: "{rounded.none}"
  dead-pixel:
    backgroundColor: "{colors.orange}"
    size: "6px"
---

# Design System: Nicolò Gandini · Personnel File

## Overview

**Creative North Star: "The Severed-Floor Workstation"**

The site is two rooms joined by one camera move. The first is a corridor: a symmetric, one-point-perspective hallway of white walls, cold green carpet and flat fluorescent ceiling panels, with extended-sans door plaques naming the sections and a toy-like cassette-futurist CRT with a keyboard and a trackball on a desk at the vanishing point. The second is the inside of that CRT: an MDR-style terminal on navy-black glass, where everything is cyan phosphor text with glow and scanlines, set in one bitmap face. The visitor clocks in, walks the corridor, and the terminal grows out of the glass to fill the window.

Both rooms are calm, cold and orderly, and both are faintly funny. The corridor is bright, flat and quiet, shaded only by face brightness and soft contact shadows. The terminal is dense, typed and stepped: text arrives character by character, controls are bracketed words, selection is a solid inverse block, and windows are pixel chrome. Exactly one warm colour exists in the whole building, and it appears only where something is off: the orange chair, the dead pixel, the sample-data marker.

The reference is pinned by the user (the joinember.it concept, a Severance homage). The world is an homage, not a brand: it carries no show names, logos or assets.

**Key Characteristics:**
- Two palettes, never mixed: a pale cool corridor and a navy-and-phosphor terminal.
- Two voices: VT323 for everything the terminal says, Michroma for signage and the wordmark.
- A text-only symbol vocabulary: `[ ]`, `[n]`, `> `, `- `, a block cursor, and one 5x5 pixel X.
- One eased camera dolly and one eased CRT expansion; every UI transition after that is stepped.
- Phosphor glow and scanlines are the material of the screen, not decoration.
- Orange marks the one thing that is wrong in each room.

## Colors

A pale, cool, slightly green office in daylight fluorescents, and inside it a navy-black screen lit by one cyan-white phosphor.

### Primary
- **Phosphor Ink** (`ink`): the terminal's only text colour, the fill of every inverse block (active menu item, hovered button, window title bar, inverse sub-heading, hot bin), the stroke of every frame and meter, and the field's digits. The terminal has no second text hue.
- **Phosphor Halo** (`cyan`): light, not paint. It appears only inside glow (`text-shadow` and `box-shadow` halos at 20 to 90% alpha) and never as a text or fill colour.

### Secondary
- **Faded Phosphor** (`ink-dim`, ink at 64%): secondary text. Menu hints, metadata lines, row keys, anchor-strip and footer links at rest, the off state of the HUM switch, field coordinates.
- **Ghost Phosphor** (`ink-faint`, ink at 16%): hairlines only. The rule under the anchor strip, the rule over the footer, scrollbar thumbs, the double-rule echo on the number field. Never text.

### Tertiary
- **Signal Orange** (`orange`): the terminal's only warm colour. The 6px dead pixel on the glass and the sample-data status line on home (with an orange glow). Nothing else.
- **Chair Orange** (`chair`): the corridor's only warm colour. The one pulled-out chair at the desk.

### Neutral
- **MDR Navy** (`navy`): the terminal ground, the text colour inside every inverse block, the fill of the docked file window.
- **Glass Bloom** (`navy-lift`) and **Glass Edge** (`navy-deep`): the radial falloff of the screen, brightest slightly above centre, darkest at the bezel; also the small CRT on the desk.
- **Office White** (`wall`), **End Wall** (`end-wall`), **Ceiling Grey** (`ceiling`), **Skirting** (`skirting`): the corridor surfaces. The ceiling grey also fills the upper half of the lobby behind the 3D planes, so seams show ceiling, not black.
- **Cold Carpet** (`carpet`): the floor, with a fine fractal-noise texture, and the lower half of the lobby backdrop.
- **Cassette Plastic** (`plastic`): the CRT case and the keyboard. A desaturated cream, read as material, not accent.
- **Trackball Slate** (`trackball`) with **Trackball Highlight** (`trackball-highlight`): the trackball, a dark blue-grey ball lit from the upper left (highlight at 35% / 30%, solid to 18%, falling to slate by 60%).
- **Partition Green** (`divider`): the low partition behind the desk.
- **Plaque Paper** (`plaque-paper`) with **Plaque Ink** (`plaque-ink`): door plaques. **Sign Ink** (`sign-ink`): the end-wall mark.
- **Department Navy** (`lobby-ink`), **Lit Department Navy** (`lobby-ink-lit`), **Sign Paper** (`lobby-paper`), **Sign Wire** (`sign-wire`): the hanging `[ clock in ]` sign and the `[ skip ]` tab. The sign is the corridor's one dark object, a preview of the screen.

### Named Rules
**The One Warm Thing Rule.** Orange is the only warm hue on the site, and it marks what is off: the chair in the corridor, the dead pixel on the glass, the sample-data marker while mock content ships. No orange buttons, links, headings, hovers or highlights. The sample-data marker leaves with the mock content.

**The Single Phosphor Rule.** Terminal text is one ink at three strengths: full, 64%, 16% (16% for rules only). Emphasis is made by inversion (ink block, navy text), never by a second colour, weight or size jump.

**The Two Rooms Rule.** Corridor colours stay in the corridor and terminal colours stay in the terminal. The crossings are deliberate and few: the desk CRT shows the terminal palette, the hanging sign lights up in phosphor ink and glow on hover, and the favicon is the wordmark capsule with the dead pixel.

## Typography

**Display Font:** Michroma (with Eurostile, Microgramma, sans-serif)
**Body Font:** VT323 (with ui-monospace, SFMono-Regular, Menlo, monospace)

**Character:** A bitmap terminal face that does all the talking, and a wide, flat, extended sans that only ever names things, the way a building's signage does. Both are self-hosted, single-weight (400), under the SIL Open Font License.

### Hierarchy
- **End-wall mark** (Michroma 400, 58px in corridor units, tracked 0.42em, uppercase; 46px with 8px top padding in portrait): the name painted on the far wall.
- **Plaque** (Michroma 400, 25px in corridor units, tracked 0.3em, uppercase; 20px and 0.16em on phones): door plaques, one per section.
- **Wordmark** (Michroma 400, clamp 12px to 16px, tracked 0.34em, uppercase; 11px on phones): the capsule at the terminal's top left. Also the no-JavaScript record's `h1` at 20px, tracked 0.3em.
- **Terminal** (VT323 400, `clamp(18px, min(2.05vw, 3.25vh), 28px)`, line-height 1.3; `clamp(18px, 5vw, 21px)` at 600px and below): every line on the screen. Body lines cap at 64ch. Headings are not larger; they are framed (hatched title) or inverted (inverse sub-heading).
- **Terminal meta** (VT323, 0.84em, uppercase, dim): dates and places under an item.
- **Anchor strip and HUM** (VT323, 0.8em, tracked 0.06em and 0.12em, uppercase).
- **Window bar** (VT323, 0.72em, tracked 0.06em): window titles in navy on ink.
- **Coordinates** (VT323, 0.7em, tracked 0.1em, dim): the hex readout under the field.
- **Footer label** (VT323, clamp 15px to 18px, tracked 0.08em).
- **Lobby sign** (VT323, clamp 22px to 30px, tracked 0.14em, lowercase `[ clock in ]`).
- **Record body** (VT323, 22px, line-height 1.5, 68ch column): the no-JavaScript record.

### Named Rules
**The Two Voices Rule.** VT323 speaks: every sentence, control, label and the lobby sign. Michroma names: the wordmark, the end-wall mark, door plaques and the record's title. Michroma is always uppercase, always tracked 0.16em or wider, and never sets a sentence.

**The Character Grid Rule.** The terminal is a character grid. Ligatures are off (`font-variant-ligatures: none`). Indents, gutters and key columns are measured in `ch` (2ch hanging indents, 8ch key column, 1ch gaps). Hierarchy comes from case, inversion and hatching, never from bold or a larger size; smaller sizes (0.7em to 0.84em) only demote.

**The Uppercase Index Rule.** Labels, titles, menu items, list items, rows, window status lines and controls are uppercase; running prose stays in sentence case.

## Layout

**Corridor.** A fixed 900-unit-tall stage scaled to the viewport height, so the corridor composes the same on every screen; width follows the aspect ratio. Perspective is 800px from the centre: strict one-point, strictly symmetric. The corridor is 1400 units wide (760 in portrait), the desk set sits at depth 2300 scaled 1.45x (1.25x portrait). Door pairs face each other: PROJECTS and EXPERIENCE nearest, ABOUT and CONTACT next (deeper in portrait so they stay in frame). Blade signs hang at y -210 (landscape) and -300 (portrait), and the end-wall mark shrinks in portrait, so on phones the signs never overlap the mark. The workstation is the CRT, its keyboard, and a trackball sitting proud of the keyboard's right edge, next to the CRT, so it reads at eye level. The hanging sign is centred near the top (`clamp(52px, 10vh, 104px)` down); `[ skip ]` sits bottom right.

**Terminal.** A full-window column: header (wordmark left, HUM right), an optional anchor strip (only on views with more than one sub-section), the scrolling screen, a centred footer of bracketed links. Horizontal padding is `pad-x` everywhere. Content runs left-aligned in one column capped at 64ch; windows cap at 36em. Vertical rhythm is in em: 1em between paragraphs, 1.1em before an item, 2.2em before a new title, 2em before an inverse sub-heading, 1.8em before a window.

**Projects (MDR).** The screen stops scrolling and becomes a fixed instrument: intro line, file bar, the number field (flexes to fill, minimum 9em), coordinates row, and a row of bins (`auto-fit, minmax(5.4em, 1fr)`). An opened file docks centred over the field.

**At 600px and below.** The terminal type steps to `clamp(18px, 5vw, 21px)`, the MDR view scrolls again, the field is 38vh tall, bins go two per row, the left coordinate is hidden, and an opened file docks as a bottom sheet (full width, up to 78vh). The dead pixel moves to 52% down.

**Without JavaScript.** The record renders as a single 68ch column of VT323 on navy with glow, Michroma `h1`, and the same 8ch key column for facts.

## Elevation & Depth

The terminal is flat glass: no drop shadows, no layered cards. Depth is light. Text and frames emit a phosphor halo, a scanline layer sits over everything (including windows, so they read as part of the glass), a heavy inset vignette darkens the bezel, and the ground blooms radially from slightly above centre. The corridor is a real 3D scene: box faces are shaded by fixed brightness per face (top 1.05, left 0.9, right 0.8, back 0.76, bottom 0.6), and only objects that hang or stand off a surface cast a soft contact shadow.

### Shadow Vocabulary
- **Phosphor glow** (`text-shadow: 0 0 2px rgba(196,245,255,.9), 0 0 9px rgba(98,216,247,.5), 0 0 22px rgba(98,216,247,.2)`): all terminal text at rest. Removed inside inverse blocks.
- **Frame glow** (`box-shadow: 0 0 14px rgba(98,216,247,.22)`): windows. The wordmark uses `0 0 10px` at .25; hatches use `0 0 8px` at .45; the cursor and HUM knob use `0 0 6px` at .8.
- **Dead-pixel glow** (`box-shadow: 0 0 6px rgba(255,106,43,.85)`): the dead pixel only. The sample-data line uses `text-shadow: 0 0 8px` at .45 in the same orange.
- **Scanlines** (`repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0,0,0,.26) 2px 4px)`): one layer over the whole screen.
- **Bezel vignette** (`box-shadow: inset 0 0 14vmin rgba(0,0,0,.6)`): one layer over the whole screen, flickering faintly.
- **Plaque contact** (`box-shadow: 0 14px 22px -14px rgba(20,40,36,.45)`): door plaques.
- **Sign contact** (`box-shadow: 0 10px 24px -12px rgba(15,42,49,.6)`): the hanging sign.

### Named Rules
**The Light Not Shadow Rule.** Inside the terminal, nothing casts a shadow; things glow. The detector's dark-glow and repeating-stripes findings on this site are this rule at work and are sanctioned in `.impeccable/config.json`.

**The Glass Covers Everything Rule.** Scanlines and vignette sit above every terminal layer except the dead pixel's own stacking, so windows and the field read as images on the same glass.

## Shapes

Square by default. Terminal frames are 2px ink strokes (windows, file bar, bins, the field's top and bottom rules); small instruments are 1px (meters, the HUM switch, the window close box). Round appears only where the physical object is round: the wordmark capsule (999px), the CRT glass on the desk (14px / 18px), the trackball (a 30-unit box with fully rounded faces, which reads as a ball from any angle), the aperture the terminal grows out of (16px, flattening to 0 as it expands), and the favicon. Pixel geometry is literal: the close X is a 5x5 grid drawn with `crispEdges`, meters fill in discrete 0.5em cells, hatches are 2px ink lines on a 4px period.

## Components

Every terminal control is a word in brackets or a numbered line, and every active or hovered state is the same inversion: ink block, navy text, glow off. Transitions on these are 0.08s colour swaps, effectively instant.

### Bracketed Buttons
- **Shape:** square, no border, `[ LABEL ]` written into the text, uppercase.
- **Rest:** ink text with glow (`0.15em 0.35em` padding).
- **Hover / Focus:** inverse block. Focus outline is suppressed in favour of the block; elsewhere focus is a 1px dashed outline at 3px offset.
- **Footer variant:** dim at rest, full ink with glow on hover; `[ GITHUB ]`, `[ LINKEDIN ]`, `[ CLOCK OUT ]`.

### Numbered Menu
- **Style:** one line per view, `[1] PROJECTS > 7 files to refine`: index in brackets, uppercase label, dim hint after a `> `.
- **Active:** inverse block; the hint dims to navy at 62%. The first item starts active; arrow keys move the block; `[0] BACK` and `[0] HOME` return.

### Lines and Prefixes
- **Item:** `> ` prefix with a 2ch hanging indent, uppercase.
- **Sub-point:** `- ` prefix, 4ch indent.
- **Fact:** `> ` prefix, 2ch hanging indent, sentence case.
- **Row:** 8ch dim key, value beside it, uppercase.

### Hatched View Title
The view's name in uppercase between two hatch blocks (`clamp(3em, 9vw, 7em)` wide, 0.95em tall, horizontal ink lines 2px on a 4px period, with glow). Exposed to assistive tech as a level-1 heading.

### Inverse Sub-heading
A section name set as a tight ink block with navy text (`0 0.45em` padding), 2em above. Used for WORK, SCHOOL, OUTSIDE WORK and similar.

### Pixel-chrome Windows
- **Frame:** 2px ink border, frame glow, max 36em. The body has no fill, the screen shows through; only the docked file window takes navy so it can sit over the field.
- **Title bar:** ink bar with faint navy scanlines, navy text at 0.72em, title in lowercase file style (`now refining`, `gobbo.file`).
- **Close:** a 1.15em box with a 1px navy stroke holding the 5x5 pixel X; hover inverts to a navy box with an ink X; the hit area extends 10px beyond the box.
- **Entry:** wipes open top to bottom in 6 steps over 0.32s.

### Stepped Meter
A 1px ink frame with a 2px inset; the fill is 0.5em ink cells with 0.14em gaps. Used for thesis progress, the file bar's percent refined, and each bin. Bin meters fill in 8 steps over 0.6s.

### MDR Field and Bins
- **Field:** drifting VT323 digits on the glass between two 2px ink rules echoed by faint rules 5px outside. A pointer lens swells digits under it; each project's "scary" cluster breathes; hovering a cluster or its bin heats both. Crosshair cursor; pointer cursor when hot. Coordinates read as two hex values.
- **File bar:** `PROJECTS.MDR`, `N% REFINED`, a meter, in a 2px frame.
- **Bins:** square 2px frames, a dim two-digit number (`01`), the uppercase name, a meter. Hot and hover invert. On refining, the cluster's digits fly into the bin (staggered 35ms, 650ms each), the bin flashes inverse in 2 steps three times, then the file opens.

### Wordmark Capsule
Michroma `GANDINI`, uppercase, tracked 0.34em, in a 2px ink pill with glow. Hover inverts to an ink pill with navy text. The favicon repeats it: an outlined capsule on navy with an orange pixel inside.

### HUM Switch
`HUM` label beside a 1.9em by 0.9em 1px-framed slot with a glowing ink knob. On: knob right, full ink. Off: knob left, everything dim, no glow. The knob travels in 3 steps over 0.2s. It is a toggle button with `aria-pressed`.

### Block Cursor
A 0.55em by 0.95em ink block with glow, blinking with `steps(1)` on a 1s cycle, riding the end of the line being typed and resting after the last typed line.

### Dead Pixel
A 6px orange square with orange glow, fixed on the glass near the right edge at 38% down (52% on phones). Decorative and hidden from assistive tech.

### Corridor Signage
- **Door plaques (blade signs):** Michroma uppercase on plaque paper with a 3px grey rule and plaque contact shadow, standing off the wall facing down the corridor so they read from the door: PROJECTS, EXPERIENCE, ABOUT, CONTACT. They hang higher in portrait (y -300 instead of -210) to stay clear of the end-wall mark.
- **End-wall mark:** `GANDINI` in sign ink on the far wall above the desk; 46px with 8px top padding in portrait.
- **Hanging sign:** `[ clock in ]` in VT323 lowercase on department navy with sign paper text, hung from the ceiling by two thin wires at 18% and 82% of its width. Hover and focus light it: lit navy ground, phosphor ink text with glow, dashed outline 4px out. Enter also clocks in. `[ skip ]` uses the same material, bottom right, only during the walk; Escape also skips.

### Motion Grammar
- **Lights on:** returning to the lobby, a near-black overlay flickers off over 1.15s (full, .25, .9, .08, .55, then clear by 52%), linear.
- **Camera dolly:** one walk down the corridor to the CRT, 3.6s, cubic ease-in-out, with a footstep bob (3 units, 9 cycles) that settles as it lands. Skippable at any time.
- **CRT expansion:** the terminal is clipped to the desk CRT's glass rectangle (16px round) and expands to full window over 0.8s on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Typing:** each view types its lines at no slower than 90 characters per second and fast enough that no view takes more than about 2.2s; a key click every third character. Any key or click completes it.
- **Stepped UI:** after the expansion, every transition is stepped: windows wipe in `steps(6)`, the MDR bar `steps(5)`, meters `steps(8)`, the HUM knob `steps(3)`, bins flash `steps(2)`, the cursor and screen flicker `steps(1)`. Colour swaps on controls are 0.08s to 0.12s.
- **Screen flicker:** the vignette layer dips to 88% and 93% for one frame twice in an 8s loop.
- **Reduced motion:** no lights-on flicker, no dolly (the terminal opens directly), the expansion becomes a 0.3s fade, typing is instant, windows and bars appear without wipes, the cursor does not blink, the field holds still, meters jump.

### Sound
All sound is synthesized with Web Audio; there are no audio files. Nothing plays before a visitor gesture; HUM silences everything and the choice persists.
- **Office hum:** low brown noise through a 380 Hz low-pass plus faint 120 Hz and 240 Hz fluorescent buzz, fading in over 1.6s.
- **Key click:** a 12ms band-passed noise tick at 3.2 kHz while text types.
- **Select:** a 360 Hz tone (80ms) with a short 1.8 kHz tick on navigation.
- **Refine:** three rising tones (520, 660, 880 Hz) 70ms apart when a file is refined.

## Do's and Don'ts

### Do:
- **Do** write every terminal control as bracketed or numbered text (`[ GITHUB ]`, `[1] PROJECTS`, `[0] BACK`) and show its active state as the ink-block inversion.
- **Do** keep terminal text to one ink at full, 64% and (for rules only) 16% strength, with the phosphor glow on at rest and off inside inverse blocks.
- **Do** mark headings with the hatched title or the inverse sub-heading, never with size or weight.
- **Do** step every UI transition with `steps()`; reserve easing for the camera dolly and the CRT expansion.
- **Do** keep Michroma uppercase and tracked 0.16em or wider, on names only.
- **Do** keep orange to the chair, the dead pixel and the sample-data marker, and remove the marker with the mock content.
- **Do** honour reduced motion with the same record: no dolly, no wipes, no blinking, instant typing.
- **Do** start sound only after a gesture and keep HUM able to silence all of it.

### Don't:
- **Don't** add a second warm colour, or use orange for buttons, links, hovers or highlights.
- **Don't** use cyan as a text or fill colour; it is the colour of the glow only.
- **Don't** set sentences, lowercase or body text in Michroma.
- **Don't** add rounded cards, drop shadows or filled panels inside the terminal; frames are 2px or 1px square ink strokes and window bodies are transparent.
- **Don't** add icon fonts or pictogram glyphs; the symbol set is `[ ]`, `[n]`, `> `, `- `, the block cursor and the 5x5 pixel X.
- **Don't** ease UI transitions smoothly or add a second camera move.
- **Don't** remove the phosphor glow or the scanlines to satisfy a generic dark-glow or stripes check; they are the screen's material and sanctioned in `.impeccable/config.json`.
- **Don't** use show names, logos or assets; the world is an homage, not a brand.
