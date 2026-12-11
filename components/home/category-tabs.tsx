"use client";

import { useState } from "react";
import { categories, productsIn, type CategoryId } from "@/content/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { Rail } from "@/components/ui/rail";
import { cn } from "@/lib/utils";

/** "Recomandări pe categorii": category pills over a product rail. */
export function CategoryTabs() {
  const [cat, setCat] = useState<CategoryId>(categories[0].id);
  const list = productsIn(cat);
  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Categorii" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={cn(
              "min-h-10 shrink-0 rounded-lg border px-4 text-sm font-bold transition-colors",
              cat === c.id ? "border-brand bg-brand text-white" : "border-line-strong bg-surface text-ink hover:border-brand",
            )}
          >
            {c.title}
          </button>
        ))}
      </div>
      <Rail key={cat} label={`Produse: ${categories.find((c) => c.id === cat)?.title}`}>
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} index={i} className="w-full" />
        ))}
      </Rail>
    </div>
  );
}
