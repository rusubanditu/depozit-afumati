"use client";

import { useState } from "react";
import { findProduct, packs, type Pack } from "@/content/catalog";
import { useCart } from "@/lib/cart";
import { fmtNum, optionsText } from "@/lib/shop";
import { ActionBtn } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";
import { Qty } from "@/components/shop/qty";
import { cn } from "@/lib/utils";

const wholeUnits = ["buc", "bară", "sac", "palet", "big-bag", "placă"];
const scaled = (qty: number, unit: string, f: number) => {
  const v = qty * f;
  return wholeUnits.includes(unit) ? Math.max(1, Math.ceil(v)) : Math.max(0.1, Math.round(v * 10) / 10);
};

/** Adaos uzual pe șantier pentru tăieturi, capete și bucăți respinse. */
const WASTE = 0.1;

/**
 * One pack: the customer types the real size (m², ml), quantities scale, everything goes into the list in one tap.
 * Size starts empty: no list is built from a size we guessed.
 */
function PackCard({ pack }: { pack: Pack }) {
  const { addMany } = useCart();
  const [size, setSize] = useState<number | null>(null);
  const [waste, setWaste] = useState(false);
  const f = size ? (size / pack.base.value) * (waste ? 1 + WASTE : 1) : 0;

  const lines = pack.lines.map((l) => {
    const p = findProduct(l.slug)!;
    return {
      slug: l.slug,
      kind: "product" as const,
      name: p.name,
      options: l.options,
      qty: f ? scaled(l.qty, l.unit, f) : 0,
      unit: l.unit,
      note: `${pack.name.toLowerCase()}, ${fmtNum(size ?? 0)} ${pack.base.unit}${waste ? ", cu 10% pierderi" : ""}`,
    };
  });

  return (
    <article id={pack.id} className="flex scroll-mt-[calc(var(--header-h)+24px)] flex-col border border-line bg-asphalt">
      <div className="grid gap-2 border-b border-line p-5">
        <h3 className="type-h3 uppercase">{pack.name}</h3>
        <p className="text-muted">{pack.short}</p>
      </div>
      <div className="grid gap-3 border-b border-line p-5">
        <span className="type-label text-muted">{pack.base.label}</span>
        <div className="flex flex-wrap items-center gap-3">
          <Qty value={size} unit={pack.base.unit} step={1} onChange={setSize} label={pack.base.label} />
          <span className="font-medium">{pack.base.unit}</span>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={waste} onChange={(e) => setWaste(e.target.checked)} className="size-5 accent-[var(--signal)]" />
          Adaugă 10% pentru tăieturi și pierderi
        </label>
      </div>
      <ul className={cn("flex-1 divide-y divide-line transition-opacity", !f && "opacity-50")}>
        {lines.map((l, i) => (
          <li key={i} className="grid grid-cols-[1fr_auto] gap-4 px-5 py-3 text-sm">
            <span>
              <span className="font-medium">{l.name}</span>
              <span className="block text-muted">{optionsText(l.options, l.slug)}</span>
            </span>
            <span className="tabular self-center font-semibold whitespace-nowrap">{f ? `${fmtNum(l.qty)} ${l.unit}` : `— ${l.unit}`}</span>
          </li>
        ))}
      </ul>
      <div className="grid gap-2 p-5">
        <ActionBtn onClick={() => addMany(lines, pack.name)} icon={<Plus />} disabled={!f} className="w-full">
          Adaugă pachetul
        </ActionBtn>
        {!f && <p className="text-center text-sm text-muted">Introduceți {pack.base.label.toLowerCase()}.</p>}
      </div>
    </article>
  );
}

export function Packs({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 xl:grid-cols-4", className)} data-build>
      {packs.map((p) => (
        <PackCard key={p.id} pack={p} />
      ))}
    </div>
  );
}
