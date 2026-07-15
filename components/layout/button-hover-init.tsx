"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type HoverTarget = HTMLButtonElement | HTMLAnchorElement;

function onMouseEnter(this: HoverTarget) {
  this.classList.remove("hover-out");
  this.classList.add("hover-in");
}

function onMouseLeave(this: HoverTarget) {
  this.classList.remove("hover-in");
  this.classList.add("hover-out");
}

function bindButtonHover() {
  const buttons = document.querySelectorAll<HoverTarget>(
    "button, a:has(> .button__filler)",
  );

  buttons.forEach((button) => {
    if (button.dataset.hoverBound === "true") return;
    button.dataset.hoverBound = "true";
    button.addEventListener("mouseenter", onMouseEnter);
    button.addEventListener("mouseleave", onMouseLeave);
  });
}

/** Attaches hover-in / hover-out classes to every button (vanilla pattern). */
export function ButtonHoverInit() {
  const pathname = usePathname();

  useEffect(() => {
    bindButtonHover();
  }, [pathname]);

  return null;
}
