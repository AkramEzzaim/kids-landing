# Landing template catalog

Named, reusable blocks and animation primitives extracted from the imported
`/landing` prototype (`AkramEzzaim/bridge-landing`, live at `app/landing/page.tsx` +
`components/landing/`). **Ask for any template by its name below** and it gets
instantiated on the target page (copy the JSX block + its CSS classes from
`components/landing/landing.css`, or import the primitive component directly).

The landing source is the canonical implementation — templates are used FROM it,
the prototype itself stays as imported.

## Section blocks (JSX + landing.css classes)

| Name | What it is | Source |
|---|---|---|
| `lp-hero-rays` | Dark hero with WebGL light rays + star particles, two-line split-text headline (solid + gradient line), eyebrow, dual CTA, bottom curve + scroll button | page.tsx 90–179 (`.hero`, `.hero-copy`, `.curve`) |
| `lp-stuck-grid` | "Why people stay stuck": copy column + 3 icon challenge-cards, media placeholder with floating system-note aside | page.tsx 181–221 (`.stuck-layout`, `.challenge-card`, `.system-note`) |
| `lp-children-panel` | Full-width "For children" feature panel inside the stuck section | page.tsx 223–~243 (`.children-panel`) |
| `lp-benefits-carousel` | Auto-advancing benefits carousel (children panel) | page.tsx 232–237 + `BenefitsCarousel.tsx` |
| `lp-program-paths` | "Choose your path" program cards grid with kicker + two-tone heading | page.tsx 245–~330 (`.paths-section`, `.path-card`) |
| `lp-why-cards` | 2×2 grid of interactive tilt/glare "why" cards | page.tsx ~380–402 + `InteractiveWhyCard.tsx` |
| `lp-platform-stack` | Scroll-pinned stacking cards (video card + quote card) driven by Lenis | page.tsx 414–450 + `ScrollStack.tsx` (`.platform-stack-card`) |
| `lp-speaking-club-showcase` | Speaking-club shell + detail sections with imagery | page.tsx 453–~560 (`.speaking-club-shell`, `.speaking-club-detail-shell`) |
| `lp-three-steps` | **The 3-steps section**: "How it works" numbered timeline (01/02/03), vertical line track with fill, alternating dark/light spotlight-hover cards | page.tsx 299–328 (`.works-section`, `.works-timeline`, `.process-card`) + `SpotlightCard.tsx` |
| `lp-blur-cta` | Closing CTA whose lines blur-reveal word by word | page.tsx ~330–360 (`.closing-cta`) + `BlurText.tsx` |
| `lp-next-step-accordion` | "Next step" accordion with per-item imagery | `NextStepAccordion.tsx` (+ its .css) |
| `lp-final-cta` | Final CTA band with conversation image | `FinalCta.tsx` (+ its .css) |

## Animation primitives (import directly from `@/components/landing/`)

| Name | Component | Effect |
|---|---|---|
| `fx-split-text` | `SplitText.tsx` | GSAP per-char/word text reveal (chars/words, direction, delay) |
| `fx-blur-text` | `BlurText.tsx` | Word-by-word blur+drop reveal on scroll intersection |
| `fx-section-reveal` | `SectionReveal.tsx` | Scroll-triggered section entrance wrapper |
| `fx-light-rays` | `LightRays.tsx` | WebGL volumetric light rays (ogl), configurable origin/color |
| `fx-star-particles` | `StarParticles.tsx` | Ambient drifting star particles layer |
| `fx-spotlight-card` | `SpotlightCard.tsx` | Card with pointer-following spotlight glow (`spotlightColor` prop) |
| `fx-interactive-card` | `InteractiveWhyCard.tsx` | Pointer-reactive tilt/glare card |
| `fx-scroll-stack` | `ScrollStack.tsx` + `ScrollStackItem` | Lenis-driven pinned card stacking on scroll |

## Reuse rules

- Section blocks are copy-templates: lift the JSX + the classes they use from
  `landing.css` into the target context (or wrap the target section in
  `.bw-landing` if the landing look is wanted wholesale). Swap copy freely; the
  structure and animation wiring is the template.
- Primitives are direct imports — already self-contained (own CSS files).
- `fx-light-rays` needs the `ogl` dep (installed) and is the only WebGL piece —
  flag it for the WordPress-replicability discussion before using it on core pages.
- House pages otherwise follow CLAUDE.md rules (Tailwind-only); landing templates
  used on house pages should be re-skinned onto Tailwind during extraction unless
  the user asks for a verbatim lift.
