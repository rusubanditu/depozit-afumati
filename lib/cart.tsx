"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cleanQty, lineKey, restoreLine, type CartLine, type Customer, type NewLine } from "./shop";

const CART_KEY = "afu-cart-v1";
const ORDERS_KEY = "afu-orders-v1";
const CUSTOMER_KEY = "afu-customer-v1";

export type SavedOrder = { ref: string; at: string; lines: CartLine[]; customer: Customer };

type Ctx = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  add: (l: NewLine, opts?: { silent?: boolean }) => void;
  addMany: (ls: NewLine[], label: string) => void;
  update: (key: string, patch: Partial<Pick<CartLine, "qty" | "note">>) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  toast: string;
  orders: SavedOrder[];
  saveOrder: (o: SavedOrder) => void;
  customer: Customer | null;
  saveCustomer: (c: Customer) => void;
};

const CartCtx = createContext<Ctx | null>(null);

const read = <T,>(k: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};

/** Lista salvată poate fi dintr-o versiune veche a catalogului: păstrăm doar liniile care încă există, cu opțiuni valide. */
const readLines = (k: string): CartLine[] => {
  const raw = read<unknown>(k, []);
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((x: Partial<CartLine>) => {
    if (!x || typeof x.slug !== "string") return [];
    const l = restoreLine(x.slug, x.options ?? {}, Number(x.qty), String(x.unit), x.note, x.name);
    return l ? [{ ...l, key: lineKey(l.slug, l.options, l.unit) }] : [];
  });
};

/**
 * Aceeași variantă adăugată din nou: la produse se adună cantitatea (clientul vede asta înainte să apese),
 * la servicii se înlocuiește (un serviciu nu are „2 bucăți").
 */
const merge = (prev: CartLine[], l: NewLine) => {
  const key = lineKey(l.slug, l.options, l.unit);
  const i = prev.findIndex((x) => x.key === key);
  if (i === -1) return [...prev, { ...l, key }];
  const next = [...prev];
  const qty = l.kind === "service" ? l.qty : cleanQty(next[i].qty + l.qty);
  next[i] = { ...next[i], qty, note: l.note || next[i].note };
  return next;
};

/** Lista de cerere, salvată în browser (localStorage). Nimic nu pleacă spre un server: cererea se trimite pe WhatsApp. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from localStorage */
    setLines(readLines(CART_KEY));
    setOrders(read(ORDERS_KEY, []));
    setCustomer(read(CUSTOMER_KEY, null));
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) setLines(readLines(CART_KEY));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const add = useCallback<Ctx["add"]>(
    (l, o) => {
      if (!cleanQty(l.qty)) return;
      setLines((prev) => merge(prev, { ...l, qty: cleanQty(l.qty) }));
      if (!o?.silent) flash(`Adăugat în listă: ${l.name}`);
    },
    [flash],
  );

  const addMany = useCallback<Ctx["addMany"]>(
    (ls, label) => {
      // liste vechi / primite: trec prin aceeași verificare ca la încărcare
      const ok = ls.flatMap((l) => {
        const r = restoreLine(l.slug, l.options, l.qty, l.unit, l.note, l.name);
        return r ? [r] : [];
      });
      setLines((prev) => ok.reduce(merge, prev));
      flash(`Adăugat în listă: ${label}`);
    },
    [flash],
  );

  const update = useCallback<Ctx["update"]>((key, patch) => {
    setLines((prev) =>
      prev.map((l) => {
        if (l.key !== key) return l;
        const next = { ...l, ...patch };
        // cantitatea nu coboară sub zero; 0 rămâne vizibil, ca linia să fie corectată sau ștearsă explicit
        if (patch.qty !== undefined) next.qty = cleanQty(patch.qty);
        return next;
      }),
    );
  }, []);

  const remove = useCallback((key: string) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const saveOrder = useCallback((o: SavedOrder) => {
    setOrders((prev) => {
      const next = [o, ...prev.filter((x) => x.ref !== o.ref)].slice(0, 15);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const saveCustomer = useCallback((c: Customer) => {
    setCustomer(c);
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ ...c, notes: "", date: "" }));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ready,
      lines,
      count: lines.length,
      add,
      addMany,
      update,
      remove,
      clear,
      open,
      setOpen,
      toast,
      orders,
      saveOrder,
      customer,
      saveCustomer,
    }),
    [ready, lines, add, addMany, update, remove, clear, open, toast, orders, saveOrder, customer, saveCustomer],
  );

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
