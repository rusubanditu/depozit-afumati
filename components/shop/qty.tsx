"use client";

import { useState } from "react";
import { Minus, Plus } from "@/components/ui/icons";

/** units sold in fractions step by 0.1, the rest by whole numbers */
export const stepFor = (unit: string) => (["mc", "tonă", "mp", "ml", "kg", "ml gard"].includes(unit) ? 0.1 : 1);

const round = (n: number) => Math.round(n * 1000) / 1000;
const show = (v: number | null) => (v === null ? "" : String(v).replace(".", ","));

/**
 * Quantity stepper. `null` = nothing entered yet (the field stays empty, no guessed default).
 * Typing keeps the raw text (so "2," can become "2,5"); the parsed number goes up on every valid keystroke.
 */
export function Qty({
  value,
  unit,
  onChange,
  label = "Cantitate",
  invalid,
  step: stepProp,
}: {
  value: number | null;
  unit: string;
  onChange: (v: number | null) => void;
  label?: string;
  invalid?: boolean;
  /** override the unit's step, e.g. whole m² for a roof size */
  step?: number;
}) {
  const step = stepProp ?? stepFor(unit);
  const [text, setText] = useState(show(value));
  const [seen, setSeen] = useState(value);

  // follow outside changes (+/−, reset after add) without fighting the user's typing ("2," stays "2,")
  if (seen !== value) {
    setSeen(value);
    const parsed = parseFloat(text.replace(",", "."));
    if (value === null ? text !== "" : parsed !== value) setText(show(value));
  }

  const bump = (dir: 1 | -1) => {
    if (value === null) return dir > 0 && onChange(1);
    const next = round(value + dir * step);
    onChange(next >= step ? next : value);
  };

  return (
    <div className="qty" role="group" aria-label={label} data-invalid={invalid || undefined}>
      <button type="button" onClick={() => bump(-1)} aria-label="Scade" disabled={value === null || value <= step}>
        <Minus className="size-4" />
      </button>
      <input
        type="text"
        inputMode="decimal"
        value={text}
        placeholder="0"
        aria-label={`${label} (${unit})`}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^\d.,]/g, "");
          setText(raw);
          const v = parseFloat(raw.replace(",", "."));
          if (raw === "" || !Number.isFinite(v) || v <= 0) return onChange(null);
          // whole units (buc, placă, sac…) never go fractional
          onChange(step === 1 ? (Math.round(v) >= 1 ? Math.round(v) : null) : round(v));
        }}
        onBlur={() => setText(show(value))}
      />
      <button type="button" onClick={() => bump(1)} aria-label="Crește">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
