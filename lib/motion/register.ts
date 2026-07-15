"use client";

/* ============================================================
   BRIDGEWAY MOTION SYSTEM — quiet luxury
   Shared constants + signature ease. Each variant echoes the
   constants it uses at the top of its own file so we can tune
   live; this is the canonical reference + the CustomEase home.

   Rules: transforms + autoAlpha only · one idea per section ·
   nothing bounces or spins · 60fps.
   ============================================================ */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register every plugin once, and define the signature "lux" ease. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollToPlugin,
    SplitText,
    CustomEase,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    useGSAP,
  );

  // Signature reveal curve — a calm, weighted ease-out with a long tail.
  // Confident settle, no overshoot. Used for headline + hero reveals.
  CustomEase.create("lux", "0.16, 1, 0.3, 1");

  registered = true;
}
