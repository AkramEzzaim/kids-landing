# Bridgeway — GSAP Animation Playbook (by section type)

*A reference library, not a build spec. For each section data-type: a recommended layout + a deep list of **advanced** GSAP techniques. Deliberately skips the obvious (plain fade/slide-in). All GSAP plugins are free since April 2025 — use them all. Pairs with the design+motion brief.*

**House rules (apply to everything below):** navy + blue only, no black · everything **pinned + scrubbed** (scroll-linked, reversible), not animate-on-enter · reuse the two signatures (caret-typewriter headline, blur-to-sharp word subtitle) · `gsap.matchMedia()` for mobile + `prefers-reduced-motion` fallbacks.

**Plugin palette:** `ScrollTrigger` · `ScrollSmoother`/Lenis · `SplitText` · `ScrambleText` · `DrawSVG` · `MorphSVG` · `MotionPath`/`MotionPathHelper` · `Flip` · `Physics2D` · `Draggable`/`InertiaPlugin` · `CustomEase` · WebGL (Three/OGL) for shader effects.

---

## 1. HERO / opening statement
**Use for:** the page-entry promise (e.g. "Real momentum in five weeks").
**Layout:** centered or left-weighted on a radial-navy starfield; eyebrow pill → giant headline → blur subtitle → snapshot stats → dual CTA. Keep one focal axis.

**Advanced animations**
- **Caret-typewriter reveal (signature)** — SplitText chars revealed by *scroll progress*; blinking caret follows the frontier, parks at the end. Emphasized line in light-blue.
- **Masked line lift** — SplitText into lines, wrap in `overflow:hidden`, lift each from +110% Y with a stagger; chars/words behave like they're rising from behind a slot (the Frontend Horse masked technique).
- **Variable-font weight bloom** — animate a variable font's `wght`/`wdth` axis on the key word as it reveals (e.g. "momentum" thickens). Kinetic type, not a fade.
- **Depth-of-field stat entrance** — snapshot numbers start at `blur(8px) scale .96`, sharpen on scrub with a per-item stagger.
- **Magnetic CTAs** — buttons pull toward the cursor (InertiaPlugin); subtle DrawSVG underline scribble on hover.
- **Ambient starfield parallax** — background dots drift at fractional scroll speed (`scrub` + different `yPercent` per layer) for depth without weight.
- **Logo → nav settle** — on first scroll the centered logo Flips into the nav bar position (`Flip.fit`), a clean "motion identity" moment.

---

## 2. EYEBROW / TAG / PILL
**Use for:** "INTENSIVE ENGLISH COURSE" chip, section labels.
**Layout:** small rounded pill, letter-spaced uppercase, optional status dot.

**Advanced animations**
- **Glint sweep** — a thin specular highlight wipes across the pill once on reveal (masked gradient via clip-path), like light catching glass.
- **Letter-spacing settle** — start tracking wide and contract to final on scrub; reads as "snapping into place."
- **Pulsing status dot** — accent dot with a soft expanding ring (scale + fade loop), signaling "live."

---

## 3. BIG STATEMENT / INTERSTITIAL TRANSITION
**Use for:** full-bleed navy breakers ("For adults, the right starting point is not…").
**Layout:** one centered line, lots of negative space, navy radial bg.

**Advanced animations**
- **Blur-to-sharp word focus (signature)** — words de-blur one-by-one on scrub; keep the current word sharp while the next stays soft (cinematic rack-focus).
- **Scramble-decode** — ScrambleText resolves each word from random glyphs into the real word as you scroll — futuristic "decrypt" feel; pair with a monospace tic.
- **Word swap on a pinned hold** — pin the line, and as scrub advances the last word morphs/cuts between options ("not a *test* / *reset* / *beginning*") before settling.
- **Gradient text mask travel** — an accent-blue gradient sweeps through the text fill tied to scroll, lighting words as they're "read."
- **Spotlight follow** — a radial light mask follows the active word, the rest dimmed.

---

## 4. QUALIFIER / COMPARISON ("this, not that")
**Use for:** Right-if vs Not-yet-if; too-low / too-high.
**Layout:** two opposing columns, or a left stepper + right glass card (the existing pattern).

**Advanced animations**
- **Counter-slide entry on scrub** — columns enter from opposite edges, meeting at center as scroll crosses the section.
- **Flip swap between states** — toggling "too low → too high" uses `Flip` to morph the card's layout/values smoothly instead of cutting.
- **Weighted divider draw** — a DrawSVG line draws down the middle, thickening where the "decision" sits.
- **Mismatch shake-off** — the "Not yet" column gently desaturates/recedes (z-translate + blur) as the "Right" column sharpens, visually steering the choice.
- **Data-row count + underline wipe** — inside the glass card, each metric row underlines via DrawSVG and its value counts/scrambles in.

---

## 5. STAT / METRIC / NUMBER BLOCK
**Use for:** 5 weeks · 5 classes/wk · 90 min · 5–8 · 4490 MDL.
**Layout:** a tight row or 2×N grid; oversized numerals, small labels.

**Advanced animations**
- **Odometer roll** — digits roll up like a counter (stacked digit strips translated on scrub), not a plain count.
- **Scramble-to-number** — ScrambleText settles random chars into the final figure.
- **Unit reveal stagger** — number snaps first, unit/label slides out from behind it (masked).
- **Pulse-linked accent** — the "5 classes/week" gets a 5-beat waveform (DrawSVG) drawing beneath it — visualizes rhythm.
- **Magnetic emphasis** — price scales slightly toward cursor; subtle.

---

## 6. STEPPER / PINNED NARRATIVE  *(the peak)*
**Use for:** The System (Right level · Small groups · Platform · The Bridgeway Difference) with a swapping glass card.
**Layout:** pinned section; left vertical list (active = navy-bold + blue dot), right glass card with a mini stat table.

**Advanced animations**
- **Pinned scrub master timeline** — one timeline; each label advances the active list item *and* swaps the card content as scroll progresses. `snap:"labelsDirectional"` to settle on each step.
- **Card cross-morph** — between steps, `Flip` + MorphSVG morph the card's icon/shape and re-layout the stat rows rather than hard-swapping.
- **Active-item magnet** — the live list item slides a few px and the blue dot grows; others dim/recede.
- **Bridge completion** — the connective SVG finishes its main span here (DrawSVG) and a MotionPath dot travels it (a "traveler crossing").
- **Parallax card float** — the glass card drifts on a shallow MotionPath as you scrub, catching light (gradient sheen).

---

## 7. HORIZONTAL JOURNEY / TIMELINE
**Use for:** the 5-week structure (one week = one panel), or 3 differentiators.
**Layout:** pinned wrapper, inner track scrolls left as you scroll down; one section only.

**Advanced animations**
- **Pin + xPercent track scrub** — `xPercent: -100*(panels-1)`, `scrub:1`, `end` = track width; snap per panel.
- **Path-following progress** — the bridge runs horizontally with the track; 5 milestone nodes light accent-blue as each panel arrives.
- **Panel depth parallax** — within each panel, foreground/background move at different speeds for 3D depth.
- **Curved hand-off** — items travel a curved MotionPath between panels (Codrops F1 curved-path technique) instead of straight slides.
- **Coverflow tilt** — panels rotateY toward center, flatten when active (perspective), like a 3D carousel.
- **Mobile fallback** — matchMedia converts the track to a vertical stack with simple reveals.

---

## 8. FEATURE / BENEFIT CARDS
**Use for:** "what the format gives you" style grids.
**Layout:** 2–3 col grid, or stacked-and-spread on scroll.

**Advanced animations**
- **Stacked deck spread** — cards start stacked center and fan into the grid on scrub (`Flip` from a single stack to final positions).
- **3D flip on entry** — rotateY/X with `transformPerspective`, settling flat (the gaming-site technique).
- **Clip-path iris reveal** — each card unmasks via an expanding clip-path circle/polygon rather than fading.
- **Gooey hover merge** — adjacent card blobs merge on hover (MorphSVG/feGaussianBlur gooey filter).
- **Spotlight grid** — a cursor-following radial light raises the hovered card (shadow + scale + sheen).
- **Border circuit trace** — DrawSVG traces the card border like a circuit on reveal (futuristic).

---

## 9. PROCESS / HOW-IT-WORKS STEPS
**Use for:** enrollment steps.
**Layout:** vertical or horizontal numbered steps on a connecting line.

**Advanced animations**
- **Progress line draw** — DrawSVG line draws between steps tied to scroll; nodes pop with `back.out` as the line reaches them.
- **Number odometer + label mask** — step numbers roll; labels lift from a masked slot.
- **Sticky step focus** — pin the visual, swap the active step's detail panel on scrub (mini pinned-narrative).
- **Connect-the-dots MotionPath** — a token travels the path step→step, autoRotating along curves.

---

## 10. GLASS / PRODUCT CARD SHOWCASE
**Use for:** the floating frosted cards ("Level is too low/high").
**Layout:** large device-like glass card on a soft blue/peach glow.

**Advanced animations**
- **Emerge-from-floor** — card rises from below with a parallax shadow that resolves from blurred to crisp on scrub.
- **Tilt-on-pointer** — subtle 3D tilt following the cursor (gyro-style), with a light sheen sweep.
- **Live data shimmer** — stat rows underline-wipe (DrawSVG) and values scramble in, sequenced.
- **Layered depth** — inner white card and outer frosted card move at slightly different rates (parallax) for real depth.

---

## 11. TESTIMONIAL / SOCIAL PROOF
**Use for:** learner quotes, ratings.
**Layout:** single rotating quote, or a slow marquee of logos/quotes.

**Advanced animations**
- **Infinite seamless marquee** — `xPercent` loop with `modifiers` (no jump); pauses/eases on hover.
- **Quote rack-focus** — only the active quote is sharp; neighbors blurred (depth-of-field carousel).
- **Char-by-char weight emphasis** — key phrase thickens via variable-font axis as it reveals.
- **Avatar orbit** — supporting avatars orbit a center on a MotionPath circle, slow and ambient.

---

## 12. PRICING / PLAN
**Use for:** course price + instalments.
**Layout:** single highlighted card or compact comparison.

**Advanced animations**
- **Value count + currency settle** — figure odometer-rolls; "MDL" and "2 instalments" slide from behind.
- **Recommended-plan lift** — Flip the chosen card forward with a glow as it enters.
- **Spotlight border draw** — DrawSVG traces the card edge on reveal; accent fill wipes in.

---

## 13. FAQ / ACCORDION
**Use for:** the FAQ. Keep this calm — contrast to the peak.
**Layout:** clean single-column list.

**Advanced animations**
- **Smooth measured open** — height auto via Flip (no jank), with the chevron MorphSVG-ing into a minus.
- **Reveal-on-open stagger** — answer lines lift from a masked slot when expanded.
- **Active-row accent rail** — a small DrawSVG rail draws beside the open item.

---

## 14. FINAL CTA
**Use for:** the closing conversion block.
**Layout:** navy, accent-flooded, big headline + magnetic button.

**Advanced animations**
- **Caret headline + blur subline (signatures)** repeated for closure/consistency.
- **Magnetic button + ripple** — InertiaPlugin pull + a click-origin ripple (clip-path).
- **Accent gradient sweep** — a light band travels behind the CTA on scrub.
- **Bridge landing** — the connective SVG's endpoint anchors the button (motif resolves).

---

## 15. NAV / HEADER
**Layout:** logo left, links center, Login/EN right; transparent over navy.

**Advanced animations**
- **Scroll-state condense** — nav shrinks/solidifies (backdrop-blur) past a threshold via ScrollTrigger toggle.
- **Magnetic links + active underline draw** — DrawSVG underline slides between active items.
- **Logo arc draw** — the Bridgeway swoosh draws itself on load, then becomes the page's bridge motif.
- **Menu reveal (mobile)** — staggered link mask-lift + a MorphSVG hamburger→close.

---

## 16. PAGE LOAD / TRANSITIONS
**Use for:** preloader + route changes (Kids/Teens/Adults).
**Layout:** full-screen navy overlay.

**Advanced animations**
- **Curtain/wipe out** — overlay leaves via clip-path wipe revealing the hero; logo arc draws during load.
- **Number/percent loader** — odometer count to 100 while the bridge line pre-draws.
- **Shared-element transition** — Flip a persistent element (logo or card) across routes for continuity.
- **Shader dissolve** — WebGL noise dissolve between pages for the premium "native app" feel.

---

## 17. CURSOR & GLOBAL INTERACTIONS
- **Custom cursor** — a small accent ring that scales on interactive elements, lags slightly (InertiaPlugin).
- **Magnetic everything** — buttons, nav, cards pull toward cursor within a radius.
- **WebGL hover distortion** — images/cards ripple or RGB-shift on hover (shader uniforms driven by GSAP) — the Codrops shader technique; use sparingly.
- **Cursor-reactive dot grid** — inertial glowing dot matrix that flows from the pointer (ambient hero background).

---

## 18. AMBIENT / BACKGROUND SYSTEMS
- **Radial-navy + starfield** — fractional-speed parallax layers; twinkle via opacity noise.
- **Animated gradient mesh** — slow-drifting blue/peach mesh (canvas/WebGL) behind light sections.
- **Grain/noise overlay** — subtle animated noise for film texture (keep light for perf).
- **Scroll-driven "camera" move** — pan/zoom an SVG scene as you scroll (Codrops SVG-map camera technique) — could "fly along the bridge."

---

## Sources checked (clone & study)
- **GSAP / GreenSock** — `github.com/greensock/GSAP`, official CodePen (ScrollTrigger horizontal, DrawSVG, MorphSVG, MotionPath, Flip demos). All plugins free.
- **Codrops (tympanus.net/codrops)** — 2025–2026: WebGL shader ripples/blur; 3D scroll-driven text (cylinder rotateX); curved scroll paths (F1 Lando Norris); thumbnail-flow MotionPath; scroll-driven SVG map w/ camera; SplitText→MorphSVG 5-demo pack.
- **Frontend Horse** — masked SplitText reveals, kinetic typography with variable-font axes, MotionPath "swimming on scroll."
- **GSAPify** — 100+ categorized effects (Text/Scroll/Cards/Images/Hover/SVG/Drawing/Paths/Physics/Carousels/Loaders) with copy-paste code.
- **Repos** — `Fullstack-Empire/GSAP-Awwwards-Website` (clip-path, pin, text reveal), `sdinesh-webdev/Awwards-gaming-site` (3D flips, perspective), `thounny/DAY_015` (Lenis scroll reveal), `thounny/DAY_018` (3D card flip). GitHub topics: `gsap-scrolltrigger`, `gsap-animation`, `awwwards`.
- **Webflow / Framer** — Webflow Interactions w/ GSAP (SplitText, Staggers, ScrollTrigger in-canvas) for reference patterns; Framer for transition/spring feel. Look, don't lift.
- **Dribbble** — art direction only: `scroll reveal landing`, `kinetic typography`, `glassmorphism card`, `navy gradient web`, `webgl distortion`.

## Guardrails
Transform/opacity/filter/drawSVG/clip-path only. Lazy-load WebGL/canvas; cap to one or two heavy moments. `matchMedia` to swap heavy effects for light reveals on touch. Full `prefers-reduced-motion` path: instant, no pin/scrub/blur. Ship the no-animation baseline first, then layer.
