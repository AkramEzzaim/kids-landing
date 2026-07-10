"use client";

import { useEffect, useState } from "react";

const SRC = "/media/faq-hero-loop.mp4";
const POSTER = "/media/faq-hero-poster.jpg";

/** Matte Higgsfield hero loop — dim, scrimmed, poster-only on reduced motion. */
export function FqHeroMedia() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    fetch(SRC, { method: "HEAD" })
      .then((res) => setReady(res.ok))
      .catch(() => {});
  }, []);

  if (!ready) return null;

  return (
    <div aria-hidden className="absolute inset-0 z-0">
      {reduced ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={POSTER} alt="" className="h-full w-full object-cover opacity-[0.28]" />
      ) : (
        <video
          className="h-full w-full object-cover opacity-[0.28]"
          src={SRC}
          poster={POSTER}
          muted
          loop
          autoPlay
          playsInline
          preload="none"
        />
      )}
      <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(6,8,28,0.55)_0%,rgba(6,8,28,0.85)_70%,#06081C_100%)]" />
    </div>
  );
}
