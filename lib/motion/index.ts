"use client";

export { registerGsap } from "./register";
export { M, MQ } from "./constants";
export {
  heroReveal,
  scrollRevealInOut,
  useScrollReveal,
  type ScrollRevealMode,
  type ScrollRevealOptions,
} from "./reveal";
export { useMotionMedia, type MotionMediaBranches } from "./match";
export { scrubDrift, type ScrubDriftOpts } from "./scrub";
export { convergeReveal } from "./converge";
export { pinnedTimeline, type PinnedTimelineOpts } from "./pin";
export { pinnedHorizontalCarousel, type PinnedHorizontalCarouselOpts } from "./carousel";
export { hoverTilt, type HoverTiltOpts } from "./hover";
export { pointerParallax, type PointerParallaxOpts } from "./pointer";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

export {
  gsap,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  CustomEase,
  DrawSVGPlugin,
  MorphSVGPlugin,
  MotionPathPlugin,
  useGSAP,
};
