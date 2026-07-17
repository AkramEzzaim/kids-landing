"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * react-bits ScrollStack, ported from the kids-landing repo. One adaptation:
 * in `useWindowScroll` mode the original created its own window Lenis, but
 * this site already runs one global Lenis (components/layout/smooth-scroll).
 * A second instance would double-smooth and fight it, so window mode listens
 * to native scroll events instead (Lenis scrolls natively, so they fire).
 * Container mode keeps its own scoped Lenis — that scroller is independent.
 */

type ScrollStackItemProps = {
  children: ReactNode;
  itemClassName?: string;
};

type ScrollStackProps = {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  scaleEndPosition?: string | number;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
};

type CardTransform = {
  translateY: number;
  scale: number;
  rotation: number;
  blur: number;
};

export function ScrollStackItem({
  children,
  itemClassName = "",
}: ScrollStackItemProps) {
  return (
    <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
  );
}

export default function ScrollStack({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}: ScrollStackProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const stackCompletedRef = useRef(false);
  const lastTransformsRef = useRef(new Map<number, CardTransform>());
  const isUpdatingRef = useRef(false);
  const mobileLayoutRef = useRef(false);
  const viewportHeightRef = useRef(0);
  const viewportWidthRef = useRef(0);

  const parsePosition = useCallback(
    (value: string | number, containerHeight: number) => {
      if (typeof value === "number") {
        return value;
      }

      if (value.includes("%")) {
        return (Number.parseFloat(value) / 100) * containerHeight;
      }

      return Number.parseFloat(value) || 0;
    },
    [],
  );

  const getDocumentOffset = useCallback((element: HTMLElement) => {
    const inner = innerRef.current;

    if (!inner) {
      return 0;
    }

    const innerTop = inner.getBoundingClientRect().top + window.scrollY;
    return innerTop + element.offsetTop;
  }, []);

  const updateCardTransforms = useCallback(() => {
    const scroller = scrollerRef.current;
    const endElement = endRef.current;
    const cards = cardsRef.current;

    if (!scroller || !endElement || !cards.length || isUpdatingRef.current) {
      return;
    }

    isUpdatingRef.current = true;

    const scrollTop = useWindowScroll ? window.scrollY : scroller.scrollTop;
    const containerHeight = useWindowScroll
      ? viewportHeightRef.current || window.innerHeight
      : scroller.clientHeight;
    const useStableMobileTransform =
      useWindowScroll && mobileLayoutRef.current;
    const stackPositionPx = parsePosition(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePosition(
      scaleEndPosition,
      containerHeight,
    );
    const elementOffset = (element: HTMLElement) =>
      useWindowScroll ? getDocumentOffset(element) : element.offsetTop;
    const endElementTop = elementOffset(endElement);
    const pinEnd = endElementTop - containerHeight / 2;

    let topCardIndex = -1;

    cards.forEach((card, index) => {
      const cardTop = elementOffset(card);
      const pinStart =
        cardTop - stackPositionPx - itemStackDistance * index;

      if (scrollTop >= pinStart) {
        topCardIndex = index;
      }
    });

    cards.forEach((card, index) => {
      const cardTop = elementOffset(card);
      const triggerStart =
        cardTop - stackPositionPx - itemStackDistance * index;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const progressRange = Math.max(1, triggerEnd - triggerStart);
      const scaleProgress = gsap.utils.clamp(
        0,
        1,
        (scrollTop - triggerStart) / progressRange,
      );
      const targetScale = useStableMobileTransform
        ? 1
        : Math.min(1, baseScale + index * itemScale);
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount
        ? index * rotationAmount * scaleProgress
        : 0;
      const depth = Math.max(0, topCardIndex - index);
      const blur = blurAmount && depth > 0 ? depth * blurAmount : 0;
      const pinStart = triggerStart;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

      let translateY = 0;

      if (isPinned) {
        translateY =
          scrollTop - cardTop + stackPositionPx + itemStackDistance * index;
      } else if (scrollTop > pinEnd) {
        translateY =
          pinEnd - cardTop + stackPositionPx + itemStackDistance * index;
      }

      const nextTransform: CardTransform = {
        translateY: useStableMobileTransform
          ? Math.round(translateY)
          : Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      };
      const previousTransform = lastTransformsRef.current.get(index);
      const hasChanged =
        !previousTransform ||
        Math.abs(previousTransform.translateY - nextTransform.translateY) >
          0.1 ||
        Math.abs(previousTransform.scale - nextTransform.scale) > 0.001 ||
        Math.abs(previousTransform.rotation - nextTransform.rotation) > 0.1 ||
        Math.abs(previousTransform.blur - nextTransform.blur) > 0.1;

      if (hasChanged) {
        card.style.transform = `translate3d(0, ${nextTransform.translateY}px, 0) scale(${nextTransform.scale}) rotate(${nextTransform.rotation}deg)`;
        card.style.filter = nextTransform.blur
          ? `blur(${nextTransform.blur}px)`
          : "";
        lastTransformsRef.current.set(index, nextTransform);
      }

      if (index === cards.length - 1) {
        const isComplete = scaleProgress >= 0.999 && scrollTop <= pinEnd;

        if (isComplete && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isComplete && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    baseScale,
    blurAmount,
    getDocumentOffset,
    itemScale,
    itemStackDistance,
    onStackComplete,
    parsePosition,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
    useWindowScroll,
  ]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const inner = innerRef.current;

    if (!scroller || !inner) {
      return;
    }

    const cards = Array.from(
      scroller.querySelectorAll<HTMLElement>(".scroll-stack-card"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileLayout = window.matchMedia("(max-width: 720px)");
    const transformsCache = lastTransformsRef.current;
    let resizeObserver: ResizeObserver | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let resizeFrame = 0;

    mobileLayoutRef.current = mobileLayout.matches;
    viewportHeightRef.current = window.innerHeight;
    viewportWidthRef.current = window.innerWidth;
    cardsRef.current = cards;
    cards.forEach((card, index) => {
      if (index < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      }
    });

    const queueLayoutUpdate = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        lenisRef.current?.resize();

        if (!reducedMotion.matches) {
          updateCardTransforms();
        }

        ScrollTrigger.refresh();
      });
    };

    const handleWindowResize = () => {
      const nextWidth = window.innerWidth;
      const widthChanged =
        Math.abs(nextWidth - viewportWidthRef.current) > 1;

      if (mobileLayout.matches && !widthChanged) {
        return;
      }

      viewportWidthRef.current = nextWidth;
      viewportHeightRef.current = window.innerHeight;
      queueLayoutUpdate();
    };

    let removeWindowScroll: (() => void) | null = null;

    const destroyScrollDriver = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }

      lenisRef.current?.destroy();
      lenisRef.current = null;
      removeWindowScroll?.();
      removeWindowScroll = null;
    };

    const clearMotionStyles = () => {
      transformsCache.clear();
      cards.forEach((card) => {
        card.style.removeProperty("transform");
        card.style.removeProperty("filter");
      });
    };

    const setupMotion = () => {
      destroyScrollDriver();

      scroller.classList.toggle(
        "scroll-stack-reduced-motion",
        reducedMotion.matches,
      );
      mobileLayoutRef.current = mobileLayout.matches;

      if (reducedMotion.matches) {
        clearMotionStyles();
        return;
      }

      if (useWindowScroll) {
        const onScroll = () => updateCardTransforms();
        window.addEventListener("scroll", onScroll, { passive: true });
        removeWindowScroll = () =>
          window.removeEventListener("scroll", onScroll);
        updateCardTransforms();
        return;
      }

      const lenis = new Lenis({
        wrapper: scroller,
        content: inner,
        eventsTarget: scroller,
        smoothWheel: true,
        lerp: 0.12,
        syncTouch: false,
        wheelMultiplier: 0.92,
      });

      lenis.on("scroll", () => {
        updateCardTransforms();
        ScrollTrigger.update();
      });

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      lenisRef.current = lenis;
      updateCardTransforms();
    };

    setupMotion();

    resizeObserver = new ResizeObserver(queueLayoutUpdate);
    resizeObserver.observe(scroller);
    resizeObserver.observe(inner);
    cards.forEach((card) => resizeObserver?.observe(card));
    window.addEventListener("resize", handleWindowResize, { passive: true });
    reducedMotion.addEventListener("change", setupMotion);
    mobileLayout.addEventListener("change", setupMotion);

    void document.fonts?.ready.then(queueLayoutUpdate);

    return () => {
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", handleWindowResize);
      reducedMotion.removeEventListener("change", setupMotion);
      mobileLayout.removeEventListener("change", setupMotion);
      resizeObserver?.disconnect();
      destroyScrollDriver();
      clearMotionStyles();
      cards.forEach((card) => card.style.removeProperty("margin-bottom"));
      cardsRef.current = [];
      stackCompletedRef.current = false;
      isUpdatingRef.current = false;
    };
  }, [itemDistance, updateCardTransforms, useWindowScroll]);

  return (
    <div
      className={`scroll-stack-scroller ${
        useWindowScroll ? "scroll-stack-window" : ""
      } ${className}`.trim()}
      ref={scrollerRef}
    >
      <div className="scroll-stack-inner" ref={innerRef}>
        {children}
        <div className="scroll-stack-end" ref={endRef} aria-hidden="true" />
      </div>
    </div>
  );
}
