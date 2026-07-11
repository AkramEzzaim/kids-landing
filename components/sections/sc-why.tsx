"use client";

import { Section, Container } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/patterns/icon-badge";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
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
            <CaretScrub
              lead="Speaking practice matters because confidence does not grow from"
              accent="recognition alone."
              size="clamp(30px, 5vw, 56px)"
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
            <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
