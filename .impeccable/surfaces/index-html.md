---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: personal site (index.html), branch design/severance-visual

Scope: the whole site, one page with hash views (#/, #/projects, #/projects/<file>, #/experience, #/about, #/contact). Visitor mode: Experience.
Audience and job: recruiters, engineers and peers who want Nicolò's projects and experience in seconds, then a link out.
Content: public facts only (user decision 2026-12-10): public GitHub repos and a one-line brief per role. No phone or email; contact is LinkedIn messages, code on GitHub.
Constraints: public repository; works without JavaScript; keyboard and reduced motion fully supported. The world (palette, type, materials) is the one recorded in DESIGN.md; this branch changes composition, not identity.
Memorable moment: the CRT powers on inside its own cream bezel, and every section is a cluster of scary numbers you refine into a bin.
Unresolved: nothing open.

## Direction contract

THESIS: The browser window is the MDR monitor: a cream toy-plastic bezel rims the viewport and the whole site is one refinement file, with sections, then projects, as number clusters refined into bins. Refuses both the portfolio default (hero, skills, cards) and the previous branch's text-first terminal: here the field leads and text arrives only inside files.

OWN-WORLD: DESIGN.md palette and type, unchanged. Bezel in old off-white --plastic #eceae3, a fine grime grain and wear at the base and corners, a thin bevel sloping into the tube, a deeper chin with a made-up striped maker's mark (REFINEX), centred. The glass reads convex: the whole screen, UI included, bends like a curved CRT tube through an SVG displacement lens, and the bevel and its 1px seam bend with it. That lens runs in Chromium browsers only; in Safari and Firefox only the number field bends. Screen in MDR navy #04101c with cyan phosphor #c4f5ff, glow, scanlines and glass highlight. Big VT323 digits, inverse tags on clusters, 2px-ruled bins with stepped meters, pixel-chrome file windows.

STORY: The visitor sees a living screen of numbers with four named clusters, understands it is Nicolò's record, refines PROJECTS to drill into seven project clusters, opens files, and leaves through GitHub or LinkedIn.

FIRST VIEWPORT: Bezel frames all four edges, about 34px desktop and 10px phone. Inside: a top bar (wordmark capsule, NICOLÒ GANDINI.MDR, % refined with meter), a full-width number field with four tagged scary clusters (PROJECTS · 7, EXPERIENCE, ABOUT, CONTACT), a status row with coordinates and the tip, and four bins along the bottom as the primary actions.

FORM: Dealt surface structure "MDR full-bleed" (position 5 of 7 on the ranked list), locked by the user ("the refinement floor is fantastic"); seed:df60128c374db767. Signature interaction: refining a cluster flies its digits into the bin, which opens a file window or drills the field down one level. Motion grammar: one CRT power-on (a line opens to the full screen, then the digits warm up), then stepped UI motion and the lens; nothing else eases.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
