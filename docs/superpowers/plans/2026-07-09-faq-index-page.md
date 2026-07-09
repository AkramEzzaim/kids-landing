# FAQ "The Index" Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the site-wide FAQ page (`/faq`) as "The Index" — a dark, matte, engineered reference catalog with 9 numbered categories, live search, a pinned horizontal category track, a stacking-card course matrix, and full mobile/reduced-motion fallbacks.

**Architecture:** One server route composes a single client shell (`FqShell`) that owns search state and stacks the sections: hero (command-bar search) → search results → horizontal index track → 9 category accordion blocks (course matrix injected after category 03) → final CTA. All copy lives in one data file, verbatim from `references/bridgeway-page-copy.md`. GSAP layers are added after the static page is fully usable (spec build order).

**Tech Stack:** Next.js 16 App Router · React 19 · Tailwind v4 (utility classes only) · GSAP 3.15 (ScrollTrigger, SplitText, ScrollToPlugin — all free) via `lib/motion.ts` · Lenis (already wired in `components/smooth-scroll.tsx`).

**Spec:** `docs/superpowers/specs/2026-07-09-faq-index-design.md`

## Global Constraints

- **Real copy verbatim, never lorem.** Source of truth: `references/bridgeway-page-copy.md` lines ~6702–7254 (grep the exact headings given per task; line numbers may drift ±3).
- **No em dashes (—) in user-facing copy.** The one source answer containing them gets the comma fix listed in Task 1. En dashes in ranges (`5–8`) are fine.
- **No new deps, colors beyond the spec palette, or font files.** Mono = Tailwind's system `font-mono` stack + `tabular-nums`. Palette: ground `#06081C`, panel `#090D26`, hairline `rgba(140,156,220,0.20)`, answers `#AAB2E0` (ink-300), faint mono `#5A5F8A`, headings `#EAEEFC`, royal accent `var(--color-primary)` (#2563EB) for active/marker states + the single two-tone headline word.
- **No glow, no bloom, no soft blur shadows.** Depth = hairlines, hard 1px edge-lines, 6% grain, negative space.
- **Styling: Tailwind utility classes only** — no `style={{...}}` except values GSAP owns. Bare class hooks (`.fq-track`, `.fq-panel`, `.fq-tick`, `.fq-stack-card`, `.fq-dotgrid`, `.fq-accent`) carry no styling; they are GSAP query selectors only.
- **Content visible by default.** Entrance animations never leave content hidden; answers stay in the real DOM when collapsed (grid-rows collapse, never conditional render).
- **All motion inside `gsap.matchMedia`.** Pin/horizontal/stacking/parallax/cursor-parallax gate: `(min-width: 900px) and (prefers-reduced-motion: no-preference)`; cursor parallax additionally `(pointer: fine)`. Transforms + autoAlpha + scale only; `invalidateOnRefresh: true` on pinned/horizontal triggers.
- **No test suite exists in this repo.** Verification per task = `npx tsc --noEmit` + a rendered-route check (`curl` against the dev server). Headless-browser caveat (CLAUDE.md): entrance animations look frozen headlessly; verify resting layout, not motion. Dev server: `npm run dev` → http://localhost:3000 (start once, leave running).
- Icons: `react-icons` Lucide (`Lu*`), `strokeWidth={1.25}`–`1.5` (thin line register).
- Reference file paths exactly as written; every new component is `"use client"` and lives in `components/sections/` with the `fq-` prefix.

## Content decisions locked by this plan (flag to owner in the final report)

1. The spec's `bridgeway-faq-optimized.md` was never delivered. This plan consolidates the 15 raw source categories into 9. **Category titles for merged categories are new navigation labels** (structural microcopy); every Q and A inside them stays verbatim.
2. Raw categories 4/5/6 (Kids/Teens/Adults Courses) become the **course matrix**; their three non-numeric guidance questions migrate verbatim into categories 02, 03, and 09 (exact mapping in Task 1).
3. The matrix "Intensive route" cell for Kids reads **"Not offered"** (the source enumerates kids offerings without an intensive). Owner should confirm.
4. Category CTAs render as house `Button`s (non-navigating, like every CTA on the site so far).

---

### Task 1: Content data file (verbatim extraction)

**Files:**
- Create: `components/sections/_faq-data.ts`

**Interfaces:**
- Produces (later tasks import exactly these):
  ```ts
  export type FaqQuestion = { id: string; q: string; a: string[] };
  export type FaqCategory = { id: string; num: string; title: string; ctas: string[]; questions: FaqQuestion[] };
  export type MatrixSegment = { id: string; title: string; ctaLabel: string; values: string[] };
  export const FAQ_HERO: { eyebrow: string; headline: string; sub: string; body: string; ctas: string[] };
  export const FAQ_CATEGORIES: FaqCategory[];            // length 9, nums "01".."09"
  export const COURSE_MATRIX: { rowLabels: string[]; segments: MatrixSegment[] };
  export const FAQ_FINAL_CTA: { headline: string; sub: string; body: string[]; ctas: string[] };
  ```

- [ ] **Step 1: Locate the source block**

Run: `grep -n "Clear answers before you start" references/bridgeway-page-copy.md`
Expected: one hit near line 6706. The FAQ block runs from there to the line `CEFR Levels` (~7254). All extraction below comes from this block. Read it in full before writing the file.

- [ ] **Step 2: Write `components/sections/_faq-data.ts`**

File header comment must say: `// FAQ page content — verbatim from references/bridgeway-page-copy.md (FAQ block). 15 raw categories consolidated to 9; raw categories 4–6 feed COURSE_MATRIX.`

Types exactly as in **Interfaces** above. Then the data:

```ts
export const FAQ_HERO = {
  eyebrow: "FAQ",
  headline: "Clear answers before you start",
  sub: "Everything most learners and parents want to know about courses, levels, schedules, payments, platform access, and what happens after enrollment.",
  body: "If you are comparing options, use this page to get clear answers quickly. If you already know you want a more structured path, use Get Started and we will guide you to the right course.",
  ctas: ["Get Started", "Talk to us on WhatsApp"],
};
```

`FAQ_CATEGORIES` — 9 entries. Question `id`s are `"<categoryId>-q<NN>"` (`NN` = 1-based, zero-padded, in listed order). Every `q` is the source line after `Q:`; every `a` is the source answer **verbatim**, split into multiple strings only where the source answer has multiple lines/paragraphs (e.g. "What levels do you cover?" → `["Kids: Pre-A1 to B2+", "Teens and Adults: A1 to C2"]`; the bullet list under "What kinds of courses do you offer?" → intro sentence + one string per bullet without the `- `). The consolidation map:

| # | id | num | title | ctas | source (grep heading) → questions |
|---|----|-----|-------|------|-----------------------------------|
| 1 | `getting-started` | 01 | Getting Started | `["Get Started", "Talk to us on WhatsApp"]` | `1. Getting Started` → all 8 Qs in order |
| 2 | `levels-placement` | 02 | Levels and Placement | `["Take Free Level Test", "Get Started"]` | `2. Levels and Placement` → all 10 Qs, **plus** (11th) `Are children placed by age only?` migrated from `4. Kids Courses` |
| 3 | `courses-formats` | 03 | Courses and Formats | `["See Courses", "Get Started"]` | `3. Courses and Formats` → all 11 Qs, **plus** (12th) `Is there a speaking format for children?` migrated from `4. Kids Courses` |
| 4 | `classes-schedule` | 04 | Classes and Schedule | `["Get Started", "Talk to us on WhatsApp"]` | `7. Classes and Schedule` → all 11 Qs |
| 5 | `prices-payments-refunds` | 05 | Prices, Payments, and Refunds | `["Read Refund Policy", "Talk to us on WhatsApp"]` | `8. Prices and Payments` → all 9 Qs, then `12. Refunds, Cancellations, and Changes` → all 8 Qs (17 total) |
| 6 | `enrollment` | 06 | Enrollment and What Happens After Payment | `["Student Login", "Talk to us on WhatsApp"]` | `9. Enrollment and What Happens After` (heading wraps onto `Payment`) → all 7 Qs |
| 7 | `platform-technology` | 07 | Platform and Technology | `["Student Login", "Talk to us on WhatsApp"]` | `10. Platform and Technology` → all 9 Qs |
| 8 | `progress-teaching-quality` | 08 | Progress, Teaching, and Quality | `["Why Bridgeway", "Get Started"]` | `11. Progress and Learning` → all 8 Qs, then `14. Teacher Quality and Learning` (heading wraps onto `Standards`) → all 5 Qs (13 total) |
| 9 | `parents-support` | 09 | Parents and Support | `["Talk to us on WhatsApp", "Student Login"]` | `13. Kids, Teens, and Parents` → all 8 Qs, **plus** (9th) `What if I am not sure whether my child should be in group or private lessons?` migrated from `4. Kids Courses`, then `15. Support and Contact` → all 6 Qs (15 total) |

Totals check: 8 + 11 + 12 + 11 + 17 + 7 + 9 + 13 + 15 = **103 questions**.

**Mandatory em-dash fix** (the only one in the block): in "What happens in the first 24 hours?" the source reads `confirmation, instructions, and — where applicable — group information, access details, or the next operational step.` Store it as: `"You should receive confirmation, instructions, and, where applicable, group information, access details, or the next operational step."`

Worked example — the first category, exactly as it must appear (remaining 8 follow the same shape from the map above):

```ts
export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    num: "01",
    title: "Getting Started",
    ctas: ["Get Started", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "getting-started-q01",
        q: "What is Bridgeway?",
        a: ["Bridgeway is an online English academy with live classes, clear level structure, and courses for kids, teens, and adults."],
      },
      {
        id: "getting-started-q02",
        q: "Is Bridgeway online or in person?",
        a: ["Bridgeway is online. Learners join live classes from home through the Bridgeway learning system."],
      },
      {
        id: "getting-started-q03",
        q: "Who is Bridgeway for?",
        a: ["Bridgeway is built for three main segments: kids, teens, and adults."],
      },
      {
        id: "getting-started-q04",
        q: "What is the best first step if I am new?",
        a: ["The best first step is usually Get Started if you want a guided route, or Take Free Level Test if you want a clearer idea of your current level first."],
      },
      {
        id: "getting-started-q05",
        q: "What is the difference between Get Started and the free level test?",
        a: [
          "Get Started is the guided route. It helps match you to the right course based on who the course is for, your goals, and your current level.",
          "The free level test gives you an estimated level and helps reduce guesswork before choosing.",
        ],
      },
      {
        id: "getting-started-q06",
        q: "Do I need to know my level before I contact you?",
        a: ["No. You can start with Get Started even if you are not sure of your level."],
      },
      {
        id: "getting-started-q07",
        q: "Can I join Bridgeway from anywhere in Moldova?",
        a: ["Yes. Bridgeway is online, so learners across Moldova can join from home."],
      },
      {
        id: "getting-started-q08",
        q: "Can I still join if I am outside Moldova?",
        a: ["Bridgeway is currently structured first for learners in Moldova. If you are joining from elsewhere, use Get Started and we will confirm what is possible."],
      },
    ],
  },
  // …categories 02–09 per the consolidation map, same shape, copy verbatim…
];
```

Note: the source PDF-derived text hard-wraps mid-sentence (e.g. `kids,\nteens, and adults`). Re-join wrapped lines into single sentences — that is un-wrapping, not rewriting.

The matrix (values verbatim from raw categories 2 and 4/5/6; `rowLabels[i]` pairs with `values[i]`):

```ts
export const COURSE_MATRIX = {
  rowLabels: [
    "Main course",
    "Levels",
    "Duration",
    "Live classes",
    "Class length",
    "Group size",
    "Course price",
    "Private lessons",
    "Speaking Club",
    "Intensive route",
  ],
  segments: [
    {
      id: "kids",
      title: "Kids",
      ctaLabel: "See Kids Courses",
      values: [
        "Kids English Course",
        "Pre-A1 to B2+",
        "8 weeks",
        "3 per week",
        "60 minutes",
        "Small groups of 5–8",
        "2990 MDL",
        "Available as a one-to-one option",
        "Kids Speaking Club, for children with some English base",
        "Not offered",
      ],
    },
    {
      id: "teens",
      title: "Teens",
      ctaLabel: "See Teens Courses",
      values: [
        "Teens English Course",
        "A1 to C2",
        "8 weeks",
        "3 per week",
        "90 minutes",
        "Small groups of 5–8",
        "4190 MDL",
        "Available as a one-to-one route",
        "4 sessions per month, 790 MDL / month",
        "Intensive English Course, 4490 MDL",
      ],
    },
    {
      id: "adults",
      title: "Adults",
      ctaLabel: "See Adult Courses",
      values: [
        "Adults English Course",
        "A1 to C2",
        "8 weeks",
        "3 per week",
        "90 minutes",
        "Small groups of 5–8",
        "4190 MDL",
        "520 MDL per lesson, 4900 MDL per 10-lesson pack",
        "4 sessions per month, 790 MDL / month",
        "Intensive English Course, 4490 MDL",
      ],
    },
  ],
};

export const FAQ_FINAL_CTA = {
  headline: "Still have questions?",
  sub: "Start with the clearest next step.",
  body: [
    "If you want a guided recommendation, use Get Started.",
    "If you want to understand your level first, use Take Free Level Test.",
    "If you want to ask something directly, talk to us on WhatsApp.",
  ],
  ctas: ["Get Started", "Take Free Level Test", "Talk to us on WhatsApp"],
};
```

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Sanity-check the data**

Run:
```bash
node -e "
const ts = require('fs').readFileSync('components/sections/_faq-data.ts','utf8');
if (ts.includes('—')) throw new Error('em dash found in data file');
const qs = (ts.match(/q: \"/g) || []).length;
const cats = (ts.match(/num: \"0/g) || []).length;
console.log('categories:', cats, 'questions:', qs);
if (cats !== 9) throw new Error('expected 9 categories');
if (qs !== 103) throw new Error('expected 103 questions, got ' + qs);
console.log('OK');
"
```
Expected: `categories: 9 questions: 103` then `OK`.

- [ ] **Step 5: Commit**

```bash
git add components/sections/_faq-data.ts docs/superpowers/specs/2026-07-09-faq-index-design.md docs/superpowers/plans/2026-07-09-faq-index-page.md
git commit -m "feat(faq): content data — 9-category index + course matrix, copy verbatim"
```

---

### Task 2: Index register primitives + hero + route

**Files:**
- Create: `components/sections/fq-ui.tsx`
- Create: `components/sections/fq-hero.tsx`
- Create: `components/sections/fq-shell.tsx`
- Create: `app/faq/page.tsx`
- Modify: `lib/built-pages.ts` (add `/faq` to the Company group)

**Interfaces:**
- Consumes: `FAQ_HERO`, `FAQ_CATEGORIES` from `./_faq-data`; `heroReveal`, `useGSAP`, `registerGsap` from `@/lib/motion`; `PageRail`, `MagneticButton`, `SiteHeader`, `SiteFooter`.
- Produces: `MONO`, `HAIRLINE`, `INK_300`, `FqGrain` from `./fq-ui`; `FqHero({ query, onQueryChange })`; `FqShell()` (owns search state); route `/faq`.

- [ ] **Step 1: Create `components/sections/fq-ui.tsx`**

```tsx
"use client";

import { useId } from "react";

/* ============================================================
   FAQ "The Index" — shared register primitives.
   No glow anywhere: depth = hairlines, hard edge-lines, grain.
   ============================================================ */

export const HAIRLINE = "rgba(140,156,220,0.20)";
export const INK_300 = "#AAB2E0";

/** Mono/tabular label register — numbering, counts, matrix values. */
export const MONO =
  "font-mono text-[12px] font-medium uppercase tracking-[0.14em] tabular-nums";

/** 6% film grain overlay — engineered texture. Parent must be positioned. */
export function FqGrain({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] ${className}`}
    >
      <filter id={id}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
```

- [ ] **Step 2: Create `components/sections/fq-hero.tsx`**

Notes baked into this design: dark matte ground comes from the shell (hero itself is transparent except its own overflow clip for the future media loop); command bar is square-cornered hairline (never a pill); headline is the house two-tone (royal on "answers"), revealed by `heroReveal`'s SplitText line-mask (`[data-h1]`), which already handles the Gotham font-load re-split; `data-drift` tags are inert until Task 8.

```tsx
"use client";

import { useRef } from "react";
import { LuSearch } from "react-icons/lu";
import { SiteHeader } from "@/components/site-header";
import { PageRail } from "@/components/ui/page-rail";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { registerGsap, useGSAP, heroReveal } from "@/lib/motion";
import { FAQ_HERO, FAQ_CATEGORIES } from "./_faq-data";
import { MONO } from "./fq-ui";

registerGsap();

const QUESTION_COUNT = FAQ_CATEGORIES.reduce((n, c) => n + c.questions.length, 0);

export function FqHero({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!);
    },
    { scope },
  );

  return (
    <section className="relative flex min-h-[92svh] flex-col overflow-hidden border-b border-[rgba(140,156,220,0.20)]">
      {/* Higgsfield hero loop mounts here (Task 9) */}
      <div className="relative z-50 shrink-0">
        <SiteHeader />
      </div>

      {/* engineered accents — hairline rules, drift targets for Task 8 */}
      <div
        aria-hidden
        data-drift
        className="absolute left-[8%] top-[30%] hidden h-px w-[120px] bg-[rgba(140,156,220,0.20)] min-[900px]:block"
      />
      <div
        aria-hidden
        data-drift
        className="absolute bottom-[22%] right-[10%] hidden h-[120px] w-px bg-[rgba(140,156,220,0.20)] min-[900px]:block"
      />

      <div ref={scope} className="relative z-[2] flex flex-1 flex-col justify-center">
        <PageRail className="max-w-[880px] pb-[clamp(72px,9vw,110px)] pt-[clamp(40px,6vw,72px)] text-center">
          <p data-reveal className={`${MONO} text-[#AAB2E0]`}>
            {FAQ_HERO.eyebrow} · 09 categories · {QUESTION_COUNT} answers indexed
          </p>

          <h1
            data-h1
            className="mx-auto mt-6 max-w-[780px] font-[family-name:var(--font-gotham)] text-[clamp(38px,6.5vw,72px)] font-bold leading-[1.04] tracking-[-0.03em] text-[#EAEEFC] [text-wrap:balance]"
          >
            Clear <span className="text-primary">answers</span> before you start
          </h1>

          <p
            data-reveal
            className="mx-auto mt-5 max-w-[640px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.8vw,18px)] leading-[1.65] text-[#AAB2E0]"
          >
            {FAQ_HERO.sub}
          </p>

          {/* command bar — hairline, mono placeholder, royal caret */}
          <div data-reveal className="mx-auto mt-[clamp(28px,4vw,44px)] w-full max-w-[640px]">
            <label htmlFor="faq-search" className="sr-only">
              Search the FAQ
            </label>
            <div className="flex items-center gap-3 border border-[rgba(140,156,220,0.20)] bg-[rgba(10,15,76,0.25)] px-5 py-4 transition-colors focus-within:border-[rgba(140,156,220,0.45)]">
              <LuSearch aria-hidden className="size-4 shrink-0 text-[#AAB2E0]" strokeWidth={1.5} />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search the index: levels, prices, schedule"
                className="w-full bg-transparent font-mono text-[14px] tracking-[0.02em] text-[#EAEEFC] outline-none [caret-color:#2563EB] placeholder:text-[#5A5F8A]"
              />
              <span className={`${MONO} hidden shrink-0 text-[#5A5F8A] min-[900px]:block`}>
                {QUESTION_COUNT} entries
              </span>
            </div>
          </div>

          <p
            data-reveal
            className="mx-auto mt-5 max-w-[620px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.65] text-[#5A5F8A]"
          >
            {FAQ_HERO.body}
          </p>

          <div data-reveal className="mt-[38px] flex flex-wrap justify-center gap-3.5">
            <MagneticButton variant="primary">{FAQ_HERO.ctas[0]}</MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_HERO.ctas[1]}
            </MagneticButton>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/fq-shell.tsx`** (sections added in later tasks are appended here as they land — each later task shows its exact insertion)

```tsx
"use client";

import { useState } from "react";
import { FqHero } from "./fq-hero";
import { FqGrain } from "./fq-ui";

/** FAQ page shell — owns the matte ground, the grain pass, and search state. */
export function FqShell() {
  const [query, setQuery] = useState("");

  return (
    <div className="relative rounded-[var(--radius-section)] bg-[#06081C]">
      <FqHero query={query} onQueryChange={setQuery} />
      {/* FqSearchResults (Task 6) · FqIndexTrack (Task 7) · category blocks + FqMatrix (Tasks 3–4) · FqFinalCta (Task 5) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
        <FqGrain />
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `app/faq/page.tsx`**

```tsx
import type { Metadata } from "next";
import { FqShell } from "@/components/sections/fq-shell";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "FAQ | Clear Answers Before You Start | Bridgeway",
  description:
    "Everything most learners and parents want to know about courses, levels, schedules, payments, platform access, and what happens after enrollment.",
};

export default function FaqPage() {
  return (
    <main className="page-stack">
      <FqShell />
      <SiteFooter />
    </main>
  );
}
```

- [ ] **Step 5: Register the page in `lib/built-pages.ts`**

In the `Company` group's `pages` array, after the Why Bridgeway entry, add:

```ts
      {
        href: "/faq",
        title: "FAQ",
        description: "Clear answers before you start. The full index of questions.",
      },
```

- [ ] **Step 6: Typecheck and verify render**

Run: `npx tsc --noEmit`
Expected: no errors.

Start the dev server if not running (`npm run dev`, background), then:

Run: `curl -s http://localhost:3000/faq | grep -o "answers indexed\|before you start" | sort -u`
Expected: both strings.

- [ ] **Step 7: Commit**

```bash
git add components/sections/fq-ui.tsx components/sections/fq-hero.tsx components/sections/fq-shell.tsx app/faq/page.tsx lib/built-pages.ts
git commit -m "feat(faq): route + Index hero with command-bar search"
```

---

### Task 3: Accordion + the 9 category blocks + jump list

**Files:**
- Create: `components/sections/fq-accordion.tsx`
- Create: `components/sections/fq-category-block.tsx`
- Create: `components/sections/fq-jump-list.tsx`
- Modify: `components/sections/fq-shell.tsx`

**Interfaces:**
- Consumes: `FaqCategory`, `FAQ_CATEGORIES` from `./_faq-data`; `useScrollReveal` from `@/lib/motion`; `MONO` from `./fq-ui`.
- Produces: `FqAccordionItem({ id, num, question, answer, isOpen, onToggle, renderText? })`; `FqCategoryBlock({ category })` rendering `<section id={"cat-" + category.id}>`; `FqJumpList()`.

- [ ] **Step 1: Create `components/sections/fq-accordion.tsx`**

Deviation note (spec §2E asks for GSAP height-auto): the house accordion technique (CSS `grid-rows-[0fr→1fr]`, see `ie-faq.tsx`) produces the identical motion, keeps answers in the DOM, and is WordPress-friendlier — reuse it, tuned to 350ms with the lux cubic-bezier. Open row gets the royal left hairline marker.

```tsx
"use client";

import type { ReactNode } from "react";
import { LuPlus } from "react-icons/lu";

/** One index row. Answer stays in the DOM when collapsed (SEO + AI citation). */
export function FqAccordionItem({
  id,
  num,
  question,
  answer,
  isOpen,
  onToggle,
  renderText = (text) => text,
}: {
  id: string;
  num: string;
  question: string;
  answer: string[];
  isOpen: boolean;
  onToggle: () => void;
  /** Search highlight hook — wraps matched substrings. */
  renderText?: (text: string) => ReactNode;
}) {
  return (
    <li id={id} className="scroll-mt-28 border-b border-[rgba(140,156,220,0.20)]">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-baseline gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#5A5F8A] tabular-nums">
            {num}
          </span>
          <span className="flex-1 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.7vw,18px)] font-medium leading-[1.35] text-[#EAEEFC]">
            {renderText(question)}
          </span>
          <span
            aria-hidden
            className={`grid size-6 shrink-0 translate-y-[3px] place-items-center border transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? "rotate-45 border-primary text-primary"
                : "border-[rgba(140,156,220,0.20)] text-[#AAB2E0]"
            }`}
          >
            <LuPlus className="size-3.5" strokeWidth={1.5} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`mb-6 flex flex-col gap-3 border-l pl-5 ${
              isOpen ? "border-primary" : "border-transparent"
            }`}
          >
            {answer.map((paragraph) => (
              <p
                key={paragraph}
                className="m-0 font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[#AAB2E0]"
              >
                {renderText(paragraph)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
```

- [ ] **Step 2: Create `components/sections/fq-category-block.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/lib/motion";
import { FqAccordionItem } from "./fq-accordion";
import { MONO } from "./fq-ui";
import type { FaqCategory } from "./_faq-data";

/** One numbered category: editorial header column + accordion index. */
export function FqCategoryBlock({ category }: { category: FaqCategory }) {
  const ref = useScrollReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(null);

  // Deep link: /faq#<question-id> opens that row and scrolls to it.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) return;
    if (category.questions.some((q) => q.id === hash)) {
      setOpen(hash);
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "start" });
      });
    }
  }, [category]);

  return (
    <section
      ref={ref}
      id={`cat-${category.id}`}
      className="scroll-mt-24 border-b border-[rgba(140,156,220,0.20)] py-[clamp(56px,8vw,96px)]"
    >
      <PageRail className="grid gap-[clamp(28px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <header data-reveal className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
          <p className={`${MONO} text-primary`}>{category.num}</p>
          <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#EAEEFC]">
            {category.title}
          </h2>
          <p className={`${MONO} mt-4 text-[#5A5F8A]`}>{category.questions.length} questions</p>
        </header>

        <div>
          <ul data-reveal className="m-0 list-none border-t border-[rgba(140,156,220,0.20)] p-0">
            {category.questions.map((item, i) => (
              <FqAccordionItem
                key={item.id}
                id={item.id}
                num={`Q${String(i + 1).padStart(2, "0")}`}
                question={item.q}
                answer={item.a}
                isOpen={open === item.id}
                onToggle={() => setOpen(open === item.id ? null : item.id)}
              />
            ))}
          </ul>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            {category.ctas.map((label) => (
              <Button key={label} variant="ghost" dark>
                {label}
              </Button>
            ))}
          </div>
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/fq-jump-list.tsx`**

Always visible (a11y floor: the non-scroll route to any category). On mobile it is the primary category index; on desktop it renders as a compact mono strip (the horizontal track from Task 7 sits above it).

```tsx
"use client";

import { PageRail } from "@/components/ui/page-rail";
import { FAQ_CATEGORIES } from "./_faq-data";
import { MONO } from "./fq-ui";

export function FqJumpList() {
  return (
    <nav
      aria-label="Jump to category"
      className="border-b border-[rgba(140,156,220,0.20)] py-[clamp(28px,4vw,44px)]"
    >
      <PageRail>
        <ol className="m-0 flex list-none flex-col p-0 min-[900px]:flex-row min-[900px]:flex-wrap min-[900px]:gap-x-8 min-[900px]:gap-y-3">
          {FAQ_CATEGORIES.map((cat) => (
            <li
              key={cat.id}
              className="border-b border-[rgba(140,156,220,0.20)] min-[900px]:border-none"
            >
              <a
                href={`#cat-${cat.id}`}
                className={`${MONO} flex items-baseline gap-3 py-4 text-[#AAB2E0] transition-colors hover:text-[#EAEEFC] focus-visible:outline-2 focus-visible:outline-primary min-[900px]:py-0`}
              >
                <span className="text-primary">{cat.num}</span>
                <span>{cat.title}</span>
                <span className="text-[#5A5F8A] max-[899px]:ml-auto">
                  {cat.questions.length} questions
                </span>
              </a>
            </li>
          ))}
        </ol>
      </PageRail>
    </nav>
  );
}
```

- [ ] **Step 4: Wire into the shell**

In `fq-shell.tsx`, import `FqJumpList`, `FqCategoryBlock`, `FAQ_CATEGORIES`, and `Fragment` from react; replace the placeholder comment with:

```tsx
      <FqJumpList />
      {FAQ_CATEGORIES.map((cat) => (
        <Fragment key={cat.id}>
          <FqCategoryBlock category={cat} />
          {/* FqMatrix lands here after courses-formats in Task 4 */}
        </Fragment>
      ))}
```

- [ ] **Step 5: Typecheck and verify render**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -c 'aria-expanded'`
Expected: `103`.

Run: `curl -s http://localhost:3000/faq | grep -o "What is Bridgeway?\|Do teachers follow a set method?\|WhatsApp is usually the best direct support route" | sort -u | wc -l`
Expected: `3` (first, a late, and the last answer all SSR'd into the DOM).

- [ ] **Step 6: Commit**

```bash
git add components/sections/fq-accordion.tsx components/sections/fq-category-block.tsx components/sections/fq-jump-list.tsx components/sections/fq-shell.tsx
git commit -m "feat(faq): 9 numbered category blocks with accessible accordions + jump list"
```

---

### Task 4: Course matrix — stacking cards (desktop) + scrollable table (fallback)

**Files:**
- Create: `components/sections/fq-matrix.tsx`
- Modify: `components/sections/fq-shell.tsx`

**Interfaces:**
- Consumes: `COURSE_MATRIX` from `./_faq-data`; `registerGsap`, `gsap`, `useGSAP` from `@/lib/motion`; `MONO` from `./fq-ui`.
- Produces: `FqMatrix()` — self-contained section, id `faq-matrix`.

- [ ] **Step 1: Create `components/sections/fq-matrix.tsx`**

Gating is CSS + JS twins: stacked cards are `hidden min-[900px]:motion-safe:grid`; the table is shown otherwise via `min-[900px]:motion-safe:hidden`; the GSAP timeline only mounts inside the matching `gsap.matchMedia`. Cards use hard edge-line shadows (no blur).

```tsx
"use client";

import { useRef } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { COURSE_MATRIX } from "./_faq-data";
import { MONO } from "./fq-ui";

registerGsap();

/** Course matrix — stacking segment cards on scroll (desktop), table otherwise. */
export function FqMatrix() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const wrap = root.current!.querySelector<HTMLElement>(".fq-stack-wrap");
        const cards = gsap.utils.toArray<HTMLElement>(".fq-stack-card", root.current!);
        if (!wrap || cards.length < 2) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: "+=" + cards.length * 400,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        cards.forEach((card, i) => {
          if (i === 0) return;
          tl.from(card, { yPercent: 40, autoAlpha: 0, ease: "none" }, i).to(
            cards[i - 1],
            { scale: 0.94, yPercent: -4, ease: "none" },
            i,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="faq-matrix"
      className="border-b border-[rgba(140,156,220,0.20)] py-[clamp(56px,8vw,96px)]"
    >
      <PageRail>
        <header className="max-w-[640px]">
          <p className={`${MONO} text-primary`}>Course matrix</p>
          <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#EAEEFC]">
            Every course, side by side
          </h2>
        </header>
      </PageRail>

      {/* Desktop + motion: the deck */}
      <div className="fq-stack-wrap hidden min-h-screen place-items-center min-[900px]:motion-safe:grid">
        <PageRail className="grid w-full">
          <div className="grid [&>*]:[grid-area:1/1]">
            {COURSE_MATRIX.segments.map((seg, i) => (
              <article
                key={seg.id}
                className="fq-stack-card border border-[rgba(140,156,220,0.20)] bg-[#090D26] p-[clamp(24px,3vw,40px)] shadow-[0_-1px_0_rgba(140,156,220,0.35),0_1px_0_rgba(0,0,0,0.6)]"
              >
                <div className="flex items-baseline justify-between border-b border-[rgba(140,156,220,0.20)] pb-5">
                  <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,28px)] font-bold text-[#EAEEFC]">
                    {seg.title}
                  </h3>
                  <span className={`${MONO} text-[#5A5F8A]`}>
                    {String(i + 1).padStart(2, "0")}/0{COURSE_MATRIX.segments.length}
                  </span>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-x-8">
                  {COURSE_MATRIX.rowLabels.map((label, r) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between gap-6 border-b border-[rgba(140,156,220,0.12)] py-3"
                    >
                      <dt className={`${MONO} text-[#5A5F8A]`}>{label}</dt>
                      <dd className="m-0 text-right font-mono text-[13px] tracking-[0.01em] text-[#EAEEFC] tabular-nums">
                        {seg.values[r]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7">
                  <Button variant="ghost" dark>
                    {seg.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </PageRail>
      </div>

      {/* Mobile / reduced motion: the matrix scrolls inside its own container */}
      <PageRail className="min-[900px]:motion-safe:hidden">
        <div className="mt-8 overflow-x-auto border border-[rgba(140,156,220,0.20)]">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className={`${MONO} border-b border-[rgba(140,156,220,0.20)] p-4 text-left text-[#5A5F8A]`} />
                {COURSE_MATRIX.segments.map((seg) => (
                  <th
                    key={seg.id}
                    scope="col"
                    className="border-b border-[rgba(140,156,220,0.20)] p-4 text-left font-[family-name:var(--font-gotham)] text-[16px] font-bold text-[#EAEEFC]"
                  >
                    {seg.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COURSE_MATRIX.rowLabels.map((label, r) => (
                <tr key={label}>
                  <th
                    scope="row"
                    className={`${MONO} border-b border-[rgba(140,156,220,0.12)] p-4 text-left align-top text-[#5A5F8A]`}
                  >
                    {label}
                  </th>
                  {COURSE_MATRIX.segments.map((seg) => (
                    <td
                      key={seg.id}
                      className="border-b border-[rgba(140,156,220,0.12)] p-4 align-top font-mono text-[13px] leading-[1.5] text-[#AAB2E0] tabular-nums"
                    >
                      {seg.values[r]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Wire into the shell**

In `fq-shell.tsx`, import `FqMatrix` and replace the matrix placeholder comment inside the category map with:

```tsx
          {cat.id === "courses-formats" && <FqMatrix />}
```

- [ ] **Step 3: Typecheck and verify render**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -o "2990 MDL\|4490 MDL\|Every course, side by side" | sort -u | wc -l`
Expected: `3`.

- [ ] **Step 4: Commit**

```bash
git add components/sections/fq-matrix.tsx components/sections/fq-shell.tsx
git commit -m "feat(faq): course matrix — stacking deck on desktop, scrollable table fallback"
```

---

### Task 5: Final CTA + static page complete

**Files:**
- Create: `components/sections/fq-final-cta.tsx`
- Modify: `components/sections/fq-shell.tsx`

**Interfaces:**
- Consumes: `FAQ_FINAL_CTA` from `./_faq-data`; `useScrollReveal`; `MagneticButton`; `PageRail`; `MONO`.
- Produces: `FqFinalCta()`.

- [ ] **Step 1: Create `components/sections/fq-final-cta.tsx`**

```tsx
"use client";

import { PageRail } from "@/components/ui/page-rail";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { useScrollReveal } from "@/lib/motion";
import { FAQ_FINAL_CTA } from "./_faq-data";
import { MONO } from "./fq-ui";

export function FqFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-[clamp(72px,10vw,130px)]">
      <PageRail className="max-w-[880px]">
        <div className="border border-[rgba(140,156,220,0.20)] px-[clamp(24px,5vw,72px)] py-[clamp(48px,7vw,88px)] text-center shadow-[0_-1px_0_rgba(140,156,220,0.35)]">
          <p data-reveal className={`${MONO} text-[#5A5F8A]`}>
            End of index · 09/09
          </p>
          <h2
            data-reveal
            className="mx-auto mt-5 max-w-[560px] font-[family-name:var(--font-gotham)] text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.06] tracking-[-0.02em] text-[#EAEEFC]"
          >
            Still have <span className="text-primary">questions?</span>
          </h2>
          <p
            data-reveal
            className="mx-auto mt-4 max-w-[480px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.8vw,18px)] leading-[1.65] text-[#AAB2E0]"
          >
            {FAQ_FINAL_CTA.sub}
          </p>
          <div data-reveal className="mx-auto mt-6 flex max-w-[520px] flex-col gap-2">
            {FAQ_FINAL_CTA.body.map((line) => (
              <p
                key={line}
                className="m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[#5A5F8A]"
              >
                {line}
              </p>
            ))}
          </div>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3.5">
            <MagneticButton variant="primary">{FAQ_FINAL_CTA.ctas[0]}</MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_FINAL_CTA.ctas[1]}
            </MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_FINAL_CTA.ctas[2]}
            </MagneticButton>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
```

Note: the headline "Still have questions?" is verbatim; the two-tone span only colors its last word.

- [ ] **Step 2: Wire into the shell**

In `fq-shell.tsx`, import `FqFinalCta` and render it after the category map (before the grain overlay div).

- [ ] **Step 3: Typecheck and verify the full static page**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -o "Still have\|End of index" | sort -u | wc -l`
Expected: `2`.

Static milestone (spec build order step 1): open http://localhost:3000/faq in a real browser — hero + search bar + jump list + 9 categories + matrix table/cards + final CTA all usable with JS motion off (accordion works, anchors work).

- [ ] **Step 4: Commit**

```bash
git add components/sections/fq-final-cta.tsx components/sections/fq-shell.tsx
git commit -m "feat(faq): final CTA — static Index page complete"
```

---

### Task 6: Live search (filter + highlight + aria-live + empty state)

**Files:**
- Create: `components/sections/fq-search-results.tsx`
- Modify: `components/sections/fq-shell.tsx`

**Interfaces:**
- Consumes: `FAQ_CATEGORIES`; `FqAccordionItem` (its `renderText` prop); `ScrollTrigger` from `@/lib/motion`; `MONO`.
- Produces: `FqSearchResults({ query })` — renders nothing visible until `query.trim().length >= 2`.

- [ ] **Step 1: Create `components/sections/fq-search-results.tsx`**

```tsx
"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { ScrollTrigger } from "@/lib/motion";
import { FAQ_CATEGORIES } from "./_faq-data";
import { FqAccordionItem } from "./fq-accordion";
import { MONO } from "./fq-ui";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="bg-transparent font-semibold text-primary">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Live results — the sub-5-second path to any answer. */
export function FqSearchResults({ query }: { query: string }) {
  const active = query.trim().length >= 2;
  const [open, setOpen] = useState<string | null>(null);

  const groups = useMemo(() => {
    if (!active) return [];
    const q = query.trim().toLowerCase();
    return FAQ_CATEGORIES.map((cat) => ({
      cat,
      hits: cat.questions.filter((item) =>
        (item.q + " " + item.a.join(" ")).toLowerCase().includes(q),
      ),
    })).filter((group) => group.hits.length > 0);
  }, [query, active]);

  const count = groups.reduce((n, g) => n + g.hits.length, 0);

  // The panel changes page height above pinned sections — re-measure them.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [active, count]);

  return (
    <section aria-label="Search results">
      <p aria-live="polite" className="sr-only">
        {active ? `${count} answers found` : ""}
      </p>
      {active && (
        <div className="border-b border-[rgba(140,156,220,0.20)] py-[clamp(40px,6vw,72px)]">
          <PageRail className="max-w-[880px]">
            <p className={`${MONO} text-[#AAB2E0]`}>{count} answers found</p>
            {count === 0 ? (
              <p className="mt-6 font-[family-name:var(--font-inter)] text-[16px] leading-[1.65] text-[#AAB2E0]">
                No matches in the index. Try a shorter term, or ask us directly on WhatsApp.
              </p>
            ) : (
              groups.map(({ cat, hits }) => (
                <div key={cat.id} className="mt-10">
                  <p className={`${MONO} text-primary`}>
                    {cat.num} · {cat.title}
                  </p>
                  <ul className="m-0 mt-3 list-none border-t border-[rgba(140,156,220,0.20)] p-0">
                    {hits.map((item) => (
                      <FqAccordionItem
                        key={item.id}
                        id={`result-${item.id}`}
                        num={cat.num}
                        question={item.q}
                        answer={item.a}
                        isOpen={open === item.id}
                        onToggle={() => setOpen(open === item.id ? null : item.id)}
                        renderText={(text) => highlight(text, query)}
                      />
                    ))}
                  </ul>
                </div>
              ))
            )}
          </PageRail>
        </div>
      )}
    </section>
  );
}
```

(Result rows use `result-` prefixed ids so the canonical category rows keep the deep-link anchors.)

- [ ] **Step 2: Wire into the shell**

In `fq-shell.tsx`, import `FqSearchResults` and render `<FqSearchResults query={query} />` directly after `<FqHero … />`.

- [ ] **Step 3: Typecheck and verify**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -c 'aria-live'`
Expected: `1`.

Browser check: type `price` in the command bar → grouped results with royal highlights and a count; type `zzzz` → empty state; clear → results panel gone.

- [ ] **Step 4: Commit**

```bash
git add components/sections/fq-search-results.tsx components/sections/fq-shell.tsx
git commit -m "feat(faq): live search with grouped results, highlights, aria-live count"
```

---

### Task 7: Horizontal index track — pin + scrub + rail (the signature move)

**Files:**
- Modify: `lib/motion.ts` (register ScrollToPlugin)
- Create: `components/sections/fq-index-track.tsx`
- Modify: `components/sections/fq-shell.tsx`

**Interfaces:**
- Consumes: `FAQ_CATEGORIES`; `registerGsap`, `gsap`, `useGSAP` from `@/lib/motion`; `MONO`; Lucide icons.
- Produces: `FqIndexTrack()` — pinned horizontal catalog with progress rail; renders nothing on <900px/reduced-motion (the Task 3 jump list is the fallback).

- [ ] **Step 1: Register ScrollToPlugin in `lib/motion.ts`**

Add to the imports: `import { ScrollToPlugin } from "gsap/ScrollToPlugin";`
Add `ScrollToPlugin` to the `gsap.registerPlugin(...)` list and to the bottom `export { ... }` list.

- [ ] **Step 2: Create `components/sections/fq-index-track.tsx`**

Deviation note (spec §2A asks for SplitText per panel title): titles are single short lines inside fixed-width panels, so each gets a manual line-mask (overflow-hidden wrapper + `yPercent` reveal) triggered via `containerAnimation` — identical visual, immune to font-load re-measure. Panels are links (`href="#cat-…"`), arrow keys move focus, Enter opens (native link behavior) — satisfies §4.

```tsx
"use client";

import { useRef, type KeyboardEvent } from "react";
import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClipboardCheck,
  LuCompass,
  LuCreditCard,
  LuLayers,
  LuMessagesSquare,
  LuMonitor,
  LuRuler,
  LuTrendingUp,
} from "react-icons/lu";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { FAQ_CATEGORIES } from "./_faq-data";
import { MONO } from "./fq-ui";

registerGsap();

const ICONS: Record<string, IconType> = {
  "getting-started": LuCompass,
  "levels-placement": LuRuler,
  "courses-formats": LuLayers,
  "classes-schedule": LuCalendarDays,
  "prices-payments-refunds": LuCreditCard,
  enrollment: LuClipboardCheck,
  "platform-technology": LuMonitor,
  "progress-teaching-quality": LuTrendingUp,
  "parents-support": LuMessagesSquare,
};

/** Pinned horizontal category catalog. Desktop + motion only (jump list is the fallback). */
export function FqIndexTrack() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = section.querySelector<HTMLElement>(".fq-track");
        if (!track) return;
        const panels = gsap.utils.toArray<HTMLElement>(".fq-panel", section);
        const ticks = gsap.utils.toArray<HTMLElement>(".fq-tick", section);
        const amount = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -amount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            end: () => "+=" + amount(),
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (panels.length - 1),
              duration: 0.3,
              ease: "power1.inOut",
            },
            onUpdate: (self) => {
              const active = Math.round(self.progress * (panels.length - 1));
              ticks.forEach((tick, i) => {
                tick.classList.toggle("!text-primary", i === active);
                tick.classList.toggle("!border-primary", i === active);
              });
            },
          },
        });

        // Line-mask title reveals fired on horizontal position.
        panels.forEach((panel) => {
          const line = panel.querySelector<HTMLElement>("[data-panel-line]");
          if (!line) return;
          gsap.from(line, {
            yPercent: 115,
            duration: 0.8,
            ease: "lux",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 82%",
              once: true,
            },
          });
        });

        // Depth parallax — different layers, different rates.
        gsap.to(".fq-dotgrid", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: section, scrub: true },
        });
        gsap.to(".fq-accent", {
          yPercent: -24,
          ease: "none",
          scrollTrigger: { trigger: section, scrub: true },
        });

        // Rail click → scrub to that panel's progress.
        const st = tween.scrollTrigger!;
        const onTick = (event: Event) => {
          const i = Number((event.currentTarget as HTMLElement).dataset.index);
          gsap.to(window, {
            duration: 0.8,
            ease: "power2.inOut",
            scrollTo: st.start + ((st.end - st.start) * i) / (panels.length - 1),
          });
        };
        ticks.forEach((tick) => tick.addEventListener("click", onTick));
        return () => ticks.forEach((tick) => tick.removeEventListener("click", onTick));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onPanelKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, i: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? Math.min(i + 1, FAQ_CATEGORIES.length - 1)
        : Math.max(i - 1, 0);
    document.getElementById(`fq-panel-link-${next}`)?.focus();
  };

  return (
    <section
      ref={root}
      id="faq-index"
      aria-label="Category index"
      className="relative hidden overflow-hidden border-b border-[rgba(140,156,220,0.20)] min-[900px]:motion-safe:block"
    >
      {/* depth layers */}
      <div
        aria-hidden
        className="fq-dotgrid absolute inset-[-15%] [background-image:radial-gradient(rgba(140,156,220,0.14)_1px,transparent_1px)] [background-size:26px_26px]"
      />
      <div
        aria-hidden
        className="fq-accent pointer-events-none absolute right-[4%] top-[6%] select-none font-mono text-[clamp(140px,20vw,260px)] font-bold leading-none tracking-[-0.04em] text-[rgba(140,156,220,0.06)]"
      >
        09
      </div>

      <div className={`${MONO} absolute left-[max(48px,calc((100vw-1280px)/2+48px))] top-10 z-[3] text-[#5A5F8A]`}>
        Index · 01–09
      </div>

      <div className="fq-track flex w-max items-stretch gap-[2px] py-[14vh] pl-[max(48px,calc((100vw-1280px)/2+48px))] pr-[20vw]">
        {FAQ_CATEGORIES.map((cat, i) => {
          const Icon = ICONS[cat.id] ?? LuCompass;
          return (
            <a
              key={cat.id}
              id={`fq-panel-link-${i}`}
              href={`#cat-${cat.id}`}
              onKeyDown={(event) => onPanelKeyDown(event, i)}
              className="fq-panel group relative flex min-h-[52vh] w-[clamp(340px,32vw,440px)] shrink-0 flex-col justify-between border border-[rgba(140,156,220,0.20)] bg-[rgba(9,13,38,0.6)] p-8 transition-colors hover:border-[rgba(140,156,220,0.45)] focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="flex items-start justify-between">
                <span className={`${MONO} text-primary`}>{cat.num}</span>
                <Icon aria-hidden data-drift className="size-6 text-[#AAB2E0]" strokeWidth={1.25} />
              </div>
              <div>
                <div className="overflow-hidden">
                  <span
                    data-panel-line
                    className="block font-[family-name:var(--font-gotham)] text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#EAEEFC]"
                  >
                    {cat.title}
                  </span>
                </div>
                <p className={`${MONO} mt-4 text-[#5A5F8A]`}>{cat.questions.length} questions</p>
                <p
                  className={`${MONO} mt-6 text-[#AAB2E0] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
                >
                  Open category
                </p>
              </div>
            </a>
          );
        })}
      </div>

      {/* progress rail — 9 mono ticks */}
      <div className="absolute bottom-10 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-5">
        {FAQ_CATEGORIES.map((cat, i) => (
          <button
            key={cat.id}
            type="button"
            data-index={i}
            aria-label={`Go to ${cat.title}`}
            className={`fq-tick ${MONO} border-b-2 border-transparent pb-1 text-[#5A5F8A] transition-colors hover:text-[#AAB2E0] focus-visible:outline-2 focus-visible:outline-primary`}
          >
            {cat.num}
          </button>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Wire into the shell**

In `fq-shell.tsx`, import `FqIndexTrack` and render it between `<FqSearchResults … />` and `<FqJumpList />`.

- [ ] **Step 4: Typecheck and verify**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -c 'fq-tick'`
Expected: `9`.

Run: `curl -s http://localhost:3000/faq | grep -c 'fq-panel '`
Expected: `9`.

Browser check (≥900px, motion on): section pins; wheel scrub moves the track horizontally; ticks light royal as panels pass; clicking tick `05` scrubs to the fifth panel; clicking a panel jumps to its category; snap settles panel-aligned. If Lenis visibly fights the snap (jitter at rest), delete the `snap` block — the spec marks it optional.

- [ ] **Step 5: Commit**

```bash
git add lib/motion.ts components/sections/fq-index-track.tsx components/sections/fq-shell.tsx
git commit -m "feat(faq): pinned horizontal index track with scrub, snap, progress rail"
```

---

### Task 8: Cursor parallax (hero accents + panel icons)

**Files:**
- Modify: `components/sections/fq-ui.tsx` (add the hook)
- Modify: `components/sections/fq-hero.tsx` (use it)
- Modify: `components/sections/fq-index-track.tsx` (use it)

**Interfaces:**
- Produces: `useCursorDrift(scope, selector?, max?)` exported from `./fq-ui`.

- [ ] **Step 1: Add the hook to `components/sections/fq-ui.tsx`**

Add these imports at the top: `import { useId, type RefObject } from "react";` and `import { registerGsap, gsap, useGSAP } from "@/lib/motion";` followed by a module-level `registerGsap();`. Then append:

```tsx
/** Cursor parallax — [data-drift] children ease toward the pointer, ≤ maxPx. */
export function useCursorDrift(
  scope: RefObject<HTMLElement | null>,
  selector = "[data-drift]",
  maxPx = 14,
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const els = gsap.utils.toArray<HTMLElement>(selector, scope.current!);
          if (!els.length) return;
          const setters = els.map((el) => ({
            x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" }),
          }));
          const onMove = (event: PointerEvent) => {
            const dx = event.clientX / window.innerWidth - 0.5;
            const dy = event.clientY / window.innerHeight - 0.5;
            setters.forEach((s) => {
              s.x(dx * maxPx);
              s.y(dy * maxPx);
            });
          };
          window.addEventListener("pointermove", onMove);
          return () => {
            window.removeEventListener("pointermove", onMove);
            gsap.set(els, { x: 0, y: 0 });
          };
        },
      );
      return () => mm.revert();
    },
    { scope },
  );
}
```

- [ ] **Step 2: Use it in the hero and the track**

`fq-hero.tsx`: import `useCursorDrift` from `./fq-ui`; the hero already has a `scope` ref and two `data-drift` hairline accents — add `useCursorDrift(scope);` directly after the existing `useGSAP` call. (The ref is on the inner content div; move `ref={scope}` up to the `<section>` element and type it `useRef<HTMLElement>(null)` so the accents are inside the scope. `heroReveal(scope.current!)` keeps working — it queries `[data-reveal]`/`[data-h1]` inside.)

`fq-index-track.tsx`: panel icons already carry `data-drift`; add `useCursorDrift(root);` after the existing `useGSAP` block.

- [ ] **Step 3: Typecheck and verify**

Run: `npx tsc --noEmit`
Expected: no errors.

Browser check (fine pointer, ≥900px): hero hairlines and panel icons drift up to ~14px opposite center as the cursor moves; nothing moves on touch emulation or with reduced motion.

- [ ] **Step 4: Commit**

```bash
git add components/sections/fq-ui.tsx components/sections/fq-hero.tsx components/sections/fq-index-track.tsx
git commit -m "feat(faq): cursor parallax on hero accents + panel icons"
```

---

### Task 9: Higgsfield hero loop (media slot + poster fallback + handoff)

**Files:**
- Create: `components/sections/fq-hero-media.tsx`
- Create: `docs/asset-handoffs/faq-higgsfield.md`
- Modify: `components/sections/fq-hero.tsx`

- [ ] **Step 1: Create `components/sections/fq-hero-media.tsx`**

Contract: renders nothing until `/media/faq-hero-loop.mp4` actually exists (HEAD probe), so the page ships clean before the asset lands. Dimmed to 0.28 opacity under a scrim so headline/search AA never degrades. Poster only under reduced motion. `preload="none"` + mount-gated probe = lazy.

```tsx
"use client";

import { useEffect, useState } from "react";

const SRC = "/media/faq-hero-loop.mp4";
const POSTER = "/media/faq-hero-poster.jpg";

/** Matte Higgsfield hero loop — dim, scrimmed, poster-only on reduced motion. */
export function FqHeroMedia() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    fetch(SRC, { method: "HEAD" })
      .then((res) => setReady(res.ok))
      .catch(() => {});
  }, []);

  if (!ready) return null;

  return (
    <div aria-hidden className="absolute inset-0 z-0">
      {reduced ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={POSTER} alt="" className="h-full w-full object-cover opacity-[0.28]" />
      ) : (
        <video
          className="h-full w-full object-cover opacity-[0.28]"
          src={SRC}
          poster={POSTER}
          muted
          loop
          autoPlay
          playsInline
          preload="none"
        />
      )}
      <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(6,8,28,0.55)_0%,rgba(6,8,28,0.85)_70%,#06081C_100%)]" />
    </div>
  );
}
```

- [ ] **Step 2: Mount it in the hero**

In `fq-hero.tsx`, import `FqHeroMedia` and replace the `{/* Higgsfield hero loop mounts here (Task 9) */}` comment with `<FqHeroMedia />`.

- [ ] **Step 3: Write `docs/asset-handoffs/faq-higgsfield.md`**

Follow the format of `docs/asset-handoffs/why-bridgeway-higgsfield.md`. Must contain: the full style lock from the spec (§3, verbatim); asset **FAQ-1** hero loop (prompt verbatim, ~6s seamless loop, 16:9 or wider, target files `public/media/faq-hero-loop.mp4` + first-frame poster `public/media/faq-hero-poster.jpg`, usage: 0.28 opacity behind hero under the gradient scrim, must stay dim enough to preserve AA on headline + search); asset **FAQ-2** optional transition still (prompt verbatim, placement between track and Q&A, only if it earns its place); and the explicit don'ts (no category icons, nothing behind answers).

- [ ] **Step 4 (optional — only if Higgsfield MCP is reachable and credits exist): generate FAQ-1**

Check balance first. If credits allow: `generate_video` with `[style lock] + FAQ-1 prompt`, ~6s loop; download to `public/media/faq-hero-loop.mp4`; extract poster: `ffmpeg -i public/media/faq-hero-loop.mp4 -vframes 1 public/media/faq-hero-poster.jpg`. If not: skip — the handoff doc is the deliverable and the page renders clean without the asset.

- [ ] **Step 5: Typecheck and verify**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `curl -s http://localhost:3000/faq | grep -o "before you start" | head -1`
Expected: `before you start` (page unaffected while the asset is absent).

- [ ] **Step 6: Commit**

```bash
git add components/sections/fq-hero-media.tsx components/sections/fq-hero.tsx docs/asset-handoffs/faq-higgsfield.md public/media 2>/dev/null; git add -A components/sections docs/asset-handoffs
git commit -m "feat(faq): hero media slot with poster fallback + Higgsfield handoff"
```

---

### Task 10: Fallback, a11y, and performance verification pass

**Files:**
- Modify: only what the checks below force.

- [ ] **Step 1: Full typecheck + production build**

Run: `npx tsc --noEmit && npm run build`
Expected: build succeeds, `/faq` in the route list.

- [ ] **Step 2: DOM contract checks against the dev server**

```bash
curl -s http://localhost:3000/faq -o /tmp/faq.html
grep -c 'aria-expanded' /tmp/faq.html          # expect 103
grep -c 'aria-controls' /tmp/faq.html          # expect 103
grep -c 'role="region"' /tmp/faq.html          # expect 103
grep -c 'fq-tick' /tmp/faq.html                # expect 9
grep -c 'id="cat-' /tmp/faq.html               # expect 9
grep -c 'aria-live' /tmp/faq.html              # expect 1
grep -c '—' /tmp/faq.html || true          # em dashes: expect 0 in copy (check with: grep -c $'\xe2\x80\x94' /tmp/faq.html)
```

- [ ] **Step 3: Real-browser walkthrough (per CLAUDE.md, use a real browser, isolated profile)**

Desktop ≥900px, motion on: hero reveal (no clipped glyphs after Gotham loads), command bar caret is royal, track pins/scrubs/snaps, rail ticks work, stacking deck stacks, category reveals fire once, accordion opens with royal left marker, magnetic CTAs pull, cursor drift ≤14px.

Reduced motion (OS setting or DevTools emulation): NO pin, NO horizontal track (jump list shows), NO stacking (table shows), NO parallax/cursor drift, accordions and search still fully work — spec step-4 gate.

Mobile 390px: vertical numbered jump list → category accordions; matrix scrolls inside its own container; no horizontal page scroll.

Keyboard only: Tab reaches search → CTAs → panels (arrow-left/right moves between panels, Enter opens category) → every accordion button; focus always visible.

Deep link: open http://localhost:3000/faq#getting-started-q05 in a fresh tab → that row is open and scrolled into view.

- [ ] **Step 4: Fix anything the walkthrough surfaced, re-run Step 2, commit**

```bash
git add -A
git commit -m "fix(faq): fallback + a11y verification pass"
```

---

## Self-review (done while writing)

- Spec coverage: §1 design (mono numbering, hairlines, grain, command bar, matte panels) → Tasks 2–5; §2A track → Task 7; §2B stacking → Task 4; §2C parallax → Task 7; §2D cursor → Task 8; §2E hero SplitText/magnetics/accordion/search → Tasks 2/5/3/6; §3 Higgsfield → Task 9; §4 a11y floor → Tasks 3/7/10; §5 build order → task ordering (static 1–5, GSAP 6–8, Higgsfield 9, fallback verify 10).
- Two documented deviations, both visual-identical + more robust: CSS grid-rows accordion (house pattern) instead of GSAP height-auto; manual line-mask for single-line panel titles instead of SplitText.
- Type/name consistency: `FqAccordionItem` prop set matches Tasks 3 and 6 usage; `MONO`/`FqGrain`/`useCursorDrift` exported from `fq-ui` and consumed with those exact names; category ids in `ICONS` match Task 1 ids; `cat-<id>` anchors used by jump list, track panels, and category sections alike.
