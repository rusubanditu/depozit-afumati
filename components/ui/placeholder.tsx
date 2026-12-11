"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<HTMLAttributes<HTMLElement>, "className"> & {
  /** what the final photo should show; doubles as the brief for AI generation and as fallback alt text */
  shot: string;
  /** photo under /public, e.g. "/images/hero/hero-site.jpg". Missing file → the flat ground stays. */
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  ratio?: string; // CSS aspect-ratio, e.g. "4 / 5"
  code?: string; // drawing reference, e.g. "IMG-A01"
  shutter?: boolean | "load";
  parallax?: boolean;
  className?: string;
  captionTop?: boolean;
};

/**
 * Image frame on a flat dark ground, with a mono caption stating the shot until the photo loads.
 * With `src`, the photo sits on top of the ground; the caption disappears once the photo has loaded.
 * If the file is missing, the ground and caption stay, so the page never shows a broken image.
 * The wrapper and data-* hooks are what the shutter + parallax motion uses.
 */
export function Placeholder({
  shot,
  src,
  alt,
  sizes = "100vw",
  priority,
  ratio = "4 / 3",
  code = "IMG",
  shutter = true,
  parallax,
  className,
  captionTop,
  ...rest
}: Props) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const img = useRef<HTMLImageElement>(null);

  // the server-rendered <img> may finish (or fail) before hydration attaches onLoad/onError
  useEffect(() => {
    const el = img.current;
    if (el?.complete) setState(el.naturalWidth > 0 ? "ok" : "error");
  }, [src]);

  const showPhoto = src && state !== "error";

  return (
    <figure
      className={cn("relative overflow-hidden bg-asphalt-2", className)}
      style={{ aspectRatio: ratio }}
      {...(shutter ? { "data-shutter": shutter === "load" ? "load" : "" } : {})}
      {...(parallax ? { "data-parallax": "" } : {})}
      {...rest}
    >
      <div data-parallax-inner className="absolute -inset-[10%]">
        <div data-shutter-inner className="absolute inset-0 bg-asphalt-2">
          {showPhoto && (
            <Image
              ref={img}
              src={src}
              alt={alt ?? shot}
              fill
              sizes={sizes}
              priority={priority}
              onLoad={() => setState("ok")}
              onError={() => setState("error")}
              className={cn("object-cover transition-opacity duration-700", state === "ok" ? "opacity-100" : "opacity-0")}
            />
          )}
        </div>
      </div>
      {state !== "ok" && (
        <figcaption className={cn("absolute inset-x-0 z-[1] flex items-end justify-between gap-4 p-4 sm:p-5", captionTop ? "top-4" : "bottom-0")}>
          <span className="type-label max-w-[32ch] text-[0.6875rem] leading-snug text-muted normal-case tracking-[0.02em]">
            <span className="mb-1 block uppercase tracking-[0.08em] text-fg">{code}</span>
            {shot}
          </span>
          {ratio !== "auto" && <span className="type-label shrink-0 text-[0.625rem] text-muted">{ratio.replace(/\s/g, "")}</span>}
        </figcaption>
      )}
      {shutter && (
        <div aria-hidden="true" className="absolute inset-0 z-[3] grid grid-rows-5">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} data-slat className="hidden origin-top bg-asphalt [.js-motion_&]:block" />
          ))}
        </div>
      )}
    </figure>
  );
}
