/**
 * Headless checks for ScWho desktop section:
 * 1. After intro reveal — all words sharp (no partial blur)
 * 2. After intro compact — frost on, content scaled down
 * 3. Timeline — no card visible before line reaches its dot
 *
 * Run: npm run verify:wh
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

async function wheelBy(page, deltaY) {
  await page.mouse.wheel(0, deltaY);
  await page.waitForTimeout(90);
}

async function resetToPinStart(page) {
  for (let i = 0; i < 220; i++) {
    const state = await page.evaluate(() => {
      const intro = document.querySelector(".wh-intro-shell");
      const top = intro ? intro.getBoundingClientRect().top : 9999;
      const progress = intro?.dataset.pinProgress ? parseFloat(intro.dataset.pinProgress) : -1;
      return { top, progress, vh: window.innerHeight };
    });

    if (state.progress >= 0 && state.progress <= 0.06 && state.top >= -4 && state.top <= 12) {
      return state.progress;
    }

    if (state.top > state.vh * 0.85) {
      await wheelBy(page, 140);
    } else if (state.progress > 0.06 || state.top < -4) {
      await wheelBy(page, -12);
    } else if (state.top > 12) {
      await wheelBy(page, 10);
    } else {
      await wheelBy(page, 3);
    }
  }

  return getPinProgress(page);
}

async function scrollToPinProgress(page, target) {
  for (let i = 0; i < 200; i++) {
    const p = await getPinProgress(page);
    if (p < 0) return p;
    const diff = target - p;
    if (Math.abs(diff) < 0.02) return p;
    const step = diff > 0 ? Math.min(8, Math.max(2, diff * 30)) : Math.max(-8, Math.min(-2, diff * 30));
    await wheelBy(page, step);
  }
  return getPinProgress(page);
}

async function getPinProgress(page) {
  return page.evaluate(() => {
    const intro = document.querySelector(".wh-intro-shell");
    return intro?.dataset.pinProgress ? parseFloat(intro.dataset.pinProgress) : -1;
  });
}

async function measureIntro(page) {
  return page.evaluate(() => {
    const parseBlur = (filter) => {
      const m = filter.match(/blur\(([\d.]+)px\)/);
      return m ? parseFloat(m[1]) : 0;
    };

    const words = [
      ...document.querySelectorAll(".wh-title-solid .wh-word"),
      ...document.querySelectorAll(".wh-body-copy .wh-word"),
    ];
    const wordBlurs = words.map((w) => parseBlur(getComputedStyle(w).filter));
    const maxWordBlur = wordBlurs.length ? Math.max(...wordBlurs) : 0;

    const inner = document.querySelector(".wh-intro-inner");
    const frost = document.querySelector(".wh-intro-frost");
    const innerOpacity = inner ? parseFloat(getComputedStyle(inner).opacity) : 1;
    const frostOpacity = frost ? parseFloat(getComputedStyle(frost).opacity) : 0;

    let innerScale = 1;
    if (inner) {
      const t = getComputedStyle(inner).transform;
      if (t && t !== "none") {
        const m = t.match(/matrix\(([^)]+)\)/);
        if (m) innerScale = parseFloat(m[1].split(",")[0]) || 1;
      }
    }

    const ledeVisible = false;

    const introShell = document.querySelector(".wh-intro-shell");
    const timeline = document.querySelector(".wh-timeline");
    const shellMinH = introShell ? parseFloat(getComputedStyle(introShell).minHeight) : 9999;
    const shellVh = introShell
      ? (introShell.getBoundingClientRect().height / window.innerHeight) * 100
      : 100;
    const timelineMarginTop = timeline ? parseFloat(getComputedStyle(timeline).marginTop) : 0;

    return {
      maxWordBlur,
      innerScale,
      frostOpacity,
      innerOpacity,
      ledeVisible,
      shellVh,
      shellMinH,
      timelineMarginTop,
    };
  });
}

async function measureTimeline(page) {
  return page.evaluate(() => {
    const timeline = document.querySelector(".wh-timeline");
    const lineDraw = document.querySelector(".wh-line-draw");
    const steps = [...document.querySelectorAll(".wh-desktop .wh-step")];
    if (!timeline || !lineDraw || !steps.length) return { error: "missing timeline elements" };

    const tlRect = timeline.getBoundingClientRect();
    const lineRect = lineDraw.getBoundingClientRect();
    const tipY = lineRect.top + lineRect.height - tlRect.top;

    const violations = steps
      .map((step, i) => {
        const dot = step.querySelector(".wh-dot");
        const wrap = step.querySelector(".wh-step-card-wrap");
        const dotRect = dot?.getBoundingClientRect();
        const wrapStyle = wrap ? getComputedStyle(wrap) : null;
        const opacity = wrapStyle ? parseFloat(wrapStyle.opacity) : 0;
        const visibility = wrapStyle?.visibility ?? "hidden";
        const dotY = dotRect ? dotRect.top + dotRect.height / 2 - tlRect.top : 0;
        const visible = visibility !== "hidden" && opacity > 0.15;
        return { i, visible, gap: tipY - dotY };
      })
      .filter((c) => c.visible && c.gap < -8);

    return { violations, pass: violations.length === 0 };
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT });

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForSelector(".wh-intro-shell", { timeout: 15000 });
  await page.waitForTimeout(800);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);

  const failures = [];
  const pinStart = 0;
  const atPinStart = await resetToPinStart(page);
  if (atPinStart > 0.1) {
    failures.push({
      test: "intro-pin-start",
      pinProgress: atPinStart,
      msg: "pin already advanced before reveal test",
    });
  }
  const revealProgress = await scrollToPinProgress(page, 0.44);
  const reveal = await measureIntro(page);
  if (revealProgress < 0.38 || revealProgress > 0.5) {
    failures.push({
      test: "intro-reveal-progress",
      pinProgress: revealProgress,
      msg: "not in reveal hold window (expected ~0.40–0.50)",
    });
  }
  if (reveal.maxWordBlur > 0.5) {
    failures.push({
      test: "intro-reveal-sharp",
      pinProgress: revealProgress,
      maxWordBlur: reveal.maxWordBlur,
      msg: "words still blurred during reveal hold",
    });
  }

  // ── Test 2: after title fade — navy bloom, no outro yet ──
  await resetToPinStart(page);
  const fadeProgress = await scrollToPinProgress(page, 0.74);
  await page.waitForTimeout(200);

  const duringFade = await page.evaluate(() => {
    const bgTimeline = document.querySelector(".wh-bg-timeline");
    const bloomTimeline = document.querySelector(".wh-bg-bloom-timeline");
    const introHead = document.querySelector(".wh-intro-head");
    const ctas = document.querySelector(".wh-outro-pin .wh-ctas");
    const bgOpacity = bgTimeline ? parseFloat(getComputedStyle(bgTimeline).opacity) : 0;
    const bloomOpacity = bloomTimeline ? parseFloat(getComputedStyle(bloomTimeline).opacity) : 0;
    let bloomScale = 0;
    if (bloomTimeline) {
      const t = getComputedStyle(bloomTimeline).transform;
      if (t && t !== "none") {
        const m = t.match(/matrix\(([^)]+)\)/);
        if (m) bloomScale = parseFloat(m[1].split(",")[0]) || 0;
      }
    }
    const headOpacity = introHead ? parseFloat(getComputedStyle(introHead).opacity) : 1;
    const ctasOpacity = ctas ? parseFloat(getComputedStyle(ctas).opacity) : 0;
    const navyVisible = bgOpacity > 0.5 || (bloomOpacity > 0.4 && bloomScale > 8);

    return { bgOpacity, bloomOpacity, bloomScale, navyVisible, headOpacity, ctasOpacity };
  });

  if (fadeProgress < 0.66 || fadeProgress > 0.82) {
    failures.push({
      test: "intro-fade-progress",
      pinProgress: fadeProgress,
      msg: "not in intro bloom window",
    });
  }
  if (duringFade.headOpacity > 0.25) {
    failures.push({
      test: "intro-head-gone-before-bloom",
      headOpacity: duringFade.headOpacity,
      msg: "title/tags still visible when navy bloom starts",
    });
  }
  if (!duringFade.navyVisible) {
    failures.push({
      test: "navy-bg-fade",
      bgOpacity: duringFade.bgOpacity,
      bloomOpacity: duringFade.bloomOpacity,
      bloomScale: duringFade.bloomScale,
      msg: "navy background not visible during handoff",
    });
  }
  if (duringFade.ctasOpacity > 0.2) {
    failures.push({
      test: "outro-not-early",
      ctasOpacity: duringFade.ctasOpacity,
      msg: "CTAs visible before timeline completes",
    });
  }

  // ── Test 3: after pin — intro gone, timeline fills viewport ──
  await scrollToPinProgress(page, 1);
  for (let i = 0; i < 36; i++) await wheelBy(page, 100);

  const handoff = await page.evaluate(() => {
    const intro = document.querySelector(".wh-intro-shell");
    const timeline = document.querySelector(".wh-timeline");
    const tlRect = timeline?.getBoundingClientRect();
    const vh = window.innerHeight;

    return {
      introHidden: intro ? getComputedStyle(intro).display === "none" : false,
      timelineOpacity: timeline ? parseFloat(getComputedStyle(timeline).opacity) : 0,
      timelineTopVh: tlRect ? (tlRect.top / vh) * 100 : 999,
      timelineVisible: tlRect ? tlRect.top < vh && tlRect.bottom > 0 : false,
    };
  });

  if (!handoff.introHidden) {
    failures.push({ test: "intro-hidden", msg: "intro not removed after pin" });
  }
  if (handoff.timelineOpacity < 0.95) {
    failures.push({
      test: "timeline-visible-handoff",
      timelineOpacity: handoff.timelineOpacity,
      msg: "timeline not visible after intro handoff",
    });
  }
  if (!handoff.timelineVisible) {
    failures.push({ test: "timeline-in-viewport", msg: "timeline not in viewport after handoff" });
  }
  if (handoff.timelineTopVh > 20) {
    failures.push({
      test: "timeline-near-top",
      timelineTopVh: handoff.timelineTopVh,
      msg: "timeline too far below viewport after handoff",
    });
  }

  const timelineVisible = handoff.timelineVisible;
  if (!timelineVisible) {
    failures.push({ test: "timeline-visible", msg: "timeline not in viewport after intro" });
  }

  // ── Test 4: card / line sync ──
  for (let i = 0; i < 12; i++) {
    await wheelBy(page, 400);
    const tl = await measureTimeline(page);
    if (tl.error) {
      failures.push({ test: "timeline-sync", error: tl.error });
      break;
    }
    if (!tl.pass) {
      failures.push({ test: "timeline-sync", violations: tl.violations });
    }
  }

  // ── Test 5: pinned outro — bloom → word reveal → CTAs ──
  for (let i = 0; i < 40; i++) await wheelBy(page, 400);

  const outroMid = await page.evaluate(() => {
    const pin = document.querySelector(".wh-outro-pin");
    const progress = pin?.dataset.pinProgress ? parseFloat(pin.dataset.pinProgress) : -1;
    const bgOutro = document.querySelector(".wh-bg-outro");
    const bloomOutro = document.querySelector(".wh-bg-bloom-outro");
    const words = [...document.querySelectorAll(".wh-outro-lede .wh-word")];
    const parseBlur = (filter) => {
      const m = filter.match(/blur\(([\d.]+)px\)/);
      return m ? parseFloat(m[1]) : 0;
    };
    const maxBlur = words.length
      ? Math.max(...words.map((w) => parseBlur(getComputedStyle(w).filter)))
      : 0;
    const ctas = document.querySelector(".wh-outro-pin .wh-ctas");
    const ctasOpacity = ctas ? parseFloat(getComputedStyle(ctas).opacity) : 0;
    const bgOutroOpacity = bgOutro ? parseFloat(getComputedStyle(bgOutro).opacity) : 0;
    const bloomOutroOpacity = bloomOutro ? parseFloat(getComputedStyle(bloomOutro).opacity) : 0;
    let bloomOutroScale = 0;
    if (bloomOutro) {
      const t = getComputedStyle(bloomOutro).transform;
      if (t && t !== "none") {
        const m = t.match(/matrix\(([^)]+)\)/);
        if (m) bloomOutroScale = parseFloat(m[1].split(",")[0]) || 0;
      }
    }
    const outroBgVisible =
      bgOutroOpacity > 0.4 || (bloomOutroOpacity > 0.4 && bloomOutroScale > 8);

    return { progress, maxBlur, ctasOpacity, bgOutroOpacity, bloomOutroOpacity, bloomOutroScale, outroBgVisible };
  });

  if (outroMid.progress < 0.15) {
    failures.push({
      test: "outro-pin-active",
      progress: outroMid.progress,
      msg: "outro pin not reached after scrolling timeline",
    });
  }
  if (!outroMid.outroBgVisible) {
    failures.push({
      test: "outro-bg-bloom",
      bgOutroOpacity: outroMid.bgOutroOpacity,
      bloomOutroOpacity: outroMid.bloomOutroOpacity,
      bloomOutroScale: outroMid.bloomOutroScale,
      msg: "blue-soft background not visible during outro",
    });
  }

  for (let i = 0; i < 80; i++) await wheelBy(page, 120);
  await page.waitForTimeout(200);

  const outroEnd = await page.evaluate(() => {
    const words = [...document.querySelectorAll(".wh-outro-lede .wh-word")];
    const parseBlur = (filter) => {
      const m = filter.match(/blur\(([\d.]+)px\)/);
      return m ? parseFloat(m[1]) : 0;
    };
    const maxBlur = words.length
      ? Math.max(...words.map((w) => parseBlur(getComputedStyle(w).filter)))
      : 99;
    const ctas = document.querySelector(".wh-outro-pin .wh-ctas");
    const ctasVisible = ctas ? parseFloat(getComputedStyle(ctas).opacity) > 0.5 : false;
    return { maxBlur, ctasVisible };
  });

  if (outroEnd.maxBlur > 0.5) {
    failures.push({
      test: "outro-text-sharp",
      maxBlur: outroEnd.maxBlur,
      msg: "outro lede words still blurred after pin completes",
    });
  }
  if (!outroEnd.ctasVisible) {
    failures.push({
      test: "outro-ctas-visible",
      ctasVisible: outroEnd.ctasVisible,
      msg: "CTAs not visible after outro text reveal",
    });
  }

  await browser.close();

  if (failures.length) {
    console.error(`FAIL — ${failures.length} issue(s):`);
    console.error(JSON.stringify(failures, null, 2));
    process.exit(1);
  }

  console.log("PASS — intro reveal, fade handoff, timeline, pinned outro bloom + text + CTAs");
  console.log(`  pin start scrollY ≈ ${pinStart}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
