"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, destinations, products, productsIn, usedDestinations, type CategoryId, type Destination } from "@/content/catalog";
import { Breadcrumbs } from "@/components/page/page-head";
import { Close, Phone, Search } from "@/components/ui/icons";
import { matches } from "@/components/layout/search-box";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

/**
 * Store listing: left filter column on desktop (category, job), pills + job select on phones.
 * Filters live in the URL (?categorie=, ?lucrare=, ?q=) so a filtered list can be shared.
 */
export function Catalog() {
  const sp = useSearchParams();
  const router = useRouter();
  const cat = (sp.get("categorie") as CategoryId | null) ?? null;
  const use = (sp.get("lucrare") as Destination | null) ?? null;
  const urlQ = sp.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  // a new ?q= from the header search replaces what was typed here
  const [lastQ, setLastQ] = useState(urlQ);
  if (urlQ !== lastQ) {
    setLastQ(urlQ);
    setQ(urlQ);
  }

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(sp.toString());
    if (v) next.set(k, v);
    else next.delete(k);
    const s = next.toString();
    router.replace(`/produse${s ? `?${s}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => matches(q).filter((p) => (!cat || p.category === cat) && (!use || p.uses.includes(use))), [cat, use, q]);

  const catObj = categories.find((c) => c.id === cat);
  const title = catObj?.title ?? (use ? destinations[use] : urlQ ? `Rezultate pentru „${urlQ}”` : "Toate produsele");
  const filters = [
    cat && { k: "categorie", label: catObj?.title },
    use && { k: "lucrare", label: destinations[use] },
    q.trim() && { k: "q", label: `„${q.trim()}”` },
  ].filter(Boolean) as { k: string; label: string }[];

  const sideLink = (active: boolean) =>
    cn("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[0.92rem]", active ? "bg-brand/10 font-bold text-brand" : "hover:bg-surface-2");

  return (
    <div className="container-x pt-4 lg:pt-5">
      <Breadcrumbs items={catObj ? [{ href: "/produse", label: "Produse" }, { label: catObj.title }] : [{ label: "Produse" }]} />
      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 className="type-display">{title}</h1>
        <span className="text-sm text-muted">
          {list.length} {list.length === 1 ? "produs" : "produse"}
        </span>
      </div>
      {catObj && <p className="mt-1 max-w-[70ch] text-muted">{catObj.body}</p>}

      <div className="mt-5 grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        {/* desktop sidebar */}
        <aside className="card hidden p-3 lg:sticky lg:top-[calc(var(--header-h)+16px)] lg:block">
          <p className="px-3 pt-1 pb-2 text-sm font-bold">Categorii</p>
          <ul>
            <li>
              <button type="button" onClick={() => setParam("categorie", null)} className={sideLink(!cat)}>
                Toate <span className="text-xs text-muted">{products.length}</span>
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setParam("categorie", cat === c.id ? null : c.id)} className={sideLink(cat === c.id)}>
                  {c.title} <span className="text-xs text-muted">{productsIn(c.id).length}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-line px-3 pt-4 pb-2 text-sm font-bold">Lucrare</p>
          <ul>
            {usedDestinations.map((d) => (
              <li key={d.id}>
                <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-[0.92rem] hover:bg-surface-2">
                  <input type="checkbox" checked={use === d.id} onChange={() => setParam("lucrare", use === d.id ? null : d.id)} className="size-4 accent-[var(--brand)]" />
                  <span className="flex-1">{d.label}</span>
                  <span className="text-xs text-muted">{d.items.length}</span>
                </label>
              </li>
            ))}
          </ul>
          <a href={site.phone.href} className="mt-4 flex items-center gap-3 rounded-lg bg-surface-2 p-3 text-sm">
            <Phone className="size-5 shrink-0 text-brand" />
            <span>
              Nu găsiți ce căutați?
              <span className="tabular block font-bold text-brand">{site.phone.label}</span>
            </span>
          </a>
        </aside>

        <section aria-label="Produse">
          {/* toolbar: phones get pills + select, everyone gets the in-list search */}
          <div className="grid gap-3">
            <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:hidden">
              <button type="button" className="chip shrink-0 !min-h-10 !rounded-full !text-sm" aria-pressed={!cat} onClick={() => setParam("categorie", null)}>
                Toate
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip shrink-0 !min-h-10 !rounded-full !text-sm"
                  aria-pressed={cat === c.id}
                  onClick={() => setParam("categorie", cat === c.id ? null : c.id)}
                >
                  {c.title}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 focus-within:border-brand">
                <Search className="size-5 shrink-0 text-steel" />
                <span className="sr-only">Caută în listă</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onBlur={() => q !== urlQ && setParam("q", q.trim() || null)}
                  onKeyDown={(e) => e.key === "Enter" && setParam("q", q.trim() || null)}
                  placeholder="Caută în listă…"
                  className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-steel"
                />
              </label>
              <label className="lg:hidden">
                <span className="sr-only">Lucrare</span>
                <select
                  value={use ?? ""}
                  onChange={(e) => setParam("lucrare", e.target.value || null)}
                  className="h-11 max-w-[42vw] rounded-lg border border-line-strong bg-surface px-2 text-sm font-semibold"
                >
                  <option value="">Lucrare: toate</option>
                  {usedDestinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {filters.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {filters.map((f) => (
                  <button
                    key={f.k}
                    type="button"
                    onClick={() => {
                      if (f.k === "q") setQ("");
                      setParam(f.k, null);
                    }}
                    className="flex min-h-8 items-center gap-1.5 rounded-full bg-brand/10 px-3 text-sm font-semibold text-brand hover:bg-brand/20"
                  >
                    {f.label}
                    <Close className="size-3.5" />
                  </button>
                ))}
                <button type="button" onClick={() => (setQ(""), router.replace("/produse", { scroll: false }))} className="text-sm font-semibold text-muted underline hover:text-ink">
                  Șterge filtrele
                </button>
              </div>
            )}
          </div>

          {list.length ? (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {list.map((p, i) => (
                <li key={p.slug} className="flex">
                  <ProductCard p={p} index={i} className="w-full" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="card mt-4 grid justify-items-start gap-3 p-6">
              <p className="font-bold">Niciun produs pentru filtrele alese.</p>
              <p className="text-muted">Probabil îl avem sau îl aducem: sunați-ne, sau adăugați-l în listă ca „produs care nu e pe site”.</p>
              <a href={site.phone.href} className="btn btn-blue">
                <Phone className="size-5" /> {site.phone.label}
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
