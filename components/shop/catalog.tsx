"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, destinations, products, type CategoryId, type Destination } from "@/content/catalog";
import { Search } from "@/components/ui/icons";
import { ProductCard } from "./product-card";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Filters live in the URL (?categorie=, ?lucrare=) so a filtered list can be shared. */
export function Catalog() {
  const sp = useSearchParams();
  const router = useRouter();
  const cat = (sp.get("categorie") as CategoryId | null) ?? null;
  const use = (sp.get("lucrare") as Destination | null) ?? null;
  const [q, setQ] = useState("");

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(sp.toString());
    if (v) next.set(k, v);
    else next.delete(k);
    const s = next.toString();
    router.replace(`/produse${s ? `?${s}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!use || p.uses.includes(use)) &&
        (!nq || norm(`${p.name} ${p.short} ${p.uses.map((u) => destinations[u]).join(" ")}`).includes(nq)),
    );
  }, [cat, use, q]);

  const usedDest = (Object.keys(destinations) as Destination[]).filter((d) => products.some((p) => p.uses.includes(d)));

  return (
    <section className="container-x pb-[var(--section-y)]">
      <div className="grid gap-6 border-t border-line pt-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-wrap lg:px-0">
            <button type="button" className="chip shrink-0" aria-pressed={!cat} onClick={() => setParam("categorie", null)}>
              Toate
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" className="chip shrink-0" aria-pressed={cat === c.id} onClick={() => setParam("categorie", cat === c.id ? null : c.id)}>
                {c.title}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 items-center gap-3 border-b border-line-strong lg:w-72">
            <Search className="size-5 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Caută: grinzi, OSB, gard…" className="w-full bg-transparent py-2 outline-none placeholder:text-steel" />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="type-label mr-2 text-muted">Lucrare</span>
          {usedDest.map((d) => (
            <button key={d} type="button" className="chip !min-h-9 !text-sm" aria-pressed={use === d} onClick={() => setParam("lucrare", use === d ? null : d)}>
              {destinations[d]}
            </button>
          ))}
        </div>
      </div>

      <p className="type-label mt-10 text-muted">
        {list.length} {list.length === 1 ? "produs" : "produse"}
      </p>
      {list.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-muted">
          Niciun produs pentru filtrele alese. Probabil îl avem sau îl aducem: sunați-ne, sau adăugați-l în listă ca „produs care nu e pe site”.
        </p>
      )}
    </section>
  );
}
