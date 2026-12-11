"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "./icons";
import { cn } from "@/lib/utils";

/**
 * Horizontal product rail: swipe on phones (cards peek past the edge), arrow buttons on desktop.
 * Children are the slides; each gets a width from `item`.
 */
export function Rail({ children, item = "w-[44%] sm:w-[31%] lg:w-[calc((100%-3*1rem)/4)] xl:w-[calc((100%-4*1rem)/5)]", label }: { children: ReactNode[]; item?: string; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [children]);

  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.9, behavior: "smooth" });

  return (
    <div className="relative">
      <ul
        ref={ref}
        aria-label={label}
        className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pt-1 pb-3 sm:gap-4 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children.map((c, i) => (
          <li key={i} className={cn("flex shrink-0 snap-start", item)}>
            {c}
          </li>
        ))}
      </ul>
      {(["prev", "next"] as const).map((k) => (
        <button
          key={k}
          type="button"
          aria-label={k === "prev" ? "Înapoi" : "Înainte"}
          onClick={() => go(k === "prev" ? -1 : 1)}
          disabled={k === "prev" ? edge.start : edge.end}
          className={cn(
            "absolute top-[38%] z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-brand shadow-pop transition-opacity hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-0 lg:grid",
            k === "prev" ? "-left-5" : "-right-5",
          )}
        >
          {k === "prev" ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
        </button>
      ))}
    </div>
  );
}
