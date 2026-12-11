"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Cart, Phone } from "@/components/ui/icons";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

/**
 * Two ways in, never more: call (questions, not sure what to pick) or open the list (exact products → WhatsApp).
 * There is no free WhatsApp button: a WhatsApp request always comes from the list, with sizes and quantities.
 * Phones: bar at the bottom. Desktop: a floating list button once the list has something in it.
 * Both hide on the list page, which has its own send button.
 */
export function MobileBar() {
  const [show, setShow] = useState(false);
  const { count, setOpen, ready } = useCart();
  const path = usePathname();
  const onCart = path?.startsWith("/cos");
  const n = ready ? count : 0;

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-asphalt pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-slide lg:hidden",
          (show || n > 0) && !onCart ? "translate-y-0" : "translate-y-full",
        )}
        inert={!(show || n > 0) || onCart}
      >
        <a href={site.phone.href} className="flex min-h-14 items-center justify-center gap-2 font-semibold uppercase text-paper" aria-label={`Sună: ${site.phone.label}`}>
          <Phone className="size-5 text-signal" />
          Sună
        </a>
        <button type="button" onClick={() => setOpen(true)} className="flex min-h-14 items-center justify-center gap-2 bg-signal px-4 font-semibold uppercase text-asphalt">
          <Cart />
          {n > 0 ? "Trimite cererea" : "Lista mea"}
          <span className="tabular grid min-w-6 place-items-center bg-asphalt px-1 text-xs text-signal">{n}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Lista de cerere, ${n} poziții`}
        className={cn(
          "fixed right-6 bottom-6 z-40 hidden min-h-14 items-center gap-3 bg-signal px-5 font-semibold uppercase text-asphalt shadow-[0_10px_30px_-8px_rgb(255_190_11/0.5)] transition-transform duration-300 hover:scale-105",
          n > 0 && !onCart && "lg:flex",
        )}
      >
        <Cart /> Lista mea
        <span className="tabular grid min-w-7 place-items-center bg-asphalt px-1 py-0.5 text-sm text-signal">{n}</span>
      </button>
    </>
  );
}
