"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { categories, destinations, productImage, products } from "@/content/catalog";
import { Search } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Same matching rule as the catalog: name, short line, category and uses, accents ignored. */
export const matches = (q: string) => {
  const nq = norm(q.trim());
  if (!nq) return products;
  return products.filter((p) => {
    const cat = categories.find((c) => c.id === p.category)?.title ?? "";
    return norm(`${p.name} ${p.short} ${cat} ${p.uses.map((u) => destinations[u]).join(" ")}`).includes(nq);
  });
};

/**
 * Header search: wide field with an orange button. Typing shows up to six products with photo;
 * Enter (or the button) opens the catalog filtered by the text.
 */
export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLFormElement>(null);
  const listId = useId();

  const hits = useMemo(() => (q.trim() ? matches(q).slice(0, 6) : []), [q]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQ("");
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(href);
  };

  return (
    <form
      ref={box}
      role="search"
      className={cn("relative", className)}
      onSubmit={(e) => {
        e.preventDefault();
        if (active >= 0 && hits[active]) return go(`/produse/${hits[active].slug}`);
        go(q.trim() ? `/produse?q=${encodeURIComponent(q.trim())}` : "/produse");
      }}
    >
      <div className="flex h-11 overflow-hidden rounded-lg border-2 border-cta bg-surface focus-within:shadow-[0_0_0_3px_rgb(242_140_0/0.2)] lg:h-12">
        <label htmlFor={`${listId}-q`} className="sr-only">
          Caută produse
        </label>
        <input
          id={`${listId}-q`}
          type="search"
          value={q}
          autoComplete="off"
          placeholder="Caută: grinzi, OSB, scândură…"
          role="combobox"
          aria-expanded={open && hits.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, hits.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, -1));
            } else if (e.key === "Escape") setOpen(false);
          }}
          className="min-w-0 flex-1 bg-transparent px-3 text-[0.95rem] outline-none placeholder:text-steel [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="submit" aria-label="Caută" className="grid w-12 shrink-0 place-items-center bg-cta text-white transition-colors hover:bg-cta-deep lg:w-14">
          <Search className="size-5" />
        </button>
      </div>

      {open && q.trim() && (
        <div className="absolute inset-x-0 top-full z-[70] mt-1.5 overflow-hidden rounded-lg border border-line bg-surface shadow-pop">
          {hits.length ? (
            <ul id={listId} role="listbox" aria-label="Rezultate">
              {hits.map((p, i) => (
                <li key={p.slug} role="option" aria-selected={i === active}>
                  <Link
                    href={`/produse/${p.slug}`}
                    onClick={() => go(`/produse/${p.slug}`)}
                    className={cn("flex items-center gap-3 px-3 py-2 hover:bg-surface-2", i === active && "bg-surface-2")}
                  >
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-surface-3">
                      <Image src={productImage(p.slug)} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{p.name}</span>
                      <span className="block truncate text-xs text-muted">{categories.find((c) => c.id === p.category)?.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-muted">Niciun produs găsit. Sunați-ne: probabil îl avem sau îl aducem.</p>
          )}
          <button type="submit" className="block w-full border-t border-line px-4 py-2.5 text-left text-sm font-semibold text-brand hover:bg-surface-2">
            Vezi toate rezultatele pentru „{q.trim()}”
          </button>
        </div>
      )}
    </form>
  );
}
