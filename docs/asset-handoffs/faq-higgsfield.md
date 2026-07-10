# FAQ — Higgsfield asset handoff

Page: `/faq` (spec: `docs/superpowers/specs/2026-07-09-faq-index-design.md`).
Every prompt below MUST be prefixed with the style lock, verbatim:

> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) + steel-blue, controlled hard-key
> lighting with soft fill, fine 35mm grain, shallow depth of field, engineered and editorial, restrained.
> NO neon, NO glow, NO bloom, NO lens flare, NO gloss.

Integration: drop the file into `public/media/`, then reference it in `components/sections/fq-hero-media.tsx` (SRC / POSTER constants). The component handles lazy-load (HEAD probe), poster fallback on reduced-motion, and opacity/scrim for readability.

| Asset ID | Placement | Treatment | Tool | Prompt (append after style lock) |
|---|---|---|---|---|
| `faq-hero-loop` | `fq-hero-media.tsx` background, 0.28 opacity behind headline + search under gradient scrim | ~6s seamless video loop, 16:9 or wider, must preserve AA on headline/search | `generate_video` | a slow lateral drift across a precise mechanical index / card-catalog of thin illuminated filing cards and hairline rails in dark space, orderly and calm, subtle depth, loopable. |
| `faq-hero-poster` | First frame of `faq-hero-loop`, fallback on `prefers-reduced-motion: reduce` | Still image, 16:9 or wider, extract from video loop with ffmpeg | (extracted from video) | Extract first frame of `faq-hero-loop.mp4`: `ffmpeg -i public/media/faq-hero-loop.mp4 -vframes 1 public/media/faq-hero-poster.jpg` |
| `faq-transition-still` (optional) | Optional placement between the horizontal track (category index) and Q&A section | Still image, full-width matte card | `generate_image` | a single clean hairline diagram of connected index nodes on dark paper, drafted, matte. |

**Do NOT use Higgsfield for:** category icons (use line icons — Lucide), the course matrix, or anything behind answers.

**Deliverable files:**
- `public/media/faq-hero-loop.mp4` — the hero ambient loop (~6s, seamless)
- `public/media/faq-hero-poster.jpg` — first frame (for poster attribute + reduced-motion fallback)
