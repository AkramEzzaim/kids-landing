# Intensive English Course for Adults — landing page design

New route matching the live Bridgeway Adults pages. Built from the v2 build brief +
the tightened v2 copy. Reads as the same product as the existing pages, not a cousin.

Copy source: the user-provided "Intensive English Course for Adults — v2" deck
(tightened rewrite of the deck's longer Adults Intensive page). Verbatim, never lorem.

## Locked decisions (reconciling brief vs. what's actually built)

The brief assumes several reusable pieces and two paid-plugin effects. Audit of the
repo settled these:

1. **Bridge motif** — hand-rolled per-section blue SVG segments drawn via
   `stroke-dashoffset` on scrub, color-inverting per background. NO DrawSVGPlugin.
   Shape vocabulary (arc → suspension span → climb-plateau → 5-beat waveform) done by
   crossfading / drawing pre-built paths per section — NOT true MorphSVG (paid/Club).
2. **Caret headline** — a forked SCRUBBED variant of the existing `HedCursorEntry`:
   chars reveal by scroll progress, caret rides the reveal frontier, reversible on
   scroll-up. Same caret look / blink rate / color logic (accent-blue on navy, navy on
   light). The existing component is play-once with the caret parked at the end, so this
   is a new sibling component, not a literal reuse.
3. **Hero** — hybrid: headline + subtitle reveal ON MOUNT (matches every existing
   Bridgeway hero and satisfies reveal-safety — first paint is never blank). Scrub/pin
   begins at the NEXT section. Bridge line still starts in the hero.
4. **Build order** — readable baseline first (Phase 1), then layer signature motion
   (Phase 2). The brief itself mandates "ship a no-animation baseline first."
5. **Horizontal section** — exactly one: "What Intensive Means" becomes a horizontal
   track (plain ScrollTrigger `xPercent`, no plugin). Converts to a vertical stack on
   touch / reduced-motion via `gsap.matchMedia()`.

## Stack / reuse

- Next 16 App Router · React 19 · Tailwind v4 · GSAP 3.15 + @gsap/react · Lenis.
- Registered GSAP plugins stay: ScrollTrigger, SplitText, CustomEase, useGSAP. No new
  paid plugins.
- Reuse as-is: `HeroDark`+`Starfield`, `Button`, `Eyebrow`, `IconBadge`, `PageRail`,
  `ScrollReveal` (its scrubbed blur-word mode), CSS tokens, `M`/`lux`, Lenis.
- New shared pieces (built once): `CaretScrub` (forked scrub caret), `BridgeLine`
  (per-section SVG segment helper), `CountUp` (stats), `MagneticButton` (wraps Button).
- Net-new, no paid plugins: horizontal track, shape-swap bridge.

## Palette (exact existing tokens — brief screenshot hexes are approximations)

navy `#0A0F4C` · navy-deep `#00053E` · primary royal `#2563EB` · blue-soft `#D9E4FC` ·
blue-muted periwinkle `#C5C8EC` · text navy `#0A0F4C` · muted slate `#5A5F8A`. Dark
sections use the existing `.hero-dark` radial-navy + starfield. NO BLACK anywhere.
Light sections alternate cool (blue-grey) and warm (cream) washes that crossfade on
scroll rather than hard-cutting.

## Sections (navy-led alternating rhythm)

1. **Hero** (navy + starfield) — eyebrow pill "INTENSIVE ENGLISH · ADULTS" → caret
   headline "Real momentum in five weeks." (on mount) → blur-word subtitle → count-up
   snapshot chips (5 weeks · 5 live classes/week · 90 min · groups 5–8 · 4490 MDL · pay
   in 2 instalments) → CTAs ("Enroll Now" solid + "Take Free Level Test" ghost). Bridge
   arc starts.
2. **Is This You?** (light-cool) — asymmetric: scrub-caret headline top-left, blur-word
   body top-right. "Right if you / Not yet if you" columns scrub in from opposite edges
   (cross-link to the standard Adults English Course). Frosted glass card emerges from
   the bottom summarizing fit. Bridge → climb-plateau.
3. **What Intensive Means** (navy) — THE horizontal track: 3 panels (five classes a week
   · tight five-week cycle · small groups of 5–8) travel left→right on a pinned scrub; a
   node travels the bridge waveform. Vertical stack on touch / reduced-motion.
4. **The System — PEAK** (light-warm) — reuse the pinned-stepper pattern: left list
   (Right level first · Small groups · Platform between classes · The Bridgeway
   difference) steps with a blue dot while the right glass card swaps a mini stat table
   (PLACEMENT — before you enroll / GROUP — 5–8 / CONTINUITY — never goes cold). Bridge
   suspension span completes here. Longest pin runway.
5. **How It Works** (navy) — 3 steps (Check your level · We confirm the fit · Start the
   cycle) reveal along a scrubbed progress line; numbers pop `back.out`. CTAs.
6. **FAQ** (light-cool) — calm accordion, accent indicator morphs on open. No scrub
   theatrics — deliberately quiet.
7. **Final CTA** (navy, accent-flooded) — scrub-caret headline "Ready for the faster
   route?" + blur-word subline → magnetic "Enroll Now" + accent sweep. Bridge lands and
   anchors the button. Foot: 5 weeks · 5 classes/week · groups of 5–8 · 4490 MDL.

**Restraint:** only TWO hard pins — the horizontal track (#3) and the stepper peak (#4).
Everything else is lightweight scrub or on-enter. FAQ stays still.

## Reveal safety (house rule, non-negotiable)

Every section renders fully readable with no JS / reduced-motion / touch. All
pin/scrub/blur lives inside `gsap.matchMedia("(min-width: 900px) and
(prefers-reduced-motion: no-preference)")`. Mobile + reduced-motion get clean
static/fade. Hero reveals on mount so first paint is never blank. The two pinned
sections use a mount-gate (render readable stack until JS confirms).

## Guardrails

- Animate transform / opacity / filter:blur / stroke-dashoffset only. Nothing
  layout-affecting on scroll. No paid plugins.
- Touch/iOS: drop blur + horizontal scroll via `matchMedia` (text wobble).
- Full `prefers-reduced-motion` baseline: instant fades, no pin/scrub/blur.
- Lightweight bridge SVG; debounce resize; `invalidateOnRefresh` + SplitText autoSplit.

## File layout

- `app/intensive-english-course-for-adults/page.tsx` — route, `page-stack
  page-stack--join-dark`.
- `components/sections/ie-*.tsx` — one file per section (ie = intensive), each
  self-contained (`useGSAP` scope + matchMedia + reduced-motion/mount-gate).
- New shared: `components/patterns/caret-scrub.tsx`, `components/patterns/bridge-line.tsx`,
  `components/patterns/count-up.tsx`, `components/patterns/magnetic-button.tsx`.

## Build phases

- **Phase 1 — readable baseline:** route + all 7 sections, real copy, exact
  palette/rhythm, existing reveals only (caret-on-mount, scrubbed ScrollReveal, static
  stepper). Fully reveal-safe. Verify: tsc, next build, JS-off + mobile screenshots.
- **Phase 2 — signature motion:** CaretScrub fork, BridgeLine segments + shape-swaps,
  horizontal track on #3, pinned-stepper scrub on #4, CountUp, MagneticButton. Verify
  each.

## Out of scope (v1)

- Nav placement (only added if the user asks).
- Real backend / checkout (UI-only per the project's prototype rule).
- MorphSVG / DrawSVG / any Club-GSAP plugin.

## Verification

tsc clean · next build passes · headless JS-disabled screenshots prove resting state
fully visible (desktop + mobile). Scroll animation itself eyeballed in a real browser
(headless GSAP rAF ticker is unreliable here).
