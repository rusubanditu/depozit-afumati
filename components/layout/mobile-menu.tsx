"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, categoryImage, productImage, productsIn, usedDestinations, type CategoryId } from "@/content/catalog";
import { nav, site } from "@/content/site";
import { Cart, ChevronLeft, ChevronRight, Close, Phone, Pin } from "@/components/ui/icons";
import { lockScroll } from "@/components/motion/smooth-scroll";
import { mapsLink } from "@/content/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const Row = ({ href, img, label, sub, onClick }: { href?: string; img?: string; label: string; sub?: string; onClick: () => void }) => {
  const inner = (
    <>
      {img && (
        <span className="relative size-10 shrink-0 overflow-hidden rounded-md bg-surface-3">
          <Image src={img} alt="" fill sizes="40px" className="object-cover" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{label}</span>
        {sub && <span className="block text-xs text-muted">{sub}</span>}
      </span>
      <ChevronRight className="size-5 shrink-0 text-cta" />
    </>
  );
  const cls = "flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left";
  return href ? (
    <Link href={href} onClick={onClick} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
};

/**
 * Left drawer for phones. Blue head, quick contact rows, then "shop by": category or job.
 * A category opens its own panel with its products, like a store's department list.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [by, setBy] = useState<"categorie" | "lucrare">("categorie");
  const [cat, setCat] = useState<CategoryId | null>(null);
  const { count, ready, setOpen } = useCart();

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setCat(null), 300);
      return () => clearTimeout(t);
    }
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, onClose]);

  const current = cat ? categories.find((c) => c.id === cat)! : null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn("fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      <div
        ref={panel}
        id="meniu-mobil"
        role="dialog"
        aria-modal="true"
        aria-label="Meniul principal"
        inert={!open}
        data-lenis-prevent
        className={cn(
          "fixed inset-y-0 left-0 z-[61] flex w-[88%] max-w-sm flex-col bg-surface shadow-pop transition-transform duration-300 ease-set lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between bg-brand px-4 text-white">
          {current ? (
            <button type="button" onClick={() => setCat(null)} className="-ml-1 flex min-h-11 items-center gap-1 font-bold">
              <ChevronLeft className="size-5" /> Înapoi
            </button>
          ) : (
            <p className="font-bold">Meniul principal</p>
          )}
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Închide meniul" className="grid size-11 place-items-center">
            <Close className="size-6" />
          </button>
        </div>

        <div className="relative flex-1 overflow-hidden">
          {/* level 1 */}
          <div className={cn("absolute inset-0 overflow-y-auto overscroll-contain transition-transform duration-300 ease-set", current && "-translate-x-full")} inert={!!current}>
            <div className="grid gap-1 border-b border-line px-4 py-3">
              <a href={site.phone.href} className="flex min-h-11 items-center gap-3">
                <Phone className="size-5 text-brand" />
                <span>
                  <span className="block font-semibold">Sună la depozit</span>
                  <span className="tabular block text-xs text-muted">{site.phone.label}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setOpen(true);
                }}
                className="flex min-h-11 items-center gap-3 text-left"
              >
                <Cart className="size-5 text-brand" />
                <span>
                  <span className="block font-semibold">Lista mea de cerere</span>
                  <span className="block text-xs text-muted">{ready ? count : 0} poziții</span>
                </span>
              </button>
              <a href={mapsLink} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3">
                <Pin className="size-5 text-brand" />
                <span>
                  <span className="block font-semibold">Depozitul Afumați</span>
                  <span className="block text-xs text-muted">{site.address.street}</span>
                </span>
              </a>
            </div>

            <div className="px-4 pt-4 pb-3">
              <p className="mb-2 text-sm font-semibold text-muted">Cumpără după:</p>
              <div className="grid grid-cols-2 gap-2" role="tablist">
                {(["categorie", "lucrare"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={by === k}
                    onClick={() => setBy(k)}
                    className={cn(
                      "min-h-10 rounded-lg border text-sm font-bold capitalize",
                      by === k ? "border-brand bg-brand text-white" : "border-line-strong bg-surface text-brand",
                    )}
                  >
                    {k === "categorie" ? "Categorie" : "Lucrare"}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-line">
              {by === "categorie"
                ? categories.map((c) => <Row key={c.id} img={categoryImage(c.id)} label={c.title} sub={`${productsIn(c.id).length} produse`} onClick={() => setCat(c.id)} />)
                : usedDestinations.map((d) => (
                    <Row key={d.id} href={`/produse?lucrare=${d.id}`} img={d.image} label={d.label} sub={`${d.items.length} produse`} onClick={onClose} />
                  ))}
              <Row href="/produse" label="Toate produsele" onClick={onClose} />
            </div>

            <ul className="mt-2 border-t-8 border-surface-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {nav
                .filter((n) => n.href !== "/produse")
                .map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} onClick={onClose} className="flex min-h-12 items-center justify-between border-b border-line px-4 font-semibold">
                      {n.label}
                      <ChevronRight className="size-5 text-steel" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* level 2: one category */}
          <div className={cn("absolute inset-0 overflow-y-auto overscroll-contain bg-surface transition-transform duration-300 ease-set", current ? "translate-x-0" : "translate-x-full")} inert={!current}>
            {current && (
              <>
                <div className="border-b border-line px-4 py-4">
                  <p className="type-h3">{current.title}</p>
                  <p className="mt-1 text-sm text-muted">{current.body}</p>
                </div>
                <Link
                  href={`/produse?categorie=${current.id}`}
                  onClick={onClose}
                  className="flex min-h-12 items-center justify-between border-b border-line px-4 font-bold text-brand"
                >
                  Vezi toată categoria
                  <ChevronRight className="size-5" />
                </Link>
                {productsIn(current.id).map((p) => (
                  <Row key={p.slug} href={`/produse/${p.slug}`} img={productImage(p.slug)} label={p.name} onClick={onClose} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
