# FAQ — Higgsfield asset handoff

> **Status (2026-07-10):** FAQ-1 (`faq-hero-loop` + `faq-hero-poster`) is **superseded by the
> house starfield hero** (`HeroDark`) per the house-alignment restyle
> (`docs/superpowers/specs/2026-07-10-faq-house-alignment.md`). `fq-hero-media.tsx` has been
> deleted; do not generate or integrate these assets. Prompts are kept below for reference only.
> FAQ-2 (`faq-transition-still`) remains optional and unused.

Page: `/faq` (spec: `docs/superpowers/specs/2026-07-09-faq-index-design.md`).
Every prompt below MUST be prefixed with the style lock, verbatim:

> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) + steel-blue, controlled hard-key
> lighting with soft fill, fine 35mm grain, shallow depth of field, engineered and editorial, restrained.
> NO neon, NO glow, NO bloom, NO lens flare, NO gloss.

Integration (historical, FAQ-1 only): the loop was to be dropped into `public/media/` and referenced in `components/sections/fq-hero-media.tsx` (SRC / POSTER constants) — that component has since been deleted; the hero now uses the shared `HeroDark` starfield.

| Asset ID | Placement | Treatment | Tool | Prompt (append after style lock) |
|---|---|---|---|---|
| `faq-hero-loop` **(FAQ-1, superseded by the house starfield hero)** | was: `fq-hero-media.tsx` background, 0.28 opacity behind headline + search under gradient scrim | ~6s seamless video loop, 16:9 or wider, must preserve AA on headline/search | `generate_video` | a slow lateral drift across a precise mechanical index / card-catalog of thin illuminated filing cards and hairline rails in dark space, orderly and calm, subtle depth, loopable. |
| `faq-hero-poster` **(FAQ-1, superseded by the house starfield hero)** | was: first frame of `faq-hero-loop`, fallback on `prefers-reduced-motion: reduce` | Still image, 16:9 or wider, extract from video loop with ffmpeg | (extracted from video) | Extract first frame of `faq-hero-loop.mp4`: `ffmpeg -i public/media/faq-hero-loop.mp4 -vframes 1 public/media/faq-hero-poster.jpg` |
| `faq-transition-still` (FAQ-2, optional — still unused) | Optional placement between the horizontal track (category index) and Q&A section | Still image, full-width matte card | `generate_image` | a single clean hairline diagram of connected index nodes on dark paper, drafted, matte. |

**Do NOT use Higgsfield for:** category icons (use line icons — Lucide), the course matrix, or anything behind answers.

**Deliverable files (superseded — none needed for the hero anymore):**
- ~~`public/media/faq-hero-loop.mp4` — the hero ambient loop (~6s, seamless)~~
- ~~`public/media/faq-hero-poster.jpg` — first frame (for poster attribute + reduced-motion fallback)~~
