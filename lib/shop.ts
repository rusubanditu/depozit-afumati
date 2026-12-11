import { findItem, findProduct, type Product } from "@/content/catalog";
import { site } from "@/content/site";

/**
 * O poziție din lista de cerere.
 * - product / service: din catalog, cu toate opțiunile alese (secțiune, lungime…).
 * - custom: produs care nu e pe site, descris de client în cuvintele lui.
 */
export type CartLine = {
  key: string;
  slug: string;
  kind: "product" | "service" | "custom";
  name: string;
  options: Record<string, string>;
  qty: number;
  unit: string;
  note?: string;
};

export type NewLine = Omit<CartLine, "key">;

export const lineKey = (slug: string, options: Record<string, string>, unit: string) =>
  `${slug}|${Object.keys(options)
    .sort()
    .map((k) => `${k}=${options[k]}`)
    .join("&")}|${unit}`;

/** unități pentru produse adăugate manual (nu sunt pe site) */
export const customUnits = ["buc", "mc", "mp", "ml", "kg", "tonă", "sac", "palet"] as const;
export const customSlug = () => `x-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
export const isCustom = (slug: string) => slug.startsWith("x-");

const round3 = (n: number) => Math.round(n * 1000) / 1000;
export const cleanQty = (n: number) => (Number.isFinite(n) && n > 0 ? round3(n) : 0);

const num = (s: string) => parseFloat(s.replace(",", "."));

/** "10×15 cm" → [0.10, 0.15] m ; "24 mm" → 0.024 m ; "4 m" → 4 m */
const toMeters = (s: string): number[] => {
  const unit = /mm/.test(s) ? 0.001 : /cm/.test(s) ? 0.01 : 1;
  return (s.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => num(n) * unit);
};

/** volumul unei bucăți, în mc. null dacă produsul nu are formulă sau lipsesc opțiunile. */
export function pieceVolume(p: Product, options: Record<string, string>): number | null {
  if (!p.calc) return null;
  const len = options[p.calc.length];
  if (!len) return null;
  const [L] = toMeters(len);
  if (p.calc.section) {
    const s = options[p.calc.section];
    if (!s) return null;
    const [a, b] = toMeters(s);
    return a && b && L ? a * b * L : null;
  }
  const t = p.calc.thickness && options[p.calc.thickness];
  const w = p.calc.width && options[p.calc.width];
  if (!t || !w) return null;
  const [T] = toMeters(t);
  const [W] = toMeters(w);
  return T && W && L ? T * W * L : null;
}

/** suprafața acoperită de o bucată / placă, în mp. null dacă nu se poate calcula. */
export function pieceArea(p: Product, options: Record<string, string>): number | null {
  if (!p.area) return null;
  if (p.area.perPiece) return p.area.perPiece;
  const w = p.area.width && options[p.area.width];
  const l = p.area.length && options[p.area.length];
  if (!w || !l) return null;
  const [W] = toMeters(w);
  const [L] = toMeters(l);
  return W && L ? W * L : null;
}

const pieceUnits = ["buc", "placă"];

export const fmtNum = (n: number, d = 2) => n.toLocaleString("ro-RO", { maximumFractionDigits: d });

/** „1 placă", „10 plăci": unitățile care au plural diferit, pentru mesajul trimis */
const plurals: Record<string, string> = { placă: "plăci", bară: "bare", tonă: "tone", sac: "saci", palet: "paleți", proiect: "proiecte", comandă: "comenzi" };
export const qtyText = (qty: number, unit: string) => `${fmtNum(qty)} ${qty === 1 ? unit : (plurals[unit] ?? unit)}`;

/** volumul în mc al unei linii (pentru totalul de transport). null dacă nu se poate calcula. */
export function lineVolume(line: Pick<CartLine, "slug" | "options" | "qty" | "unit">): number | null {
  if (line.unit === "mc") return line.qty;
  const p = findProduct(line.slug);
  if (!p || !pieceUnits.includes(line.unit)) return null;
  const v = pieceVolume(p, line.options);
  return v ? line.qty * v : null;
}

/** echivalentul unei linii în cealaltă unitate, ca text scurt: „≈ 0,72 mc", „≈ 13 buc", „≈ 31,25 mp" */
export function equivalent(line: Pick<CartLine, "slug" | "options" | "qty" | "unit">): string {
  const p = findProduct(line.slug);
  if (!p || !(line.qty > 0)) return "";
  const piece = p.units.find((u) => pieceUnits.includes(u)) ?? "buc";
  const v = pieceVolume(p, line.options);
  if (v) {
    if (pieceUnits.includes(line.unit)) return `≈ ${fmtNum(line.qty * v, 3)} mc`;
    if (line.unit === "mc") return `≈ ${fmtNum(Math.ceil(line.qty / v), 0)} ${piece}`;
  }
  const a = pieceArea(p, line.options);
  if (a) {
    if (pieceUnits.includes(line.unit)) return `≈ ${fmtNum(line.qty * a, 2)} mp`;
    if (line.unit === "mp") return `≈ ${fmtNum(Math.ceil(line.qty / a), 0)} ${piece}`;
  }
  return "";
}

export const optionsText = (options: Record<string, string>, slug: string) => {
  const item = findItem(slug);
  return Object.entries(options)
    .map(([k, v]) => `${item?.options.find((o) => o.key === k)?.label ?? k}: ${v}`)
    .join(" · ");
};

/** opțiunile obligatorii care lipsesc dintr-o linie (ex. listă veche sau primită prin link) */
export function missingOptions(line: Pick<CartLine, "slug" | "kind" | "options">): string[] {
  if (line.kind === "custom") return [];
  const item = findItem(line.slug);
  if (!item) return [];
  return item.options.filter((o) => !line.options[o.key]).map((o) => o.label.toLowerCase());
}

/** o linie e completă când are toate dimensiunile și o cantitate. Doar așa intră în mesajul de WhatsApp. */
export const lineComplete = (l: CartLine) => l.qty > 0 && missingOptions(l).length === 0 && (l.kind !== "custom" || l.name.trim().length > 1);

/* ═══════════════ WhatsApp ═══════════════
   WhatsApp pleacă DOAR din lista de cerere, deci mesajul are mereu produsul exact,
   cu dimensiuni și cantitate. Pentru întrebări fără produs ales: telefon. */

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type Customer = {
  type: "pf" | "pj";
  name: string;
  phone: string;
  company: string;
  cui: string;
  delivery: "livrare" | "ridicare";
  address: string;
  /** nume șantier / proiect, util pentru firmele cu mai multe lucrări */
  project: string;
  date: string;
  payment: string;
  notes: string;
};

export const emptyCustomer: Customer = {
  type: "pf",
  name: "",
  phone: "",
  company: "",
  cui: "",
  delivery: "livrare",
  address: "",
  project: "",
  date: "",
  payment: "",
  notes: "",
};

export function orderRef(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `${site.orderPrefix}-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rnd}`;
}

const fmtDate = (iso: string) => (iso ? new Date(iso + "T12:00:00").toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" }) : "");

/** volumul total de lemn din listă, în mc (orientativ, pentru alegerea mașinii) */
export const totalVolume = (lines: CartLine[]) => lines.reduce((s, l) => s + (l.kind === "product" ? (lineVolume(l) ?? 0) : 0), 0);

export function orderMessage(ref: string, lines: CartLine[], c: Customer) {
  const prod = lines.filter((l) => l.kind === "product");
  const custom = lines.filter((l) => l.kind === "custom");
  const serv = lines.filter((l) => l.kind === "service");
  const block = (ls: CartLine[], withQty = true) =>
    ls
      .map((l, i) => {
        const eq = equivalent(l);
        const opts = Object.keys(l.options).length ? `\n   ${optionsText(l.options, l.slug)}` : "";
        const q = withQty ? `\n   Cantitate: ${qtyText(l.qty, l.unit)}${eq ? ` (${eq})` : ""}` : "";
        const note = l.note?.trim() ? `\n   Mențiune: ${l.note.trim()}` : "";
        return `${i + 1}. *${l.name}*${opts}${q}${note}`;
      })
      .join("\n");

  const out: string[] = [`*CERERE OFERTĂ ${ref}*`, site.legalName, ""];
  if (prod.length) out.push(`*PRODUSE (${prod.length})*`, block(prod), "");
  const vol = totalVolume(lines);
  if (vol > 0) out.push(`_Volum lemn estimat: ≈ ${fmtNum(vol, 2)} mc_`, "");
  if (custom.length) out.push(`*ALTE PRODUSE, NU SUNT PE SITE (${custom.length})*`, block(custom), "");
  if (serv.length) out.push(`*SERVICII FIRME (${serv.length})*`, block(serv, false), "");

  out.push("*CLIENT*", `Tip: ${c.type === "pj" ? "Persoană juridică" : "Persoană fizică"}`, `Nume: ${c.name}`);
  if (c.type === "pj") out.push(`Firmă: ${c.company}${c.cui ? ` · CUI: ${c.cui}` : ""}`);
  out.push(`Telefon: ${c.phone}`);
  // cererile salvate înainte de câmpul „șantier" nu îl au
  if (c.project?.trim()) out.push(`Șantier / proiect: ${c.project.trim()}`);
  out.push("");

  out.push("*LIVRARE*", `Metodă: ${c.delivery === "livrare" ? "Livrare la adresă" : "Ridicare din depozit"}`);
  if (c.delivery === "livrare" && c.address) out.push(`Adresă: ${c.address}`);
  if (c.date) out.push(`Data dorită: ${fmtDate(c.date)}`);
  if (c.payment) out.push(`Plată preferată: ${c.payment}`);
  if (c.notes.trim()) out.push("", "*MENȚIUNI*", c.notes.trim());

  out.push("", `_Trimis de pe site · ${new Date().toLocaleString("ro-RO", { dateStyle: "short", timeStyle: "short" })}_`);
  return out.join("\n");
}

/* ═══════════════ Liste partajabile ═══════════════ */

type Shared = [string, Record<string, string>, number, string, string?, string?][];

export function encodeList(lines: CartLine[]): string {
  const data: Shared = lines.map((l) => [l.slug, l.options, l.qty, l.unit, l.note || undefined, l.kind === "custom" ? l.name : undefined]);
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** reconstruiește o linie din date nesigure (localStorage vechi, link primit). null = se aruncă. */
export function restoreLine(slug: string, options: Record<string, string>, qty: number, unit: string, note?: string, name?: string): NewLine | null {
  const q = cleanQty(Number(qty));
  if (!q || typeof unit !== "string") return null;
  if (isCustom(slug)) return name?.trim() ? { slug, kind: "custom", name: name.trim().slice(0, 140), options: {}, qty: q, unit, note } : null;
  const item = findItem(slug);
  if (!item || !item.units.includes(unit)) return null;
  // păstrăm doar opțiunile care există în catalog, cu valori valide
  const opts = Object.fromEntries(Object.entries(options ?? {}).filter(([k, v]) => item.options.find((o) => o.key === k)?.values.includes(v)));
  return { slug, kind: item.kind, name: item.name, options: opts, qty: q, unit, note };
}

export function decodeList(s: string): NewLine[] {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    const data = JSON.parse(json) as Shared;
    return data.flatMap(([slug, options, qty, unit, note, name]) => {
      const l = restoreLine(slug, options, qty, unit, note, name);
      return l ? [l] : [];
    });
  } catch {
    return [];
  }
}
