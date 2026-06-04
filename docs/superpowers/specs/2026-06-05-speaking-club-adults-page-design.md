# Speaking Club (Adults) — full responsive page

**Date:** 2026-06-05
**Status:** Approved design → ready for implementation plan
**Route:** `/adults/speaking-club`

---

## 0. Context & orientation shift

This is the first build under a **reorientation of the project**. Bridgeway was a
screenshot-driven design sandbox (1440px fixed canvas, variant gallery, press-S
spec overlay, `?nofx`). **It is now a real, navigable, responsive website** — a
normal multi-page app you click through, not drafts. WordPress is still the
eventual rebuild target, so techniques stay WP-replicable, but we build and treat
this as a real site, not a prototype gallery. So:

- This is a **real app**: real routes, real nav links between pages, real pages.
  No gallery, no draft framing, no spec-overlay / screenshot tooling on real pages.
- WP-replicable constraint **STAYS** (CSS gradients, canvas starfield, GSAP,
  `<details>` — yes; 3D renders, real backends — no).
- 1440 fixed canvas is **dropped** → fluid responsive layouts.
- Variant gallery, `DraftFrame`, press-S spec overlay, `?nofx` are **not used** on
  real pages.
- Real copy from the brand messaging master is used **verbatim**; copy refinement
  is a later pass.

The full document is a ~50-screen site map (homepage, courses catalogue,
Kids/Teens/Adults hubs, level test, get-started wizard, checkout, blog, legal).
We are **not** building that now. This cycle builds **one page**: Adults — Speaking
Club. It is chosen first because its S1 hero already exists in 3 variants.

Interactive flows (level test, wizard, checkout) elsewhere in the doc are out of
scope; when built later they are **static styled screens**, not functional apps.

---

## 1. Goal

Assemble the complete Adults Speaking Club page (8 sections) as a real responsive
page that establishes the **reusable section-building system** every later page
will reuse: responsive container, light/dark section rhythm, scroll-reveal motion,
and the existing dark hero system.

Success = a page you can open at `/adults/speaking-club`, scroll top to bottom,
resize from mobile to desktop, navigate to/from it like any real page; built only
from WP-replicable techniques.

---

## 2. Architecture

```
app/
  page.tsx                     → redirect/stub to /adults/speaking-club (old gallery removed)
  adults/speaking-club/
    page.tsx                   → server component; composes the 8 sections in order
components/
  sections/                    → NEW dir, one file per section, prefix sc-
    sc-hero.tsx                (dark)  — hero variant A, lifted out of DraftFrame
    sc-why.tsx                 (light) — why speaking practice matters
    sc-different.tsx           (light tint) — what makes it different (4-card grid)
    sc-who.tsx                 (light) — who it is for
    sc-how.tsx                 (dark band) — how it works (4 steps)
    sc-guided.tsx              (light) — guided conversation experience
    sc-faq.tsx                 (light tint) — FAQ accordion
    sc-final-cta.tsx           (dark) — final CTA
  patterns/                    → NEW: reusable house-style pattern components
    hed-two-tone.tsx           two-tone Gotham headline (light/dark, staggered opt)
    bento.tsx                  asymmetric bento grid + card variants + icon badge
    step-row.tsx               numbered 01–0N step row
    node-diagram.tsx           central glowing hub + connectors → frosted cards
    pull-quote.tsx             oversized-quote pull-quote on radial glow
    feature-carousel.tsx       dark numbered cards, dot + arrow nav
  ui/
    section.tsx                → NEW: Section + Container responsive helpers
lib/
  motion.ts                    → add useScrollReveal() hook (ScrollTrigger-based)
```

**Reused as-is:** `HeroDark`, `SiteHeader` (mounted inside HeroDark), `Starfield`,
`Button`, `Eyebrow`, `Placeholder`, `lib/motion.ts` constants (`M`, `lux` ease,
`registerGsap`).

### House visual language (CANONICAL — see `references/visual-language.md`)

The page must MATCH THE RICHNESS of the user's reference renders, which are the
canonical Bridgeway look. The recurring patterns to build as reusable components in
`components/patterns/`:

- **Two-tone Gotham headline** (`hed-two-tone.tsx`) — heavy headline with one
  royal-blue word/phrase; light + dark color modes; optional staggered/indented
  second line.
- **Bento grid** (`bento.tsx`) — asymmetric grid of mixed cells: white card,
  solid royal-blue card, solid navy card, frosted-glass-on-dark card, and an
  image/placeholder cell with overlaid two-tone text. Each card supports a
  line-icon (react-icons Lucide) in a circular gradient badge.
- **Numbered step row** (`step-row.tsx`) — circular 01–0N tokens, title + body
  under each; row on desktop → vertical on mobile. (Used by How it works.)
- **Connected-node diagram** (`node-diagram.tsx`, dark) — central glowing hub icon
  + curved SVG connector lines to N frosted cards, each with a circular gradient
  icon. Connectors can stroke-draw on reveal.
- **Pull-quote** (`pull-quote.tsx`) — oversized quotation glyphs on a soft radial
  glow; two-tone or muted text. Used for closing lines.
- **Numbered feature card / carousel** (`feature-carousel.tsx`) — dark cards with a
  big index number, illustration/placeholder, dot pagination + arrow nav.

Real 3D/isometric illustrations, photographic cells, and device mockups are
**not coded** — use `Placeholder` blocks and FLAG them as asset handoffs for WP.

**Idiom:** keep inline-style React (matches existing components). New shared
responsive behavior (breakpoint stacking, fluid clamps) lives in `ui/section.tsx`
helpers and a small amount of `<style jsx>`/global CSS where media queries are
unavoidable (inline styles can't express `@media`).

### `ui/section.tsx`

- `Section` — `<section>` wrapper. Props: `tone: "light" | "tint" | "dark"`,
  optional `id`. Owns background + vertical padding `clamp(72px, 10vw, 130px)`.
  - `light` → `--color-bg` (#fff)
  - `tint` → soft wash of `--color-blue-soft`
  - `dark` → navy gradient (flat, distinct from hero starfield; section 5 adds a
    low-density starfield on top)
- `Container` — centers content. `max-width: var(--content-max)` (1280, but
  inner content often capped tighter ~1100), horizontal padding
  `clamp(20px, 5vw, 80px)`.

### Responsive rules

- Single desktop target replaced by fluid: type via `clamp()`, layouts via
  flex/grid that collapse to one column under ~860px (`max-width: 860px` media
  query). No fixed pixel widths on content blocks.
- Touch: hover-only affordances degrade gracefully (already true of Button).

---

## 3. Section rhythm (approved: dark-anchored / balanced)

| # | Section | Tone |
|---|---------|------|
| 1 | Hero | **dark** (starfield) |
| 2 | Why speaking practice matters | light |
| 3 | What makes it different | tint |
| 4 | Who it is for | light |
| 5 | How it works | **dark** band (low-density starfield) |
| 6 | Guided conversation experience | light |
| 7 | FAQ | tint |
| 8 | Final CTA | **dark** (calmer starfield) |

---

## 4. Section specs (copy is verbatim from the brand master)

### S1 — Hero (dark) · `sc-hero.tsx`
Hero **variant A** composition lifted out of `DraftFrame` onto `HeroDark`.
- Eyebrow: `Adults Speaking Club`
- H1 (two-tone): `More speaking practice for adults` + muted `who need English to stay active`
- Sub: `A structured speaking format for adults who want more confidence, more live speaking time, and more regular use of English.`
- Frosted stat row: `4` sessions/month · `By level` grouped · `790 MDL` /month
- CTAs: `Enroll Now` (primary) · `Take Free Level Test` (ghost dark)
- Support line: `Speaking practice • level-based groups • monthly format`
- Motion: existing `heroReveal` (SplitText masked H1 + staggered reveal + stat tiles).
- Responsive: headline `clamp(34px, 6vw, 62px)`; stat row wraps; padding fluid.

### S2 — Why speaking practice matters (light) · `sc-why.tsx`
Editorial: big **two-tone headline** top, copy + the "Without regular live use"
list left, **What it helps build** as a connected/iconed cluster right.
- Headline (two-tone): `Speaking practice matters because confidence does not grow from` + royal-blue `recognition alone`
- Sub: `Many adults understand more English than they are ready to use. That gap usually shows up first in speaking.`
- Body (left): the "You can know vocabulary / recognise grammar / understand more…
  and still feel blocked…" passage, then the "Without regular live use:" list
  (hesitation stays high / confidence stays low / English remains passive /
  progress feels less real), then emphasized `Speaking Club exists to push in the opposite direction.`
- Right: **What it helps build** — 4 items as small iconed cards (line-icon badge +
  label): more comfort using English aloud / less hesitation in real-time response /
  stronger speaking rhythm / more confidence through regular live use.
- CTAs row at end (Enroll Now / Take Free Level Test).

### S3 — What makes it different (tint) · `sc-different.tsx`
Uses the **bento grid** pattern (matches ref #3).
- Headline (two-tone, may stagger): `More than a casual` + royal-blue `conversation group`
- Sub: `This is a speaking format with clearer level fit, stronger continuity, and a more serious environment than random drop-in conversation spaces.`
- Intro body: the "Adults Speaking Club works because it is not built like a loose,
  mixed-level room…" passage.
- **Bento grid** — 4 differentiator cards in mixed surfaces (white / royal-blue /
  navy / frosted) each with a line-icon, plus optionally one image/placeholder cell
  carrying the closing line as overlaid two-tone text:
  - **Groups by level** — You are not mixed randomly into a room that does not match you.
  - **Regular monthly rhythm** — 4 sessions per month help speaking stay active.
  - **A clear purpose** — The format exists to build speaking confidence and keep English usable.
  - **A more guided environment** — The experience feels more worth showing up for than a casual drop-in format.
- Closing line (in image cell or below grid): `The value is not simply "more talking." The value is better conditions for speaking to improve.`

### S4 — Who it is for (light) · `sc-who.tsx`
- Headline (two-tone): `Who Adults Speaking Club is` + royal-blue `right for`
- Sub: `This is not the main full course. It is the speaking layer that helps English stay active and more usable.`
- List "Speaking Club is best for adults who:" (already have some English to work
  with / need more comfort speaking aloud / benefit from regular extra speaking
  practice / want to stay active between courses or alongside a main course).
- List "It is especially useful for learners who want:" (more speaking exposure
  without another full course commitment / a lighter format with clear purpose /
  a better complement to their main learning path).
- **Best fit / Less ideal callout pair** (two contrasting cards, bento-card style):
  - Best fit if — `You already have some base and what is missing is more live speaking confidence.` (solid royal-blue or blue-soft card, positive icon)
  - Less ideal if — `You need the full structured route from the beginning. In that case, the Adults English Course is usually the better first step.` (muted-border card)

### S5 — How it works (dark band) · `sc-how.tsx`
Flat navy gradient + low-density reused `Starfield`. Uses the **numbered step row**
pattern (matches ref #3 "System Flow"), dark mode.
- Headline (two-tone, dark): `How to join Adults` + light-blue `Speaking Club`
- Sub: `A simple route for adults who want more speaking support without turning it into another vague commitment.`
- **4 numbered steps** (01–04 circular tokens, row desktop → vertical mobile):
  1. **Check the fit** — Use Get Started or the free level test if you want help understanding whether Speaking Club is the right move.
  2. **We confirm level fit** — You are matched into the right speaking group.
  3. **Enroll in the monthly format** — You join the club on the monthly structure.
  4. **Start speaking more regularly** — The goal is stronger speaking continuity inside a lighter, focused format.
- CTAs (dark variant): Enroll Now / Take Free Level Test.

### S6 — Guided conversation experience (light) · `sc-guided.tsx`
"What that means" rendered as a **connected-node cluster** (light variant of the
node-diagram, or iconed cards) — matches ref #4's connected feel.
- Headline (two-tone): `A more guided` + royal-blue `speaking environment`
- Sub: `Even lighter formats should still feel clear, intentional, and worth your time.`
- Body: the "Adults Speaking Club should not feel casual in the wrong way…" passage.
- **What that means** — 5 iconed items (clearer access / better level fit / more
  continuity from session to session / less friction around participation / a
  speaking environment that feels more intentional).
- Closing line as a **pull-quote**: `The point is not to make speaking feel easy. The point is to make it feel more regular, more usable, and more worth doing.`

### S7 — FAQ (tint) · `sc-faq.tsx`
- Headline: `A few clear answers before you join Speaking Club`
- Sub: `If you still need clarity, start here. If the fit is already clear, move straight to Enroll Now.`
- **Accordion** via native `<details>`/`<summary>` (no JS → WP-trivial). First open.
  6 Q&A verbatim:
  - Is Speaking Club a full course? → No. Speaking Club is a speaking-focused format, not the main full-course path.
  - How often does it run? → It includes 4 sessions per month.
  - How much does it cost? → Adults Speaking Club costs 790 MDL / month.
  - Are the groups mixed? → No. Groups are organised by level.
  - Is this the best option if I need a full structured route? → Usually not. If you need the main structured route, the Adults English Course is usually the better first step.
  - What if I am not sure whether I am ready for Speaking Club? → Start with the free level test or use Get Started.

### S8 — Final CTA (dark) · `sc-final-cta.tsx`
Calmer starfield (lower density / less drift than hero).
- Headline (two-tone, dark): `Give yourself more confidence` + light-blue `using English`
- Sub: `If you already have some base and what is missing is more live speaking practice, start here.`
- Body: `Bridgeway's Adults Speaking Club is the right speaking layer for adults who need English to stay active, regular, and easier to use.`
- CTAs: Enroll Now / Take Free Level Test
- Support line: `4 sessions per month • level-based groups • 790 MDL / month`

---

## 5. Motion system (WP-transferable)

- **Hero:** existing `heroReveal` (unchanged).
- **Content sections:** add `useScrollReveal(scopeRef)` to `lib/motion.ts` — one
  `ScrollTrigger` per section; on enter, `[data-reveal]` children animate
  `from { autoAlpha: 0, y: M.dist }` with `stagger: M.stagger`, `ease: "lux"`,
  `duration: M.dur`. Trigger start ~`top 80%`, play once.
- **Resting state = final state.** Content is fully visible by default; reveals
  only hide just-in-time once GSAP confirms running. A failed/absent timeline
  never leaves a section blank (matches existing convention).
- **Reduced motion:** wrap in `gsap.matchMedia()`; `(prefers-reduced-motion: reduce)`
  → skip entrances, content shown immediately.
- Transforms + autoAlpha only · one idea per section · 0.8–1.3s · stagger 0.06–0.12.

---

## 6. Cleanup in this cycle

- `app/page.tsx`: replace the gallery index with a redirect to
  `/adults/speaking-club` (gallery removed from `/`).
- `lib/drafts.ts`: no longer referenced by `/`; leave file in place (harmless) but
  it is dead — note for later removal.
- `/drafts/*`, `DraftFrame`, `SpecToggle`: **left in place** this cycle (not
  load-bearing, may still be wanted). Flagged for later removal.
- `CLAUDE.md`: update orientation (real responsive site; WP still final), drop
  1440-canvas / press-S / `?nofx` rules, document `components/sections/`,
  `ui/section.tsx`, the `/adults/speaking-club` route, and the section-rhythm +
  scroll-reveal conventions.
- `app/layout.tsx` metadata: update title/description away from "Draft gallery".

---

## 7. Out of scope (explicit)

- Any other page in the site map (homepage, courses, hubs, wizards, checkout, blog, legal).
- Functional level test / get-started / payment logic.
- Real i18n (language pill stays inert).
- Vanilla-GSAP handoff files (only produced on explicit "approved" for the section).
- Removing `/drafts/*` and lab tooling (deferred).

---

## 8. WP-replicability check

| Technique | WP path |
|-----------|---------|
| Navy gradients, blue-soft tint washes | plain CSS |
| Canvas starfield (hero, dark bands, final CTA) | vanilla JS canvas (already greenlit) |
| FAQ accordion | native `<details>` |
| Scroll-reveal | vanilla GSAP + ScrollTrigger handoff |
| Responsive clamps / grid | plain CSS |
| Fonts (Gotham/Inter) | already standard webfonts |
| Bento grid, step row, pull-quote | plain CSS + line-icons |
| Node-diagram connectors | inline SVG (stroke-draw via GSAP) |
| Two-tone headlines | plain CSS spans |
| **3D / isometric illustrations** | **asset handoff — placeholder in code** |
| **Photographic cells, device mockups** | **asset handoff — placeholder in code** |

No 3D, no backend, no framework-locked technique. The only non-code items are
real raster/3D assets, which are produced separately and dropped into placeholder
slots; their positions are coded.
