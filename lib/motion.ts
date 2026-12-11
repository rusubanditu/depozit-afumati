/**
 * Motion language: "built, not decorated".
 * Mechanical and decisive. Things land, lock and hold, like a beam set on its bearing.
 * No float, no bounce. Short travel, heavy ease-out, tight stagger.
 */
export const ease = {
  set: "power4.out", // elements landing into place
  lift: "expo.out", // text lines rising out of their course
  slide: "power3.inOut", // shutters, panels, wipes
  none: "none",
} as const;

export const dur = { xs: 0.2, s: 0.4, m: 0.65, l: 0.9, xl: 1.2 } as const;

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 1024px)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(REDUCED).matches;
