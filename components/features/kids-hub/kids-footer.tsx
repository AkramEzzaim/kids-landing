"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useRef,
  type CSSProperties,
  type ComponentType,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import Particles from "@/components/decor/particles";
import { PAGE_RAIL_CLASS } from "@/components/core/page-rail";
import { gsap, ScrollTrigger, useGSAP, registerGsap } from "@/lib/motion";
import planetImage from "./img/planet.png";

registerGsap();

/*
 * Kids page footer — astronaut video visual band (particles + rising space
 * emojis + scroll-drawn ribbon + Bridgeway logo watermark) above a light
 * assistantly-style link panel. Video stays hidden at bottom-right, then
 * appears and flies to center-top each time the footer enters view.
 */
const footerSpaceEmojis = [
  { emoji: "🚀", left: "14%", size: "clamp(56px, 4.8vw, 88px)", delay: "-6s", duration: "20s", drift: "-34px" },
  { emoji: "🌙", left: "26%", size: "clamp(48px, 4.2vw, 76px)", delay: "-3s", duration: "18s", drift: "56px" },
  { emoji: "⭐", left: "38%", size: "clamp(54px, 4.6vw, 84px)", delay: "-9s", duration: "22s", drift: "-46px" },
  { emoji: "🪐", left: "49%", size: "clamp(46px, 4vw, 72px)", delay: "-4.5s", duration: "19s", drift: "38px" },
  { emoji: "✨", left: "60%", size: "clamp(44px, 3.8vw, 68px)", delay: "-11s", duration: "23s", drift: "-58px" },
  { emoji: "🛸", left: "71%", size: "clamp(52px, 4.4vw, 80px)", delay: "-2s", duration: "20s", drift: "48px" },
  { emoji: "☄️", left: "82%", size: "clamp(48px, 4.2vw, 76px)", delay: "-7s", duration: "18.5s", drift: "-40px" },
  { emoji: "🌟", left: "92%", size: "clamp(46px, 4vw, 70px)", delay: "-5s", duration: "21s", drift: "-52px" },
] as const;

const COURSE_LINKS = [
  { label: "For your kids", href: "/kids" },
  { label: "For Adults", href: "/adults" },
  { label: "For Teens", href: "/teens" },
] as const;

const RESOURCE_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Why us?", href: "/why-bridgeway" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
] as const;

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "YouTube", href: "#", Icon: FaYoutube },
] as const;

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="m-0 font-[var(--font-inter),sans-serif] text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        {title}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function FooterLinks({
  links,
}: {
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <ul className="m-0 list-none space-y-2 p-0">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="font-[var(--font-inter),sans-serif] text-[14px] font-medium text-navy transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SocialRow({
  items,
}: {
  items: ReadonlyArray<{
    label: string;
    href: string;
    Icon: ComponentType<{ className?: string }>;
  }>;
}) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            aria-label={item.label}
            className="grid size-9 place-content-center rounded-full bg-[#eef1f8] text-navy transition-colors hover:bg-[#e0e6f4] hover:text-primary"
          >
            <item.Icon className="size-[13px]" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function KidsFooterPanel() {
  return (
    <footer className="kids-footer-panel relative z-7 mx-auto w-[min(calc(100%-clamp(48px,8vw,120px)),1100px)] overflow-hidden rounded-t-[clamp(32px,4vw,56px)] bg-white text-navy shadow-[0_-18px_60px_rgba(37,99,235,0.12),0_0_80px_rgba(131,201,255,0.18)] max-[720px]:w-[calc(100%-24px)] max-[720px]:rounded-t-[24px]">
      <div className={`relative pt-9 sm:pt-10 lg:pt-12 ${PAGE_RAIL_CLASS}`}>
        <div className="grid grid-cols-1 gap-y-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-10">
          <FooterColumn title="Courses">
            <FooterLinks links={COURSE_LINKS} />
          </FooterColumn>

          <FooterColumn title="Resources">
            <FooterLinks links={RESOURCE_LINKS} />
          </FooterColumn>

          <div className="space-y-6">
            <FooterColumn title="Legal">
              <FooterLinks links={LEGAL_LINKS} />
            </FooterColumn>
            <FooterColumn title="Follow us">
              <SocialRow items={SOCIAL_LINKS} />
            </FooterColumn>
          </div>

          <FooterColumn title="Connect">
            <Link
              href="mailto:hello@bridgeway.md"
              className="inline-flex items-center gap-2 font-[var(--font-inter),sans-serif] text-[14px] font-medium text-navy transition-colors hover:text-primary"
            >
              <LuMail className="size-3.5 shrink-0 text-muted" strokeWidth={2} aria-hidden />
              hello@bridgeway.md
            </Link>
          </FooterColumn>
        </div>
      </div>

      <div className="relative mt-8 border-t border-[#e8ecf6] sm:mt-9">
        <div
          className={`flex w-full flex-col items-center gap-2 py-4 sm:flex-row sm:justify-between ${PAGE_RAIL_CLASS}`}
        >
          <p className="m-0 font-[var(--font-inter),sans-serif] text-[12px] text-muted">
            © 2026 Bridgeway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function KidsFooter() {
  const stageRef = useRef<HTMLDivElement>(null);
  const kidRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--footer-kid-x", `${x * 28}px`);
    event.currentTarget.style.setProperty("--footer-kid-y", `${y * 18}px`);
    event.currentTarget.style.setProperty("--footer-kid-rotate", `${x * 2}deg`);
  }

  function resetPointer(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--footer-kid-x", "0px");
    event.currentTarget.style.setProperty("--footer-kid-y", "0px");
    event.currentTarget.style.setProperty("--footer-kid-rotate", "0deg");
  }

  useGSAP(
    () => {
      const stage = stageRef.current;
      const kid = kidRef.current;
      if (!stage || !kid) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const intro = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top 100%",
          end: "top 55%",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      intro
        .from(".footer-visual", { opacity: 0, duration: 0.4, ease: "power2.out" }, 0)
        .from(
          ".footer-visual-particles",
          { opacity: 0, y: 120, scale: 0.88, duration: 0.42, ease: "power3.out" },
          0,
        )
        .from(
          ".kids-footer-panel",
          { opacity: 0, y: 36, duration: 0.4, ease: "power3.out" },
          0.05,
        )
        .from(
          ".footer-atmosphere",
          { opacity: 0, y: 40, scale: 0.96, duration: 0.42, ease: "power2.out" },
          0.08,
        );

      // Scroll-drawn ribbons — drive dashoffset from ScrollTrigger progress
      // directly (avoids GSAP CSS unit issues on SVG strokes).
      const ribbon = stage.querySelector<SVGSVGElement>(".footer-ribbon");
      const paths = ribbon
        ? Array.from(ribbon.querySelectorAll<SVGPathElement>(".footer-ribbon-path"))
        : [];
      const waypoints = gsap.utils.toArray<HTMLElement>(".footer-waypoint", stage);

      const pathLengths = paths.map((path) => {
        // Force layout so getTotalLength is accurate after SVG scales
        path.getBoundingClientRect();
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = reduceMotion ? "0" : `${length}`;
        return length;
      });

      if (reduceMotion) {
        gsap.set(waypoints, { autoAlpha: 1, scale: 1 });
        gsap.set(".footer-logo-watermark", { autoAlpha: 1, scale: 1 });
      } else if (paths.length) {
        gsap.set(waypoints, { autoAlpha: 0, scale: 0.55 });
        gsap.set(".footer-logo-watermark", { autoAlpha: 0, scale: 0.96 });

        // Stagger windows as a fraction of scroll progress (0 → 1)
        const drawWindows = [
          { start: 0, end: 0.32 }, // orange
          { start: 0.08, end: 0.42 }, // short blue
          { start: 0.16, end: 1 }, // main blue
        ];

        const applyDraw = (progress: number) => {
          paths.forEach((path, index) => {
            const window = drawWindows[index] ?? { start: 0, end: 1 };
            const local = gsap.utils.clamp(
              0,
              1,
              (progress - window.start) / Math.max(0.001, window.end - window.start),
            );
            path.style.strokeDashoffset = `${pathLengths[index] * (1 - local)}`;
          });

          waypoints.forEach((node, index) => {
            const appearAt = 0.22 + index * 0.16;
            const local = gsap.utils.clamp(0, 1, (progress - appearAt) / 0.12);
            gsap.set(node, {
              autoAlpha: local,
              scale: 0.55 + 0.45 * local,
            });
          });

          const mark = gsap.utils.clamp(0, 1, (progress - 0.1) / 0.28);
          gsap.set(".footer-logo-watermark", {
            autoAlpha: mark,
            scale: 0.96 + 0.04 * mark,
          });
        };

        applyDraw(0);

        ScrollTrigger.create({
          trigger: stage,
          start: "top bottom",
          end: "top 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            paths.forEach((path, index) => {
              const length = path.getTotalLength();
              pathLengths[index] = length;
              path.style.strokeDasharray = `${length}`;
            });
            applyDraw(self.progress);
          },
          onUpdate: (self) => applyDraw(self.progress),
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      }

      const parkRocket = () => {
        gsap.killTweensOf(kid);
        videoRef.current?.pause();
        gsap.set(kid, {
          display: "none",
          autoAlpha: 0,
          x: 0,
          y: 0,
          scale: 0.5,
          rotation: 12,
        });
      };

      const flyRocket = () => {
        // Must be measurable before we read offsetWidth
        gsap.set(kid, { display: "block", autoAlpha: 0 });
        const video = videoRef.current;
        if (video) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        }
        const width = kid.offsetWidth || 280;
        const height = kid.offsetHeight || 320;
        const endX = stage.clientWidth * 0.5 - width * 0.5;
        // Sit lower, overlapping the top of the white footer panel
        const endY = Math.max(stage.clientHeight * 0.18, 48);
        const startX = Math.min(
          stage.clientWidth * 0.62,
          Math.max(0, stage.clientWidth - width * 0.7),
        );
        const startY = Math.min(
          stage.clientHeight * 0.55,
          Math.max(0, stage.clientHeight - height * 0.75),
        );

        if (reduceMotion) {
          gsap.set(kid, {
            x: endX,
            y: endY,
            scale: 1,
            rotation: 0,
            autoAlpha: 1,
          });
          return;
        }

        gsap.fromTo(
          kid,
          {
            x: startX,
            y: startY,
            scale: stage.clientWidth < 720 ? 0.64 : 0.52,
            rotation: 12,
            autoAlpha: 0,
          },
          {
            x: endX,
            y: endY,
            scale: 1,
            rotation: 0,
            autoAlpha: 1,
            duration: 1.15,
            ease: "power3.out",
            overwrite: true,
          },
        );
      };

      parkRocket();

      // Enter: fly when the footer stage comes into view.
      // Leave: wait until the astronaut itself fully exits the viewport
      // (important when scrolling back up). Delay watching leave until the
      // flight finishes, otherwise the start pose can park immediately.
      let hasFlown = false;
      let leaveWatch: gsap.core.Tween | null = null;

      const kidObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting && hasFlown) {
              hasFlown = false;
              kidObserver.unobserve(kid);
              leaveWatch?.kill();
              leaveWatch = null;
              parkRocket();
            }
          }
        },
        { root: null, threshold: 0 },
      );

      const stageObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !hasFlown) {
              hasFlown = true;
              flyRocket();
              leaveWatch?.kill();
              leaveWatch = gsap.delayedCall(1.25, () => {
                if (hasFlown) kidObserver.observe(kid);
              });
            }
          }
        },
        { root: null, threshold: 0.08 },
      );

      stageObserver.observe(stage);

      const emojiDirectionTrigger = ScrollTrigger.create({
        trigger: stage,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => stage.classList.remove("footer-scrolling-up"),
        onEnterBack: () => stage.classList.add("footer-scrolling-up"),
        onLeaveBack: () => stage.classList.add("footer-scrolling-up"),
        onUpdate: (self) => {
          stage.classList.toggle("footer-scrolling-up", self.direction < 0);
        },
      });

      return () => {
        leaveWatch?.kill();
        stageObserver.disconnect();
        kidObserver.disconnect();
        emojiDirectionTrigger.kill();
        gsap.killTweensOf(kid);
        videoRef.current?.pause();
        stage.classList.remove("footer-scrolling-up");
      };
    },
    { scope: stageRef },
  );

  return (
    <div
      ref={stageRef}
      className="footer-stage kids-footer-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="footer-stage-glow" aria-hidden="true">
        <span className="footer-stage-glow-orb footer-stage-glow-orb--a" />
        <span className="footer-stage-glow-orb footer-stage-glow-orb--b" />
        <span className="footer-stage-glow-orb footer-stage-glow-orb--c" />
        <span className="footer-stage-glow-orb footer-stage-glow-orb--d" />
      </div>

      <div className="footer-logo-watermark" aria-hidden="true">
        <span className="footer-logo-watermark-text">Bridgeway</span>
      </div>

      {/* Assistantly-style ribbons: orange + short blue + main blue S.
          stroke-dashoffset is driven by ScrollTrigger onUpdate. */}
      <svg
        className="footer-ribbon"
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="footer-ribbon-path footer-ribbon-orange"
          d="M 48 220 C 120 120, 220 110, 320 190"
          stroke="#ff6b2c"
          strokeWidth="48"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className="footer-ribbon-path footer-ribbon-blue-short"
          d="M 70 390 C 160 300, 250 290, 360 360"
          stroke="#3b44f7"
          strokeWidth="48"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className="footer-ribbon-path footer-ribbon-blue"
          d="M 420 420 C 620 120, 780 520, 1020 260 S 1280 80, 1520 300"
          stroke="#3b44f7"
          strokeWidth="56"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Letter waypoints sit on the ribbons and pop as the stroke draws */}
      <div className="footer-waypoints" aria-hidden="true">
        <span className="footer-waypoint footer-waypoint-a">A</span>
        <span className="footer-waypoint footer-waypoint-b">B</span>
        <span className="footer-waypoint footer-waypoint-c">C</span>
        <span className="footer-waypoint footer-waypoint-d">D</span>
      </div>

      <div className="footer-visual" aria-hidden="true">
        <div className="footer-particle-layer">
          <Particles
            className="footer-visual-particles"
            particleColors={["#ffffff", "#83c9ff", "#6680ff", "#a6d8ff"]}
            particleCount={130}
            particleSpread={12}
            speed={0.12}
            particleBaseSize={68}
            sizeRandomness={1.1}
            cameraDistance={19}
            disableRotation
            alphaParticles
          />
        </div>
      </div>

      {/* Hero-matching atmosphere: soft spheres, letter bubbles, clouds, sparks */}
      <div className="footer-atmosphere" aria-hidden="true">
        <span className="footer-sphere footer-sphere-a" />
        <span className="footer-sphere footer-sphere-b" />
        <span className="footer-sphere footer-sphere-c" />
        <span className="footer-sphere footer-sphere-d" />
        <span className="footer-sphere footer-sphere-e" />

        <span className="footer-spark footer-spark-1" />
        <span className="footer-spark footer-spark-2" />
        <span className="footer-spark footer-spark-3" />
        <span className="footer-spark footer-spark-4" />
        <span className="footer-spark footer-spark-5" />
        <span className="footer-spark footer-spark-6" />

        <span className="footer-puff footer-puff-1" />
        <span className="footer-puff footer-puff-2" />
        <span className="footer-puff footer-puff-3" />
        <span className="footer-puff footer-puff-4" />

        <div className="footer-cloud-bank">
          <span className="footer-cloud-bank-puff footer-cloud-bank-puff--l" />
          <span className="footer-cloud-bank-puff footer-cloud-bank-puff--c" />
          <span className="footer-cloud-bank-puff footer-cloud-bank-puff--r" />
        </div>

        <Image
          className="footer-planet"
          src={planetImage}
          alt=""
          sizes="(max-width: 720px) 42vw, 28vw"
        />
      </div>

      <div ref={kidRef} className="footer-kid-reveal" aria-hidden="true">
        <span className="footer-kid-glow" />
        <div className="footer-kid-cursor">
          <video
            ref={videoRef}
            className="footer-kid-image footer-kid-video"
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source
              src="/kids/illustrations/astronaut-video-nobg.webm"
              type="video/webm"
            />
          </video>
        </div>
      </div>

      <div className="footer-emoji-stream" aria-hidden="true">
        {footerSpaceEmojis.map((item, index) => (
          <span
            className="footer-rise-emoji"
            key={`${item.emoji}-${index}`}
            style={
              {
                "--emoji-delay": item.delay,
                "--emoji-drift": item.drift,
                "--emoji-duration": item.duration,
                "--emoji-size": item.size,
                left: item.left,
              } as CSSProperties
            }
          >
            {item.emoji}
          </span>
        ))}
      </div>

      <KidsFooterPanel />
    </div>
  );
}
