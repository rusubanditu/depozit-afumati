import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "@/components/ui/icons";

export type Crumb = { href?: string; label: string };

/** Breadcrumb trail: Acasă › … › current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ href: "/", label: "Acasă" }, ...items];
  return (
    <nav aria-label="Navigare" className="no-scrollbar overflow-x-auto">
      <ol className="flex items-center gap-1 text-[0.8rem] whitespace-nowrap text-muted">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5 text-steel" />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="hover:text-brand hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current={i === all.length - 1 ? "page" : undefined} className={i === all.length - 1 ? "font-semibold text-ink" : undefined}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Inner-page head: breadcrumb, title, one line. `label` becomes the breadcrumb when no crumbs are given. */
export function PageHead({ label, title, lead, crumbs, children }: { label: string; title: ReactNode; lead?: ReactNode; crumbs?: Crumb[]; children?: ReactNode }) {
  return (
    <header className="container-x pt-4 pb-6 lg:pt-5 lg:pb-8">
      <Breadcrumbs items={crumbs ?? [{ label }]} />
      <h1 className="type-display mt-4">{title}</h1>
      {lead && <p className="type-lead mt-2 max-w-[70ch] text-muted">{lead}</p>}
      {children}
    </header>
  );
}
