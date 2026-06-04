# Bridgeway visual language (HOUSE STYLE — canonical)

Source: 4 reference renders the user produced (2026-06-05). These define the
canonical Bridgeway look for ALL pages, not just inspiration. Mirror them.

## Headlines
- **Two-tone Gotham**, heavy weight, tight tracking. One key word/phrase in
  **royal blue (#2563EB)**, the rest **navy (#0A0F4C)** on light, or
  **white→muted-periwinkle** on dark. Large, often spanning 2–3 lines.
- Variant: **staggered/indented** second line (navy block, then royal-blue line
  pushed right) — "Bridgeway is built as a learning system first, / →Not just a course."
- Big **pull-quotes** with oversized quotation glyphs (") on a soft radial glow.

## Section patterns observed
1. **Platform / floating-device** — a floating laptop (or device) mockup with
   **labeled connector chips** ("COURSE ACCESS", "FOLLOW-THROUGH", etc.) sitting
   on **dotted-blueprint frames**; light→royal-blue gradient bg. Followed by a
   centered pull-quote on soft glow.
2. **Editorial headline + carousel** — huge two-tone headline top-left, copy+CTAs
   offset bottom-right; below, a **dark numbered feature card** ("02") with an
   **isometric/3D illustration** and **dot pagination** (a carousel of dark cards).
3. **Bento grid** — mixed cells: white cards, **solid royal-blue cards**, **solid
   navy cards**, each with a **line-icon** (Lucide-style), plus one **photographic
   / 3D image cell** with overlaid two-tone text. Asymmetric sizes.
4. **Numbered step row ("System Flow")** — circular **01–04** tokens in light
   gray discs, title + small body under each, left/right **arrow nav** controls.
5. **Connected-node diagram (dark)** — a central **glowing hub icon** (gradient
   circle) with **curved connector lines** fanning down to 3 **frosted-glass
   cards**, each topped by a **circular gradient icon** (lightbulb / rocket /
   activity). Closing big muted pull-quote under it.

## Surfaces & color
- Cards: white w/ soft shadow · **solid royal-blue** · **solid navy** · **frosted
  glass on dark** (low-alpha periwinkle fill + blur + thin border).
- Dark sections: navy radial glow from center/top, subtle noise/grain, blueprint
  dotted frames and thin connector lines.
- Icons: **line-icons in circular gradient badges** (royal-blue→lighter) on dark;
  flat navy/blue line-icons on light cards.
- Dotted blueprint rectangles used as framing/measurement motif (technical feel).

## Motion implication (WP-transferable)
- Carousels: dot pagination + arrow nav (real interaction, GSAP/CSS).
- Node diagrams: connector lines can draw-in (SVG stroke) + hub pulse glow.
- Keep transforms + autoAlpha; reveals on scroll. One idea per section.

## Assets needed (use placeholders until provided)
- Isometric/3D illustrations (staircase, etc.) → placeholder.tsx blocks for now.
- Photographic cells (hands, etc.) → placeholder blocks.
- Device mockups (laptop calendar UI) → placeholder for now.
These are the parts to FLAG for WordPress (real images/3D = asset handoff, not code).
