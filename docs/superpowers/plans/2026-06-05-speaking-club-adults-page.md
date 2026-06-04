# Speaking Club (Adults) Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Adults — Speaking Club page as a real, navigable, responsive route at `/adults/speaking-club`, using a set of reusable house-style pattern components.

**Architecture:** A server-component page composes 8 section components (`components/sections/sc-*.tsx`) in a dark-anchored light/dark rhythm. Sections are built from reusable house-style patterns (`components/patterns/*`) — two-tone headlines, bento grid, numbered step row, connected-node diagram, pull-quote — plus a responsive `Section`/`Container` shell (`components/ui/section.tsx`). Motion is GSAP scroll-reveal (`useScrollReveal` in `lib/motion.ts`). Existing `HeroDark`, `SiteHeader`, `Starfield`, `Button`, `Eyebrow`, `Placeholder` are reused. Copy is verbatim from the brand master.

**Tech Stack:** Next.js 16 (App Router, TS), React 19, GSAP + @gsap/react + ScrollTrigger, react-icons (Lucide), inline-style React idiom.

**Testing note:** This is a visual marketing page with no business logic, so there is nothing meaningful to unit-test. Per-task verification is: `npm run build` succeeds (typecheck + compile) AND the dev server renders the section with no console errors AND a visual check at desktop (~1280px) and mobile (~390px). Each completed task ends with a commit. The reusable convention: **content is visible by default** — scroll-reveal only hides just-in-time once GSAP confirms running, so a failed timeline never leaves a blank section.

---

## File structure

```
app/
  layout.tsx                   MODIFY — metadata title/description (real site, not "Draft gallery")
  page.tsx                     MODIFY — replace gallery with redirect to /adults/speaking-club
  adults/speaking-club/
    page.tsx                   CREATE — server component, composes the 8 sections
components/
  ui/
    section.tsx                CREATE — Section (tone bg + vertical rhythm) + Container
  patterns/
    hed-two-tone.tsx           CREATE — two-tone Gotham headline (light/dark, stagger opt)
    icon-badge.tsx             CREATE — circular gradient icon badge (shared by patterns)
    bento.tsx                  CREATE — BentoGrid + BentoCard (white/blue/navy/frosted/image)
    step-row.tsx               CREATE — numbered 01–0N step row (light/dark)
    node-diagram.tsx           CREATE — central glowing hub + SVG connectors → cards
    pull-quote.tsx             CREATE — oversized-quote pull-quote on radial glow
  sections/
    sc-hero.tsx                CREATE — S1 hero (variant A on HeroDark)
    sc-why.tsx                 CREATE — S2 why speaking practice matters
    sc-different.tsx           CREATE — S3 what makes it different (bento)
    sc-who.tsx                 CREATE — S4 who it is for
    sc-how.tsx                 CREATE — S5 how it works (dark, step row)
    sc-guided.tsx              CREATE — S6 guided conversation experience (node cluster)
    sc-faq.tsx                 CREATE — S7 FAQ (<details> accordion)
    sc-final-cta.tsx           CREATE — S8 final CTA (dark)
lib/
  motion.ts                    MODIFY — add useScrollReveal() hook
app/globals.css                MODIFY — add a few responsive/media-query helper classes
CLAUDE.md                      MODIFY — document real-site orientation + new dirs/conventions
```

Build order: shell + motion hook → patterns → sections → page wiring → cleanup/docs. Each section depends only on patterns + shell already built.

---

## Task 1: Responsive Section + Container shell

**Files:**
- Create: `components/ui/section.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { CSSProperties, ReactNode } from "react";

/**
 * Real-site section wrapper. Owns background tone + vertical rhythm.
 *   light → white · tint → soft blue wash · dark → navy gradient
 * Pair with <Container> for the centered, responsive content column.
 */
export function Section({
  tone = "light",
  id,
  children,
  style,
}: {
  tone?: "light" | "tint" | "dark";
  id?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const bg: Record<string, string> = {
    light: "var(--color-bg)",
    tint: "linear-gradient(180deg, #f3f6ff 0%, #e9eefc 100%)",
    dark: "linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)",
  };
  return (
    <section
      id={id}
      style={{
        position: "relative",
        overflow: "hidden",
        background: bg[tone],
        color: tone === "dark" ? "#eaeefc" : "var(--color-text)",
        padding: "clamp(72px, 10vw, 130px) 0",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

/** Centered, max-width, fluid-padding content column. */
export function Container({
  children,
  max = 1180,
  style,
}: {
  children: ReactNode;
  max?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: max,
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 80px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: compiles with no TS errors (unused-export warnings are fine).

- [ ] **Step 3: Commit**

```bash
git add components/ui/section.tsx
git commit -m "Add responsive Section + Container shell"
```

---

## Task 2: useScrollReveal motion hook

**Files:**
- Modify: `lib/motion.ts` (add hook + export; file currently ends after `heroReveal` and the re-export line)

- [ ] **Step 1: Add the hook above the final `export { ... }` line in `lib/motion.ts`**

```tsx
import { useRef } from "react";

/**
 * Scroll-reveal for content sections. Returns a ref to attach to the section
 * root; on enter, [data-reveal] children fade + rise (staggered). Content is
 * visible by default — reveals only hide just-in-time, and reduced-motion or a
 * missing GSAP shows everything immediately. One ScrollTrigger per section.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-reveal]"),
      );
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: compiles, no TS errors. (`registerGsap()` already registers ScrollTrigger; the hook relies on it being called — it is, via HeroDark on the page. Add `registerGsap()` defensively at top of any section that uses the hook without HeroDark — see Task 9+ which call it.)

- [ ] **Step 3: Commit**

```bash
git add lib/motion.ts
git commit -m "Add useScrollReveal scroll-reveal hook"
```

---

## Task 3: IconBadge pattern

**Files:**
- Create: `components/patterns/icon-badge.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { ComponentType } from "react";

/**
 * Circular gradient icon badge (house style). Royal-blue gradient on dark,
 * soft blue tint on light. Used by bento cards, node diagram, iconed lists.
 */
export function IconBadge({
  icon: Icon,
  size = 44,
  tone = "blue",
}: {
  icon: ComponentType<{ size?: number; color?: string }>;
  size?: number;
  tone?: "blue" | "soft" | "navy";
}) {
  const bg: Record<string, string> = {
    blue: "linear-gradient(150deg, #3b6dff 0%, #1d3fd6 100%)",
    soft: "linear-gradient(150deg, #e3ecff 0%, #cdd9fb 100%)",
    navy: "linear-gradient(150deg, #16205f 0%, #0a0f4c 100%)",
  };
  const fg = tone === "soft" ? "#1d3fd6" : "#ffffff";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: 999,
        background: bg[tone],
        boxShadow:
          tone === "soft"
            ? "0 6px 16px -8px rgba(37,99,235,0.35)"
            : "0 8px 20px -8px rgba(29,63,214,0.6)",
        flexShrink: 0,
      }}
    >
      <Icon size={Math.round(size * 0.46)} color={fg} />
    </span>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/icon-badge.tsx
git commit -m "Add IconBadge pattern"
```

---

## Task 4: HedTwoTone pattern

**Files:**
- Create: `components/patterns/hed-two-tone.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { CSSProperties, ReactNode } from "react";

/**
 * Two-tone Gotham headline (house style). `lead` renders in the base tone,
 * `accent` in royal blue (light mode) or light periwinkle (dark mode).
 * Optional `indent` pushes the accent line right for the staggered look.
 */
export function HedTwoTone({
  lead,
  accent,
  dark = false,
  indent = false,
  size = "clamp(30px, 5vw, 56px)",
  as: As = "h2",
  align = "left",
  style,
}: {
  lead: ReactNode;
  accent: ReactNode;
  dark?: boolean;
  indent?: boolean;
  size?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  style?: CSSProperties;
}) {
  const base = dark ? "#f3f6ff" : "var(--color-navy)";
  const acc = dark ? "#8ea6ff" : "var(--color-primary)";
  return (
    <As
      style={{
        fontFamily: "var(--font-gotham), sans-serif",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        color: base,
        margin: 0,
        textAlign: align,
        ...style,
      }}
    >
      {lead}{" "}
      <span
        style={{
          color: acc,
          display: indent ? "block" : "inline",
          marginLeft: indent ? "clamp(20px, 8vw, 120px)" : 0,
        }}
      >
        {accent}
      </span>
    </As>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/hed-two-tone.tsx
git commit -m "Add HedTwoTone headline pattern"
```

---

## Task 5: Bento grid pattern

**Files:**
- Create: `components/patterns/bento.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import type { ComponentType, ReactNode } from "react";
import { IconBadge } from "./icon-badge";

/**
 * Asymmetric bento grid (house style). Auto-fit responsive: cards flow into a
 * 3-col grid on desktop and collapse to 1 col on narrow screens. A card may
 * span 2 columns via `span`. Surfaces: white / blue / navy / frosted / image.
 */
export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 18,
      }}
    >
      {children}
    </div>
  );
}

export type BentoSurface = "white" | "blue" | "navy" | "frosted" | "image";

export function BentoCard({
  surface = "white",
  icon,
  title,
  body,
  span = 1,
  children,
}: {
  surface?: BentoSurface;
  icon?: ComponentType<{ size?: number; color?: string }>;
  title?: ReactNode;
  body?: ReactNode;
  span?: 1 | 2;
  children?: ReactNode;
}) {
  const palettes: Record<
    BentoSurface,
    { bg: string; fg: string; sub: string; border: string; badge: "blue" | "soft" | "navy" }
  > = {
    white: { bg: "#ffffff", fg: "var(--color-navy)", sub: "var(--color-text-muted)", border: "1px solid #e4e8fb", badge: "soft" },
    blue: { bg: "linear-gradient(150deg, #2f5cff 0%, #1d3fd6 100%)", fg: "#ffffff", sub: "rgba(255,255,255,0.85)", border: "1px solid transparent", badge: "navy" },
    navy: { bg: "linear-gradient(150deg, #141d57 0%, #0a0f4c 100%)", fg: "#ffffff", sub: "rgba(217,228,252,0.78)", border: "1px solid transparent", badge: "blue" },
    frosted: { bg: "rgba(217,228,252,0.06)", fg: "#f3f6ff", sub: "#aab2e0", border: "1px solid rgba(197,200,236,0.22)", badge: "blue" },
    image: { bg: "linear-gradient(150deg, #0a0f4c 0%, #00053e 100%)", fg: "#ffffff", sub: "rgba(217,228,252,0.8)", border: "1px solid transparent", badge: "blue" },
  };
  const p = palettes[surface];
  return (
    <div
      style={{
        gridColumn: span === 2 ? "span 2" : "auto",
        background: p.bg,
        color: p.fg,
        border: p.border,
        borderRadius: 22,
        padding: "26px 26px 28px",
        boxShadow:
          surface === "white" ? "0 18px 44px -28px rgba(10,15,76,0.22)" : "none",
        backdropFilter: surface === "frosted" ? "blur(8px)" : undefined,
        minHeight: 168,
        display: "flex",
        flexDirection: "column",
        justifyContent: children ? "flex-end" : "space-between",
      }}
    >
      {children ?? (
        <>
          {icon && <IconBadge icon={icon} tone={p.badge} />}
          <div style={{ marginTop: icon ? 22 : 0 }}>
            {title && (
              <div
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontWeight: 700,
                  fontSize: 19,
                  letterSpacing: "-0.01em",
                  marginBottom: 8,
                }}
              >
                {title}
              </div>
            )}
            {body && (
              <p style={{ fontSize: 14.5, lineHeight: 1.55, color: p.sub, margin: 0 }}>
                {body}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/bento.tsx
git commit -m "Add Bento grid pattern"
```

---

## Task 6: Numbered StepRow pattern

**Files:**
- Create: `components/patterns/step-row.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { ReactNode } from "react";

export type Step = { title: ReactNode; body: ReactNode };

/**
 * Numbered step row (house style "System Flow"). Circular 01–0N tokens with
 * title + body under each. Row on desktop (auto-fit), stacks on narrow screens.
 */
export function StepRow({ steps, dark = false }: { steps: Step[]; dark?: boolean }) {
  const tokenBg = dark ? "rgba(217,228,252,0.08)" : "#eef2fe";
  const tokenFg = dark ? "#9fb2ff" : "var(--color-primary)";
  const titleFg = dark ? "#f3f6ff" : "var(--color-navy)";
  const bodyFg = dark ? "#aab2e0" : "var(--color-text-muted)";
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 28,
      }}
    >
      {steps.map((s, i) => (
        <div data-reveal key={i}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 999,
              background: tokenBg,
              color: tokenFg,
              fontFamily: "var(--font-gotham), sans-serif",
              fontWeight: 700,
              fontSize: 19,
              marginBottom: 18,
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div
            style={{
              fontFamily: "var(--font-gotham), sans-serif",
              fontWeight: 700,
              fontSize: 18,
              color: titleFg,
              marginBottom: 8,
            }}
          >
            {s.title}
          </div>
          <p style={{ fontSize: 14.5, lineHeight: 1.55, color: bodyFg, margin: 0 }}>
            {s.body}
          </p>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/step-row.tsx
git commit -m "Add numbered StepRow pattern"
```

---

## Task 7: PullQuote pattern

**Files:**
- Create: `components/patterns/pull-quote.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { ReactNode } from "react";

/**
 * Oversized-quote pull-quote on a soft radial glow (house style). Two-tone
 * muted display text; centered. `dark` for navy bands.
 */
export function PullQuote({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  const text = dark ? "#aeb8e8" : "#3a4aa0";
  const mark = dark ? "rgba(142,166,255,0.35)" : "rgba(37,99,235,0.22)";
  const glow = dark
    ? "radial-gradient(60% 70% at 50% 40%, rgba(37,99,235,0.18) 0%, transparent 70%)"
    : "radial-gradient(60% 70% at 50% 40%, rgba(37,99,235,0.10) 0%, transparent 70%)";
  return (
    <figure
      style={{
        position: "relative",
        margin: 0,
        textAlign: "center",
        padding: "40px 0",
      }}
    >
      <div
        aria-hidden
        style={{ position: "absolute", inset: 0, background: glow, pointerEvents: "none" }}
      />
      <span
        aria-hidden
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 90,
          lineHeight: 0.5,
          color: mark,
          display: "block",
          height: 40,
        }}
      >
        &ldquo;
      </span>
      <blockquote
        style={{
          position: "relative",
          fontFamily: "var(--font-gotham), sans-serif",
          fontWeight: 700,
          fontSize: "clamp(22px, 3.4vw, 34px)",
          lineHeight: 1.25,
          letterSpacing: "-0.01em",
          color: text,
          maxWidth: 820,
          margin: "0 auto",
        }}
      >
        {children}
      </blockquote>
    </figure>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/pull-quote.tsx
git commit -m "Add PullQuote pattern"
```

---

## Task 8: NodeDiagram pattern

**Files:**
- Create: `components/patterns/node-diagram.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import type { ComponentType, ReactNode } from "react";
import { IconBadge } from "./icon-badge";

export type Node = {
  icon: ComponentType<{ size?: number; color?: string }>;
  title: ReactNode;
  body: ReactNode;
};

/**
 * Connected-node cluster (house style). A central glowing hub icon over N
 * frosted cards arranged in a responsive row; on wide screens a faint set of
 * connector lines is implied by the centered hub above the grid. Kept CSS-only
 * (no SVG measuring) so it is robust and WP-replicable. `dark` for navy bands.
 */
export function NodeDiagram({
  hub,
  nodes,
  dark = true,
}: {
  hub: ComponentType<{ size?: number; color?: string }>;
  nodes: Node[];
  dark?: boolean;
}) {
  const cardBg = dark ? "rgba(217,228,252,0.06)" : "#ffffff";
  const cardBorder = dark
    ? "1px solid rgba(197,200,236,0.22)"
    : "1px solid #e4e8fb";
  const titleFg = dark ? "#f3f6ff" : "var(--color-navy)";
  const bodyFg = dark ? "#aab2e0" : "var(--color-text-muted)";
  return (
    <div style={{ position: "relative" }}>
      {/* hub */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
        <span
          style={{
            position: "relative",
            display: "inline-flex",
            padding: 6,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(37,99,235,0) 70%)",
          }}
        >
          <IconBadge icon={hub} size={56} tone="blue" />
        </span>
      </div>
      {/* connector stems (decorative) */}
      <div
        aria-hidden
        style={{
          height: 28,
          margin: "0 auto",
          width: "70%",
          borderTop: dark
            ? "1px solid rgba(142,166,255,0.3)"
            : "1px solid rgba(37,99,235,0.25)",
          borderLeft: "inherit",
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 18,
          marginTop: 8,
        }}
      >
        {nodes.map((n, i) => (
          <div
            data-reveal
            key={i}
            style={{
              background: cardBg,
              border: cardBorder,
              borderRadius: 20,
              padding: "24px 22px 26px",
              backdropFilter: dark ? "blur(8px)" : undefined,
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <IconBadge icon={n.icon} tone="blue" />
            </div>
            <div
              style={{
                fontFamily: "var(--font-gotham), sans-serif",
                fontWeight: 700,
                fontSize: 17,
                color: titleFg,
                marginBottom: 8,
              }}
            >
              {n.title}
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: bodyFg, margin: 0 }}>
              {n.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/node-diagram.tsx
git commit -m "Add NodeDiagram pattern"
```

---

## Task 9: S1 — Hero section (`sc-hero.tsx`)

**Files:**
- Create: `components/sections/sc-hero.tsx`

This lifts hero variant A's composition (currently in `app/drafts/hero/a/page.tsx`) onto `HeroDark`, removing `DraftFrame`/`SPEC`, and making it responsive (fluid headline + wrapping stat row).

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useGSAP, heroReveal, M } from "@/lib/motion";

const STAT_STAGGER = 0.08;
const STATS = [
  { big: "4", small: "sessions / month" },
  { big: "By level", small: "grouped" },
  { big: "790 MDL", small: "/ month" },
];

export function ScHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stats = scope.current!.querySelectorAll("[data-stat]");
      heroReveal(scope.current!, {
        extra: (tl) =>
          tl.from(
            stats,
            { autoAlpha: 0, y: 16, duration: 0.7, stagger: STAT_STAGGER, ease: M.ease },
            "-=0.5",
          ),
      });
    },
    { scope },
  );

  return (
    <HeroDark minHeight={760}>
      <div
        ref={scope}
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 90px) clamp(20px, 5vw, 80px) clamp(72px, 9vw, 100px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div data-reveal style={{ marginBottom: 30 }}>
          <Eyebrow dark>Adults Speaking Club</Eyebrow>
        </div>

        <h1
          data-h1
          style={{
            fontFamily: "var(--font-gotham), sans-serif",
            fontWeight: 700,
            fontSize: "clamp(34px, 6vw, 62px)",
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            margin: 0,
            maxWidth: 1000,
            color: "#f3f6ff",
          }}
        >
          More speaking practice for adults{" "}
          <span style={{ color: "#7d8fd6" }}>who need English to stay active</span>
        </h1>

        <p
          data-reveal
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            lineHeight: 1.6,
            color: "#aab2e0",
            maxWidth: 700,
            margin: "28px 0 0",
          }}
        >
          A structured speaking format for adults who want more confidence, more
          live speaking time, and more regular use of English.
        </p>

        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            margin: "46px 0 0",
            background: "rgba(217,228,252,0.06)",
            border: "1px solid rgba(197,200,236,0.22)",
            borderRadius: 20,
            padding: 8,
            backdropFilter: "blur(8px)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              data-stat
              key={i}
              style={{
                padding: "18px clamp(20px, 4vw, 34px)",
                textAlign: "center",
                borderLeft: i === 0 ? "none" : "1px solid rgba(197,200,236,0.16)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.big}
              </div>
              <div style={{ fontSize: 13.5, color: "#8d96c8", marginTop: 4 }}>
                {s.small}
              </div>
            </div>
          ))}
        </div>

        <div
          data-reveal
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, margin: "44px 0 0" }}
        >
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        <p
          data-reveal
          style={{ fontSize: 13.5, letterSpacing: "0.05em", color: "#7d85b8", margin: "26px 0 0" }}
        >
          Speaking practice • level-based groups • monthly format
        </p>
      </div>
    </HeroDark>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-hero.tsx
git commit -m "Add S1 hero section (Speaking Club Adults)"
```

---

## Task 10: S2 — Why speaking practice matters (`sc-why.tsx`)

**Files:**
- Create: `components/sections/sc-why.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/patterns/icon-badge";
import { registerGsap, useScrollReveal } from "@/lib/motion";
import { LuMessageCircle, LuTimer, LuActivity, LuShieldCheck } from "react-icons/lu";

registerGsap();

const WITHOUT = [
  "hesitation stays high",
  "confidence stays low",
  "English remains passive",
  "progress feels less real",
];

const BUILDS = [
  { icon: LuMessageCircle, label: "More comfort using English aloud" },
  { icon: LuTimer, label: "Less hesitation in real-time response" },
  { icon: LuActivity, label: "Stronger speaking rhythm" },
  { icon: LuShieldCheck, label: "More confidence through regular live use" },
];

export function ScWhy() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="light">
      <Container>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow>Why speaking practice matters</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone
              lead="Speaking practice matters because confidence does not grow from"
              accent="recognition alone"
              style={{ maxWidth: 900 }}
            />
          </div>
          <p
            data-reveal
            style={{
              fontSize: "clamp(16px, 2vw, 19px)",
              lineHeight: 1.6,
              color: "var(--color-text-muted)",
              maxWidth: 720,
              margin: "22px 0 0",
            }}
          >
            Many adults understand more English than they are ready to use. That
            gap usually shows up first in speaking.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "clamp(32px, 6vw, 72px)",
              marginTop: 56,
              alignItems: "start",
            }}
          >
            {/* left: argument */}
            <div data-reveal>
              <p style={{ fontSize: 16.5, lineHeight: 1.7, color: "var(--color-text)", margin: 0 }}>
                You can know vocabulary. You can recognise grammar. You can
                understand more than you used to. And still feel blocked when it
                is time to respond, explain, ask, or keep a conversation moving.
              </p>
              <p style={{ fontSize: 16.5, lineHeight: 1.7, color: "var(--color-text)", margin: "18px 0 0" }}>
                That is why speaking practice matters. Without regular live use:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0", display: "grid", gap: 10 }}>
                {WITHOUT.map((t) => (
                  <li key={t} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 16, color: "var(--color-text)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--color-primary)", flexShrink: 0 }} />
                    {t}
                  </li>
                ))}
              </ul>
              <p
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "var(--color-navy)",
                  margin: "26px 0 0",
                }}
              >
                Speaking Club exists to push in the opposite direction.
              </p>
            </div>

            {/* right: what it helps build */}
            <div
              data-reveal
              style={{
                background: "linear-gradient(180deg, #f3f6ff 0%, #e9eefc 100%)",
                border: "1px solid #e0e6fb",
                borderRadius: 22,
                padding: "30px 28px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontWeight: 700,
                  fontSize: 17,
                  color: "var(--color-navy)",
                  marginBottom: 22,
                }}
              >
                What it helps build
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
                {BUILDS.map((b) => (
                  <li key={String(b.label)} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <IconBadge icon={b.icon} tone="soft" size={40} />
                    <span style={{ fontSize: 15.5, color: "var(--color-text)" }}>{b.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 48 }}>
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost">Take Free Level Test</Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
```

> Convention: `HedTwoTone` does not forward arbitrary DOM props, so it is always wrapped in `<div data-reveal>` for scroll-reveal (as shown above and in all later sections).

- [ ] **Step 2: Verify build** — `npm run build` → compiles, no TS error about unknown `data-reveal` prop.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-why.tsx
git commit -m "Add S2 why-speaking-matters section"
```

---

## Task 11: S3 — What makes it different (`sc-different.tsx`)

**Files:**
- Create: `components/sections/sc-different.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { BentoGrid, BentoCard } from "@/components/patterns/bento";
import { registerGsap, useScrollReveal } from "@/lib/motion";
import { LuLayers, LuCalendarCheck, LuTarget, LuCompass } from "react-icons/lu";

registerGsap();

export function ScDifferent() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="tint">
      <Container>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow>What makes it different</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone lead="More than a casual" accent="conversation group" style={{ maxWidth: 820 }} />
          </div>
          <p
            data-reveal
            style={{
              fontSize: "clamp(16px, 2vw, 19px)",
              lineHeight: 1.6,
              color: "var(--color-text-muted)",
              maxWidth: 760,
              margin: "22px 0 0",
            }}
          >
            This is a speaking format with clearer level fit, stronger continuity,
            and a more serious environment than random drop-in conversation spaces.
          </p>
          <p
            data-reveal
            style={{ fontSize: 16, lineHeight: 1.7, color: "var(--color-text)", maxWidth: 760, margin: "16px 0 44px" }}
          >
            Adults Speaking Club works because it is not built like a loose,
            mixed-level room with no real structure around it. It is designed with
            enough intention to actually support confidence.
          </p>

          <div data-reveal>
            <BentoGrid>
              <BentoCard
                surface="white"
                icon={LuLayers}
                title="Groups by level"
                body="You are not mixed randomly into a room that does not match you."
              />
              <BentoCard
                surface="blue"
                icon={LuCalendarCheck}
                title="Regular monthly rhythm"
                body="4 sessions per month help speaking stay active."
              />
              <BentoCard
                surface="navy"
                icon={LuTarget}
                title="A clear purpose"
                body="The format exists to build speaking confidence and keep English usable."
              />
              <BentoCard
                surface="white"
                icon={LuCompass}
                title="A more guided environment"
                body="The experience feels more worth showing up for than a casual drop-in format."
              />
              <BentoCard surface="image" span={2}>
                <div
                  style={{
                    fontFamily: "var(--font-gotham), sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(18px, 2.4vw, 24px)",
                    lineHeight: 1.3,
                    color: "#ffffff",
                  }}
                >
                  The value is not simply &ldquo;more talking.&rdquo;{" "}
                  <span style={{ color: "#8ea6ff" }}>
                    The value is better conditions for speaking to improve.
                  </span>
                </div>
              </BentoCard>
            </BentoGrid>
          </div>
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-different.tsx
git commit -m "Add S3 what-makes-it-different section (bento)"
```

---

## Task 12: S4 — Who it is for (`sc-who.tsx`)

**Files:**
- Create: `components/sections/sc-who.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { registerGsap, useScrollReveal } from "@/lib/motion";
import { LuCheck, LuCircleCheck, LuTriangleAlert } from "react-icons/lu";

registerGsap();

const BEST_FOR = [
  "already have some English to work with",
  "need more comfort speaking aloud",
  "benefit from regular extra speaking practice",
  "want to stay active between courses or alongside a main course",
];

const USEFUL_FOR = [
  "more speaking exposure without another full course commitment",
  "a lighter format with clear purpose",
  "a better complement to their main learning path",
];

function List({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 16.5, color: "var(--color-navy)", marginBottom: 16 }}>
        {heading}
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
        {items.map((t) => (
          <li key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 16, lineHeight: 1.5, color: "var(--color-text)" }}>
            <LuCheck size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 1 }} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScWho() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="light">
      <Container>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow>Who it is for</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone lead="Who Adults Speaking Club is" accent="right for" style={{ maxWidth: 820 }} />
          </div>
          <p data-reveal style={{ fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.6, color: "var(--color-text-muted)", maxWidth: 720, margin: "22px 0 48px" }}>
            This is not the main full course. It is the speaking layer that helps
            English stay active and more usable.
          </p>

          <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(28px, 5vw, 60px)" }}>
            <List heading="Speaking Club is best for adults who:" items={BEST_FOR} />
            <List heading="It is especially useful for learners who want:" items={USEFUL_FOR} />
          </div>

          <div data-reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 48 }}>
            <div style={{ background: "linear-gradient(150deg, #2f5cff 0%, #1d3fd6 100%)", color: "#fff", borderRadius: 20, padding: "26px 26px 28px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <LuCircleCheck size={22} color="#fff" />
                <span style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 16 }}>Best fit if</span>
              </div>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>
                You already have some base and what is missing is more live
                speaking confidence.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #e4e8fb", borderRadius: 20, padding: "26px 26px 28px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <LuTriangleAlert size={22} color="var(--color-text-muted)" />
                <span style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 16, color: "var(--color-navy)" }}>Less ideal if</span>
              </div>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--color-text)" }}>
                You need the full structured route from the beginning. In that
                case, the Adults English Course is usually the better first step.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-who.tsx
git commit -m "Add S4 who-it-is-for section"
```

---

## Task 13: S5 — How it works (`sc-how.tsx`)

**Files:**
- Create: `components/sections/sc-how.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { StepRow, type Step } from "@/components/patterns/step-row";
import { Button } from "@/components/ui/button";
import { registerGsap, useScrollReveal } from "@/lib/motion";

registerGsap();

const STEPS: Step[] = [
  { title: "Check the fit", body: "Use Get Started or the free level test if you want help understanding whether Speaking Club is the right move." },
  { title: "We confirm level fit", body: "You are matched into the right speaking group." },
  { title: "Enroll in the monthly format", body: "You join the club on the monthly structure." },
  { title: "Start speaking more regularly", body: "The goal is stronger speaking continuity inside a lighter, focused format." },
];

export function ScHow() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="dark">
      {/* faint blueprint grid for depth (matches hero language) */}
      <div className="hero-grid" aria-hidden />
      <Container>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow dark>How it works</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone dark lead="How to join Adults" accent="Speaking Club" style={{ maxWidth: 820 }} />
          </div>
          <p data-reveal style={{ fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.6, color: "#aab2e0", maxWidth: 720, margin: "22px 0 56px" }}>
            A simple route for adults who want more speaking support without
            turning it into another vague commitment.
          </p>

          <StepRow steps={STEPS} dark />

          <div data-reveal style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 56 }}>
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark>Take Free Level Test</Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-how.tsx
git commit -m "Add S5 how-it-works section (dark step row)"
```

---

## Task 14: S6 — Guided conversation experience (`sc-guided.tsx`)

**Files:**
- Create: `components/sections/sc-guided.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { NodeDiagram, type Node } from "@/components/patterns/node-diagram";
import { PullQuote } from "@/components/patterns/pull-quote";
import { registerGsap, useScrollReveal } from "@/lib/motion";
import { LuDoorOpen, LuSlidersHorizontal, LuLink, LuFeather, LuSparkles } from "react-icons/lu";

registerGsap();

const NODES: Node[] = [
  { icon: LuDoorOpen, title: "Clearer access", body: "Joining is straightforward, not a hassle." },
  { icon: LuSlidersHorizontal, title: "Better level fit", body: "You are placed with the right group." },
  { icon: LuLink, title: "More continuity", body: "Sessions connect from one to the next." },
  { icon: LuFeather, title: "Less friction", body: "Fewer obstacles around participation." },
  { icon: LuSparkles, title: "More intentional", body: "A speaking environment that feels deliberate." },
];

export function ScGuided() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="light">
      <Container>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow>Guided conversation experience</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone lead="A more guided" accent="speaking environment" style={{ maxWidth: 820 }} />
          </div>
          <p data-reveal style={{ fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.6, color: "var(--color-text-muted)", maxWidth: 720, margin: "22px 0 0" }}>
            Even lighter formats should still feel clear, intentional, and worth
            your time.
          </p>
          <p data-reveal style={{ fontSize: 16.5, lineHeight: 1.7, color: "var(--color-text)", maxWidth: 760, margin: "16px 0 52px" }}>
            Adults Speaking Club should not feel casual in the wrong way. It should
            feel easier to join, but still structured enough to support real
            confidence-building. That is why Bridgeway keeps the experience cleaner.
          </p>

          <div data-reveal>
            <NodeDiagram hub={LuSparkles} nodes={NODES} dark={false} />
          </div>

          <div data-reveal style={{ marginTop: 56 }}>
            <PullQuote>
              The point is not to make speaking feel easy. The point is to make it
              feel more regular, more usable, and more worth doing.
            </PullQuote>
          </div>
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-guided.tsx
git commit -m "Add S6 guided-experience section (node cluster + pull-quote)"
```

---

## Task 15: S7 — FAQ (`sc-faq.tsx`)

**Files:**
- Create: `components/sections/sc-faq.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { registerGsap, useScrollReveal } from "@/lib/motion";
import { LuPlus } from "react-icons/lu";

registerGsap();

const FAQ = [
  { q: "Is Speaking Club a full course?", a: "No. Speaking Club is a speaking-focused format, not the main full-course path." },
  { q: "How often does it run?", a: "It includes 4 sessions per month." },
  { q: "How much does it cost?", a: "Adults Speaking Club costs 790 MDL / month." },
  { q: "Are the groups mixed?", a: "No. Groups are organised by level." },
  { q: "Is this the best option if I need a full structured route?", a: "Usually not. If you need the main structured route, the Adults English Course is usually the better first step." },
  { q: "What if I am not sure whether I am ready for Speaking Club?", a: "Start with the free level test or use Get Started." },
];

export function ScFaq() {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <Section tone="tint">
      <Container max={860}>
        <div ref={ref}>
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow>Common questions</Eyebrow>
          </div>
          <div data-reveal>
            <HedTwoTone lead="A few clear answers before you" accent="join Speaking Club" />
          </div>
          <p data-reveal style={{ fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.6, color: "var(--color-text-muted)", margin: "22px 0 44px" }}>
            If you still need clarity, start here. If the fit is already clear, move
            straight to Enroll Now.
          </p>

          <div data-reveal style={{ display: "grid", gap: 12 }}>
            {FAQ.map((item, i) => (
              <details
                key={item.q}
                open={i === 0}
                className="bw-faq"
                style={{
                  background: "#fff",
                  border: "1px solid #e4e8fb",
                  borderRadius: 16,
                  padding: "0 22px",
                }}
              >
                <summary
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    cursor: "pointer",
                    listStyle: "none",
                    padding: "20px 0",
                    fontFamily: "var(--font-gotham), sans-serif",
                    fontWeight: 700,
                    fontSize: 17,
                    color: "var(--color-navy)",
                  }}
                >
                  {item.q}
                  <LuPlus size={20} color="var(--color-primary)" className="bw-faq-icon" style={{ flexShrink: 0, transition: "transform 0.25s" }} />
                </summary>
                <p style={{ margin: 0, padding: "0 0 22px", fontSize: 15.5, lineHeight: 1.6, color: "var(--color-text-muted)" }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>

      <style>{`
        .bw-faq summary::-webkit-details-marker { display: none; }
        .bw-faq[open] .bw-faq-icon { transform: rotate(45deg); }
      `}</style>
    </Section>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Verify accordion** — `npm run dev`, open the page, click FAQ rows: they expand/collapse, first is open, the plus rotates to an x.

- [ ] **Step 4: Commit**

```bash
git add components/sections/sc-faq.tsx
git commit -m "Add S7 FAQ accordion section"
```

---

## Task 16: S8 — Final CTA (`sc-final-cta.tsx`)

**Files:**
- Create: `components/sections/sc-final-cta.tsx`

- [ ] **Step 1: Create the file** (reuses HeroDark for the starfield, header off, calmer height)

```tsx
"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { HedTwoTone } from "@/components/patterns/hed-two-tone";
import { Button } from "@/components/ui/button";
import { registerGsap, useGSAP, gsap, M } from "@/lib/motion";

registerGsap();

export function ScFinalCta() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = scope.current!.querySelectorAll("[data-reveal]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope.current, start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <HeroDark minHeight={520} header={false}>
      <div
        ref={scope}
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "clamp(72px, 10vw, 120px) clamp(20px, 5vw, 80px)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div data-reveal>
          <HedTwoTone
            as="h2"
            dark
            align="center"
            lead="Give yourself more confidence"
            accent="using English"
            size="clamp(30px, 5vw, 50px)"
          />
        </div>
        <p data-reveal style={{ fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.6, color: "#aab2e0", maxWidth: 680, margin: "24px 0 0" }}>
          If you already have some base and what is missing is more live speaking
          practice, start here.
        </p>
        <p data-reveal style={{ fontSize: 16.5, lineHeight: 1.7, color: "#8d96c8", maxWidth: 680, margin: "16px 0 0" }}>
          Bridgeway&rsquo;s Adults Speaking Club is the right speaking layer for
          adults who need English to stay active, regular, and easier to use.
        </p>
        <div data-reveal style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, margin: "40px 0 0" }}>
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" dark>Take Free Level Test</Button>
        </div>
        <p data-reveal style={{ fontSize: 13.5, letterSpacing: "0.05em", color: "#7d85b8", margin: "26px 0 0" }}>
          4 sessions per month • level-based groups • 790 MDL / month
        </p>
      </div>
    </HeroDark>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-final-cta.tsx
git commit -m "Add S8 final CTA section"
```

---

## Task 17: Compose the page route

**Files:**
- Create: `app/adults/speaking-club/page.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { Metadata } from "next";
import { ScHero } from "@/components/sections/sc-hero";
import { ScWhy } from "@/components/sections/sc-why";
import { ScDifferent } from "@/components/sections/sc-different";
import { ScWho } from "@/components/sections/sc-who";
import { ScHow } from "@/components/sections/sc-how";
import { ScGuided } from "@/components/sections/sc-guided";
import { ScFaq } from "@/components/sections/sc-faq";
import { ScFinalCta } from "@/components/sections/sc-final-cta";

export const metadata: Metadata = {
  title: "Adults Speaking Club — Bridgeway",
  description:
    "More speaking practice for adults who need English to stay active. A structured, level-based monthly speaking format. 4 sessions / month · 790 MDL.",
};

export default function SpeakingClubAdults() {
  return (
    <main>
      <ScHero />
      <ScWhy />
      <ScDifferent />
      <ScWho />
      <ScHow />
      <ScGuided />
      <ScFaq />
      <ScFinalCta />
    </main>
  );
}
```

- [ ] **Step 2: Verify build** — `npm run build` → compiles; route `/adults/speaking-club` appears in the build output.

- [ ] **Step 3: Visual check** — `npm run dev`, open `http://localhost:3000/adults/speaking-club`. Scroll top→bottom: hero animates, each section reveals on scroll, dark bands (hero / how / final CTA) and light/tint sections alternate correctly. Resize to ~390px: everything stacks to one column, no horizontal scroll, headlines shrink via clamp. No console errors.

- [ ] **Step 4: Commit**

```bash
git add app/adults/speaking-club/page.tsx
git commit -m "Compose Speaking Club Adults page route"
```

---

## Task 18: Point `/` at the real page + fix metadata

**Files:**
- Modify: `app/page.tsx` (currently the gallery index)
- Modify: `app/layout.tsx:30-34` (metadata block)

- [ ] **Step 1: Replace `app/page.tsx` entirely**

```tsx
import { redirect } from "next/navigation";

// Real site entry. Homepage is not built yet; send visitors to the first
// real page (Speaking Club — Adults). Replace with the homepage when built.
export default function Home() {
  redirect("/adults/speaking-club");
}
```

- [ ] **Step 2: Update `app/layout.tsx` metadata** — replace the `metadata` object's title/description:

```tsx
export const metadata: Metadata = {
  title: "Bridgeway — Serious English learning online",
  description:
    "A premium online English academy: live classes, qualified teachers, small groups, and clear CEFR progression.",
  icons: { icon: "/favicon.svg" },
};
```

- [ ] **Step 3: Verify build + redirect** — `npm run build` succeeds. `npm run dev`, open `http://localhost:3000/` → redirects to `/adults/speaking-club`.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx app/layout.tsx
git commit -m "Point / at real Speaking Club page; update site metadata"
```

---

## Task 19: Update CLAUDE.md for the real-site orientation

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: Replace the opening orientation block and Structure section** so it reflects the real site. Specifically:
  - Change the top line from "This repo is a design-exploration sandbox. Nothing ships." to a statement that this is now a real, navigable, responsive website built in Next.js, with WordPress as the eventual rebuild target (so keep techniques WP-replicable).
  - Remove the "1440px fixed canvas" rule; replace with "responsive, fluid layouts."
  - Note that the variant gallery / DraftFrame / press-S spec overlay / `?nofx` are legacy lab tooling not used on real pages (still present under `/drafts` for now).
  - Add to Structure: `components/ui/section.tsx` (Section/Container), `components/patterns/*` (house-style patterns: hed-two-tone, bento, step-row, node-diagram, pull-quote, icon-badge), `components/sections/sc-*.tsx` (Speaking Club sections), `app/adults/speaking-club/page.tsx` (first real page), `references/visual-language.md` (canonical house style).
  - Add a short "House visual language" note pointing to `references/visual-language.md` and listing the patterns.
  - Add a "Section rhythm" note: dark-anchored (dark hero/how/final-CTA, light/tint between) and the `useScrollReveal` convention (content visible by default).

- [ ] **Step 2: Verify** — `CLAUDE.md` no longer claims "nothing ships" / "1440 canvas" as active rules; documents the new dirs.

- [ ] **Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "Update CLAUDE.md: real-site orientation + house patterns"
```

---

## Final verification

- [ ] `npm run build` passes clean (no TS errors).
- [ ] `npm run dev` → `/` redirects to `/adults/speaking-club`.
- [ ] Full page scroll at desktop (~1280px): all 8 sections present, correct light/dark rhythm, scroll-reveals fire, hero + final-CTA starfield + cursor glow run.
- [ ] Mobile (~390px): everything stacks one-column, no horizontal overflow, headlines/stat-row/steps/bento/node-cluster all reflow.
- [ ] FAQ accordion expands/collapses.
- [ ] `prefers-reduced-motion: reduce` (DevTools rendering emulation): content fully visible, no entrance animation.
- [ ] No console errors.

---

## Self-review notes (addressed)

- **Spec coverage:** all 8 sections (S1–S8) have tasks (9–16); shell (1), motion (2), patterns (3–8), page (17), `/` + metadata (18), CLAUDE.md (19). Cleanup of `/drafts` is explicitly deferred per spec §6/§7 — not a task here.
- **HedTwoTone `data-reveal`:** the component does not forward arbitrary DOM props, so every usage is wrapped in `<div data-reveal>` (noted in Task 10 and applied consistently in 11–16).
- **registerGsap:** sections using `useScrollReveal` without HeroDark call `registerGsap()` at module top (Tasks 10–16); hero/final-CTA get it via HeroDark too — idempotent, safe.
- **Type consistency:** `Step` (step-row), `Node` (node-diagram), `BentoSurface`/`BentoCard` props, `IconBadge` `tone` union, `HedTwoTone` props are defined once and used with matching names in sections.
- **Final-CTA motion:** ships clean — imports `gsap` at top, uses `gsap.matchMedia()` + `gsap.from` with ScrollTrigger (mirrors `useScrollReveal`), reduced-motion safe.
