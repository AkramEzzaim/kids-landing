"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export type CarouselItemData = {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  pattern: string;
};

type CarouselProps = {
  header?: ReactNode;
  items: CarouselItemData[];
};

type CarouselCardProps = {
  active: boolean;
  index: number;
  item: CarouselItemData;
  itemOffset: number;
  itemWidth: number;
  x: MotionValue<number>;
};

const GAP = 24;

function CarouselCard({
  active,
  index,
  item,
  itemOffset,
  itemWidth,
  x,
}: CarouselCardProps) {
  const range = [
    -(index + 1) * itemOffset,
    -index * itemOffset,
    -(index - 1) * itemOffset,
  ];
  const rotateY = useTransform(x, range, [24, 0, -24], { clamp: false });
  const scale = useTransform(x, range, [0.9, 1, 0.9], { clamp: false });
  const opacity = useTransform(x, range, [0.58, 1, 0.58], { clamp: false });

  return (
    <motion.article
      className={`showcase-card scroll-carousel-card${
        active ? " is-active" : ""
      }`}
      style={{ width: itemWidth, rotateY, scale, opacity }}
    >
      <div className="scroll-carousel-card-top">
        <span>{item.id}</span>
        <div className="showcase-card-icon" aria-hidden="true">
          {item.icon}
        </div>
      </div>

      <div className="scroll-carousel-card-copy">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>

      <div
        className={`showcase-orbit-pattern showcase-orbit-pattern-${item.pattern}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </motion.article>
  );
}

export default function Carousel({ header, items }: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [itemWidth, setItemWidth] = useState(560);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const targetX = useMotionValue(0);
  const smoothX = useSpring(targetX, {
    stiffness: 170,
    damping: 30,
    mass: 0.55,
    restDelta: 0.01,
  });
  const itemOffset = itemWidth + GAP;

  useLayoutEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const updateWidth = () => {
      const viewportWidth = viewport.clientWidth;
      setItemWidth(
        Math.round(
          Math.min(640, Math.max(300, viewportWidth * (viewportWidth < 720 ? 0.84 : 0.52))),
        ),
      );
    };
    const observer = new ResizeObserver(updateWidth);

    updateWidth();
    observer.observe(viewport);

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const pin = pinRef.current;

    if (!container || !pin || items.length < 2) {
      return;
    }

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      setReducedMotion(false);
      targetX.set(0);
      setActiveIndex(0);

      const trigger = ScrollTrigger.create({
        trigger: container,
        pin,
        start: "top top",
        end: () =>
          `+=${Math.max(
            window.innerHeight * 0.82 * (items.length - 1),
            1350,
          )}`,
        scrub: 0.28,
        anticipatePin: 1,
        pinReparent: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const position = self.progress * (items.length - 1);
          const nextIndex = Math.round(position);

          targetX.set(-position * itemOffset);
          setActiveIndex((current) =>
            current === nextIndex ? current : nextIndex,
          );
        },
      });

      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(refreshFrame);
        trigger.kill();
      };
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      setReducedMotion(true);
      targetX.set(0);
      setActiveIndex(0);
    });

    return () => media.revert();
  }, [itemOffset, items.length, targetX]);

  return (
    <div
      ref={containerRef}
      className={`scroll-carousel-section${
        reducedMotion ? " is-reduced-motion" : ""
      }`}
    >
      <div ref={pinRef} className="scroll-carousel-pin">
        {header}

        <div className="scroll-carousel-status">
          <strong>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </strong>
        </div>

        <div ref={viewportRef} className="scroll-carousel-viewport">
          <motion.div
            className="scroll-carousel-track"
            style={{
              width: itemWidth,
              gap: GAP,
              marginLeft: `calc(50% - ${itemWidth / 2}px)`,
              perspective: 1200,
              perspectiveOrigin: "50% 50%",
              x: smoothX,
            }}
          >
            {items.map((item, index) => (
              <CarouselCard
                active={activeIndex === index}
                index={index}
                item={item}
                itemOffset={itemOffset}
                itemWidth={itemWidth}
                key={item.id}
                x={smoothX}
              />
            ))}
          </motion.div>
        </div>

        <div className="scroll-carousel-indicators" aria-label="Carousel progress">
          {items.map((item, index) => (
            <span
              className={activeIndex === index ? "is-active" : ""}
              key={item.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
