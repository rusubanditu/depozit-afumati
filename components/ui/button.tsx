import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Arrow } from "./icons";
import { cn } from "@/lib/utils";

type Variant = "signal" | "ghost" | "wa";
type Common = { children: ReactNode; variant?: Variant; size?: "md" | "sm"; icon?: ReactNode; className?: string };

const variantClass: Record<Variant, string> = { signal: "", ghost: "btn-ghost", wa: "btn-wa" };
const cls = (v: Variant, size: "md" | "sm", className?: string) => cn("btn", variantClass[v], size === "sm" && "btn-sm", className);

const Inner = ({ children, icon }: { children: ReactNode; icon?: ReactNode }) => (
  <>
    <span className="btn-label">{children}</span>
    <span className="btn-arrow">{icon ?? <Arrow />}</span>
  </>
);

/** Square button with an arrow block. Hover: fill slides in from the left, arrow nudges forward. */
export function Btn({ href, external, variant = "signal", size = "md", icon, className, children }: Common & { href: string; external?: boolean }) {
  const c = cls(variant, size, className);
  if (external || /^(tel:|mailto:|https?:)/.test(href))
    return (
      <a href={href} className={c} {...(external || href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  return (
    <Link href={href} className={c}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

/** Same look, as a <button>. */
export function ActionBtn({ variant = "signal", size = "md", icon, className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={cls(variant, size, className)} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
