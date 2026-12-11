"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Cart, Grid, Home, Phone } from "@/components/ui/icons";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { openMenu } from "./header";

/**
 * Phones: app-style bottom bar, always there: home, categories drawer, call, request list.
 * Desktop: a floating list button once the list has something in it.
 * Both hide on the list page, which has its own send button.
 */
export function MobileBar() {
  const { count, setOpen, ready } = useCart();
  const path = usePathname();
  const onCart = path?.startsWith("/cos");
  const n = ready ? count : 0;
  const item = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.68rem] font-semibold";

  return (
    <>
      <nav
        aria-label="Bara rapidă"
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_-8px_rgb(16_24_40/0.18)] lg:hidden",
          onCart && "hidden",
        )}
      >
        <Link href="/" className={cn(item, path === "/" ? "text-brand" : "text-ink")}>
          <Home className="size-6" />
          Acasă
        </Link>
        <button type="button" onClick={openMenu} className={cn(item, "text-ink")}>
          <Grid className="size-6" />
          Categorii
        </button>
        <a href={site.phone.href} className={cn(item, "text-ink")} aria-label={`Sună: ${site.phone.label}`}>
          <Phone className="size-6" />
          Sună
        </a>
        <button type="button" onClick={() => setOpen(true)} className={cn(item, "text-ink")}>
          <span className="relative">
            <Cart className="size-6" />
            <span className="tabular absolute -top-1.5 -right-2.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-cta px-1 text-[0.65rem] font-bold text-white">
              {n}
            </span>
          </span>
          Lista mea
        </button>
      </nav>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Lista de cerere, ${n} poziții`}
        className={cn(
          "fixed right-6 bottom-6 z-40 hidden min-h-14 items-center gap-3 rounded-full bg-cta px-6 font-bold text-white shadow-pop transition-transform duration-200 hover:scale-105",
          n > 0 && !onCart && "lg:flex",
        )}
      >
        <Cart /> Lista mea
        <span className="tabular grid min-w-7 place-items-center rounded-full bg-white px-1.5 py-0.5 text-sm text-cta-deep">{n}</span>
      </button>
    </>
  );
}
