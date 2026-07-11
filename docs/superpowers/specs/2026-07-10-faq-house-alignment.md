# FAQ house alignment — restyle spec (keep the animations, adopt the house skin)

Owner feedback on the shipped FAQ page: "the animations are very good, but align it with other
pages, use same borders, same typography, stars, etc". This addendum maps every fq-* component
from the bespoke "matte Index" register (flat #06081C, system mono, square hairlines, grain) to
the canonical Bridgeway language extracted verbatim from the live pages (wb-*, ie-*, sc-*, kids,
globals.css). **All GSAP behavior, a11y contracts, ids, and data flow stay exactly as-is.**

## Non-negotiable invariants (regression contract)

- All motion/gating logic unchanged: pin+scrub+snap track, stacking deck, parallax layers,
  cursor drift (track only now), magnetic CTAs, accordion grid-rows + `onTransitionEnd`
  `ScrollTrigger.refresh()`, hash-guard try/catch, `stRef` keyboard scrub,
  `focus({ preventScroll: true })`, **`overflow-clip` on the track section** (never
  `overflow-hidden` there — it would recreate the focus-scroll bug).
- GSAP class hooks keep their names: `.fq-track .fq-panel .fq-tick .fq-dotgrid .fq-accent
  .fq-stack-wrap .fq-stack-card`, `[data-panel-line]`, `[data-drift]`, `[data-reveal]`.
- DOM contract: 103 accordion `aria-expanded/aria-controls/role="region"`, ids
  `cat-<id>` ×9 and question ids, `result-` prefix in search, 9 `.fq-tick`, 9 panels
  (`fq-panel-link-N`), 1 `aria-live`, jump-list `<nav aria-label="Jump to category">`.
  `data-drift` count becomes **9** (hero accents removed; 9 panel icon tiles remain).
- CSS gating twins stay: track `hidden min-[900px]:motion-safe:block`, deck
  `hidden min-h-screen place-items-center min-[900px]:motion-safe:grid`, table
  `min-[900px]:motion-safe:hidden`.
- Copy stays verbatim from `_faq-data.ts` (no data file changes). No em dashes.
- Tailwind utilities only; inline `style` only where the house pattern itself uses it
  (HedCursorEntry `style` prop, Eyebrow's internal styles).

## Page structure (fq-shell.tsx + app/faq/page.tsx)

- `FqShell` returns a **Fragment** (no wrapper div): each fq section becomes a DIRECT child of
  `main.page-stack`, so the white page field + `--page-stack-gap` reveal each section's rounded
  corners exactly like every other page. Delete the `#06081C` wrapper and the `FqGrain` overlay.
- Order unchanged: FqHero → FqSearchResults → FqIndexTrack → FqJumpList → categories (+FqMatrix
  after `courses-formats`) → FqFinalCta. `page.tsx` untouched (`main.page-stack` + SiteFooter).
- Resulting tone rhythm: dark starfield hero → (tint search panel when active) → dark track band
  → white jump strip → tint categories ×3 → **dark matrix band** → tint categories ×6 → dark CTA
  → footer.

## fq-ui.tsx

- Delete `FqGrain`, `HAIRLINE`, `INK_300`, `MONO` (mono is foreign to the house: zero
  `font-mono` usage exists outside fq-*).
- Add the house small-label constant and keep `useCursorDrift` unchanged:
  ```tsx
  /** House small-label register (footer/kids idiom): Inter, bold, uppercase, tracked. */
  export const LABEL =
    "font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em]";
  ```
  Digits that must align add `tabular-nums` at the call site.

## fq-hero.tsx → HeroDark (stars + glow + house hero anatomy)

Mirror `wb-hero.tsx` exactly:

- Wrap in `<HeroDark minHeight={680} bottomRounded>` (owns bg, starfield, cursor glow,
  SiteHeader, full-bleed top via `.hero-dark--rounded-bottom`). Remove: own `<section>` bg,
  border-b hairline, `<SiteHeader>` import/render, the two `data-drift` hairline accents,
  `useCursorDrift` call, and the `<FqHeroMedia />` mount.
- Content wrapper: `ref={scope}` (back to `useRef<HTMLDivElement>`) with
  `className="mx-auto flex w-full max-w-[1000px] flex-col items-center px-[clamp(20px,5vw,80px)] pb-[clamp(80px,10vw,120px)] pt-[clamp(64px,9vw,110px)] text-center"`.
- Entrance: `heroReveal(scope.current!, { h1: false })` (HedCursorEntry animates itself).
- Anatomy, top to bottom:
  1. `<div data-reveal><Eyebrow dark>FAQ · {QUESTION_COUNT} answers indexed</Eyebrow></div>`
  2. `<HedCursorEntry className="mt-[30px] max-w-[880px]" as="h1" align="center" tone="dark"
     immediate lead="Clear answers" accent="before you start"
     size="clamp(40px, 7vw, 76px)"
     style={{ lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }} />`
  3. Sub (house dark-hero body): `<div className="mt-[26px] max-w-[640px]"><ScrollReveal as="div"
     baseOpacity={0.1} enableBlur baseRotation={3} blurStrength={4}
     size="clamp(16px, 2vw, 19px)" color="#aab2e0"
     textClassName="!font-normal !leading-[1.6] text-center">{FAQ_HERO.sub}</ScrollReveal></div>`
  4. Command bar as a house pill (ghost-dark button skin):
     ```tsx
     <div data-reveal className="mt-[clamp(28px,4vw,40px)] w-full max-w-[620px]">
       <label htmlFor="faq-search" className="sr-only">Search the FAQ</label>
       <div className="flex h-[54px] items-center gap-3 rounded-full border border-[rgba(197,200,236,0.45)] bg-[rgba(217,228,252,0.1)] px-6 backdrop-blur-sm transition-colors focus-within:border-[rgba(197,200,236,0.8)]">
         <LuSearch aria-hidden className="size-4 shrink-0 text-[#9aa0d8]" strokeWidth={2} />
         <input id="faq-search" type="search" value={query} onChange={…}
           placeholder="Search: levels, prices, schedule"
           className="w-full bg-transparent font-[family-name:var(--font-inter)] text-[15px] text-[#f3f6ff] outline-none [caret-color:#2563eb] placeholder:text-[#9aa0d8]" />
         <span className={`${LABEL} hidden shrink-0 text-[#9aa0d8] tabular-nums min-[900px]:block`}>{QUESTION_COUNT} entries</span>
       </div>
     </div>
     ```
  5. Body line: `<p data-reveal className="mx-auto mt-5 max-w-[620px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.65] text-[#9aa0d8]">{FAQ_HERO.body}</p>`
  6. CTA row: `<div data-reveal className="mt-[clamp(32px,4vw,42px)] flex flex-wrap justify-center gap-3.5">` with the existing `MagneticButton` pair (primary / ghost dark), labels from data.
- **Delete `components/sections/fq-hero-media.tsx`** (starfield hero supersedes the ambient
  loop). Update `docs/asset-handoffs/faq-higgsfield.md`: mark FAQ-1 hero loop **superseded by
  the house starfield hero** (keep the prompt for reference); FAQ-2 still optional/unused.

## fq-index-track.tsx → dark emphasis band with stars (animations untouched)

- Section classes: `relative hidden overflow-clip rounded-[var(--radius-section)]
  bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-white min-[900px]:motion-safe:block`
  (id, aria-label, ref unchanged).
- First child: `<DarkBandStars density={0.8} />` (from `@/components/patterns/dark-band-stars`;
  it listens on the parent section — section is already `relative`; keep interactive content
  above it).
- `.fq-dotgrid`: keep element + parallax; restyle to
  `[background-image:radial-gradient(rgba(197,200,236,0.13)_1px,transparent_1px)] [background-size:26px_26px]`.
- `.fq-accent` "09": Gotham numeral —
  `font-[family-name:var(--font-gotham)] text-[clamp(140px,20vw,260px)] font-bold leading-none tracking-[-0.04em] text-white/5` (keep position/parallax/pointer-events-none).
- Corner label → `<div className="absolute left-[max(48px,calc((100vw-1280px)/2+48px))] top-10 z-[3]"><Eyebrow dark>Browse the index</Eyebrow></div>`.
- Panels (keep `.fq-panel`, ids, href, onKeyDown, min-h, width, shrink-0; track gap `gap-[2px]` →
  `gap-4`): frosted dark card idiom —
  `rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.06)] p-8 backdrop-blur-[6px] transition-colors hover:border-[rgba(160,178,255,0.45)] focus-visible:outline-2 focus-visible:outline-primary`.
  - num: `<span className={`${LABEL} text-[#7da0ff] tabular-nums`}>{cat.num}</span>`
  - icon in a house tile (tile carries `data-drift` now):
    `<span data-drift className="grid h-10 w-10 place-content-center rounded-lg border border-[rgba(160,178,255,0.35)] bg-[rgba(120,140,255,0.14)] text-[#cdd8ff]"><Icon aria-hidden className="size-5" strokeWidth={1.5} /></span>`
  - title (keep `[data-panel-line]` + overflow-hidden mask wrapper): Gotham
    `text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#f3f6ff]`
  - "N questions": `<p className={`${LABEL} mt-4 text-[#9fb0e8] tabular-nums`}>`
  - "Open category": `${LABEL} mt-6 text-[#c5d4f5] opacity-0 …group-hover/focus rules unchanged`
- Rail ticks (keep `.fq-tick`, data-index, aria-label, active `!text-primary !border-primary`
  toggles): `${LABEL} border-b-2 border-transparent pb-1 text-[#9aa0d8] tabular-nums transition-colors hover:text-[#c5c8ec] focus-visible:outline-2 focus-visible:outline-primary`.
- `useCursorDrift(root)` stays.

## fq-jump-list.tsx → white rounded strip with pill chips

- `<section>`-like nav: `<nav aria-label="Jump to category" className="relative overflow-hidden rounded-[var(--radius-section)] bg-[var(--color-bg)] py-[clamp(40px,6vw,64px)] text-navy">`
- Inside PageRail: `<Eyebrow>Jump to category</Eyebrow>` then chips
  `<ol className="m-0 mt-6 flex list-none flex-wrap gap-2.5 p-0">`; each item:
  ```tsx
  <a href={`#cat-${cat.id}`}
     className="inline-flex items-baseline gap-2.5 rounded-full border border-[rgba(10,15,76,0.08)] bg-white px-4 py-2.5 transition-colors hover:border-[rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-primary">
    <span className={`${LABEL} text-primary tabular-nums`}>{cat.num}</span>
    <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy">{cat.title}</span>
    <span className="font-[family-name:var(--font-inter)] text-[12px] text-[var(--color-text-muted)] tabular-nums">{cat.questions.length}</span>
  </a>
  ```
  One markup for all breakpoints (chips wrap). Remove the old desktop/mobile split styling.

## fq-category-block.tsx → tint sections (ie-faq skin)

- Section: `relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy scroll-mt-24`
  (keep ref, id `cat-…`, useScrollReveal, deep-link effect with its try/catch).
- Keep the 2-col grid + sticky header column. Header column becomes:
  ```tsx
  <header data-reveal className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
    <span aria-hidden className="block font-[family-name:var(--font-gotham)] text-[clamp(64px,8vw,104px)] font-bold leading-none tracking-[-0.04em] text-[rgba(37,99,235,0.12)]">{category.num}</span>
    <div className="mt-2"><Eyebrow>Category {category.num}</Eyebrow></div>
    <h2 className="m-0 mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">{category.title}</h2>
    <p className="mt-3 font-[family-name:var(--font-inter)] text-[13px] text-[var(--color-text-muted)] tabular-nums">{category.questions.length} questions</p>
  </header>
  ```
  (oversized ghost numeral = the house df-index idiom, keeps the Index signature.)
- List: `<ul data-reveal className="m-0 flex list-none flex-col gap-3 p-0">` (drop border-t).
- CTAs: `<Button variant="ghost">` (light ghost, not dark).

## fq-accordion.tsx → ie-faq card anatomy (behavior identical)

- li: `overflow-hidden rounded-[18px] border border-[rgba(10,15,76,0.08)] bg-white/80 backdrop-blur-sm scroll-mt-28` (id stays).
- button: `flex w-full items-center gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-primary` (aria/id wiring identical).
  - num: `<span className={`${LABEL} text-[11px] text-primary/70 tabular-nums`}>{num}</span>`
  - question: `flex-1 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.6vw,18px)] font-bold text-navy`
  - icon chip (ie-faq exact): `grid size-7 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}` with `<LuPlus className="size-[15px]" strokeWidth={2.5} aria-hidden />`
- Collapsible panel div: keep grid `grid-rows` transition classes, `onTransitionEnd` refresh,
  role/aria. Inner answer wrapper: `mx-6 mb-5 flex flex-col gap-3 border-l-2 pl-4 ${isOpen ? "border-primary" : "border-transparent"}`;
  paragraphs: `m-0 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]`.
- `renderText` prop unchanged.

## fq-search-results.tsx → tint rounded section when active

- Keep sr-only `aria-live` p ALWAYS mounted (outside the conditional), logic/refresh untouched.
- Active panel: `<div className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(48px,7vw,80px)] text-navy">`
  wrapping PageRail max-w-[880px].
- Count line: `<Eyebrow>{count} answers found</Eyebrow>`.
- Group label: `<p className={`${LABEL} text-primary tabular-nums`}>{cat.num} · {cat.title}</p>`
  then `<ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">` (accordion items restyle
  themselves). Empty state: Inter 16px `text-[var(--color-text-muted)]`.
- `<mark className="bg-transparent font-semibold text-primary">` stays.
- When inactive the component renders only the sr-only element (no empty rounded band in the
  page-stack: return the section conditionally exactly as now).

## fq-matrix.tsx → dark band + stars, white deck cards (GSAP untouched)

- Section: `relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white` +
  `<DarkBandStars density={0.7} />` first child; PageRail content `relative z-[1]`.
- Header: `<Eyebrow dark>Course matrix</Eyebrow>` +
  `<h2 className="m-0 mt-3 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#f3f6ff]">Every course, <span className="text-[#7da0ff]">side by side</span></h2>`.
- Deck (keep `.fq-stack-wrap` / `.fq-stack-card` classes, gating classes, `[grid-area:1/1]`,
  timeline code): card skin → `rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] text-navy shadow-[0_30px_60px_-25px_rgba(10,15,76,0.45)] ring-1 ring-[rgba(10,15,76,0.06)]`
  (the ie-how-it-works white-card-on-dark idiom). Add `relative z-[1]` to the wrap's PageRail.
  - card header: h3 Gotham `text-[clamp(20px,2.2vw,28px)] font-bold text-navy`; counter
    `${LABEL} text-[var(--color-text-muted)] tabular-nums`; divider `border-b border-[rgba(10,15,76,0.08)] pb-5`.
  - dl rows: `border-b border-[rgba(10,15,76,0.06)] py-3`; dt `${LABEL} text-[11px] text-[var(--color-text-muted)]`;
    dd `m-0 text-right font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy tabular-nums`.
  - footer: `<Button variant="ghost">` (light ghost on the white card).
- Table fallback (keep gating + semantics): container
  `relative z-[1] mt-8 overflow-x-auto rounded-[22px] bg-white ring-1 ring-[rgba(10,15,76,0.06)]`;
  header cells Gotham `text-[16px] font-bold text-navy`; row `<th scope="row">`
  `${LABEL} text-[11px] text-[var(--color-text-muted)]`; td Inter `text-[14px] leading-[1.5] text-navy tabular-nums`;
  all cell borders `border-[rgba(10,15,76,0.08)]`.

## fq-final-cta.tsx → house dark CTA band

Mirror `wb-final-cta.tsx` composition (read it first):

- Section: `relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white` + `<DarkBandStars density={0.9} />`;
  PageRail `relative z-[1] flex flex-col items-center text-center`; keep useScrollReveal +
  data-reveal on non-headline children.
- `<div data-reveal><Eyebrow dark>FAQ · 09/09</Eyebrow></div>`
- Headline: HedCursorEntry as="h2" align="center" tone="dark" lead="Still have"
  accent="questions?" size="clamp(32px, 5vw, 56px)" — same play/trigger props wb-final-cta uses.
- Sub: `<p data-reveal className="mx-auto mt-4 max-w-[480px] font-[family-name:var(--font-inter)] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#aab2e0]">{FAQ_FINAL_CTA.sub}</p>`
- Body lines: `text-[14px] leading-[1.6] text-[#9aa0d8]` stack, `mt-6 max-w-[520px] gap-2`.
- CTAs: existing three MagneticButtons, `mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5`.
- Delete the hairline-framed panel and its hard edge shadow.
