"use client";

import { useState } from "react";
import { registerGsap, gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/motion";
import { MediaSlot } from "@/components/patterns/media-slot";

registerGsap();

/* ============================================================
   "How it works" — sticky-cols panoramic reveal, ported from the
   capsule project's StickyCols section (applied as-is). A pinned,
   scrubbed timeline slides the dark text panel in, wipes the image
   via clip-path, then swaps the panel content (1 → 2 → 3). Images
   are MediaSlot placeholders (real photos drop in later).
   ============================================================ */

function ColImagePlaceholder({ label, tone = "blue" }: { label: string; tone?: "dark" | "blue" }) {
  // Fills its absolutely-positioned .col-img-wrapper box (capsule used a
  // full-bleed <img>); MediaSlot stretches to the wrapper via inset-0.
  return (
    <div className="absolute inset-0">
      <MediaSlot label={label} ratio="1/1" tone={tone} rounded={0} className="!absolute !inset-0 size-full" />
    </div>
  );
}

export function IeHowItWorks() {
  const [reveal, setReveal] = useState(false);

  useGSAP(() => {
    // Split text lines once DOM ready
    const textElements = document.querySelectorAll<HTMLElement>(".col-3 h1, .col-3 p");
    const splits: SplitText[] = [];
    textElements.forEach((element) => {
      const split = new SplitText(element, { type: "lines", linesClass: "line" });
      split.lines.forEach((line) => {
        line.innerHTML = `<span>${line.textContent}</span>`;
      });
      splits.push(split);
    });

    ScrollTrigger.refresh();

    // Initial state
    gsap.set(".col-3 .col-content-wrapper .line span", { yPercent: 0 });
    gsap.set(".col-3 .col-content-wrapper-2 .line span", { yPercent: -125 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".sticky-cols",
        start: "top 20%",
        end: "+=90%",
        pin: true,
        scrub: 1,
      },
    });
    tl.add(() => setReveal(false));
    // PHASE 1: reveal col-2, hide col-1
    tl.to(".col-1", { opacity: 0, scale: 0.8, duration: 0.8 })
      .to(".col-2", { x: "0%", duration: 0.8 }, "<")
      .to(".col-3", { y: "0%", duration: 0.8 }, "<")
      .to(".col-img-1 img, .col-img-1 .media-slot", { scale: 1, duration: 0.8 }, "<")
      .to(
        ".col-img-2",
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 0.8 },
        "<",
      )
      .to(".col-img-2 img, .col-img-2 .media-slot", { scale: 1.6, duration: 0.8 }, "<");

    tl.add(() => setReveal(false));
    tl.add(() => setReveal(true));
    // PHASE 2: switch col-2 -> col-3 content
    tl.to(".col-2", { opacity: 0, scale: 0.8, duration: 0.8 }).to(
      ".col-3 .col-content-wrapper .line span",
      { yPercent: -125, duration: 0.8 },
      "<",
    );
    tl.to(".col-3", { x: "0%", duration: 0.8 }, "-=0.8")
      .to(".col-4", { y: "0%", duration: 0.8 }, "<")
      .to(
        ".col-3 .col-content-wrapper-2 .line span",
        { yPercent: 0, delay: 0.4, duration: 0.8 },
        "<",
      );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      splits.forEach((s) => s.revert());
      tl.kill();
    };
  });

  return (
    <section className="sticky-cols relative w-full h-dvh overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)]">
      <div className="sticky-cols-wrapper relative w-full h-full">
        <div className="col col-1">
          <div className="col-content">
            <div className="col-content-wrapper">
              <h1 className="text-2xl text-[#d9e4fc] font-bold leading-auto">
                Enjoy the view
                <br />
                through—the wide
                <br />
                panoramic glass
                <br />
                window
              </h1>
              <div className="col-content-para flex items-center gap-4 justify-between">
                <div className="flex items-center gap-0 justify-center">
                  <h3 className="border-1 px-3 py-1 rounded-full text-[#d9e4fc]">1</h3>
                  <h3 className="border-1 px-3 py-1 rounded-full text-[rgba(217,228,252,0.35)]">3</h3>
                </div>
                <p className={`text-[12px] font-medium ${!reveal ? "mr-6" : "mr-0"}`}>
                  Get closer to the desert nature than ever before
                  <br />
                  and admire this unique, breathtaking landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col col-2">
          <div className="col-img col-img-1">
            <div className="col-img-wrapper">
              <ColImagePlaceholder label="Capsule — exterior at dusk" tone="dark" />
            </div>
          </div>
          <div className="col col-img-2 p-2">
            <div className="col-img-wrapper">
              <ColImagePlaceholder label="Panoramic window — interior" tone="blue" />
            </div>
          </div>
        </div>
        <div className="col col-3">
          <div className="col-content-wrapper">
            <h1 className="text-2xl font-bold leading-auto">
              Enjoy the view
              <br />
              through—the wide
              <br />
              panoramic glass
              <br />
              window
            </h1>
            <div
              className={`col-content-para flex items-center gap-4 justify-between ${
                reveal ? "ml-0" : "ml-6"
              }`}
            >
              <div className="flex items-center gap-0 justify-center">
                <h3 className="border-1 px-3 py-1 rounded-full text-[#d9e4fc]">
                  {reveal ? "3" : "2"}
                </h3>
                <h3 className="border-1 px-3 py-1 rounded-full text-[rgba(217,228,252,0.35)]">3</h3>
              </div>
              <p className="text-[12px] font-medium">
                Get closer to the desert nature than ever before
                <br />
                and admire this unique, breathtaking landscape.
              </p>
            </div>
          </div>
          <div className="col-content-wrapper-2">
            <h1 className="text-2xl font-bold leading-auto">
              Enjoy the view
              <br />
              through—the wide
              <br />
              panoramic glass
              <br />
              window
            </h1>
            <div className="col-content-para flex items-center gap-4 justify-between">
              <div className="flex items-center gap-0 justify-center" />
              <p className={`text-[12px] font-medium ${!reveal ? "mr-0" : "mr-6"}`}>
                Get closer to the desert nature than ever before
                <br />
                and admire this unique, breathtaking landscape.
              </p>
            </div>
          </div>
        </div>
        <div className="col col-4">
          <div className="col-img col-img-1">
            <div className="col-img-wrapper">
              <ColImagePlaceholder label="Capsule — exterior at dusk" tone="dark" />
            </div>
          </div>
        </div>
      </div>

      {/* Ported styles from the capsule project's index.css (.sticky-cols block) */}
      <style>{`
        .sticky-cols { padding: 0rem; }
        .sticky-cols .col {
          position: absolute;
          width: 50%;
          height: 100%;
          will-change: transform;
        }
        .sticky-cols .col h1 { color: #eef2ff; width: 60%; }
        .sticky-cols .col p { color: #aab2e0; width: auto; }
        .sticky-cols .col-2 { scale: 1; transform: translateX(100%); }
        .sticky-cols .col .col-img img,
        .sticky-cols .col .col-img .media-slot {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .sticky-cols .col-content,
        .sticky-cols .col-img {
          position: relative;
          width: 100%;
          height: 100%;
          padding: 0.5rem;
        }
        .sticky-cols .col-3 { transform: translateX(100%) translateY(100%); padding: 0.5rem; }
        .sticky-cols .col-4 { transform: translateX(100%) translateY(100%); }
        .sticky-cols .col-content-wrapper {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .sticky-cols .col-content-wrapper,
        .sticky-cols .col-img-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          background-color: rgba(217,228,252,0.05);
          border: 1px solid rgba(160,178,255,0.16);
          border-radius: 3rem;
          overflow: hidden;
        }
        .sticky-cols .col-content-wrapper-2 {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .sticky-cols .col-img-1,
        .sticky-cols .col-img-2 {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        .sticky-cols .col-img-2 { clip-path: polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%); transform: scale(1); }
        .sticky-cols .line { overflow: hidden; }
        .sticky-cols .line span { display: block; will-change: transform; }
      `}</style>
    </section>
  );
}
