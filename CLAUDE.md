# Bridgeway — working notes for Claude

**This is a real, navigable, responsive website** built in Next.js. WordPress is
the eventual rebuild target, so techniques stay **WordPress-replicable** — but we
build and treat this as a real site, not a draft gallery. So:

- **Real app.** Real routes, real nav, real responsive pages. No drafts, no
  variant gallery, no screenshot/spec tooling.
- **WordPress-replicable.** Flag (or avoid) anything painful to rebuild in WP.
  GSAP runs fine in WP. No 3D renders, no real backend. Real images/3D = asset
  handoffs (use `Placeholder` blocks in code).
- **Responsive**, fluid layouts (mobile → desktop). No fixed canvas.
- **Real copy verbatim, never lorem.**
- **No em dashes (—) in user-facing copy.** Use a comma, colon, period, or a
  second sentence instead. En dashes in numeric ranges (e.g. `5–8`) are fine.
  Code comments and docs are exempt.

## Brand

Premium, calm, trustworthy — **quiet luxury**, with a **DARK** hero direction
(starfield navy). Motion: subtle, weighted, confident.

Tokens (CSS vars in [app/globals.css](app/globals.css)):
`--color-primary #2563EB · --color-navy #0A0F4C · --color-navy-deep #00053E ·
--color-blue-soft #D9E4FC · --color-blue-muted #C5C8EC · --color-text #0A0F4C ·
--color-text-muted #5A5F8A`

- **Headings: real Gotham** (woff2 in [app/fonts/](app/fonts/), wired via
  `next/font/local` in [app/layout.tsx](app/layout.tsx)). Weights 400/500/700/900.
- **Body: Inter** 400/500.
- **Icons: react-icons** (Lucide `Lu*`). Use for real icons (button arrows,
  carets, dot separators) — NOT for `•` punctuation in running text.

## House visual language (canonical)

See [references/visual-language.md](references/visual-language.md) — the canonical
look for all pages. Recurring patterns (build as reusable components in
`components/patterns/`): **two-tone Gotham headlines** (one royal-blue word),
**bento grids**, **numbered step rows**, **connected-node diagrams** (glowing hub +
frosted cards), **pull-quotes** (oversized quote glyphs on soft glow), numbered
feature cards/carousels, **floating-device + labeled-chip blueprint** framings.

## Stack

Next.js 16 (App Router, TS, Tailwind v4, Turbopack) · React 19 · gsap + @gsap/react
(`useGSAP`). All GSAP plugins free. Dev: `npm run dev` → http://localhost:3000.

**Styling: Tailwind CSS v4 only.** Style with utility classes in `className` — no
inline `style={{...}}` attributes, no CSS modules. Use arbitrary values
(`bg-[#00053e]`, `py-[clamp(72px,10vw,130px)]`, `[background:linear-gradient(...)]`),
responsive variants (`min-[900px]:`, `max-[899px]:`), and the `!` important modifier
to beat library-injected inline styles (e.g. ScrollReveal). Theme tokens are exposed
as Tailwind colors via `@theme` in [globals.css](app/globals.css). Exceptions, kept
minimal: (1) values GSAP must own and animate (set via `gsap.set`/tweens, not
`style`); (2) genuinely dynamic per-item values — prefer mapping to a literal Tailwind
class (see `CHIPS[].topClass` in [sc-feature.tsx](components/sections/sc-feature.tsx))
over an inline `style`. Bare class hooks (`.ft-card`, etc.) carry no styling — they
exist only as GSAP query selectors.

## Structure

```
app/
  page.tsx                    → redirect to first real page (homepage TBD)
  layout.tsx                  Gotham (next/font/local) + Inter, metadata
  fonts/                      Gotham woff2
  adults/speaking-club/       first real page (hero + sections)
components/
  hero-dark.tsx               DARK starfield hero BASE (bg, stars, glow, header)
  starfield.tsx               canvas stars: parallax layers, twinkle, drift
  site-header.tsx             Bridgeway nav (wordmark, links, Login/EN pill)
  placeholder.tsx             labeled navy gradient image block (asset stand-in)
  ui/                         button.tsx eyebrow.tsx logo.tsx section.tsx
  patterns/                   house-style patterns (icon-badge, hed-two-tone, …)
  sections/                   page sections (sc-*.tsx = Speaking Club)
lib/
  motion.ts                   registerGsap(), CustomEase "lux", M constants,
                              heroReveal() (font-safe), useScrollReveal()
references/visual-language.md  canonical house style
docs/superpowers/             specs + plans
```

## The dark hero system

Hero sections sit on **`<HeroDark>`**, which owns: navy radial+gradient bg, canvas
**starfield** (3 parallax depth layers, smooth twinkle + upward drift, shift
opposite cursor), a **cursor-following glow** (smooth lag via `gsap.quickTo`),
faint blueprint grid, and the **`<SiteHeader>`**. Sections render their composition
and tag elements `[data-reveal]` / `[data-h1]` for entrance.

## Layout & section rhythm

- `components/ui/section.tsx` — `Section` (tone: `light` / `tint` / `dark`, owns bg
  + vertical rhythm) + `Container` (centered, max-width ~1180, fluid padding).
- **Dark-anchored rhythm**: dark hero + dark emphasis bands + dark final CTA, light
  / tint content between.

## Motion conventions (transfer to WP)

- Canonical constants in [lib/motion.ts](lib/motion.ts): durations 0.8–1.4s,
  staggers 0.06–0.12s, distances 20–40px, ease `"lux"` (CustomEase) / `power3.out`.
  Transforms + autoAlpha only. One idea per section.
- `useGSAP(() => {...}, { scope: ref })` — auto cleanup, SSR-safe.
- **Hero**: `heroReveal()` — SplitText `autoSplit` + `onSplit` re-measures after
  Gotham loads (otherwise the line-mask clips glyphs — real bug).
- **Content sections**: `useScrollReveal()` — one ScrollTrigger per section,
  `[data-reveal]` children fade+rise on enter; `gsap.matchMedia` skips on
  reduced-motion.
- **Content is visible by default** — entrance animations never leave content
  permanently hidden (resting state = final state).

## Page in progress

**Adults — Speaking Club** (`/adults/speaking-club`). Hero + "Why speaking
practice matters" built; remaining sections (different / who / how / guided / FAQ
/ final CTA) to follow. More Adults pages will reuse these patterns.

## Known environment notes

- Headless screenshots: GSAP's rAF ticker advances oddly in headless; entrance
  animations look "stuck at frame 0" even though they're fine in a real browser.
  Since content is visible by default, verify the resting layout in a real browser.
  Chrome needs an isolated `--user-data-dir` per run here (profile-lock), e.g.
  `--user-data-dir=/tmp/cp1`.
