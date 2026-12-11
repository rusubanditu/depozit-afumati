"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { customSlug, customUnits, equivalent, missingOptions, optionsText, type CartLine } from "@/lib/shop";
import { ActionBtn } from "@/components/ui/button";
import { Plus, Trash } from "@/components/ui/icons";
import { Qty } from "./qty";
import { cn } from "@/lib/utils";

const hrefFor = (l: CartLine) => (l.kind === "service" ? `/firme#${l.slug}` : l.kind === "product" ? `/produse/${l.slug}` : null);

/**
 * One list row, shared by the drawer and the list page.
 * A row that is not complete (missing a size, quantity 0) says so in place and blocks sending until fixed.
 */
export function LineItem({ l, index, withNote }: { l: CartLine; index?: number; withNote?: boolean }) {
  const { update, remove } = useCart();
  const [noteOpen, setNoteOpen] = useState(!!l.note);
  const miss = missingOptions(l);
  const href = hrefFor(l);
  const eq = equivalent(l);

  return (
    <li className={cn("grid gap-3 border-b border-line py-5", miss.length > 0 || !(l.qty > 0) ? "bg-oxide/5" : "")}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          {index !== undefined && <span className="type-label pt-1 text-steel">{String(index + 1).padStart(2, "0")}</span>}
          <div>
            {href ? (
              <Link href={href} className="font-semibold hover:text-signal">
                {l.name}
              </Link>
            ) : (
              <p className="font-semibold">{l.name}</p>
            )}
            {Object.keys(l.options).length > 0 && <p className="mt-1 text-sm text-muted">{optionsText(l.options, l.slug)}</p>}
            {l.kind === "service" && <p className="type-label mt-2 text-[0.625rem] text-signal">Serviciu firme</p>}
            {l.kind === "custom" && <p className="type-label mt-2 text-[0.625rem] text-signal">Nu e pe site · scris de dvs.</p>}
            {miss.length > 0 && href && (
              <p className="mt-2 text-sm text-oxide">
                Lipsește: {miss.join(", ")}.{" "}
                <Link href={href} className="link-line font-semibold">
                  Alegeți pe pagina produsului
                </Link>
              </p>
            )}
          </div>
        </div>
        <button type="button" onClick={() => remove(l.key)} aria-label={`Șterge ${l.name}`} className="grid size-11 shrink-0 place-items-center text-muted hover:text-oxide">
          <Trash className="size-5" />
        </button>
      </div>

      {l.kind !== "service" && (
        <div className={cn("flex flex-wrap items-center gap-3", index !== undefined && "pl-10")}>
          <Qty value={l.qty > 0 ? l.qty : null} unit={l.unit} invalid={!(l.qty > 0)} onChange={(v) => update(l.key, { qty: v ?? 0 })} />
          <span className="font-medium">{l.unit}</span>
          {eq && <span className="tabular text-sm text-muted">{eq}</span>}
          {!(l.qty > 0) && <span className="text-sm text-oxide">Introduceți cantitatea</span>}
        </div>
      )}

      {withNote &&
        (noteOpen ? (
          <input
            value={l.note ?? ""}
            onChange={(e) => update(l.key, { note: e.target.value })}
            placeholder="ex. tăiat la 2,70 m, tratat, livrare separată"
            aria-label={`Mențiune pentru ${l.name}`}
            className={cn("border-b border-line bg-transparent py-2 text-sm outline-none placeholder:text-steel focus:border-signal", index !== undefined && "ml-10")}
          />
        ) : (
          <button type="button" onClick={() => setNoteOpen(true)} className={cn("w-fit text-sm font-semibold text-muted hover:text-fg", index !== undefined && "ml-10")}>
            + Mențiune (tăiere, tratament…)
          </button>
        ))}
    </li>
  );
}

/**
 * For items the site does not list (contractors' lists always have some): plain description, quantity, unit.
 * Lands in the same list and in its own block of the WhatsApp message.
 */
export function AddCustom() {
  const { add } = useCart();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [qty, setQty] = useState<number | null>(null);
  const [unit, setUnit] = useState<string>("buc");
  const ok = name.trim().length > 1 && qty !== null && qty > 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    add({ slug: customSlug(), kind: "custom", name: name.trim(), options: {}, qty: qty!, unit });
    setName("");
    setQty(null);
    setOpen(false);
  };

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="flex min-h-12 w-full items-center gap-2 border-b border-line text-sm font-semibold uppercase text-muted hover:text-fg">
        <Plus className="size-4 text-signal" /> Adaug un produs care nu e pe site
      </button>
    );

  return (
    <form onSubmit={submit} className="grid gap-5 border-b border-line bg-asphalt-2 p-5">
      <label className="field">
        <span className="type-label text-muted">Ce produs? *</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="ex. cuie 90 mm, folie anticondens, țiglă metalică" autoFocus maxLength={140} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Qty value={qty} unit={unit} onChange={setQty} />
        <label className="field !flex items-center gap-2">
          <span className="sr-only">Unitate</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="!min-h-11 !w-auto">
            {customUnits.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-3">
        <ActionBtn type="submit" size="sm" icon={<Plus />} disabled={!ok}>
          Adaugă în listă
        </ActionBtn>
        <button type="button" onClick={() => setOpen(false)} className="min-h-11 px-2 text-sm font-semibold uppercase text-muted hover:text-fg">
          Renunț
        </button>
      </div>
    </form>
  );
}
