# Why Bridgeway page — design spec

**Date:** 2026-07-08 · **Route:** `/why-bridgeway` · **Branch:** `bridgeline-advanced-svg`
**Source brief:** visual-first "Why Bridgeway" concept (Higgsfield-led, cinematic
no-glow asset direction). All asset prompts from the brief are embedded verbatim in
the Asset handoff section below; the spec is self-contained.

## Intent

A real, responsive `/why-bridgeway` page in the established house style: dark starfield
hero, light/tint content bands with one dark emphasis band, dark final CTA. The brief's
cinematic direction is honored two ways:

1. **Copy is caption-length and verbatim** — the visuals carry the meaning.
2. **The cinematic no-glow aesthetic lives in the Higgsfield asset prompts**, which ship
   as a handoff doc. Every rendered asset slot on the page is a ratio-locked `MediaSlot`
   placeholder today; page chrome stays consistent with the rest of the site
   (per decision: "for now leave it like the other ones").

Assets are NOT generated now (Higgsfield account: free plan, 10 credits). The page must
look intentional and complete with placeholders. For every slot rendered on the page,
asset drop-in later means setting `src` on the matching `MediaSlot`; only the three
"future candidate" slots (hero-loop, path-turntable, final-loop) would need new markup,
and they are labeled as such in the handoff doc.

The page's one built-real signature is **WbPath**: a scroll-drawn connected-path SVG with
five labeled waypoints, replacing the brief's 3D turntable (real-time 3D is out per
CLAUDE.md; a turntable *video* remains an optional future replacement in the handoff doc).

## Files

```
app/why-bridgeway/page.tsx                 metadata + section composition
components/sections/wb-hero.tsx            hero on HeroDark
components/sections/wb-path.tsx            signature connected-path SVG
components/sections/wb-pillars.tsx         bento of 4 media cells
components/sections/wb-vs-generic.tsx      dark band: headline + full-width media
components/sections/wb-proof.tsx           hairline chips + blueprint media
components/sections/wb-final-cta.tsx       dark CTA band
docs/asset-handoffs/why-bridgeway-higgsfield.md   Higgsfield prompt handoff
```

Edits: `lib/built-pages.ts` (new **Company** group with this page),
`components/site-header.tsx` (desktop `PlainNav "Why us?"` + mobile drawer item become
real links to `/why-bridgeway`), `components/site-footer.tsx` ("Why us?" `href`).

`wb-*` naming mirrors the `sc-*` (Speaking Club) convention. Copy lives in local consts
per section (caption-length; no shared data file needed).

## Copy (exact)

- **Hero** — eyebrow `Why Bridgeway` · h1 **A better system.** (lead `A`, accent
  `better system.`) · sub *English improves faster when the whole path holds together.*
  · buttons `Get Started` (primary) / `Test Your Level` (ghost, dark)
- **Path** — eyebrow `The connected path` · waypoint labels **Entry · Placement ·
  Delivery · Continuity · Progression**. DOM text is Title Case (deliberate
  normalization of the brief's lowercase inline list); the chip style applies CSS
  uppercase for display.
- **Pillars** — cell labels **Right fit** · **One system** · **Between lessons** ·
  **Clear progress**
- **Vs generic** — h2 **Built more carefully.** (lead `Built`, accent `more carefully.`)
- **Proof** — eyebrow `Trust from structure` · chips **CEFR** · **Guided flow** ·
  **14-day refund**
- **Final** — h2 **Choose the system.** (lead `Choose the`, accent `system.`) ·
  buttons `Get Started` (primary) / `Test Your Level` (ghost)

Button copy is Title Case, matching the existing `Get Started` button precedent
(KidsFinalCta and others); the header nav item "Test your level" stays sentence case,
which is a deliberate nav-vs-button distinction, not an inconsistency to fix.

Page metadata: title `Why Bridgeway | A Better System for Learning English | Bridgeway`;
description `English improves faster when the whole path holds together. See how
Bridgeway connects entry, placement, delivery, continuity, and progression into one
system.`

No em dashes anywhere in user-facing copy.

## Section designs

### 1 · WbHero (dark)

`<HeroDark bottomRounded>` exactly like the other heroes (starfield, cursor glow,
`SiteHeader`). Content: `Eyebrow`, `HedCursorEntry` h1 (lead `A`, accent `better
system.`; on `tone="dark"` both parts render near-white per house dark-hero
convention, the royal-blue accent only appears on light bands), sub in `ScrollReveal`,
`Button` pair (primary / ghost dark).

### 2 · WbPath (light) — signature, built real

A full-width band whose center is a purpose-built decorative SVG: one continuous
elegant path (gentle S-curve reading left to right, slight rise) with **5 waypoint
nodes**.

**Desktop (≥900px):** label chips (small CSS-uppercase text,
`text-[var(--color-text-muted)]`, hairline border) are absolutely positioned at the
node anchors using literal Tailwind arbitrary classes per chip (`left-[..%] top-[..%]`,
the `CHIPS[].topClass` precedent from `sc-feature.tsx`). Labels are real DOM text,
never SVG text.

**Mobile (<900px):** the SVG renders as the static finished artwork (fully drawn, all
nodes lit) at full width, and the label chips leave the artwork and render as a
wrapped, centered chip row directly beneath it, in path order. No vertical SVG
variant now; that is a noted future enhancement if the stacked layout reads poorly.

Engineering: a single responsive **non-stretched** SVG (`preserveAspectRatio` kept,
true circles for nodes). The BridgeLine stretch trick (`preserveAspectRatio="none"` +
ellipse rx ≈ 0.55·ry compensation) is NOT reused: it is tuned for BridgeLine's ~13:1
wide-short bands, and WbPath's taller composition does not need it. What carries over
from BridgeLine: `useId()`-namespaced defs, `aria-hidden` decorative SVG, bare GSAP
hook classes (`.wbp-line`, `.wbp-node`), resting state = final state.

### 3 · WbPillars (tint) — bento of 4

Two-row bento. Each row is an equal-height pair with widths 1:2 (the 4/5 cell next to
the 16/10 cell; equal row height follows from the ratios), gap ~20px; row 2 mirrors
the order. On mobile all four cells render 16/10 at full width, stacked. Each cell:
`MediaSlot` placeholder with the two-word label overlaid bottom-left in Gotham 700
over a navy scrim gradient.

Slot IDs (handoff-doc keys, see Asset handoff): `pillar-right-fit`,
`pillar-one-system`, `pillar-between-lessons`, `pillar-clear-progress`.

### 4 · WbVsGeneric (dark) — emphasis band

Dark navy band (this is the page's mid-page dark emphasis band, keeping the house
dark-anchored rhythm; the deep-navy morph footage also belongs on dark).
`HedCursorEntry` h2 (lead `Built`, accent `more carefully.`), then a full-width
`MediaSlot` ratio `21/9` (slot `vs-generic-morph`).

### 5 · WbProof (tint)

Two-column desktop layout, roughly 3:2: left column carries the eyebrow
`Trust from structure` and a row of three hairline chips (thin `border-navy/15`
border, no fill, Inter 500, text only, no icons); right column is a `MediaSlot` 4/5
(slot `proof-blueprint`), rendered now as a placeholder. On mobile the media stacks
above the chip row, full width.

### 6 · WbFinalCta (dark)

Navy gradient band matching the other final CTAs: `HedCursorEntry` h2 (lead
`Choose the`, accent `system.`; near-white on dark), `Button` pair. Slot `final-loop`
exists only in the handoff doc as a future background loop candidate (no placeholder
rendered behind text).

## Motion (quiet by design)

Per the brief's build note: the assets are meant to move, so the layout shouldn't.

- **Hero:** `HedCursorEntry` owns the h1 entrance entirely (its own character/caret
  reveal); everything else (`Eyebrow`, sub, buttons) is `[data-reveal]` driven by
  `heroReveal(scope, { h1: false })`, the `sc-hero.tsx` precedent. No SplitText runs
  on the h1.
- **WbPath:** ONE scrubbed ScrollTrigger inside `gsap.matchMedia()`. DrawSVG draws
  the connector, nodes pulse on in sequence (scale + opacity, transforms only), label
  chips fade in as their node arrives, all in the same scrubbed timeline. The range is
  chosen so the drawing completes while the section is still comfortably on screen:
  `start: "top 78%"`, `end: "center 50%"`, so no copy-bearing chip stays hidden for a
  reader who stops mid-section. `(max-width: 899px)` and
  `(prefers-reduced-motion: reduce)` get the static finished artwork (mobile also
  swaps to the chip-row layout, which never hides).
- **All other sections:** `useScrollReveal()` with `[data-reveal]` children, fade +
  rise, once. One idea per section.
- Resting state = final state everywhere; entrance animations never leave content
  permanently hidden.

## Asset handoff (Higgsfield)

`docs/asset-handoffs/why-bridgeway-higgsfield.md` — one row per slot: Slot ID,
placement (file + aspect ratio), treatment, tool, prompt. Slot IDs are handoff-doc
keys mapping to file + position; the `MediaSlot` `label` prop in code stays a
human-readable description (it becomes the image `alt` at drop-in, so IDs like
`pillar-right-fit` must NOT be used as labels). The handoff table lists both the slot
ID and the exact `label` string so the mapping is unambiguous.

Style lock (prepended to every prompt, verbatim from the brief):

> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) and steel-blue
> palette, controlled volumetric light with a hard key and soft fill, fine 35mm film
> grain, shallow depth of field, editorial and premium, restrained. NO neon, NO radial
> glow, NO bloom, NO lens flare, NO plasticky gloss.

Slots and their prompts (each prompt = style lock + the text below, verbatim from the
brief):

| Slot ID | Placement | Treatment | Tool | Prompt (after style lock) |
|---|---|---|---|---|
| `hero-loop` | future WbHero bg candidate, not rendered now | ~6s seamless video loop | `generate_video` | slow push-in through an abstract architecture of connected steel-blue conduits and nodes forming one continuous path in a dark volumetric space, particles of light travelling along the line, calm and deliberate camera move, loopable. |
| `path-turntable` | optional WbPath replacement, not rendered now | turntable **video** (rendered; GLB/mesh deliverables are not integrable per CLAUDE.md no-3D rule) | `generate_video` | a single elegant continuous ribbon-path with 5 illuminated waypoint nodes, brushed-metal and matte-glass materials, floating in dark space, engineered and precise, turntable rotation. |
| `pillar-right-fit` | wb-pillars, 4/5 | still (micro-loop later) | `generate_image` | a single figure stepping onto the correct illuminated track among several, precise, cinematic. |
| `pillar-one-system` | wb-pillars, 16/10 | still (micro-loop later) | `generate_image` | separate elements locking together into one connected mechanism, matte metal, tactile. |
| `pillar-between-lessons` | wb-pillars, 16/10 | still (micro-loop later) | `generate_image` | a calm continuous thread connecting two points across dark space, uninterrupted. |
| `pillar-clear-progress` | wb-pillars, 4/5 | still (micro-loop later) | `generate_image` | ascending waypoints along a path, each lighting in sequence, measured and clean. |
| `vs-generic-morph` | wb-vs-generic, 21/9 | single-shot video | `generate_video` | scattered disconnected fragments drifting chaotically, then assembling into one clean connected line, transformation from disorder to order, cinematic, single continuous shot. |
| `proof-blueprint` | wb-proof, 4/5 | still | `generate_image` | a precise blueprint-like framework, drafted lines on dark paper, engineered, matte. |
| `final-loop` | future WbFinalCta bg candidate, not rendered now | video loop | `generate_video` | the connected path extending forward into depth, one light travelling along it toward the horizon, hopeful but restrained, slow forward camera, loopable. |

Integration path for rendered slots: drop files into `public/why-bridgeway/`, set
`src` (and a real `alt`) on the matching `MediaSlot`. Video slots will need a small
`MediaSlot` extension (`videoSrc` + poster + lazy-load + reduced-motion poster
fallback); that extension is out of scope until real footage exists.

## Wiring

- `lib/built-pages.ts`: new group `{ label: "Company", pages: [{ href: "/why-bridgeway",
  title: "Why Bridgeway", description: "A better system. The connected path from entry
  to progression." }] }` appended after Kids. Ordering only affects the built-pages
  listing (the `/` redirect is hard-coded in `app/page.tsx` and unaffected).
- `site-header.tsx`: "Why us?" desktop item and mobile drawer item navigate to
  `/why-bridgeway` (Next `Link`); other nav items stay as-is (dead buttons).
- `site-footer.tsx`: `{ label: "Why us?", href: "/why-bridgeway" }`.

## Accessibility & quality

- All copy is real DOM text (SEO/a11y per the brief), including waypoint labels.
- SVG artwork and placeholders are `aria-hidden`; chips are plain text nodes.
- Tailwind v4 utilities only in all new code; GSAP-owned values excepted; per-chip
  positions are literal arbitrary classes (sc-feature precedent). `MediaSlot`'s
  existing `style={{ aspectRatio, borderRadius }}` is a grandfathered committed
  exception this page reuses unchanged.
- Fluid responsive layout, no fixed canvas; bento and path recompose on mobile as
  specified above.
- Lint/typecheck clean; verify resting layout in a real browser (headless GSAP caveat).

## Out of scope

- Generating any Higgsfield asset (blocked on credits; handoff doc covers it).
- Video element wiring / MediaSlot `videoSrc` extension (until footage exists).
- A vertical mobile SVG variant for WbPath (future enhancement; mobile uses the
  static artwork + chip row).
- Site-wide no-glow restyling; HeroDark changes; nav items other than "Why us?".
- Homepage redirect changes.

## WordPress-replicable notes

Everything here is GSAP + plain SVG + static media slots: replicable in WP with the
same GSAP plugins (all free) and `<img>`/`<video>` embeds. The WbPath SVG is inline
markup with DrawSVG, same technique family as the existing BridgeLine. No 3D renders,
no backend, no Next-specific tricks beyond `next/image` (swaps to `<img>` in WP).
