---
name: Nicolò Gandini · Personnel File
description: The browser window is an MDR monitor in old off-white moulded plastic. Inside, the record is a field of numbers you refine into bins.
colors:
  navy: "#04101c"
  navy-lift: "#0b2338"
  navy-deep: "#020910"
  ink: "#c4f5ff"
  ink-dim: "rgba(196, 245, 255, 0.64)"
  ink-faint: "rgba(196, 245, 255, 0.16)"
  cyan: "#62d8f7"
  orange: "#ff6a2b"
  plastic: "#eceae3"
  plastic-light: "#f6f5f0"
  plastic-shade: "#dbd8ce"
typography:
  terminal:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(18px, min(1.9vw, 3vh), 26px)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
    fontFeature: "\"liga\" 0, \"clig\" 0"
  terminal-meta:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.84em"
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.78em"
    fontWeight: 400
    letterSpacing: "0.14em"
  bin-name:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8em"
    fontWeight: 400
    lineHeight: 1.1
  status:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.7em"
    fontWeight: 400
    letterSpacing: "0.1em"
  window-bar:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.72em"
    fontWeight: 400
    letterSpacing: "0.06em"
  footer-link:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(14px, 1.1vw, 17px)"
    fontWeight: 400
    letterSpacing: "0.08em"
  record-title:
    fontFamily: "Michroma, Eurostile, Microgramma, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    letterSpacing: "0.3em"
  record-body:
    fontFamily: "VT323, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  oval: "50%"
  glass: "clamp(14px, 3vw, 40px) / clamp(16px, 3.6vw, 48px)"
spacing:
  bezel: "clamp(10px, 2.4vw, 36px)"
  chin: "clamp(20px, 2.6vw, 34px)"
  bevel: "clamp(4px, 0.75vw, 10px)"
  pad-x: "clamp(14px, 3vw, 48px)"
  gap: "0.5em"
  indent: "2ch"
  key-column: "8ch"
components:
  tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.45em"
  tag-done:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ink-dim}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.45em"
  bin:
    textColor: "{colors.ink}"
    typography: "{typography.bin-name}"
    rounded: "{rounded.none}"
    padding: "0.2em 0.55em 0.45em"
  bin-hot:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  wordmark:
    textColor: "{colors.ink}"
    width: "6.5em"
    height: "1.4em"
  wordmark-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
    rounded: "{rounded.oval}"
  button-bracket:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.15em 0.35em"
  button-bracket-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  window:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "min(44em, calc(100% - 2 * var(--pad-x)))"
  window-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
    typography: "{typography.window-bar}"
    padding: "0.04em 0.4em 0.04em 0.5em"
  tab:
    textColor: "{colors.ink-dim}"
    typography: "{typography.label}"
    padding: "0.15em 0.45em"
  tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.navy}"
  footer-link:
    textColor: "{colors.ink-dim}"
    typography: "{typography.footer-link}"
    padding: "0.3em 0.2em"
  footer-link-hover:
    textColor: "{colors.ink}"
---

# Design System: Nicolò Gandini · Personnel File

## Overview

**Creative North Star: "The Refinement Floor"**

The browser window is the monitor. An old off-white moulded-plastic bezel, a little grimy, rims every edge of the viewport, lit from above and shaded toward its base. Inside the bezel is curved navy glass with cyan phosphor, scanlines and a soft highlight. The whole site is one refinement file on that glass: a field of drifting digits in which a few clusters are "scary", tagged with the section they hold. Refining a cluster flies its digits into a bin below; the bin then drills the field down one level (sections, then projects) or opens a pixel-chrome file window over the field. Text only ever arrives inside those files.

The world is calm, cold, orderly and faintly funny. The field leads and the record follows. Everything on the glass is one phosphor ink, and every active state is the same inversion: an ink block with navy text. After one CRT power-on, motion is stepped, the way a cheap terminal redraws. Nothing on the monitor is warm: the screen is all phosphor, the case all cream.

The world is an homage, not a brand: the show is named only in the help file, and none of its logos or assets appear. The globe emblem is the one drawn homage, hand-made with the surname in place of the company name. The research behind it (palettes, symbols, references) is archived in `docs/design-research/`; this file records only what the build ships.

**Key Characteristics:**
- Two materials, never mixed: off-white plastic outside the glass, navy and phosphor inside it.
- Two voices: VT323 for everything the screen says, Michroma for names pressed or printed on the hardware.
- A text-only symbol vocabulary: `[ ]`, `[n]`, `> `, `- `, `·`, a block cursor and one 5x5 pixel X. The globe emblem is the one drawn mark.
- Inversion is the only emphasis: tags, hot bins, the active tab and hovered controls are ink blocks.
- Two continuous motions, the CRT power-on and the pour into a bin; every other transition is stepped.
- Phosphor glow and scanlines are the material of the glass, not decoration.

## Colors

An off-white plastic case around navy-black glass lit by one cyan-white phosphor.

### Primary
- **Phosphor Ink** (`ink`): the screen's only text colour, the stroke of every frame, rule and meter, the field's digits, and the fill of every inverse block (tags, hot and hovered bins, the active tab, window title bars, hovered buttons and the wordmark on hover).
- **Phosphor Halo** (`cyan`): light, not paint. It appears only inside glow (text-shadow, box-shadow and the field's drop-shadow, at 20% to 90% alpha) and never as a text or fill colour.

### Secondary
- **Faded Phosphor** (`ink-dim`, ink at 64%): secondary text. The status row, bin numbers, row keys, tabs at rest, footer links at rest, the text of a refined tag, the HUM switch when off.
- **Ghost Phosphor** (`ink-faint`, ink at 16%): hairlines only. The rule under the window tabs and the scrollbar thumb. Never text.

### Tertiary
- **Signal Orange** (`orange`): the only warm colour, kept off the page. It survives only as the pixel inside the favicon capsule.

### Neutral
- **MDR Navy** (`navy`): the screen ground, the text inside every inverse block, and the fill of the file window and of a refined tag.
- **Glass Bloom** (`navy-lift`) and **Glass Edge** (`navy-deep`): the radial fall-off of the glass, brightest slightly above centre and darkest at the rim. Glass Edge is also the power-on backdrop.
- **Cassette Plastic** (`plastic`): the bezel body and the page ground behind the monitor.
- **Lit Plastic** (`plastic-light`) and **Plastic Shade** (`plastic-shade`): the top and base of the bezel's vertical gradient; the shade also forms the outer ring around the glass.

### Named Rules
**The One Warm Thing Rule.** Orange is the only warm hue, and it stays in the favicon. Nothing on the page is orange: no buttons, links, headings, hovers, highlights or indicator lights.

**The Single Phosphor Rule.** Text on the glass is one ink at three strengths: full, 64%, and 16% for rules only. Emphasis is inversion (ink block, navy text), never a second colour, a heavier weight or a size jump.

**The Plastic Outside Rule.** Plastic tokens live only on the bezel (body and rim) and screen tokens only inside the glass. The two meet at the bevel and its dark seam, and nowhere else.

## Typography

**Display Font:** Michroma (with Eurostile, Microgramma, sans-serif)
**Body Font:** VT323 (with ui-monospace, SFMono-Regular, Menlo, monospace)

**Character:** A bitmap terminal face does all the talking; a wide, flat, extended sans only names things, like lettering moulded into a case. Both are self-hosted, single-weight (400), under the SIL Open Font License.

### Hierarchy
- **Terminal** (VT323 400, `clamp(18px, min(1.9vw, 3vh), 26px)`, line-height 1.3; `clamp(17px, 4.8vw, 20px)` at 600px and below): every line on the glass. All other screen sizes are em fractions of it. Lines inside windows run the window's full width; elsewhere they cap at 64ch.
- **Field digits** (VT323, 0.66 of the field cell; the cell is a twentieth of the field width, clamped to 28px to 66px): drawn on canvas, so they scale with the field, not with the type ramp.
- **Bin name** (0.8em, line-height 1.1, uppercase, balanced wrap) over a **bin number** (0.74em, dim, two digits).
- **Label** (0.78em, uppercase): cluster tags tracked 0.14em; window tabs tracked 0.06em.
- **Terminal meta** (0.84em, uppercase, dim): place and dates under an item.
- **Window bar** (0.72em, tracked 0.06em): the file name, lowercase, in navy on ink.
- **Status** (0.7em, tracked 0.1em, uppercase, dim): coordinates and the tip.
- **HUM and `[?]`** (0.8em, tracked 0.12em, uppercase).
- **Footer link** (`clamp(14px, 1.1vw, 17px)`, tracked 0.08em).
- **Emblem lettering** (Michroma 400, 92 units in the emblem's 1000-unit box, tracked 8 units, stroked to weight): `GANDINI` inside the globe. It is drawn artwork, so it scales with the emblem, not with the type ramp.
- **Record** (no JavaScript): VT323 22px, line-height 1.5, in a 68ch column; Michroma 20px tracked 0.3em for the title.

### Named Rules
**The Two Voices Rule.** VT323 speaks: every sentence, control, label, digit and file. Michroma names: the emblem's lettering and the record's title. Set as type, Michroma is always uppercase and tracked 0.3em or wider; the emblem's lettering is drawn artwork and keeps its own tight tracking. Michroma never sets a sentence.

**The Character Grid Rule.** The screen is a character grid. Ligatures are off (`font-variant-ligatures: none`). Indents, gutters and key columns are measured in `ch`: 2ch hanging indents, 4ch for sub-points, an 8ch key column, 1ch gaps. Hierarchy comes from case and inversion; smaller sizes (0.7em to 0.84em) only demote.

**The Uppercase Index Rule.** Tags, bins, tabs, status lines, rows, items and controls are uppercase. Running prose stays in sentence case. File names in window bars are lowercase (`experience.file`), like names on a disk.

## Layout

**The monitor.** The monitor is fixed to the viewport. The bezel is `bezel` on the top and sides, and `bezel` plus a deeper `chin` at the base (20–34px), like an old monitor's thicker base, where the maker's mark sits. The glass fills the rest, with elliptical corners.

**The glass.** A full-height column with four bands:
1. **Top bar.** A 2px ink frame, `max(clamp(12px, 2vw, 26px), 1em + 4px)` below the glass edge and inset by `pad-x`. It holds the emblem badge on the left, the file path in the centre (`[0] UP` before it when drilled down), the percent refined with a 6em meter, `[?]`, and HUM on the right.
2. **Floor.** The field flexes to fill, with a minimum of 9em, between two 2px ink rules. Under it sit the status row (coordinates left, tip right) and the bins.
3. **Bins.** Four equal columns at the root. On the projects level they auto-fit at `minmax(5.4em, 1fr)` with a 0.5em gap.
4. **Footer.** A centred row of bracketed links.

**Field levels.** The root field holds one cluster per section. `#/projects` redraws it with one cluster per project. The layout is seeded, so clusters sit in the same places on every visit; a jittered grid keeps them apart. Each tag goes in the clear gap below its cluster, otherwise above it, otherwise one row further out, and never overlaps another tag.

**File windows.** On wide screens a window covers the field exactly. Its top and height track the field (`--win-top`, `--win-h`), its width is `min(44em, 100% - 2 × pad-x)`, and it is centred. The bins stay in view below it.

**At 600px and below.** The type steps down and the file path and coordinates hide. The progress meter hides (the percentage stays) and the HUM label hides, so `[?]` and HUM fit. Under 340px the top bar's gap and side padding tighten. Crates go four per row at 3em × 2.2em, and the status row wraps. A file window docks as a bottom sheet at the foot of the glass, up to 78% tall. If the curved glass is off, the sheet is fixed, inset by the bezel and resting on the chin.

**Without JavaScript.** No monitor. The record renders as a single 68ch column of VT323 on navy with glow, using the same 8ch key column for facts.

## Elevation & Depth

Two kinds of depth, one per material. The plastic is lit from above: a vertical gradient from lit plastic to shade, a fine grime grain over all of it (an SVG noise tile at 160px), and faint brown wear where hands rest: the base and the corners. The glass is flat and gets its depth from light. Text and frames emit a phosphor halo, and the ground blooms radially. A 70px inset vignette darkens the rim, scanlines sit over every layer, and a soft highlight rests at the upper left. The only object that casts a shadow on the glass is the file window, because it floats over the digits.

### Shadow Vocabulary
- **Phosphor glow** (`text-shadow: 0 0 2px rgba(196,245,255,.9), 0 0 9px rgba(98,216,247,.5), 0 0 22px rgba(98,216,247,.2)`): all text on the glass at rest. Removed inside inverse blocks.
- **Field glow** (`filter: drop-shadow(0 0 3px rgba(98,216,247,.75))`): the canvas of digits.
- **Small glow** (`box-shadow: 0 0 6px rgba(98,216,247,.8)`): the block cursor and the HUM knob.
- **Window lift** (`box-shadow: 0 0 14px rgba(98,216,247,.22), 0 18px 40px rgba(0,0,0,.55)`): the file window only.
- **Bevel** (`.monitor::before`, `bevel` wide, 4–10px): a thin slope down into the tube, a vertical gradient from shadow under the top lip (`#9f9b8e`) to light at the base (`#f5f3ed`), with a 1px inset shadow and a 1px white lip. With the curved glass on, it bends with the tube, so it stays a thin rim at the corners.
- **Glass seam and bulge** (`box-shadow: inset 0 0 0 1px rgba(24,22,17,.8), inset 0 0 90px rgba(0,0,0,.8), inset 0 0 16px rgba(0,0,0,.6)`): a 1px dark seam where tube meets plastic, drawn inside the glass so it bends with it, and the convex glass falling off into shadow at its edges.
- **Glass sheen** (`.crt::after`): a soft reflection at the top left, a faint dome of light across the top, and corners darkened to 32%, so the glass reads convex.
- **Curved glass** (`js/glass.js`, an SVG `feDisplacementMap` on `.crt`): the whole screen, every layer of UI included, bends like a curved CRT tube seen through a wide-angle lens. Horizontal lines bow more the further they are from the middle row, vertical lines the further from the middle column, and the corners pull in by 2.7% of half the screen (`K`). At 600px and below the curve is 0.45 × `K`, so changing `K` moves both. Clicks go to what the visitor sees under the pointer, through the same curve. If frames average slower than 40ms, the glass goes flat. Only Chromium browsers get it (detected by `navigator.userAgentData`): Safari and every iPhone browser (all WebKit) tear the filter into stale patches, and Firefox draws it too slowly.
- **Scanlines** (`repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0,0,0,.26) 2px 4px)`): one layer over the whole glass.

### Named Rules
**The Light Not Shadow Rule.** On the glass, things glow; the file window's lift is the single cast shadow. The detector's dark-glow, repeating-stripes and cream-palette findings are this world's materials and are sanctioned in `.impeccable/config.json`.

**The Glass Covers Everything Rule.** Scanlines and the highlight stack above the field, tags and windows, so everything reads as an image on the same glass. Only the power-on flash sits above them. On phones the docked bottom sheet sits above the glass layers.

## Shapes

Square by default. Major frames are 2px ink strokes: the top bar, the field's rules, bins and windows. Small instruments are 1px: tags, meters and the HUM slot. Round appears only where the physical object is round. That means the globe emblem and its hover oval (50%), the glass with its elliptical corners, and the favicon's capsule. Pixel geometry is literal: the close X is a 5x5 grid drawn with `crispEdges`, and meters fill in 0.5em cells with 0.14em gaps.

## Components

Every control on the glass is a bracketed word, a number, or a framed instrument. Every hovered, hot or active state is the same inversion, applied instantly: ink block, navy text, glow off.

### Monitor Bezel
- **Body:** the off-white plastic gradient on all four edges, with the grime grain and the corner and base wear. The base is deeper (`chin`).
- **Bevel:** a thin slope down into the tube, in shadow at the top and lit at the base, with a 1px dark seam at the glass. Both bend with the curved glass.
- **Maker's mark:** `REFINEX`, a made-up brand, in Michroma thickened by a 7-unit stroke and cut by four horizontal gaps into five bands, like the striped logos on old computers. Charcoal `#4a4842` with a 1px white drop shadow below, so it reads pressed into the plastic. It sits centred in the chin, 11–18px tall. Decorative and hidden from assistive tech.

### Top Bar
A 2px ink frame holding the wordmark, the file path, the refined percentage with its meter, the `[?]` help link, and HUM, all uppercase with glow. Below 600px the percentage drops its meter so `[?]` and HUM fit.

### Wordmark Emblem
The top-left home link is the same globe emblem as the welcome screen, from one shared SVG `<symbol id="emblem">` drawn in `currentColor`. It is a badge laid over the top bar: its box keeps the bar's height (1.4em) and reserves the emblem's width (6.5em, 5.2em under 600px), and the emblem overhangs the bar above and below. A navy oval with a soft edge sits under it and hides the bar's frame where the badge covers it. The bar's top margin is at least the overhang (`1em + 4px`), so the badge never leaves the glass. Lines are heavier than on the welcome screen (`--emblem-line: 16px`, `--emblem-type: 12px` in emblem units), with a small cyan drop-shadow glow. Hover and focus invert it: a solid ink oval behind a navy emblem. The favicon still shows the older outlined capsule on navy with an orange pixel.

### Refinement Field (signature)
- **Curved glass:** the field bends with the rest of the screen (see Elevation & Depth). Pointing, hover and clicks are mapped through the same curve, so they reach the digit the visitor sees. Where the curved glass is off (Safari, Firefox), the field bends its own digits by the same curve, and they shrink by up to 20% and dim by up to 36% toward the corners. Tags, hover and the pour follow the bent positions.
- **Digits:** VT323 digits on a grid, each drifting slightly on its own phase. Calm digits draw at 78% strength. Scary digits draw at full strength, render at 1.35x at rest and breathe by about 7%. They also jitter faintly.
- **Hot:** pointing near a cluster, or at its bin, heats both. The cluster grows by another ×1.25 with a fast shiver. Its tag and bin turn hot, and the cursor changes from crosshair to pointer.
- **Lens:** the pointer swells the digits under it, by up to 2.15x at the centre and falling off over about 1.4 cells.
- **Coordinates:** the pointer position reads as two hex values in the status row.
- **Warm-up:** on first draw, each digit fades in within about 0.9s, in quarter steps over 0.7s.

### Cluster Tags
- **Rest:** an inverse chip, with an ink fill, navy text and a 1px ink border, set at the label size and tracked 0.14em. The root projects tag carries its count (`PROJECTS · 7`).
- **Hot:** adds a 2px ink outline at a 2px offset.
- **Refined:** goes hollow, with a navy fill, dim text and a dashed border. When hot, its text returns to full ink. The inverse chip marks work still to do.
- **Clickable:** a click on a tag picks its own cluster, never a neighbour's.
- **Hidden** while a file window is open.

### Bins
- **Shape:** small crates in a centred row, one per cluster. A crate is a 3.4em × 2.5em box (3em × 2.2em under 600px, four per row) with a 2px ink frame. Inside it are the dim two-digit number (`01`) and the fill level: stacked 0.2em ink bars whose height is the meter. The uppercase name sits under the crate. The crate's top edge is two 2px lid flaps hinged at the outer corners. The row has 0.9em of headroom for the open flaps.
- **Hot, hover and focus:** the crate inverts (ink fill, navy number and bars) and the name becomes an ink chip. Focus also draws a dashed outline around the name.
- **Refining (the pour):** the lid opens: the flaps swing up and out to ±125° in `steps(3)`, the crate stays dark inside and the name is chipped. The cluster locks still and lifts to 1.12× for 90ms, then drains nearest digit first, one every 24ms. Each digit takes 460ms: it moves sideways toward the crate at once (ease-out), then plunges between the flaps faster and faster (quadratic ease-in), shrinking to 60%. It vanishes at the crate's top edge; on phones it crosses over any crate above its own. Each digit that goes in raises the fill one share, with the drop sound. When the last digit is in, the bin sound plays and the file rises at once out of the still-open lid (see File Windows); a drill-down shuts the lid instead. One pour at a time; a pour that ends after the visitor has moved elsewhere opens nothing. A bin that is already refined skips the pour.

### Stepped Meter
A 1px ink frame with a 2px inset. The fill is a row of 0.5em ink cells with 0.14em gaps, set from a percentage. It appears in the top bar and in each bin. Bin meters fill in 8 steps over 0.6s.

### File Windows
- **Frame:** a 2px ink border with the window lift and a navy fill. It covers the field on wide screens and docks as a bottom sheet on phones.
- **Title bar:** an ink bar with faint navy scanlines, holding the lowercase file name in navy.
- **Title bar:** at least 34px tall.
- **Close:** a tab at the bar's right end, full bar height (34px), at least 44px wide, behind a 2px navy divider: the 5x5 pixel X and the label `CLOSE`, navy on ink. The whole tab is the button. Hover and focus invert it to navy with ink text and X.
- **Entry from a crate (the rise):** a file outline (2px ink frame, navy fill, an ink title strip) starts inside the crate, under the open lid; a refined bin, which skips the pour, opens its lid first and the outline waits 100ms. The outline rises 1.4 crate-heights in 2 steps, then grows to the window's frame in 4 steps, 440ms in all, and the lid shuts behind it. The window then shows in place, with no wipe, and the text types in. On phones the window is a bottom sheet over the crates, so the outline grows straight from the crate to the sheet's starting size in 4 steps over 280ms, and the sheet grows as it types. Escape during the rise removes the outline and opens nothing.
- **Entry otherwise** (a link, the `?` key, the back button): wipes open from top to bottom in 6 steps over 0.32s.
- **Body:** scrolls, with a thin ghost-phosphor scrollbar.

### Window Tabs
These are real `role="tab"` buttons. A file with more than one sub-section gets one tab per sub-section, and ArrowLeft and ArrowRight move between them. At rest a tab is dim and uppercase; on hover it turns full ink and underlined. The active tab is an inverse chip, and its focus ring is a 1px dashed ink outline at a 2px offset. A ghost-phosphor rule runs under the strip. A file with a single sub-section shows it instead as an **inverse sub-heading**: the name in a tight ink block.

### Lines and Prefixes
- **Item:** a `> ` prefix with a 2ch hanging indent, in uppercase.
- **Sub-point:** a `- ` prefix with a 4ch indent.
- **Fact:** a `> ` prefix with a 2ch hanging indent, in sentence case.
- **Row:** an 8ch dim key with the value beside it, in uppercase.
- **Links:** written as bracketed buttons (`[ CODE ]`).

### Bracketed Buttons and Footer Links
Text in brackets, uppercase, square, with no border. Hover and focus invert to an ink block; the inversion replaces the focus outline. Footer links (`[ GITHUB ]`, `[ LINKEDIN ]`) are dim at rest and full ink with glow on hover. Everywhere else, focus is a 1px dashed outline in the current colour at a 3px offset.

### Welcome Emblem
Once per visit (sessionStorage `welcomed`), after the power-on, a full-screen layer on the screen ground shows the emblem: an oval globe (rim, two straight latitude lines, two meridian ovals broken around the name) with `GANDINI` in Michroma thickened by a 9-unit ink stroke, plus a stepped meter that fills in `steps(8)`. It is the owner's chosen homage to the show's emblem, drawn as inline SVG; the help page credits it. It holds about 1.5s, then wipes away in `steps(6)`. Any key or click skips it, and the skipping key never picks a bin. Width `clamp(280px, 44vw, 640px)`.

### Help
`[?]` in the top bar, the `?` key, or `#/help` opens `help.file`: three tabs (Why this design, How to use it, Credits) read from the `#help` section of the record. Help is about the site, so it has no cluster or bin and never counts toward the percentage.

### HUM Switch
A `HUM` label beside a 1.9em × 0.9em slot with a 1px frame and a glowing ink knob. When on, the knob sits right at full ink. When off, it sits left and everything dims with no glow. The knob travels in 3 steps over 0.2s. It is a toggle button with `aria-pressed`.

### Block Cursor
A 0.55em × 0.95em ink block with the small glow. It blinks with `steps(1)` on a 1s cycle, rides the end of the line being typed, and rests after the last line.

### Completion (100% refined)
When every section and every project is refined, and the floor is in view (no file open), the floor goes quiet. The field stops drifting, the digits roll to `0` in a sweep from the top-left (about 1.5s), and the floor rests at half strength. The hum fades out over a few seconds and stays off for the visit; clicks still sound. The status row reads `ALL FILES REFINED. YOU MAY CLOCK OUT.` with a `[ CLOCK OUT ]` inverse chip that opens the LinkedIn link from the record. A reload at 100% starts quiet. Reduced motion: the zeros appear at once.

### Motion Grammar
- **The pour (the second continuous motion):** see Bins. It is the site's focal moment: the digits are visibly carried into the crate they belong to, the fill rises as they arrive, and the file then rises out of the same crate.
- **Power-on (the first eased motion):** a bright line opens to fill the tube over 0.75s on `cubic-bezier(0.7, 0, 0.3, 1)`, then the flash fades over 0.5s with ease-out, and the field warms up.
- **Stepped everything else:** windows wipe in `steps(6)`, meters fill in `steps(8)` and the HUM knob moves in `steps(3)`. The warm-up fades in quarter steps; a crate's lid opens and shuts in `steps(3)`, and the rise grows in 6 steps. The cursor and the glass flicker use `steps(1)`; the flicker dims the highlight to 60% for one beat in an 8s loop. Colour swaps on controls are instant.
- **Living field:** the digits' drift, breathing and lens are continuous, because they are the material of the field rather than UI transitions.
- **Typing:** files type at no less than 90 characters per second, and fast enough that none takes longer than about 2.2s. A key click plays every third character. Any key or click completes the typing.
- **Reduced motion:** no power-on, no warm-up, no pour, no rise, and the completion zeros appear at once. The welcome emblem shows static for 1.4s, then cuts away. The field holds still but keeps the 1.35x and ×1.25 scaling. Windows appear without a wipe and typing is instant. The cursor and the glass do not flicker, and meters jump.

### Sound
All sound is synthesized with Web Audio; there are no audio files. Nothing plays before a visitor gesture. HUM silences everything, and the choice persists.
- **Background chord:** an old synth on a worn cassette. D minor 7 (D3, A3, C4, F4) in soft triangle waves, each note a pair detuned ±4 cents, through a 900Hz low-pass. Tape wow bends every voice ±6 cents at 0.35Hz, and the chord swells ±30% over about 9s. It fades in over 2.5s to about −44 dBFS. No noise and no high notes, so it stays under the page.
- **Key click:** a 12ms band-passed noise tick at 3.2kHz while text types.
- **Select:** a 360Hz tone (80ms) with a short 1.8kHz tick, on every button and link click and when a refined crate reopens its file. A crate being refined plays the refine sounds instead.
- **Refine:** three rising tones (520Hz, 660Hz, 880Hz) 70ms apart.
- **Drop:** each digit that lands in its bin plinks (a 50ms tone between 300 and 480Hz), at most one every 45ms so a cluster patters.
- **Bin close:** when the last digit lands, a 150Hz tone (200ms) with a short 500Hz noise thud.

## Do's and Don'ts

### Do:
- **Do** frame the whole viewport in the off-white bezel (`bezel` on the top and sides, plus the deeper chin at the base) and keep every screen element inside the glass.
- **Do** show every hot, hovered or active state as the ink-block inversion: tags, bins, the active tab, buttons, the wordmark.
- **Do** mark refined work by going hollow (navy fill, dim text, dashed border), never by a new colour.
- **Do** keep text on the glass to one ink at full and 64% strength, with 16% for rules only. Keep the phosphor glow on at rest and off inside inverse blocks.
- **Do** step every UI transition with `steps()` or discrete hops, and reserve easing for the CRT power-on and the pour.
- **Do** keep Michroma uppercase, tracked 0.3em or wider when set as type, and on names only.
- **Do** keep orange off the page; it lives only in the favicon.
- **Do** give reduced-motion visitors the same record: no power-on, no pour, no rise, no wipes, no blinking, instant typing.
- **Do** start sound only after a gesture, and keep HUM able to silence all of it.

### Don't:
- **Don't** add a second warm colour, or use orange for buttons, links, hovers or highlights.
- **Don't** use cyan as a text or fill colour; it is the colour of the glow only.
- **Don't** bring plastic tokens onto the glass or screen tokens onto the bezel.
- **Don't** set sentences, lowercase or body text in Michroma.
- **Don't** add rounded cards, filled panels or extra cast shadows on the glass. Frames are 2px or 1px square ink strokes, and the file window is the one object that lifts.
- **Don't** add icon fonts or pictogram glyphs; the symbol set is `[ ]`, `[n]`, `> `, `- `, `·`, the block cursor and the 5x5 pixel X, plus the globe emblem as the one drawn mark.
- **Don't** ease UI transitions smoothly or add a third continuous motion beside the power-on and the pour.
- **Don't** remove the phosphor glow, the scanlines or the plastic bezel to satisfy a generic dark-glow, stripes or cream-palette check. They are the world's materials and are sanctioned in `.impeccable/config.json`.
- **Don't** use the show's logos or assets, or name it outside the help file; the world is an homage, not a brand.
