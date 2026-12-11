"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MOTION_OK, REDUCED, dur, ease } from "@/lib/motion";

type RevealProps<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/**
 * One GSAP scope per section. Children opt in with data attributes:
 *  [data-split]          lines rise out of a mask, like courses laid one on another. ="load" plays on mount
 *  [data-fade]           short rise + fade (16px)
 *  [data-build]          direct children land in sequence (stagger 0.06)
 *  [data-draw]           a line draws from its origin (scaleX). ="y" draws vertically
 *  [data-count]          number counts up to its value
 *  [data-shutter]        placeholder/image opens like formwork: 5 slats lift away
 *  [data-parallax]       inner [data-parallax-inner] drifts -8% to 8% while in view
 *  [data-delay]          seconds, on any of the above
 */
export function Reveal<T extends ElementType = "section">({ as, children, ...rest }: RevealProps<T>) {
  const Tag = (as ?? "section") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
      const delayOf = (el: HTMLElement) => parseFloat(el.dataset.delay || "0");
      const onLoad = (v?: string) => v === "load";
      const st = (el: HTMLElement, start = "top 86%") => ({ trigger: el, start, once: true });
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        q("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: dur.l,
                ease: ease.lift,
                stagger: 0.08,
                delay: delayOf(el),
                scrollTrigger: onLoad(el.dataset.split) ? undefined : st(el),
              });
            },
          });
        });

        q("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: dur.m, ease: ease.set, delay: delayOf(el), scrollTrigger: onLoad(el.dataset.fade) ? undefined : st(el, "top 90%") },
          );
        });

        q("[data-build]").forEach((el) => {
          gsap.fromTo(
            el.children,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: dur.m,
              ease: ease.set,
              stagger: 0.06,
              delay: delayOf(el),
              scrollTrigger: onLoad(el.dataset.build) ? undefined : st(el, "top 88%"),
            },
          );
        });

        q("[data-draw]").forEach((el) => {
          const vertical = el.dataset.draw === "y";
          gsap.fromTo(
            el,
            vertical ? { scaleY: 0 } : { scaleX: 0 },
            {
              ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
              transformOrigin: vertical ? "top" : "left",
              duration: dur.xl,
              ease: ease.slide,
              delay: delayOf(el),
              scrollTrigger: st(el, "top 92%"),
            },
          );
        });

        q("[data-count]").forEach((el) => {
          const end = parseFloat(el.dataset.count || "0");
          const obj = { v: 0 };
          const fmt = (v: number) => Math.round(v).toLocaleString("ro-RO");
          el.textContent = "0";
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: "power3.out",
            delay: delayOf(el),
            scrollTrigger: st(el, "top 92%"),
            onUpdate: () => {
              el.textContent = fmt(obj.v);
            },
          });
        });

        q("[data-shutter]").forEach((el) => {
          const slats = el.querySelectorAll("[data-slat]");
          const inner = el.querySelector("[data-shutter-inner]");
          const tl = gsap.timeline({ delay: delayOf(el), scrollTrigger: onLoad(el.dataset.shutter) ? undefined : st(el, "top 82%") });
          tl.to(slats, { scaleY: 0, duration: dur.m, ease: ease.slide, stagger: { each: 0.07, from: "start" } });
          if (inner) tl.fromTo(inner, { scale: 1.12 }, { scale: 1, duration: dur.xl, ease: ease.set }, 0);
        });

        q("[data-parallax]").forEach((el) => {
          const inner = el.querySelector("[data-parallax-inner]");
          if (!inner) return;
          gsap.fromTo(
            inner,
            { yPercent: -8 },
            { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      mm.add(REDUCED, () => {
        gsap.set(q("[data-split], [data-fade]"), { visibility: "visible", autoAlpha: 1 });
        q("[data-build]").forEach((el) => gsap.set(el.children, { visibility: "visible", autoAlpha: 1 }));
        gsap.set(q("[data-slat]"), { scaleY: 0 });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
