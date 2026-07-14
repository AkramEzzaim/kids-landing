# System reorganization — architecture design spec

**Date:** 2026-07-14 · **Scope:** whole repo (components/, lib/, content) · **Branch:** main (waves via branch previews)
**Decisions:** WP-prep reorg · branch previews for ION verification · layered feature architecture (approach A) · incremental family-by-family rollout · behavior-preserving (pages look and animate identically after every wave).

## Intent

Turn the drafts codebase into the final project's foundation: one clean layered
structure, one blessed motion system covering ~90% of GSAP usage, one content
convention that becomes the WordPress seam later, and ~4,000 lines of dead code
removed. New page prototypes for ION assemble from shells + primitives instead of
copy-paste.

Grounding: structural inventory + motion audit (2026-07-14, both in session
records; key numbers repeated inline below).

## Target layout

```
lib/motion/                 modular motion system; @/lib/motion import path preserved
content/                    all copy, typed per family (phase 3)
components/
  core/                     button, eyebrow, page-rail, hed-cursor-entry, caret-scrub,
                            media-slot, icon-badge, scroll-reveal, placeholder,
                            magnetic-button, count-up, floating-stat-chips, lottie-illustration
  shells/                   hero-dark, final-cta-shell, accordion, chip-row
  decor/                    starfield, dark-band-stars, border-glow, gradual-blur
  layout/                   site-header, site-footer, nav-dropdown, logo,
                            smooth-scroll, button-hover-init, bottom-blur
  features/
    speaking-club/          sc-hero, sc-feature, sc-different, sc-who
    levels-groups/          ag-hero, sc-placement, sc-starting-split,
                            sc-level-framework, sc-group-learning (adults + teens routes)
    intensive/              ie-* (adults + teens routes)
    why-bridgeway/          wb-*
    faq/                    fq-*
    blog/                   bl-*, blog-ui
    teens/                  teens hub sections + teens-ui
    kids-hub/               Kids{Course,Faq,FinalCta,Hero,HowItWorks,Platform}
    kids-english-course/    KidsEnglishCourse*
    kids-individual/        KidsIndividual*
    kids-speaking-club/     KidsSpeakingClub*
    kids-shared/            kids-space-decor, kids-moon, backdrops, hero art
    level-test/             lt-* (already clean; moves as-is)
```

Rules:
- **Kebab-case filenames everywhere.** PascalCase kids/teens files are `git mv`
  renamed (e.g. `KidsHero.tsx` → `kids-hero.tsx`); exported component names do NOT
  change, so call sites only update import paths.
- **No barrel files**, with one deliberate exception: `lib/motion/index.ts`
  re-exports the whole motion system so the 85 existing `@/lib/motion` imports
  keep working unchanged.
- **Copy lives in `content/`** (phase 3). Until a family is migrated, its existing
  `_*-data.ts` stays; no new inline copy is ever added.
- `components/ui/section.tsx` (3 sc-local importers) is absorbed by its consumers
  or deleted during the sc- wave; `components/effects/` dissolves into `decor/`.

## Phase 0 — dead-code deletion (~25 files, ~4,000 lines)

Candidates (from the inventory; each MUST be re-verified by import-grep at
deletion time — the two audit reports disagreed about `caret-reveal.tsx`, one
calling it the engine behind `hed-cursor-entry`, the other calling it dead, so
**verify-then-delete is mandatory, file by file**):

- `components/teens/intensive/` (8 files) and `components/teens/levels/` (8 files):
  superseded by the live `ie-`/`sc-` implementations of the same routes.
- `components/sections/`: `sc-starting-reveal.tsx`, `sc-routes.tsx`, `sc-why.tsx`,
  `ie-capsule-marquee.tsx`.
- `components/patterns/`: `bridge-line.tsx`, `speaking-club-card-stage.tsx`,
  `hed-two-tone.tsx`, `capsule-marquee.tsx`, and `caret-reveal.tsx` ONLY if the
  import-grep confirms zero live importers.
- `components/ui/split-text.tsx` if truly unimported (reports disagreed: 0 vs 1
  importer `ie-intensive-means.tsx` — verify).
- `components/sections/fq-ui.tsx` if truly unimported.

Deletion procedure per batch: grep every exported symbol for importers → delete →
`npx tsc --noEmit` → `npm run build` → commit. Any file with a live importer is
kept and struck from the list.

## Phase 1 — motion system

### Module split (`lib/motion.ts` → `lib/motion/`)

- `register.ts` — `registerGsap()` unchanged.
- `constants.ts` — `M` extended with `scrub: 0.65`, `scrubSlow: 1.1`; new `MQ`:
  ```ts
  export const MQ = {
    desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    desktopReduced: "(min-width: 900px) and (prefers-reduced-motion: reduce)",
    mobile: "(max-width: 899px)",
    staticFallback: "(max-width: 899px), (prefers-reduced-motion: reduce)",
    motionOk: "(prefers-reduced-motion: no-preference)",
  } as const;
  ```
  `MQ` becomes the ONLY source of breakpoint queries in motion code. The 900px
  line is canonical; the current 960/1024/767 outliers converge on it unless a
  file has a documented layout reason (site-header's 1024 nav breakpoint is
  layout, not motion — it stays).
- `reveal.ts` — `useScrollReveal`, `heroReveal`, `scrollRevealInOut` (moved, unchanged).
- `match.ts` — `useMotionMedia({ desktop?, reduced?, mobile? })`: the one wrapper
  for the `gsap.matchMedia()` + branch cleanup + `mm.revert()` skeleton currently
  copy-pasted in 26+ files (31 occurrences). Branch callbacks may return cleanups;
  the hook guarantees revert order and scope wiring via `useGSAP`.
- `scrub.ts` — `useScrubDrift(ref, targets, { from, to, scrub?, start?, end? })`:
  the parametrized scrubbed parallax fromTo (replaces 14 hand-rolled copies).
- `pin.ts` — `usePinnedTimeline(ref, build, opts)`: pinned scrub timelines with a
  REQUIRED reduced-motion/static branch parameter — making the missing-branch bug
  class unrepresentable. Fixes the 5 files with no reduced handling
  (`ie-is-this-you`, `fq-matrix`, `ie-system`, `ie-intensive-means`,
  `KidsEnglishCourseBuild`) during migration.
- `hover.ts` — `useHoverTilt(ref, { mode: "tilt" | "drift", maxRotate?, liftY?,
  strength? })`: absorbs the 3 duplicated pointer-tilt cards + magnetic-button's
  drift variant (magnetic-button remains a component, implemented on the hook).
- `pointer.ts` — `usePointerParallax(rootRef, { itemAttr, strength })`: generalizes
  `bindFloatingChipMotion` (floating-stat-chips keeps its API, implemented on it).
- `carousel.ts` — `usePinnedHorizontalCarousel(...)`: extracted from the
  duplicated KidsEnglishCourseBuild / KidsSpeakingClubWhy logic.
- `index.ts` — re-exports everything above + the GSAP re-exports exactly as
  `lib/motion.ts` does today.

### Known bug fixes bundled with migration

- `KidsEnglishCourseBuild.tsx`: after-pin content is CSS `opacity-0` for all
  ≥900px viewports and only revealed inside the motion branch — desktop
  reduced-motion users get permanently invisible content. Fix: static branch
  shows it (house rule: content visible by default).
- `sc-placement.tsx`: `opacity-0` overlay divs missing `motion-reduce`
  fallbacks that sibling divs have — normalize.

### Migration

Per family, per wave: replace local matchMedia skeletons with `useMotionMedia`,
hand-rolled drifts with `useScrubDrift`, pinned timelines with
`usePinnedTimeline`, tilt/drift hovers with `useHoverTilt`, pointer parallax with
`usePointerParallax`; adopt `M`/`MQ` constants for the raw ease/duration/scrub
literals (70× "power3.out" etc.). Bespoke one-offs (caret system, starfield,
fq-index-track nav logic) are NOT forced onto primitives. `HedCursorEntry` (77
sites) and `CaretScrub` (9 sites) stay separate components in phase 1;
unification is explicitly deferred (YAGNI at 86 call sites).

## Phase 2 — structure moves + shells

- `git mv` waves per family into `features/`, `core/`, `shells/`, `decor/`,
  `layout/` per the target tree; import paths updated; kebab-case renames.
- **Shells extracted while moving:**
  - `final-cta-shell.tsx`: eyebrow + two-tone headline + CTA row + decor slot +
    tone; adopted first by the 4 kids final CTAs (near-copies), then teens/wb/fq/bl
    where it fits without visual change.
  - `accordion.tsx`: promote `fq-accordion`'s aria-correct implementation to
    shells; the 6 hand-rolled accordions (Kids×4, ie-faq, TeensFaq) adopt it.
  - `chip-row.tsx`: shared chip/spec-row primitive; families adopt where markup
    matches (chip rows that are genuinely bespoke stay bespoke).
- **Monolith splits** (same wave as their family move): `sc-placement.tsx`
  (1,512 ln → rig helpers / panel sub-components / shell), `sc-who.tsx` (968),
  `KidsSpeakingClubFormat.tsx` (802), `KidsPlatform.tsx` (759), `sc-feature.tsx`
  (758), `KidsHero.tsx` (719). Split by responsibility: animation rig, visual
  sub-components, section shell.

## Phase 3 — content layer (the WordPress seam)

- `content/types.ts`: typed schemas for recurring section shapes (hero, final CTA,
  FAQ list, chip specs, bento cells, question bank...).
- `content/<family>.ts`: all copy for a family, seeded verbatim from today's
  `_*-data.ts` files and inline consts (`wb-` and inline `sc-` files first — they
  are the convention outliers).
- Pages become the data boundary: `app/<route>/page.tsx` (server) imports its
  family's content module and passes typed props into section components. When
  WordPress arrives, the static import in the page is replaced by a fetch — the
  components never change again.
- Level-test scoring/storage/theme logic stays in code; only its copy/question
  bank moves to content.

## Verification (every wave, all phases)

`npx tsc --noEmit` + `npm run build` + rendered-route greps for the touched
family + real-browser spot-check of the family's pages (headless GSAP caveat per
CLAUDE.md). Each wave is one commit, pushed → Vercel preview/production for
ION. No test suite exists; the build + visual pass is the gate. Behavior parity
is the acceptance criterion: any intentional visual change is out of scope for
this project.

## Out of scope

- The WordPress integration itself (fetching, ISR, webhooks) and i18n routing —
  separate project on top of phase 3's seam.
- Visual/motion redesign of any section.
- HedCursorEntry/CaretScrub unification (deferred).
- CLAUDE.md rewrite lands with phase 2 (structure paths) — small doc task inside
  that phase's plan.
