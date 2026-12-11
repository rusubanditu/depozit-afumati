import { cn } from "@/lib/utils";

/**
 * Mark: a stack of three boards on an orange ground beam.
 * Boards take the current colour; the beam is the action colour.
 */
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="2" y="3" width="28" height="5" rx="1" fill="currentColor" />
      <rect x="6" y="10" width="24" height="5" rx="1" fill="currentColor" />
      <rect x="2" y="17" width="28" height="5" rx="1" fill="currentColor" />
      <rect x="0" y="26" width="32" height="6" rx="1" fill="var(--cta)" />
    </svg>
  );
}

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", inverted ? "text-white" : "text-brand", className)}>
      <Mark className="size-7 lg:size-9" />
      <span className="grid leading-none">
        <span className="text-[1.15rem] font-extrabold uppercase tracking-[0.02em] lg:text-[1.45rem]">Afumați</span>
        <span className={cn("mt-0.5 text-[0.6rem] font-semibold tracking-[0.03em] uppercase lg:text-[0.66rem]", inverted ? "text-white/75" : "text-steel")}>
          Materiale de construcții
        </span>
      </span>
    </span>
  );
}
