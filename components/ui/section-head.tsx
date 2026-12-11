import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "./icons";
import { cn } from "@/lib/utils";

/**
 * Store section head: title on the left, optional "see all" link on the right, short intro under it.
 * `index` and `label` are kept for older call sites; the label shows as a small kicker.
 */
export function SectionHead({
  label,
  title,
  aside,
  more,
  className,
}: {
  index?: string;
  label?: string;
  title: ReactNode;
  aside?: ReactNode;
  more?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      {label && <p className="type-label text-brand">{label}</p>}
      <div className="flex items-end justify-between gap-4">
        <h2 className="type-h2">{title}</h2>
        {more && (
          <Link href={more.href} className="flex shrink-0 items-center gap-0.5 text-sm font-bold text-brand hover:underline">
            {more.label}
            <ChevronRight className="size-4" />
          </Link>
        )}
      </div>
      {aside && <p className="max-w-[70ch] text-[0.95rem] text-muted">{aside}</p>}
    </div>
  );
}
