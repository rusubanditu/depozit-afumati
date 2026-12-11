import { cn } from "@/lib/utils";

/**
 * Mark: a stack of three boards on a yellow ground beam.
 * The ground is the only yellow part: the stock sits on it.
 */
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="2" y="3" width="28" height="5" fill="currentColor" />
      <rect x="6" y="10" width="24" height="5" fill="currentColor" />
      <rect x="2" y="17" width="28" height="5" fill="currentColor" />
      <rect x="0" y="26" width="32" height="6" fill="var(--signal)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark className="size-7 lg:size-8" />
      <span className="grid leading-none">
        <span className="text-[1.2rem] font-bold uppercase tracking-[0.04em] lg:text-[1.4rem]">Afumați</span>
        <span className="type-label mt-1 text-[0.58rem] text-muted">Materiale de construcții</span>
      </span>
    </span>
  );
}
