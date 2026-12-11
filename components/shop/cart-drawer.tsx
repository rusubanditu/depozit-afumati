"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { fmtNum, lineComplete, totalVolume } from "@/lib/shop";
import { lockScroll } from "@/components/motion/smooth-scroll";
import { Close, Check, WhatsApp } from "@/components/ui/icons";
import { Btn } from "@/components/ui/button";
import { LineItem } from "./line-item";
import { cn } from "@/lib/utils";

/** Side panel with the request list. Esc / backdrop close. The send step lives on /cos. */
export function CartDrawer() {
  const { open, setOpen, lines, toast } = useCart();
  const incomplete = lines.filter((l) => !lineComplete(l)).length;
  const vol = totalVolume(lines);
  const closeRef = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  // close on route change
  useEffect(() => {
    setOpen(false);
  }, [path, setOpen]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, setOpen]);

  return (
    <>
      {/* toast */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "fixed left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 bg-paper px-4 py-3 text-sm font-semibold text-asphalt shadow-2xl transition-all duration-300",
          "bottom-20 lg:bottom-8",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <Check className="size-4 shrink-0" />
        <span className="max-w-[60vw] truncate">{toast}</span>
        <button type="button" onClick={() => setOpen(true)} className="link-line shrink-0 uppercase">
          Vezi lista
        </button>
      </div>

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn("fixed inset-0 z-[65] bg-black/60 transition-opacity duration-300", open ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Lista de cerere"
        inert={!open}
        data-lenis-prevent
        className={cn(
          "fixed inset-y-0 right-0 z-[66] flex w-full max-w-[480px] flex-col border-l border-line bg-asphalt-2 transition-transform duration-500 ease-slide",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-5">
          <p className="type-label">
            <span className="text-signal">Listă</span> · {lines.length} {lines.length === 1 ? "poziție" : "poziții"}
          </p>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2 text-sm font-semibold uppercase">
            Închide <Close className="size-5 text-signal" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="grid flex-1 place-content-center gap-6 px-8 text-center">
            <p className="type-h3">Lista e goală.</p>
            <p className="text-muted">Alegeți produsul, dimensiunile și cantitatea, apoi trimiteți toată lista pe WhatsApp. Vă răspundem cu prețul și termenul de livrare.</p>
            <Btn href="/produse" className="mx-auto">
              Vezi produsele
            </Btn>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-5">
              {lines.map((l) => (
                <LineItem key={l.key} l={l} />
              ))}
            </ul>
            <div className="grid shrink-0 gap-3 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {incomplete > 0 ? (
                <p className="text-sm text-oxide">
                  {incomplete === 1 ? "O poziție nu e completă" : `${incomplete} poziții nu sunt complete`}: alegeți dimensiunile lipsă sau cantitatea, ori ștergeți-o.
                </p>
              ) : (
                <p className="text-sm text-muted">
                  {vol > 0 && <span className="tabular font-semibold text-fg">≈ {fmtNum(vol)} mc lemn · </span>}
                  Pasul următor: nume, telefon, adresă. Mesajul de WhatsApp se scrie singur.
                </p>
              )}
              <Btn href="/cos" variant="wa" icon={<WhatsApp />} className="w-full">
                Continuă spre trimitere
              </Btn>
              <Link href="/produse" onClick={() => setOpen(false)} className="py-2 text-center text-sm font-semibold uppercase text-muted hover:text-fg">
                Mai adaug produse
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
