# FAQ — complete build spec (design · GSAP · Higgsfield)

Single source of truth for the FAQ build. Content: `bridgeway-faq-optimized.md` (9 categories + course matrix).
Concept: **"The Index"** — a precise, engineered reference catalog. Cinematic + tactile, **no glow, no bloom**.
Stack: Next.js 16 / React 19 / Tailwind v4 / GSAP 3.15 (ScrollTrigger + free SplitText) / Lenis. Reuse
tokens, PageRail, lib/motion.ts + lux ease, Button variants. No new deps/colors/fonts.

> Repo note (added when filing this spec): `bridgeway-faq-optimized.md` was never checked in. The
> canonical raw content lives at `references/bridgeway-page-copy.md` lines ~6702–7254 (FAQ hero, 15 raw
> categories, final CTA). The implementation plan defines the 15 → 9 consolidation + course matrix.

═══════════════════════════════════════════════
## 1 · DESIGN (see bridgeway-faq-design.md for full detail)
═══════════════════════════════════════════════
- **Signature:** the numbering system `01–09` in a **mono/tabular** face + hairlines + editorial spacing.
- **No-glow, structural depth:** hairlines `rgba(140,156,220,.20)`, 6% grain overlay, negative space.
  One royal accent `#2563EB` for active/marker states ONLY.
- **Type:** mono/tabular for numbers, labels, "N questions", the matrix; Gotham display for titles + hero
  (SplitText). Muted `--ink-300` #AAB2E0 for answers. Never let a default body face carry the numbers.
- **Icons:** thin **line icons** only — no filled/3D blobs (keeps the engineered register).
- **Search = command bar** (hairline, mono placeholder, royal caret) — not a rounded pill.
- **Panels / stacking cards / accordion:** matte, hairline-framed; shadows are hard thin edge-lines, not soft blur.

═══════════════════════════════════════════════
## 2 · GSAP / MOTION (all inside gsap.matchMedia)
═══════════════════════════════════════════════
Register: `gsap.registerPlugin(ScrollTrigger, SplitText)`. Everything transforms + autoAlpha + scale only,
60fps, `invalidateOnRefresh:true` on pinned/horizontal triggers. Lenis must coexist with pin (no nested scroll).

### A) Horizontal scroll — pin + scrub (the category track)
```
const panels = gsap.utils.toArray('.faq-panel');
const amount = () => track.scrollWidth - window.innerWidth;
gsap.to(track, {
  x: () => -amount(), ease: 'none',
  scrollTrigger: {
    trigger: section, pin: true, scrub: 1,
    end: () => '+=' + amount(), invalidateOnRefresh: true,
    snap: { snapTo: 1 / (panels.length - 1), duration: 0.3, ease: 'power1.inOut' } // optional soft snap
  }
});
```
- Each panel title runs a SplitText line-mask reveal as it enters the viewport (containerAnimation: the
  horizontal tween, so triggers fire on horizontal position).
- Progress rail: 9 mono ticks; active tick royal; click scrubs `ScrollTrigger` to that panel's progress.

### B) Stacking cards on scroll progress (Courses category)
```
const cards = gsap.utils.toArray('.stack-card');
const tl = gsap.timeline({ scrollTrigger: { trigger: stackWrap, start:'top top', end:'+=' + cards.length*400, pin:true, scrub:1 }});
cards.forEach((card, i) => {
  if (i === 0) return;
  tl.from(card, { yPercent: 40, autoAlpha: 0, ease:'none' }, i)          // incoming slides up over the pile
    .to(cards[i-1], { scale: 0.94, yPercent: -4, ease:'none' }, i);       // outgoing recedes into the deck
});
```
- Cards are matte panels with a hard thin edge-shadow so they read as physical paper stacking.

### C) Parallax (depth)
```
gsap.to('.dotgrid', { yPercent: -12, ease:'none', scrollTrigger:{ trigger:section, scrub:true }});
gsap.to('.faq-accent', { yPercent: -24, ease:'none', scrollTrigger:{ trigger:section, scrub:true }});
```
Different layers, different rates. Subtle — motion-sickness safe.

### D) Cursor parallax (desktop, fine-pointer only)
```
const xTo = gsap.quickTo(el, 'x', { duration:0.6, ease:'power3' });
const yTo = gsap.quickTo(el, 'y', { duration:0.6, ease:'power3' });
window.addEventListener('pointermove', e => {
  const dx = (e.clientX/innerWidth - .5), dy = (e.clientY/innerHeight - .5);
  xTo(dx * 14); yTo(dy * 14);           // panel icons + hero accents, ~14px max
});
```
Gate behind `matchMedia('(pointer:fine)')`; disable on touch.

### E) Others
- Hero headline: SplitText line-mask on load (after Gotham loads).
- Magnetic CTA buttons (quickTo pull toward cursor within a radius).
- Accordion: animate height auto + chevron rotate, lux ease ~0.35s; open row gets a left royal hairline marker.
- Live search: filters questions across categories, `aria-live` count, highlights matches, empty state.

### Reduced-motion / touch fallback (mandatory)
`matchMedia('(prefers-reduced-motion: reduce)')` OR `max-width < 900px`:
→ NO pin / horizontal / stacking / parallax / cursor-parallax. Categories render as a **vertical numbered
list**, each with its accordion; matrix scrolls inside its own container. Fade-in at most.

═══════════════════════════════════════════════
## 3 · HIGGSFIELD (deliberately minimal here)
═══════════════════════════════════════════════
The FAQ is **type- and structure-led**, so it needs far less generated media than the Why page. Assets
appear in the **hero only** — never behind answers (readability). Everything matte and graded.

**Style lock (prepend to every Higgsfield prompt):**
> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) + steel-blue, controlled hard-key
> lighting with soft fill, fine 35mm grain, shallow depth of field, engineered and editorial, restrained.
> NO neon, NO glow, NO bloom, NO lens flare, NO gloss.

**FAQ-1 · Hero ambient loop (optional, ~6s seamless):**
> [style lock] a slow lateral drift across a precise mechanical index / card-catalog of thin illuminated
> filing cards and hairline rails in dark space, orderly and calm, subtle depth, loopable.
- Use as a low-opacity, matte hero backdrop behind the headline + search. Poster-frame fallback; pauses on
  reduced-motion; must never reduce headline/search contrast (keep it dim, AA preserved).

**FAQ-2 · (optional) section-transition still** between the track and the Q&A:
> [style lock] a single clean hairline diagram of connected index nodes on dark paper, drafted, matte.

**Do NOT use Higgsfield for:** category icons (line icons), the matrix, or anything behind answers.
Capability map: `generate_video` → hero loop · `generate_image` → the optional transition still. Nothing else.

═══════════════════════════════════════════════
## 4 · A11Y / PERFORMANCE FLOOR (non-negotiable)
═══════════════════════════════════════════════
- Accordions: real `<button aria-expanded aria-controls>`, answers real DOM (SEO + AI citation), full
  keyboard operation, visible focus.
- Horizontal track keyboard-navigable (panels are buttons; arrow-left/right; Enter opens); a visible
  "Jump to category" list as the non-scroll fallback.
- Deep-linkable ids per category/question so search + shared links scroll to them.
- Perf < 2.5s; lazy-load the hero loop; answer must be findable in <5s without touching the horizontal track
  (that's what search + jump-list are for).

═══════════════════════════════════════════════
## 5 · BUILD ORDER
═══════════════════════════════════════════════
1. Static, accessible vertical version first (hero + search + 9 numbered categories + accordions + matrix) — must
   be fully usable with zero JS motion.
2. Layer GSAP: horizontal pin+scrub → progress rail → stacking cards → parallax → cursor parallax → magnetics.
3. Add the Higgsfield hero loop last (matte, dimmed, poster fallback).
4. Verify reduced-motion + mobile fall back to step 1 cleanly.
