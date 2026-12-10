# Palettes

Every colour gathered so far, with where it came from. Open [palette.html](palette.html) in a browser to see them as swatches.

How the values were taken:
- **Code**: read from the site's own CSS.
- **Swatch**: pixel-sampled from the colour bars the Medium author drew on the frames.
- **k-means**: dominant colours clustered from the frame or photo, with the share of the image.

## 1. This site: the terminal (MDR navy + cyan phosphor)

| Role | Hex | Token | Notes |
|------|-----|-------|-------|
| Screen ground | `#04101c` | `--navy` | Text sits on this; all contrast is measured here |
| Screen lift (centre of CRT) | `#0b2338` | `--navy-lift` | Radial highlight, 130%×95% at 50% 42% |
| Screen edge | `#020910` | `--navy-deep` | Outer vignette stop |
| Phosphor ink | `#c4f5ff` | `--ink` | Body text, borders, inverse fills (~15:1) |
| Muted ink | `rgba(196,245,255,.64)` | `--ink-dim` | Hints, meta, footer (~6.5:1) |
| Faint rule | `rgba(196,245,255,.16)` | `--ink-faint` | Hairlines, scrollbar |
| Phosphor glow | `#62d8f7` | `--cyan` | Only inside text-shadow, drop-shadow and the window halo |
| Warm glint | `#ff6a2b` | `--orange` | The dead pixel. Temporarily also the "sample data" line (~6.6:1). Never a UI colour |

## 1b. This site: the monitor bezel (Refinement Floor direction)

The browser window is drawn as the monitor. Its toy plastic is the same family as the corridor's CRT plastic.

| Role | Hex | Token |
|------|-----|-------|
| Plastic body | `#e8e2d3` | `--plastic` |
| Lit top edge | `#f1ecdf` | `--plastic-light` |
| Shaded base | `#d8d0bc` | `--plastic-shade` |
| Screen rim | `#cbc3b0` | `--plastic-rim` |
| Brand plate text | `#5e5746` (4.7:1 on the shade) | `--plastic-ink` |
| Power LED | `#ff6a2b` | `--orange` |

## 2. This site: the corridor (lobby)

Used on the `design/severance-terminal` branch. The Refinement Floor direction drops the corridor.

| Role | Hex | Token |
|------|-----|-------|
| Walls | `#edf1ef` | `--wall` |
| End wall | `#f3f6f5` | |
| Baseboard | `#ccd5d1` / `#b4c0bb` | |
| Ceiling grid | `#dfe5e3` + lines `#c6cfcb` | |
| Light panel | `#fbfeff` | |
| Carpet | `#42604c` | `--carpet` |
| Door | `#e3e9e6`, frame `#c5cfcb` | |
| Blade sign | `#f8faf9`, border `#b9c4c0`, ink `#22332f` | |
| Wall sign ink | `#52645e` | `--sign-ink` |
| Desk laminate / legs | `#f3f5f2` / `#dbe2de` | |
| Desk partition | `#9fb4a9` | `--divider` |
| Toy plastic (CRT, keyboard) | `#e8e2d3` | `--plastic` |
| Trackball | `#25363c`, highlight `#5f7a82` | |
| Chair (the only warm object) | `#e2552c` | `--chair` |
| Chair metal | `#2b3533` | |
| Hanging sign | `#0f2a31` ground, `#e9f6f8` text | `--lobby-ink` |

## 3. Severance: palettes drawn by the Medium author (swatch)

| Palette | Colours |
|---------|---------|
| Main palette (Mark with blue balloons in a white corridor) | `#d9e2eb` icy white · `#02cafb` balloon cyan · `#0362d0` Lumon blue |
| Lumon corporate palette (MDR office) | `#689169` carpet green · `#d8dde3` cold white · `#162238` suit navy |
| Emotional palette (music-dance experience) | `#f64166` coral red · `#f68048` orange · `#c4c67a` olive yellow |

## 4. Severance: dominant colours from frames and set photos (k-means)

| Image | Dominant colours (share) |
|-------|--------------------------|
| White corridor, balloons (Medium fig. 4) | `#d4dee7` 35% · `#c1cfd7` 33% · `#9dafb8` 17% · `#172432` 8% · `#0591e9` 4% · `#f8fafc` 2% |
| MDR office, upper part (Medium fig. 6) | `#8ba795` 29% · `#a1bbab` 27% · `#b9ccc4` 19% · `#e7f2f2` 11% · `#738f7c` 10% · `#43504d` 5% |
| MDR carpet only (Medium fig. 6) | `#8bc891` 66% · `#68a46e` 27% (lit carpet reads bright mint) |
| Desk pod from above (Vulture) | `#507056` 64% carpet · `#29463c` 14% · `#edf3f2` 10% desks · `#ccd5d5` · `#92a2a4` · `#517083` |
| MDR team at the pod (Vulture) | `#afc4ca` · `#789a98` · `#f1f5f6` · `#54746e` · `#2a3d3c` · `#121a1e` |
| "Birthing" conference table from above: green carpet rings, wood table (Vulture) | `#141b13` · `#233227` · `#36361b` · `#514e2f` · `#88796d` · `#c2b7ad` |
| Irving at his desk: dark green partitions, cream CRT, teal folders (Vulture) | `#133232` · `#9db3ad` · `#7b938f` · `#486568` · `#c2d0d0` · `#ecf2f1` |
| Glass award cube, dark wall (Vulture) | `#0b2824` 49% · `#a4bfc4` · `#7b969e` · `#0c363f` · `#396474` · `#4ea7d7` |
| Operating room for the procedure, dark teal (Vulture) | `#061315` · `#030808` · `#0b2326` · `#26484f` · `#e4e6e8` · `#6d8c9b` |
| Waiting room: white walls, green tufted benches, Kier painting, grey doors (Vulture) | `#13221f` · `#848c90` · `#5b676c` · `#384442` · `#b4babb` · `#e6ecf0` |
| Corridor, another frame (Medium fig. 8) | `#c4d2db` 39% · `#d6e0e9` 36% · `#9fb0ba` 13% · `#1accfb` 5% · `#15212d` 5% · `#1764bd` 2% |
| Dark office (Medium fig. 2) | `#1b3c3b` · `#2c5051` · `#d6dee0` · `#251d1f` · `#9dada8` · `#627370` |
| Elevator / white hall (Medium fig. 3) | `#cfdcde` · `#e7f2f3` · `#191c1f` · `#3b434e` · `#6c737f` · `#a0aaaf` |
| Outie home, green objects, red dress (Medium fig. 12) | `#11130a` · `#323825` · `#e4d8cb` · `#5b5c46` · `#a59b80` · `#56170d` |

Reading of the data: the severed floor lives between **cold white** (`#d4dee7`–`#f1f5f6`), **sage to carpet green** (`#507056`–`#8ba795`) and **deep teal-navy** (`#0b2824`–`#172432`). Saturated colour is rare and small: **cyan/blue** (`#02cafb`, `#0362d0`) on objects, **orange/red** on people.

## 5. Reference: joinember.it (code + k-means)

| Role | Hex |
|------|-----|
| Terminal screen | `#0000AA` (renders `#0202aa` / `#010180` through the scanlines) |
| Ink | `#FFFFFF`, muted `rgba(255,255,255,.62)`, faint `rgba(255,255,255,.12)` |
| Glow tint | `rgba(200,220,255,.7)`, `rgba(160,190,255,.3)` |
| Image veil | `rgba(0,0,170,.16)` |
| Intro photo, sky to snow (k-means) | `#3e3f84` · `#3f5192` · `#dbdee4` · `#6c8196` · `#3d6ba4` · `#a1acb1` |
