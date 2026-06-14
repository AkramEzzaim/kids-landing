# Bridgeway — Project Context

> Living source of truth for the Bridgeway website. We grow and refine this over time.
> Last updated: 2026-06-14 — added Brand Messaging Master (§6) + full page-copy deck (§10–11)

---

## 1. What Bridgeway is

- **Product:** Online English-language school.
- **Market:** Moldova.
- **Audiences (per messaging master + copy deck):** **Primary —** adults in Moldova improving English for work, confidence, communication, and better opportunities. **Secondary —** parents in Moldova seeking a premium, structured option for their kids/teens. **Three live segments: Kids · Teens · Adults.** *(Resolved: the full copy deck has no Business segment — Business is dropped.)*
- **Primary objective:** maximize **sales & conversions**. Every design and copy decision is judged against this.
- **Current build:** Next.js marketing site. It's a **prototype whose techniques must transfer to a future WordPress rebuild** — GSAP is fine, but no 3D renders and no real backend (real images / 3D arrive as asset handoffs).

---

## 2. Experience mandate (the north star)

The site **must not feel like a normal website.** Two feelings to convey at all times:

1. **Premium** — quiet luxury, calm, trustworthy, expensive-feeling. Education, not fintech.
2. **Futuristic** — forward, modern, technically impressive. Motion-rich. "Cool" set-pieces that make people stop.

**The site should feel like a place a serious, modern school would live — and like the future of how you learn a language.**

### Reconciling "premium/calm" with "futuristic/motion-rich"
There's a tension to manage so we don't drift into maximalism. The resolution:

- **Rich ≠ chaotic.** Futuristic-premium = *sophisticated choreography, depth, and cinematics* — not bounce/spin/confetti. Reference points: Linear, Apple product pages, Active Theory, Igloo Inc.
- **Spend the motion budget on signature moments, not everywhere.** Big scroll-driven set-pieces (pinned cinematic switchers, wave reveals, connected-node diagrams, split-screen timelines) carry the "wow." Micro-interactions (buttons, hovers, link states) stay **weighted, calm, one idea at a time.**
- **Every animation must still pass the existing rules:** transforms + autoAlpha only, 60fps, nothing bounces or spins, reveal-safety (content visible by default). Futuristic is achieved through *quality and choreography*, not through breaking these.
- **Futuristic lives in the visuals & motion; the *voice* stays restrained.** The messaging master is explicit: premium through **clarity, not adjectives** — no loud luxury language, no "best in the world." So the page can be cinematic and forward while the words stay plain, direct, and high-standard. (This resolves the earlier tension: the "wow" is visual, the copy is calm.)

---

## 3. Conversion strategy (the second axis)

Premium aesthetics earn trust; conversion removes doubt and friction at the deciding moment. These are layered *into* the premium frame, never loud.

Highest-leverage levers for an online language school:

- **A free, low-commitment primary offer** — the confirmed safe claim is a **free level test** that leads to a **guided recommendation** (not a "free trial lesson" — that wording isn't sanctioned). Self-qualifies leads and creates an obvious next step. Should be the dominant CTA on every screen (the royal-blue pill).
- **Real teachers with faces + credentials.** Trust here is "do I trust this human to teach me." Frosted-glass cards + circular badge motif are built for this.
- **Outcome-based social proof.** Student counts, before/after CEFR levels, named testimonials with goals ("passed IELTS 7.0", "got a job abroad"). Moldova's emigration/diaspora-driven motivation makes outcome framing especially strong.
- **Low-friction local contact path** — Viber / Telegram / WhatsApp often out-convert a form here. Worth a persistent button.
- **Site language strategy** (see Open Decisions) materially changes who converts.

---

## 4. Open decisions

Most were resolved by the copy deck (§11). Remaining genuinely-open items first:

**Still open**
- [ ] **Site language strategy:** the deck is authored **in English**. For an English school this is defensible (demonstrates the product, signals level), but may cost conversions among low-level/beginner adults and parents who read Romanian/Russian. Decide: English-only, or add a Romanian/Russian layer or switcher?
- [ ] **Contact / messenger channels:** which messengers does Bridgeway actually use (Viber/Telegram/WhatsApp)? A `CONTACT` page + form copy exists, but no messenger handles are specified.
- [ ] **Real proof assets:** the deck deliberately uses "proof without testimonials." Do we have student counts, named testimonials, or teacher credentials to add later?

**Resolved by the copy deck**
- [x] **Primary offer & CTAs:** funnel confirmed — **free Level Test → Recommended Plan → Enroll/Checkout.** Standard CTA labels: **Primary "Enroll Now" · Secondary "Take Free Level Test" (a.k.a. "Test Your Level") · Support "Get Started" / "Not sure? Get Started."**
- [x] **Pricing shown on-site:** yes — prices appear in hero support lines and dedicated pricing blocks (see §11 for the table). Money-back **14-day refund** confirmed.
- [x] **Booking/checkout flow:** full e-commerce path is written — Get Started quiz → Recommended Plan → Pre-checkout → **Checkout (Order review → Personal details → Payment → Thank You)**, incl. Payment Failed/Pending/Cancelled states. *(NB: this exceeds the prototype's "no real backend" rule — payment is copy-complete but backend integration is out of scope for the Next.js prototype; treat checkout as UI-only for now.)*
- [x] **Business segment:** dropped (see §1).

---

## 5. Tech stack

- **Next.js 16.2.7** (App Router, Turbopack) · **React 19.2** · **TypeScript 5**
- **Tailwind CSS v4** (`@tailwindcss/postcss`) — utility-first. No inline styles, no CSS modules. Theme tokens via `@theme inline` in `globals.css`.
- **GSAP 3.15 + @gsap/react** (`useGSAP`) — all plugins (ScrollTrigger, SplitText, CustomEase) used free.
- **Lenis 1.3** smooth scroll, driven from GSAP's single ticker (no competing rAF; disabled under reduced-motion).
- **react-icons 5.6** — Lucide set (`Lu*`) for real icons (arrows, carets, dot separators). Never used for `•` punctuation.
- **Playwright** — headless verification only.
- **Fonts:** `next/font/local` (Gotham) + `next/font/google` (Inter).

---

## 6. Brand messaging master

> The verbal foundation. Every line of copy is checked against this. Visual/motion can be cinematic and futuristic; **the voice stays clear, serious, and restrained.**

### 6.1 Brand core
- **Name:** Bridgeway. **Category:** premium online English academy.
- **Core idea:** *Bridgeway is the serious way to learn English online.*
- **Exists for:** people tired of random lessons, weak apps, generic courses, and unclear progress.
- **What it offers:** a structured, high-standard online experience — real teachers, small groups, clear CEFR progression, and a guided path from level test to enrollment.

### 6.2 Brand promise
- **Primary:** Serious online English learning with real structure, real teachers, and clear progress.
- **Expanded:** Bridgeway helps learners move forward with confidence through live classes, small groups, qualified teachers, CEFR-based progression, and an experience that feels clear from the first step.

### 6.3 Positioning statement
Bridgeway is a premium online English academy for learners and families who want a more serious, structured, reliable way to learn English. Unlike generic online courses, scattered private lessons, or app-only solutions, Bridgeway combines live teaching, small groups, qualified teachers, clear CEFR progression, and one connected learning system.

### 6.4 What Bridgeway is NOT
cheap-looking · mass-market · childish · chaotic · app-only · hype-based · empty premium · cold and corporate · aggressive in a low-trust way.

### 6.5 Personality
**Primary:** clear · serious · elegant · useful · confident.
**Secondary:** structured · calm · demanding · modern · premium without showing off.

### 6.6 Tone of voice
- **Core tone:** direct · controlled · high-standard · professional · reassuring.
- **What the tone should do:** create trust fast · signal quality without shouting · filter out low-intent users naturally · make the next step feel obvious · sound premium through clarity, not adjectives.
- **Avoid:** exaggerated claims · fake authority · "best in the world" wording · loud luxury language · generic education clichés · childish school language · vague transformation promises.

### 6.7 Messaging pillars
1. **Serious structure** — learning works better when the path is clear; Bridgeway gives the right level, the right format, a structured way forward. *Support:* clear levels · guided enrollment · CEFR progression · no guesswork.
2. **Real teaching** — apps support learning, they don't replace qualified teachers; built around live classes, real interaction, teachers inside a real system. *Support:* live online classes · qualified teachers · small groups · real speaking practice · guided feedback.
3. **Visible progress** — people stay stuck when learning feels random; Bridgeway makes progress easier to follow and trust. *Support:* track your progress · clear next steps · better speaking confidence · more continuity.
4. **Premium online experience** — clean, connected, well-run from the start; learning, materials, structure, continuity in one system. *Support:* all in one place · platform-based learning support · structured online experience · designed for serious learners · clear from start to finish.

### 6.8 Core conversion messages (keep reinforcing)
Serious, not generic · structured, not random · guided, not confusing · live, not app-only · premium because it's clear/well-built/well-taught · for learners who want real progress, not passive consumption · the next step is simple: **start, test, or get guided.**

### 6.9 Claims governance (guardrail — applies to ALL copy)
- **Safe to use:** live online classes · qualified teachers · small groups · CEFR-based progression · **free level test** · guided recommendation · platform-based learning support · **14-day refund policy** · structured online learning experience.
- **Use carefully:** premium · real progress · clear progress · better speaking confidence · serious English learning.
- **Never use:** "best academy in Moldova" · guaranteed fluency · guaranteed results in X weeks · guaranteed exam success · official partnerships (unless legally confirmed) · any ranking claim.

### 6.10 Signature phrases (approved territory)
- The serious way to learn English online
- Serious English. Clear progress.
- Learn with structure
- Real teachers. Real classes. Real progress.
- A clearer path to better English
- Built for learners who want more than an app
- Find the right course. Start with confidence.
- English learning with more clarity, structure, and direction
- Small groups. Live classes. Clear levels.
- Start in the right place

### 6.11 Home page verbal sequence
Serious premium academy → for people who want real structure → how it works → who it's for → why it's different → what makes the experience feel premium → the easy next step.

### 6.12 Standing voice/visual rules (carried over)
- **Education, not fintech.** Real verbatim copy, **never lorem.**
- **Dark-anchored rhythm:** dark starfield hero + dark emphasis bands + dark final CTA, with light/tint content between.

---

## 7. Design system

### Colors (CSS variables — single source of truth)

| Token | Hex | Use |
|---|---|---|
| `--color-primary` | `#2563EB` | royal blue — CTAs, accents, the one highlighted headline word |
| `--color-navy` | `#0A0F4C` | deep navy — dark sections, footer, headings on light |
| `--color-navy-deep` | `#00053E` | darkest navy — gradient depth |
| `--color-blue-soft` | `#D9E4FC` | light blue tint — section bg, cards |
| `--color-blue-muted` | `#C5C8EC` | periwinkle — borders, subtle fills |
| `--color-bg` | `#FFFFFF` | page background |
| `--color-bg-alt` | `#F5F5F5` | alt background |
| `--color-text` | `#0A0F4C` | body text (navy) |
| `--color-text-muted` | `#5A5F8A` | muted slate body text |
| `--color-lime` | `#C8DC6A` | chartreuse — occasional CTA pill fill |

**Dark sections:** navy radial glow `radial-gradient(120% 80% at 50% -10%, #1e3a8a, transparent)` over a `#0A0F4C → #00053E` vertical gradient, plus a faint blueprint dot-grid (60px cells, periwinkle ~4.5% alpha, radial-masked).

### Typography

- **Headings:** real Gotham (local woff2), weights 300/400/500/700/900. Display headlines use Bold/Black, tight tracking (`letter-spacing: -0.02em`). Default h1–h3 weight 500.
- **Body:** Inter (Google), weights 400/500.
- Exposed as `var(--font-gotham)` and `var(--font-inter)`.
- **Signature "two-tone Gotham":** heavy, tight, one key word/phrase in royal blue `#2563EB`, the rest navy `#0A0F4C` on light (or white → muted periwinkle on dark). Often spans 2–3 lines; a variant indents the second line (royal-blue line pushed right). Oversized pull-quotes use big `"` quote glyphs on a soft radial glow.

### Border radius

- `--radius-sm: 12px`
- `--radius-card: 24px` (default cards)
- `--radius-section: clamp(28px, 4vw, 48px)` (section corners; pages sit in a `.page-stack` with ~10–16px gap/padding so rounded corners show against white)
- Feature tiles: `clamp(24px, 2.8vw, 40px)`. Pills/buttons fully round (`9999px`).
- Full-bleed hero/footer break out of page padding with negative margins; round only bottom (hero) or top (footer) two corners.

### Buttons (signature CTA)

Pill (`border-radius: 9999px`, height 50px, padding `0 28px`, Inter 15px/500) with a **circular "filler" reveal hover**: a large circle slides up to fill the button while the label slides out and a new label slides in (`textHoverIn`/`fillerHoverIn` keyframes, 0.3s). Hover classes toggled globally by a `ButtonHoverInit` listener.

- **Primary:** royal-blue fill, white text, blue glow (`0 14px 30px -12px rgba(37,99,235,0.5)`); hover → white circle fills, text turns navy.
- **Ghost (`.b`):** white fill, navy text, periwinkle border; hover fills royal blue.
- **Ghost on dark (`.button--dark`):** translucent periwinkle fill, light text; fills blue-soft on hover.

### Surfaces, shadows, cards

- **Card variants:** white-with-soft-shadow · solid royal-blue · solid navy · frosted glass on dark (low-alpha periwinkle fill + backdrop-blur + thin border).
- **Shadows:** `--shadow-soft: 0 24px 60px -20px rgba(37,99,235,0.16)` · `--shadow-card: 0 18px 50px -24px rgba(10,15,76,0.28)`.
- **Borders:** `--border-soft: 1px solid var(--color-blue-muted)`.
- Icons in circular gradient badges (royal-blue→lighter on dark; soft-blue tint on light) or flat navy/blue line-icons on light cards.
- Recurring **dotted blueprint rectangles** + thin SVG connector lines as a technical/measurement motif.

### House visual-language patterns

1. **Floating-device + labeled-chip blueprint** — floating device mockup, labeled connector chips on dotted frames; light→royal gradient bg.
2. **Editorial headline + carousel** — huge two-tone headline top-left, copy+CTAs bottom-right; dark numbered feature cards ("02") with isometric illustration + dot pagination.
3. **Bento grid** — mixed white / solid-royal / solid-navy cells, each with a line-icon, plus one photo/3D cell with overlaid two-tone text; asymmetric.
4. **Numbered step rows** — circular 01–04 tokens in light-gray discs, title + body, arrow nav.
5. **Connected-node diagram (dark)** — central glowing gradient hub with curved SVG connectors fanning to 3 frosted-glass cards.

---

## 8. Motion system

- **Constants (`lib/motion.ts`):** durations 0.8–1.4s, staggers 0.06–0.12s, distances 20–40px. Eases: signature **"lux" CustomEase = `0.16, 1, 0.3, 1`** (calm weighted ease-out, no overshoot), plus `power3.out`, `expo.out`, `power2.inOut`.
- **Rules:** transforms + autoAlpha only · one idea per section · nothing bounces/spins · 60fps.
- `useGSAP(() => {...}, { scope: ref })` for SSR-safe auto-cleanup. `gsap.matchMedia()` gates by viewport and skips under `prefers-reduced-motion: reduce`.
- **Hero entrance:** `heroReveal()` uses SplitText autoSplit line masks that re-measure after Gotham loads (prevents glyph clipping).
- **Content sections:** `useScrollReveal()` — one ScrollTrigger per section, `[data-reveal]` children fade+rise on enter, `once: true`.
- **Scroll-driven set-pieces (the "futuristic" carriers):** pinned cinematic switchers (panel crossfades `blur(16px)→0`, camera-dolly scale on a `.camera-rig`, a wave circle scaling from a nav dot to blanket the viewport via `getBoundingClientRect` corner math, then a dark-wash background morph); split-screen pinned timelines (pinned left column + scrubbed SVG `strokeDashoffset` progress vector + per-card activation); horizontal expandable accordions (animated `flex-grow`). All use `force3D: true`.
- **Signature header animation:** `HedCursorEntry` reveals headline characters in sequence, then a large navy→blue gradient cursor blinks at the end.
- **Smooth scroll:** Lenis (lerp 0.1, duration 1.2) synced to GSAP's ticker.
- **Edge effects:** `GradualBlur` overlay (stacked `backdrop-filter` layers + gradient masks) fades content at viewport edges.

### Non-negotiable: reveal safety
Content is **visible by default** — entrance animations never leave content permanently hidden (resting state = final state). No pre-hiding with CSS. `gsap.from()` hides at the JS level (`immediateRender`) and animates in; if JS never runs / a tween throws / reduced-motion is on, content stays fully visible. Components that *must* run JS to be readable (cinematic stacks, accordions) use a **mount-gate**: render a plain readable stack until the client confirms JS, then swap in the interactive version.
*(Known past bug: `gsap.from(autoAlpha:0)` cards stayed hidden because rAF/ScrollTrigger didn't render frames — fix was keeping the resting state genuinely visible.)*

---

## 9. Layout & structure

- **`Section`** (tone: light/tint/dark; owns bg + vertical rhythm) + **`Container`/`PageRail`** (centered, max-width ~1180–1280px, fluid padding `clamp(20px,4vw,48px)`).
- **`.page-stack`** wraps pages: flex column, `clamp(10–16px)` gap + padding, `overflow-x: clip`; `--join-dark` variant pulls the last child (footer) up to butt against a dark section.
- Crisp, compact max-widths (cards ~680–740px, headers ~420–720px) — no squashing responsive grids.
- **Responsive:** mobile → desktop, breakpoints like `min-[900px]:`, `max-[899px]:`.

---

## 10. Sitemap (from the copy deck)

Full copy exists for **~50 pages** (see `bridgeway-page-copy.md`). Structure:

**Global**
- Navbar · Footer

**Home & courses**
- Landing page (Home) — sections: Hero → Problem/Decision → Segment routing → How it works → Why Bridgeway → Platform → Speaking Club → Low-friction entry → Final CTA
- Online English Courses (courses hub)

**Kids** — Hub · Cities (English Across Moldova) · English Course · Private Lessons · Speaking Club
**Teens** — Hub · Cities · Levels & Groups · Intensive Course · Individual Classes (1:1) · Speaking Club
**Adults** — Hub · Cities · Levels & Groups · Individual (1:1) · Intensive Course · Speaking Club

**Conversion & funnel**
- Why Bridgeway · CEFR Levels (reference)
- Level Test → Questions → Results
- Get Started quiz: Segment → Goal → Level → Mini Test → Schedule Preference → Recommended Plan
- Contact (+ Thank You) · Checkout: Order Review → Personal Details → Payment → Thank You (+ Payment Failed / Pending / Cancelled)

**Resources**
- Blog (index) · Blog Post (template) · Lead Magnet Landing (+ Thank You) · Newsletter capture

**Legal & system**
- Privacy Policy · Terms & Conditions · Cookie Policy · Refund Policy (14-day)
- Errors: 404 · 500 · Maintenance · Invalid/Expired link

**City landing pages target:** Chișinău, Cahul, Bender, Bălți, Tiraspol, Comrat (per segment).

### Already built in Next.js
| Route | Status |
|---|---|
| `/` | redirect → `/adults/speaking-club` (home not built yet) |
| `/adults/speaking-club` | built (dark hero + sections) |
| `/adults/levels-groups` | built (dark hero → cinematic placement → split-timeline → group-learning → footer) |

Everything else above = copy-ready, **not yet built.**

---

## 11. Copy library

> **Verbatim copy lives in `bridgeway-page-copy.md`** (extracted from the 320-page deck, lightly normalized, navigable via its page index). Wording is unchanged — **we improve pages on demand.** Never lorem.

### Key facts pulled from the copy (single reference)

**Course formats & pricing (MDL)**

| Product | Format | Price |
|---|---|---|
| Kids English Course | 8 wks · 3×/wk · 60 min · groups 5–8 | **2990** |
| Teens English Course | 8 wks · 3×/wk · 90 min · groups 5–8 | **4190** |
| Adults English Course | 8 wks · 3×/wk · 90 min · groups 5–8 | **4190** |
| Teens Intensive | faster rhythm | **4490** |
| Adults Intensive | 5 wks · 5 live classes/wk | **4490** |
| Kids Speaking Club | monthly | **790 / mo** |
| Speaking Clubs (Teens/Adults) | monthly speaking layer | *(monthly; confirm price)* |
| Private / 1:1 (Kids/Teens/Adults) | individual | *(pricing block exists; confirm numbers)* |

*Safety:* **14-day refund policy** across products.

**Standard CTAs:** Primary **"Enroll Now"** · Secondary **"Take Free Level Test"** / **"Test Your Level"** · Support **"Get Started"** / **"Not sure? Get Started"** · Segment **"Explore Kids/Teens/Adults"**.

**Funnel:** Free Level Test → Results → Get Started quiz → Recommended Plan → Checkout. Lead magnet + newsletter as soft-conversion paths. Positioning leans on **"proof without testimonials"** (no testimonials yet).

### Cleanup flags for the eventual build (copy is verbatim, so left as-is)
- **Internal editorial notes are still inside the deck** (Spanish): Navbar/Footer marked *"ya está hecho"*; a **duplicate Refund Policy + Contact at the very end marked "BORRAR"** (= delete). Strip these before shipping.
- **Section-label typos** (internal labels, not body copy): `QUIESTIONS`, `SHEDULE`, `DOWLAND`, `MAIN CTA ÁREA`.
- Checkout/payment copy implies a backend that's **out of scope for the prototype** (see §4) — build as UI-only.

---

## 12. Working agreement

- This doc is the **living context**; we refine everything over time.
- Verbatim copy is in `bridgeway-page-copy.md` and is **improved on demand**, page by page.
- I won't build site code until asked — context first.
- Every change is judged against: **premium + futuristic feel**, the **§6 voice + claims guardrails**, and **conversion**.
