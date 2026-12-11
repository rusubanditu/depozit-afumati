import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Swiss section head: index number and label in the left column, heading and short intro on the grid to the right. */
export function SectionHead({
  index,
  label,
  title,
  aside,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10 lg:pt-8", className)}>
      <p className="type-label flex gap-3 text-muted lg:col-span-3" data-fade>
        <span className="text-signal">{index}</span>
        {label}
      </p>
      <div className="grid gap-6 lg:col-span-9">
        <h2 className="type-h2 max-w-[18ch]" data-split>
          {title}
        </h2>
        {aside && (
          <p className="type-lead max-w-[52ch] text-muted" data-fade data-delay="0.15">
            {aside}
          </p>
        )}
      </div>
    </div>
  );
}
