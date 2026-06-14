# Capsule — extracted section animations (reference)

Source: `/var/www/capsule` — Vite + React 19 + **GSAP 3.13** + `@gsap/react` (`useGSAP`).
Smooth scroll = **GSAP ScrollSmoother** (`effects:true`, but no `data-speed`/`data-lag`
in markup, so the effects engine is unused). `lib/lenis.js` exists but is **dead code**
(imported in MainLayout, never called). Active preloader = `PreloaderII`.

Plugins seen: `ScrollTrigger`, `SplitText`, `ScrollToPlugin` (registered, unused),
`ScrollSmoother`. Clip-path initial states live in global `index.css`.

> Port note for Bridgeway: replace ScrollSmoother with our existing smooth-scroll /
> `useScrollReveal`. Everything else is plain ScrollTrigger and transfers to GSAP-in-WP.

## Section animations

| Section | Plugins | Technique | Trigger / scrub / pin | WP-replicable |
|---|---|---|---|---|
| **Hero** | ScrollTrigger | Parallax zoom on bg image | `.hero-section` `top top`→`bottom top`, scrub 1.5 | ✅ |
| **Welcome** | ScrollTrigger | Clip-path line reveal, stagger | `.welcome-section` `top 75%`→`bottom 75%`, scrub true | ✅ (needs clip CSS) |
| **Choose** | ScrollTrigger | Height-expand + clip-path reveal + Y-translate, stacked TL | `.choose-section` `top 75%`→`bottom 100%`, scrub | ⚠️ height step is responsive-gated |
| **Gallery** | ScrollTrigger | **Pinned** multi-stage card carousel: bg color, box grow to fullscreen, image scale, swap galleries via translate; CSS marquee overlay | `.gallery-page4` `10% 10%`→`220% 30%`, scrub 1, **pin** | ✅ |
| **StickyCols** | ScrollTrigger, SplitText | **Pinned** multi-column swap: col fade/scale, slide-in cols, clip-path image wipe + zoom, SplitText line `yPercent` swaps | `.sticky-cols` `top 20%`→`+=90%`, scrub 1, **pin** | ⚠️ React state callback |
| **MarqueeSticky** | ScrollTrigger | Spacer height collapse `20vh→0` then `display:none` | `.pin-con` `bottom 80%`→`bottom 50%`, scrub | ✅ |
| **Activities** | ScrollTrigger | Clip-path title reveal + height expand + 3 parallel progress-bar fills (`x 0→40/80/60%`) | `.activities-section` `top 80%`→`top 20%`, scrub | ✅ |
| **Showcase** | ScrollTrigger | **Pinned horizontal carousel** — `x: ()=>-totalWidth` | `.showcase-section` `-10% 10%`→`+=totalWidth`, scrub, **pin** | ✅ |
| **MarqueeText** | none (GSAP tween + wheel) | Infinite marquee `x:-200%` repeat, `modifiers` modulo loop; scroll-**direction** flips dir + spins star `rotation +=110` | wheel event, no ScrollTrigger | ✅ |
| **FooterBanner** | ScrollTrigger | Parallax scale `1.2→1` | container `top bottom-=20%`→`bottom top+=20%`, scrub | ✅ |
| **FooterTitle** | ScrollTrigger, SplitText | Char slide-in `x:-120%→0`, stagger 0.02, power3.out | container `top 90%`→`top 80%`, scrub | ⚠️ needs SplitText |

## Reusable recipes (verbatim cores)

**Parallax zoom (Hero / FooterBanner)**
```js
gsap.to(".hero-img", { yPercent: -5, scale: 1.2, ease: "power1.inOut",
  scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1.5 }});
```

**Clip-path line reveal (Welcome / Activities)** — initial `clip-path: inset(0 0 100% 0)` in CSS
```js
tl.to(lines, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", stagger: 0.2, duration: 1 });
```

**Pinned horizontal carousel (Showcase)**
```js
gsap.to(imgConRef.current, { x: () => -totalWidth, ease: "none",
  scrollTrigger: { trigger: containerRef, start: "-10% 10%", end: "+="+totalWidth, scrub: true, pin: true }});
```

**Parallel progress-bar fills (Activities)**
```js
tl.fromTo(".progress-line.a", { x:"0%" }, { x:"40%", duration:.5, ease:"power2.in" })
  .fromTo(".progress-line.b", { x:"0%" }, { x:"80%", duration:.5, ease:"power2.in" }, "<")
  .fromTo(".progress-line.c", { x:"0%" }, { x:"60%", duration:.5, ease:"power2.in" }, "<");
```

**Infinite direction-aware marquee (MarqueeText)**
```js
gsap.to(".marquee", { x:"-200%", duration:10, repeat:-1, ease:"none",
  modifiers:{ x: gsap.utils.unitize(x => parseFloat(x) % 100) }});
// wheel handler flips target x and spins .star-rotate by ±110
```
