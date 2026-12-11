"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { REDUCED } from "@/lib/motion";

let lenis: Lenis | null = null;

/** Stop/start smooth scroll while an overlay (menu) is open. */
export const lockScroll = (locked: boolean) => {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
};

export const scrollToTarget = (target: string | HTMLElement) => {
  const offset = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0);
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.2 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: "smooth" });
};

/**
 * Lenis on GSAP's ticker. Wheel is smoothed, touch stays native (phones feel like phones).
 * Off entirely under prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    (window as unknown as { __motion: boolean }).__motion = true;
    const reduced = window.matchMedia(REDUCED).matches;
    if (reduced) {
      document.documentElement.classList.remove("js-motion");
      return;
    }

    lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // same-page anchors (/#id or #id): smooth with header offset
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#") return;
      const el = document.querySelector<HTMLElement>(url.hash);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", url.hash);
      scrollToTarget(el);
    };
    document.addEventListener("click", onClick);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
