"use client";

import { useState } from "react";
import type { Product, Service } from "@/content/catalog";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { equivalent, fmtNum, lineKey } from "@/lib/shop";
import { ActionBtn } from "@/components/ui/button";
import { Check, Phone, Plus } from "@/components/ui/icons";
import { Qty } from "./qty";
import { cn, pad2 } from "@/lib/utils";

/**
 * Numbered steps: every option, then the quantity. Nothing is preselected and there is no default quantity:
 * the list only ever holds what the customer chose, so the WhatsApp message carries the exact product.
 * The add button stays locked until every step is done; the status line says what is still missing.
 * No WhatsApp here on purpose: questions before choosing go by phone, the request goes from the list.
 */
export function Configurator({ item }: { item: Product | Service }) {
  const { add, lines, setOpen } = useCart();
  const isService = item.kind === "service";
  const [opts, setOpts] = useState<Record<string, string>>({});
  const [unit, setUnit] = useState(item.units[0]);
  const [qty, setQty] = useState<number | null>(null);

  const qtyOk = isService || (qty !== null && qty > 0);
  const missing = [...item.options.filter((o) => !opts[o.key]).map((o) => o.label.toLowerCase()), ...(qtyOk ? [] : ["cantitatea"])];
  const done = missing.length === 0;
  const eq = !isService && qty ? equivalent({ slug: item.slug, options: opts, qty, unit }) : "";

  // same exact variant already in the list? show it, so a second add is a conscious choice
  const inList = item.options.every((o) => opts[o.key]) ? lines.find((l) => l.key === lineKey(item.slug, opts, unit)) : undefined;

  const pick = (key: string, v: string) => setOpts((p) => (p[key] === v ? Object.fromEntries(Object.entries(p).filter(([k]) => k !== key)) : { ...p, [key]: v }));

  const onAdd = () => {
    if (!done) return;
    add({ slug: item.slug, kind: item.kind, name: item.name, options: opts, qty: isService ? 1 : qty!, unit });
    if (!isService) setQty(null); // options stay: easy to add the same section in another length
  };

  const steps = item.options.length + (isService ? 0 : 1);

  return (
    <div className="grid gap-6">
      {item.options.map((o, i) => {
        const chosen = opts[o.key];
        return (
          <fieldset key={o.key} className="grid gap-3">
            <legend className="mb-3 flex w-full items-baseline justify-between gap-3">
              <span className="type-label flex gap-2 text-muted">
                <span className={chosen ? "text-signal" : "text-steel"}>{chosen ? <Check className="inline size-3.5" /> : pad2(i + 1)}</span>
                {o.label}
              </span>
              {chosen && <span className="text-sm font-semibold">{chosen}</span>}
            </legend>
            <div className="flex flex-wrap gap-2">
              {o.values.map((v) => (
                <button key={v} type="button" className="chip" aria-pressed={chosen === v} onClick={() => pick(o.key, v)}>
                  {v}
                </button>
              ))}
            </div>
          </fieldset>
        );
      })}

      {!isService && (
        <div className="grid gap-3">
          <p className="type-label flex gap-2 text-muted">
            <span className={qtyOk ? "text-signal" : "text-steel"}>{qtyOk ? <Check className="inline size-3.5" /> : pad2(steps)}</span>
            Cantitate
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Qty value={qty} unit={unit} onChange={setQty} />
            {item.units.length > 1 ? (
              <div className="flex" role="group" aria-label="Unitate de măsură">
                {item.units.map((u) => (
                  <button
                    key={u}
                    type="button"
                    className="chip -ml-px first:ml-0"
                    aria-pressed={unit === u}
                    onClick={() => {
                      if (u === unit) return;
                      setUnit(u);
                      setQty(null); // 10 buc ≠ 10 mc: the customer re-enters the amount in the new unit
                    }}
                  >
                    {u}
                  </button>
                ))}
              </div>
            ) : (
              <span className="font-medium">{unit}</span>
            )}
            {eq && <span className="tabular text-sm text-muted">{eq}</span>}
          </div>
        </div>
      )}

      <div className="grid gap-3 border-t border-line pt-6">
        <p aria-live="polite" className={cn("text-sm", done ? "text-fg" : "text-muted")}>
          {done ? (
            <>
              <strong>{item.name}</strong>
              {Object.values(opts).length > 0 && ` · ${Object.values(opts).join(" · ")}`}
              {!isService && qty && (
                <>
                  {" "}
                  · <strong className="tabular">
                    {fmtNum(qty)} {unit}
                  </strong>
                </>
              )}
            </>
          ) : (
            <>
              Mai alegeți: <span className="font-semibold text-signal">{missing.join(", ")}</span>
            </>
          )}
        </p>
        {inList && !isService && (
          <p className="text-sm text-muted">
            Aveți deja <strong className="tabular text-fg">{fmtNum(inList.qty)} {inList.unit}</strong> din această variantă în listă.{done && " Cantitatea nouă se adaugă la ea."}
          </p>
        )}
        <ActionBtn onClick={onAdd} disabled={!done} icon={<Plus />} className="w-full">
          {isService ? (inList ? "Actualizează în cerere" : "Adaugă în cerere") : "Adaugă în listă"}
        </ActionBtn>
        {inList && (
          <button type="button" onClick={() => setOpen(true)} className="link-line w-fit text-sm font-semibold uppercase">
            Vezi lista
          </button>
        )}
        <p className="text-sm text-muted">
          Nu știți ce dimensiune vă trebuie?{" "}
          <a href={site.phone.href} className="inline-flex items-center gap-1.5 font-semibold text-fg hover:text-signal">
            <Phone className="size-4 text-signal" />
            <span className="tabular">{site.phone.label}</span>
          </a>
        </p>
      </div>
    </div>
  );
}
