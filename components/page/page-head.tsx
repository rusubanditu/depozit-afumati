import type { ReactNode } from "react";

/** Inner-page head: index label, big title, one line. Sits under the fixed header. */
export function PageHead({ label, title, lead, children }: { label: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="container-x pt-[calc(var(--header-h)+56px)] pb-12 lg:pt-[calc(var(--header-h)+96px)] lg:pb-16">
      <p className="type-label text-muted" data-fade="load">
        {label}
      </p>
      <h1 className="type-display mt-6 max-w-[16ch]" data-split="load">
        {title}
      </h1>
      {lead && (
        <p className="type-lead mt-8 max-w-[56ch] text-muted" data-fade="load" data-delay="0.2">
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
