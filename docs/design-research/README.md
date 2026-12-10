# Design research archive

This folder keeps track of what this site is meant to be. Read it before changing the look.

**The brief, in the owner's words (2026-12-10):** "I want to replicate this website https://joinember.it … This must be my personal website with all the projects and experience. so not fully like that, but most of it. the concept must be the same. It's a kind of severance (like the tv serie) design. i love this kind of design."
Chosen since: the terminal is **Severance MDR navy with cyan phosphor**, not Ember's DOS blue, and projects are explored **like an MDR refinement file**.

## Contents

| File | What it holds |
|------|---------------|
| [01-reference-joinember.md](01-reference-joinember.md) | Teardown of the reference site: the 3-state flow, every component, CSS values, timings, sounds, and what we kept, adapted or dropped |
| [02-severance.md](02-severance.md) | Severance design notes: colour logic, composition, form, architecture, props, typefaces, MDR screen grammar, influences |
| [03-cassette-futurism.md](03-cassette-futurism.md) | The cassette-futurism trope: traits, Severance's entry, how it maps onto this site |
| [04-palettes.md](04-palettes.md) | Every palette in hex: this site (terminal + corridor), the Severance swatches drawn by the Medium author, k-means from set photos, Ember |
| [palette.html](palette.html) | The same palettes as a visual swatch board (open it in a browser) |
| [05-symbols-and-type.md](05-symbols-and-type.md) | Type, the symbol vocabulary, and the style rules |
| [symbols/](symbols/) | SVG drawings of each symbol (our own work) |
| [comps/refinement-floor.html](comps/refinement-floor.html) | The approved comp for the "Refinement Floor" direction (monitor bezel, two-level number field, bins). Open it in a browser |
| `captures/` | **Local only, git-ignored.** Screenshots of Ember and Severance stills, Ember's CSS/JS for study. Not ours to publish. They stay on this machine |

Related, at the repository root:
- [`/DESIGN.md`](../../DESIGN.md): the binding design system recorded from the built site (tokens, components, motion).
- [`/PRODUCT.md`](../../PRODUCT.md): who the site is for and what it must do.
- `/.impeccable/surfaces/index-html.md`: the direction contract the build was reviewed against.

## Sources and retrieval status

| Source | Status |
|--------|--------|
| joinember.it: home, intro still, zoom video state, terminal, WTF, apply, cohort zero, events, privacy, mobile | Retrieved in a browser |
| Medium: "'Severance': Color, composition and form" (F. M. Furno) | Retrieved: full text and all 12 figures (palettes sampled from them) |
| severance.wiki: Design in Severance, plus Typography, Design Assets, Lumon HQ, Sourcing, Influences, Art, Devon and Ricken's Home | Retrieved. **"Color in Severance" is an empty stub on the wiki itself** |
| Vulture: "The Stories Behind Severance's Eerie Office Design" | Retrieved: full text and 12 photos |
| TV Tropes: Cassette Futurism | Retrieved: definition, all example folders, the Severance entry |
| Reddit r/Design thread on the style of Severance's settings | **Not retrieved: Reddit requires a login** |
| Ember intro video and fireplace audio | Not downloaded (Ember's assets). Behaviour documented from the page and its code |

## Rules for the public repository

- Commit notes, hex values, our own SVGs and code. Never commit Ember's or Apple's images, video, audio, logos or full article text.
- No Lumon, Kier or Severance trademarks on the site itself.
- No private data (phone, address, private repositories).
