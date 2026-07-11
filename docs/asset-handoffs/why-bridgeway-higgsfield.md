# Why Bridgeway — Higgsfield asset handoff

Page: `/why-bridgeway` (spec: `docs/superpowers/specs/2026-07-08-why-bridgeway-page-design.md`).
Every prompt below MUST be prefixed with the style lock, verbatim:

> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) and steel-blue
> palette, controlled volumetric light with a hard key and soft fill, fine 35mm film
> grain, shallow depth of field, editorial and premium, restrained. NO neon, NO radial
> glow, NO bloom, NO lens flare, NO plasticky gloss.

Integration for rendered slots: drop the file into `public/why-bridgeway/`, then set
`src` (and a real `alt`) on the `MediaSlot` whose `label` matches the row below. Video
slots additionally need a small `MediaSlot` extension (`videoSrc` + poster + lazy-load
+ `prefers-reduced-motion` poster fallback), out of scope until footage exists.
GLB/mesh deliverables are NOT integrable (CLAUDE.md: no real-time 3D).

| Slot ID | Placement | MediaSlot `label` in code | Treatment | Tool | Prompt (append after style lock) |
|---|---|---|---|---|---|
| `hero-loop` | future `wb-hero.tsx` background candidate, not rendered now | n/a | ~6s seamless video loop, 21/9 | `generate_video` | slow push-in through an abstract architecture of connected steel-blue conduits and nodes forming one continuous path in a dark volumetric space, particles of light travelling along the line, calm and deliberate camera move, loopable. |
| `path-turntable` | optional replacement for the `wb-path.tsx` SVG, not rendered now | n/a | turntable video (rendered, NOT a GLB) | `generate_video` | a single elegant continuous ribbon-path with 5 illuminated waypoint nodes, brushed-metal and matte-glass materials, floating in dark space, engineered and precise, turntable rotation. |
| `pillar-right-fit` | `wb-pillars.tsx`, desktop 4/5 / mobile 16/10 | Pillar: a learner stepping onto the correct track | still (micro-loop later) | `generate_image` | a single figure stepping onto the correct illuminated track among several, precise, cinematic. |
| `pillar-one-system` | `wb-pillars.tsx`, wide cell | Pillar: separate elements locking into one mechanism | still (micro-loop later) | `generate_image` | separate elements locking together into one connected mechanism, matte metal, tactile. |
| `pillar-between-lessons` | `wb-pillars.tsx`, wide cell | Pillar: a continuous thread connecting two points | still (micro-loop later) | `generate_image` | a calm continuous thread connecting two points across dark space, uninterrupted. |
| `pillar-clear-progress` | `wb-pillars.tsx`, desktop 4/5 / mobile 16/10 | Pillar: ascending waypoints lighting in sequence | still (micro-loop later) | `generate_image` | ascending waypoints along a path, each lighting in sequence, measured and clean. |
| `vs-generic-morph` | `wb-vs-generic.tsx`, 21/9 | Scattered fragments assembling into one connected line | single-shot video | `generate_video` | scattered disconnected fragments drifting chaotically, then assembling into one clean connected line, transformation from disorder to order, cinematic, single continuous shot. |
| `proof-blueprint` | `wb-proof.tsx`, 4/5 | Blueprint-like framework drafted on dark paper | still | `generate_image` | a precise blueprint-like framework, drafted lines on dark paper, engineered, matte. |
| `final-loop` | future `wb-final-cta.tsx` background candidate, not rendered now | n/a | video loop | `generate_video` | the connected path extending forward into depth, one light travelling along it toward the horizon, hopeful but restrained, slow forward camera, loopable. |
