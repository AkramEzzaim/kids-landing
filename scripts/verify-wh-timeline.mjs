/**
 * Headless check: no card is visible before the line tip reaches its dot.
 * Run: node scripts/verify-wh-timeline.mjs
 */
import { chromium } from "playwright";

const URL =
  process.env.VERIFY_URL ??
  (await (async () => {
    for (const port of [3001, 3000, 3002]) {
      try {
        const res = await fetch(`http://localhost:${port}/adults/speaking-club`);
        if (res.ok) return `http://localhost:${port}/adults/speaking-club`;
      } catch {
        /* try next port */
      }
    }
    return "http://localhost:3000/adults/speaking-club";
  })());
const VIEWPORT = { width: 1280, height: 800 };

async function measure(page) {
  return page.evaluate(() => {
    const timeline = document.querySelector(".wh-timeline");
    const lineDraw = document.querySelector(".wh-line-draw");
    const steps = [...document.querySelectorAll(".wh-desktop .wh-step")];
    if (!timeline || !lineDraw || !steps.length) {
      return { error: "missing timeline elements" };
    }

    const tlRect = timeline.getBoundingClientRect();
    const lineRect = lineDraw.getBoundingClientRect();
    const tipY = lineRect.top + lineRect.height - tlRect.top;

    const cards = steps.map((step, i) => {
      const dot = step.querySelector(".wh-dot");
      const wrap = step.querySelector(".wh-step-card-wrap");
      const dotRect = dot?.getBoundingClientRect();
      const wrapStyle = wrap ? getComputedStyle(wrap) : null;
      const opacity = wrapStyle ? parseFloat(wrapStyle.opacity) : 0;
      const visibility = wrapStyle?.visibility ?? "hidden";
      const dotY = dotRect ? dotRect.top + dotRect.height / 2 - tlRect.top : 0;
      const visible = visibility !== "hidden" && opacity > 0.15;

      return { i, dotY, visible, opacity, tipY, gap: tipY - dotY };
    });

    const violations = cards.filter((c) => c.visible && c.gap < -8);

    return {
      tipY,
      lineHeight: lineRect.height,
      cards,
      violations,
      pass: violations.length === 0,
    };
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForSelector(".wh-timeline", { timeout: 15000 });
  await page.waitForTimeout(800);

  const failures = [];
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const steps = 24;

  for (let s = 0; s <= steps; s++) {
    const y = Math.round((scrollHeight * s) / steps);
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(120);
    await page.evaluate(() => window.dispatchEvent(new Event("scroll")));

    const result = await measure(page);
    if (result.error) {
      failures.push({ scrollY: y, error: result.error });
      continue;
    }
    if (!result.pass) {
      failures.push({ scrollY: y, violations: result.violations, tipY: result.tipY });
    }
  }

  await browser.close();

  if (failures.length) {
    console.error("FAIL — card visible before line reached dot:");
    console.error(JSON.stringify(failures.slice(0, 5), null, 2));
    process.exit(1);
  }

  console.log(`PASS — checked ${steps + 1} scroll positions, no early card reveals`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
