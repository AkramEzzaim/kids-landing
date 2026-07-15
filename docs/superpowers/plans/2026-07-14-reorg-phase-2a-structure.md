# Reorg Phase 2a Implementation Plan (structure moves: core/shells/decor/layout/features)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Materialize the layered component architecture — `components/core|shells|decor|layout|features/<family>/` — via pure `git mv` moves, kebab-case renames, and import rewrites, with zero behavior change.

**Architecture:** Every task is a move batch: `git mv` per manifest → mechanical import-path rewrite (sed over app/ components/ lib/) → `npx tsc --noEmit` (the correctness proof: a pure move typechecks with no logic edits) → route checks → commit. Exported component names NEVER change — only file paths and import strings. Shell extraction and monolith splits are NOT in this plan (phase 2b).

**Tech Stack:** git mv + sed + TypeScript path checking. No runtime code changes.

**Spec:** docs/superpowers/specs/2026-07-14-system-reorg-architecture-design.md (phase 2, structure portion).

## Global Constraints

- **Pure moves only.** No logic/JSX/CSS edits. The ONLY in-file edits allowed are import-path strings (absolute `@/components/...` and any relative imports broken by a move). If tsc demands anything else, STOP and report.
- **Exported names unchanged** (`KidsHero` stays `KidsHero` even as the file becomes `kids-hero.tsx`).
- **`components/landing/` is UNTOUCHED** (imported prototype; `references/landing-templates.md` cites its paths).
- **No barrel files.** Imports always target concrete files.
- Work on branch **`reorg/phase-2a`**; each task = one commit, pushed; merge to main in the final task.
- The repo may contain unrelated WIP from parallel sessions — stage ONLY manifest files (git mv stages moves itself; `git add` only the files whose imports you rewrote — safest: `git add -u` is FORBIDDEN; use explicit paths, or `git commit` only after `git status` shows nothing unexpected staged).
- `npm run lint` does not exist. Checks: `npx tsc --noEmit` (exit 0) + route curls against OUR dev server on **PORT 3005** (port 3000 belongs to a foreign app; the controller keeps 3005 running; `npm run build` only in the final task with servers stopped).
- Route check set (all expect 200): `/adults/speaking-club /adults/intensive-english-course-for-adults /adults/levels-groups /kids /kids/english-course /kids/individual /kids/speaking-club /teens /teens/intensive-english-course /teens/levels-groups /why-bridgeway /faq /blog /level-test /landing /drafts`
- **Import rewrite recipe** (used by every task): for each mapping OLD→NEW,
  `grep -rl '@/components/OLD' app components lib | xargs -r sed -i 's|@/components/OLD|@/components/NEW|g'`
  Apply mappings for full module paths (no extension), one per moved file, longest paths first. After all mappings: `grep -rn '@/components/OLD_DIR/' app components lib` for each emptied source dir must return 0 hits (except components/landing/ which is never rewritten).
- **Kebab rename rule** for PascalCase files: insert `-` before each interior capital, lowercase everything (`KidsEnglishCourseBuild.tsx` → `kids-english-course-build.tsx`; `TeensHowItWorks.tsx` → `teens-how-it-works.tsx`).

---

### Task 1: Branch + `components/core/`

**Files (git mv, ui/ and patterns/ dissolve into core/):**

| From | To |
|---|---|
| components/ui/button.tsx | components/core/button.tsx |
| components/ui/eyebrow.tsx | components/core/eyebrow.tsx |
| components/ui/page-rail.tsx | components/core/page-rail.tsx |
| components/ui/scroll-reveal.tsx | components/core/scroll-reveal.tsx |
| components/ui/border-glow.tsx | components/core/border-glow.tsx |
| components/patterns/hed-cursor-entry.tsx | components/core/hed-cursor-entry.tsx |
| components/patterns/caret-reveal.tsx | components/core/caret-reveal.tsx |
| components/patterns/caret-scrub.tsx | components/core/caret-scrub.tsx |
| components/patterns/icon-badge.tsx | components/core/icon-badge.tsx |
| components/patterns/media-slot.tsx | components/core/media-slot.tsx |
| components/patterns/magnetic-button.tsx | components/core/magnetic-button.tsx |
| components/patterns/count-up.tsx | components/core/count-up.tsx |
| components/patterns/floating-stat-chips.tsx | components/core/floating-stat-chips.tsx |
| components/patterns/lottie-illustration.tsx | components/core/lottie-illustration.tsx |
| components/placeholder.tsx | components/core/placeholder.tsx |

- Delete: `components/ui/section.tsx` — orphaned since phase 0 (its last importer sc-why.tsx was deleted). Verify first: `grep -rn 'ui/section\|from "@/components/ui/section"' app components lib` → 0 hits, then `git rm components/ui/section.tsx`.
- `components/ui/logo.tsx` does NOT move here (Task 2 → layout/).

- [ ] **Step 1:** `git checkout -b reorg/phase-2a` (from up-to-date main).
- [ ] **Step 2:** `mkdir -p components/core` then `git mv` per the table.
- [ ] **Step 3:** Apply the import rewrite recipe with mappings `ui/button→core/button`, `ui/eyebrow→core/eyebrow`, `ui/page-rail→core/page-rail`, `ui/scroll-reveal→core/scroll-reveal`, `ui/border-glow→core/border-glow`, `patterns/hed-cursor-entry→core/hed-cursor-entry`, `patterns/caret-reveal→core/caret-reveal`, `patterns/caret-scrub→core/caret-scrub`, `patterns/icon-badge→core/icon-badge`, `patterns/media-slot→core/media-slot`, `patterns/magnetic-button→core/magnetic-button`, `patterns/count-up→core/count-up`, `patterns/floating-stat-chips→core/floating-stat-chips`, `patterns/lottie-illustration→core/lottie-illustration`, and for placeholder the exact module path `components/placeholder→components/core/placeholder`. Also fix any relative imports among the moved files themselves (e.g. if floating-stat-chips imports "./count-up", a same-dir move keeps it valid — verify with tsc).
- [ ] **Step 4:** Verify + delete section.tsx per above. Do NOT rmdir `components/ui` or `components/patterns` yet — `ui/logo.tsx` and `patterns/dark-band-stars.tsx` intentionally remain until Task 2 moves them.
- [ ] **Step 5:** `npx tsc --noEmit` → exit 0. Route sweep: all 16 routes → 200.
- [ ] **Step 6:** `git status` review (only moves + rewritten imports), then commit: `git commit -m "refactor(structure): components/core — shared primitives consolidated"`.

---

### Task 2: `components/shells/`, `components/decor/`, `components/layout/`

**Files (git mv):**

| From | To |
|---|---|
| components/hero-dark.tsx | components/shells/hero-dark.tsx |
| components/starfield.tsx | components/decor/starfield.tsx |
| components/patterns/dark-band-stars.tsx | components/decor/dark-band-stars.tsx |
| components/effects/gradual-blur.tsx | components/decor/gradual-blur.tsx |
| components/site-header.tsx | components/layout/site-header.tsx |
| components/site-footer.tsx | components/layout/site-footer.tsx |
| components/nav-dropdown.tsx | components/layout/nav-dropdown.tsx |
| components/smooth-scroll.tsx | components/layout/smooth-scroll.tsx |
| components/button-hover-init.tsx | components/layout/button-hover-init.tsx |
| components/ui/logo.tsx | components/layout/logo.tsx |

Note: `patterns/dark-band-stars.tsx` and `ui/logo.tsx` were deliberately left behind by Task 1; they move here, after which both directories empty out and are removed in Step 3.

- Known relative-import traps to fix during rewrite: `hero-dark.tsx` imports `./site-header` and `./starfield` (relative) — becomes `@/components/layout/site-header` and `@/components/decor/starfield`; `site-header.tsx` imports `./nav-dropdown` and `./ui/logo` — becomes same-dir `./nav-dropdown` and `@/components/layout/logo` (or "./logo"); `dark-band-stars.tsx` imports `@/components/starfield` → `@/components/decor/starfield`. Let tsc find the rest.
- `components/layout/bottom-blur.tsx` already lives in layout/ — imports `@/components/effects/gradual-blur` → rewrite to `@/components/decor/gradual-blur`. Remove the emptied `components/effects/` dir.

- [ ] **Step 1:** `mkdir -p components/shells components/decor` + `git mv` per table (layout/ exists).
- [ ] **Step 2:** Rewrite mappings: `components/hero-dark→components/shells/hero-dark`, `components/starfield→components/decor/starfield`, `patterns/dark-band-stars→decor/dark-band-stars`, `effects/gradual-blur→decor/gradual-blur`, `components/site-header→components/layout/site-header`, `components/site-footer→components/layout/site-footer`, `components/nav-dropdown→components/layout/nav-dropdown`, `components/smooth-scroll→components/layout/smooth-scroll`, `components/button-hover-init→components/layout/button-hover-init`, `ui/logo→layout/logo`; then fix the relative-import traps listed above.
- [ ] **Step 3:** `rmdir components/ui components/patterns components/effects` (all must be empty now).
- [ ] **Step 4:** `npx tsc --noEmit` → exit 0. Route sweep → all 200 (hero pages especially).
- [ ] **Step 5:** Commit: `git commit -m "refactor(structure): shells/decor/layout — app chrome and atmosphere sorted"`.

---

### Task 3: `features/` — sections prefix families (speaking-club, levels-groups, intensive, why-bridgeway)

**Files (git mv; names unchanged — already kebab):**

- `components/features/speaking-club/` ← sections/: `sc-hero.tsx, sc-feature.tsx, sc-different.tsx, sc-who.tsx`
- `components/features/levels-groups/` ← sections/: `ag-hero.tsx, sc-placement.tsx, sc-starting-split.tsx, sc-level-framework.tsx, sc-group-learning.tsx, _levels-groups-data.ts, _starting-point-data.ts`
- `components/features/intensive/` ← sections/: `ie-hero.tsx, ie-is-this-you.tsx, ie-intensive-means.tsx, ie-system.tsx, ie-how-it-works.tsx, ie-faq.tsx, ie-final-cta.tsx, _intensive-data.ts`
- `components/features/why-bridgeway/` ← sections/: `wb-hero.tsx, wb-path.tsx, wb-pillars.tsx, wb-vs-generic.tsx, wb-proof.tsx, wb-final-cta.tsx`

- [ ] **Step 1:** `mkdir -p` the four target dirs; `git mv` per manifest.
- [ ] **Step 2:** Rewrite mappings, one per file: `sections/sc-hero→features/speaking-club/sc-hero`, `sections/sc-feature→features/speaking-club/sc-feature`, `sections/sc-different→features/speaking-club/sc-different`, `sections/sc-who→features/speaking-club/sc-who`, `sections/ag-hero→features/levels-groups/ag-hero`, `sections/sc-placement→features/levels-groups/sc-placement`, `sections/sc-starting-split→features/levels-groups/sc-starting-split`, `sections/sc-level-framework→features/levels-groups/sc-level-framework`, `sections/sc-group-learning→features/levels-groups/sc-group-learning`, `sections/_levels-groups-data→features/levels-groups/_levels-groups-data`, `sections/_starting-point-data→features/levels-groups/_starting-point-data`, `sections/ie-hero→features/intensive/ie-hero` (…and so on for every ie- file and _intensive-data), `sections/wb-hero→features/why-bridgeway/wb-hero` (…and so on for every wb- file). Cross-family absolute imports (e.g. sc-starting-split importing `@/components/sections/_starting-point-data`) are covered by the mappings; relative `./_*-data` imports inside a family survive the move when both files moved together — tsc confirms.
- [ ] **Step 3:** `npx tsc --noEmit` → exit 0. Routes: `/adults/*`, `/teens/intensive-english-course`, `/teens/levels-groups`, `/why-bridgeway` → 200.
- [ ] **Step 4:** Commit: `git commit -m "refactor(structure): features/ wave 1 — speaking-club, levels-groups, intensive, why-bridgeway"`.

---

### Task 4: `features/` — faq and blog

**Files (git mv; names unchanged):**

- `components/features/faq/` ← sections/: `fq-shell.tsx, fq-hero.tsx, fq-accordion.tsx, fq-category-block.tsx, fq-final-cta.tsx, fq-floating-nav.tsx, fq-index-track.tsx, fq-jump-list.tsx, fq-matrix.tsx, fq-search-dropdown.tsx, fq-search.ts, fq-ui.tsx, _faq-data.ts`
- `components/features/blog/` ← sections/: `bl-hero.tsx, bl-featured.tsx, bl-articles.tsx, bl-newsletter.tsx, bl-final-cta.tsx, blog-ui.tsx, _blog-data.ts`

- [ ] **Step 1:** `mkdir -p` + `git mv` per manifest. `rmdir components/sections` (must be empty — every sections/ file is now moved; if not, stop and reconcile).
- [ ] **Step 2:** Rewrite mappings one per file (`sections/fq-shell→features/faq/fq-shell`, … , `sections/blog-ui→features/blog/blog-ui`, `sections/_blog-data→features/blog/_blog-data`, `sections/_faq-data→features/faq/_faq-data`). The fq- family mostly uses relative `./` imports internally (survive the move); blog/bl- files use absolute paths (covered by mappings).
- [ ] **Step 3:** `npx tsc --noEmit` → exit 0. Routes: `/faq`, `/blog` → 200. Sweep: `grep -rn '@/components/sections/' app components lib` → 0 hits.
- [ ] **Step 4:** Commit: `git commit -m "refactor(structure): features/ wave 2 — faq, blog; components/sections dissolved"`.

---

### Task 5: `features/` — teens, kids×4 + kids-shared, level-test (kebab renames)

**Manifests (git mv with rename rule applied):**

- `components/features/teens/` ← teens/: `TeensConfidence.tsx→teens-confidence.tsx, TeensFaq.tsx→teens-faq.tsx, TeensFinalCta.tsx→teens-final-cta.tsx, TeensHero.tsx→teens-hero.tsx, TeensHowItWorks.tsx→teens-how-it-works.tsx, TeensPlatform.tsx→teens-platform.tsx, TeensStructure.tsx→teens-structure.tsx, TeensWhy.tsx→teens-why.tsx, teens-ui.tsx (as-is), _teens-data.ts (as-is)`. Remove emptied `components/teens/`.
- `components/features/kids-hub/` ← kids/: `KidsCourse, KidsFaq, KidsFinalCta, KidsHero, KidsHowItWorks, KidsPlatform` (each `.tsx`, kebab-renamed: `kids-course.tsx` etc.) + `_kids-data.ts`.
- `components/features/kids-english-course/` ← kids/: every `KidsEnglishCourse*.tsx` (kebab-renamed) + `_kids-english-course-data.ts`.
- `components/features/kids-individual/` ← kids/: every `KidsIndividual*.tsx` (kebab) + `_kids-individual-data.ts`.
- `components/features/kids-speaking-club/` ← kids/: every `KidsSpeakingClub*.tsx` (kebab) + `_kids-speaking-club-data.ts`.
- `components/features/kids-shared/` ← kids/: every remaining kebab-case file (`kids-space-decor.tsx, kids-moon.tsx, kids-course-backdrop.tsx, kids-how-it-works-backdrop.tsx, kids-platform-backdrop.tsx, kids-individual-ui.tsx, kids-label-detail-reveal.tsx, kids-pip-hero-art.tsx, kids-rocket-hero-art.tsx`, and any other kebab file left). Remove emptied `components/kids/`.
- `components/features/level-test/` ← `components/level-test/` wholesale (all 23 files, names as-is). Remove emptied `components/level-test/`.
- Also rewrite the level-test import in `lib/level-test-href.ts` consumers if any reference component paths (data-only file — likely none; tsc confirms).

- [ ] **Step 1:** `mkdir -p` targets; `git mv` per manifests (generate the kids list with `ls components/kids/` first and apply the prefix rules; report the exact final mapping table in your report).
- [ ] **Step 2:** Rewrite mappings — one per moved module, e.g. `kids/KidsCourse→features/kids-hub/kids-course`, `kids/KidsEnglishCourseBuild→features/kids-english-course/kids-english-course-build`, `kids/kids-space-decor→features/kids-shared/kids-space-decor`, `teens/TeensHero→features/teens/teens-hero`, `level-test/lt-shell→features/level-test/lt-shell` (and every other lt- module; app/level-test/page.tsx imports lt-shell). Intra-family relative imports that cross the new folder boundaries (e.g. a KidsEnglishCourse file importing `./kids-space-decor` relatively) must become `@/components/features/kids-shared/...` — tsc will enumerate them.
- [ ] **Step 3:** `npx tsc --noEmit` → exit 0. Routes: all four `/kids*`, `/teens`, `/level-test` → 200. Sweeps: `grep -rn '@/components/kids/\|@/components/teens/\|@/components/level-test/' app components lib` → 0 hits.
- [ ] **Step 4:** Commit: `git commit -m "refactor(structure): features/ wave 3 — teens, kids families, kids-shared, level-test (kebab renames)"`.

---

### Task 6: Docs + final verification + merge

- [ ] **Step 1:** Update `CLAUDE.md`'s Structure section to the new tree (core/shells/decor/layout/features/<family>/, landing exempt note, lib/motion/ modules) — keep it as terse as the current section. Update any stale path references in `references/visual-language.md` and `references/landing-templates.md` (landing paths unchanged; check only mentions of components/patterns|ui).
- [ ] **Step 2:** Full grep proof: `grep -rEn '@/components/(sections|patterns|ui|kids|teens|level-test|effects)/' app components lib` → 0 hits; `ls components/` shows exactly: `core decor features landing layout shells` (+ nothing else).
- [ ] **Step 3:** Stop dev servers; `npm run build` → success, all routes listed. Restart nothing.
- [ ] **Step 4:** Commit docs: `git commit -m "docs: CLAUDE.md structure section reflects layered architecture"`.
- [ ] **Step 5:** Merge: `git checkout main && git merge --no-ff reorg/phase-2a -m "Reorg phase 2a: layered component structure (core/shells/decor/layout/features)" && git push origin main && git branch -d reorg/phase-2a`.
