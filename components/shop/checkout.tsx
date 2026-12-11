"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useCart, type SavedOrder } from "@/lib/cart";
import { decodeList, emptyCustomer, encodeList, fmtNum, lineComplete, orderMessage, orderRef, totalVolume, waLink, type Customer, type NewLine } from "@/lib/shop";
import { site } from "@/content/site";
import { ActionBtn, Btn } from "@/components/ui/button";
import { Check, Phone, Share, Trash, WhatsApp } from "@/components/ui/icons";
import { AddCustom, LineItem } from "./line-item";
import { cn } from "@/lib/utils";

const payments = ["Numerar la livrare", "Card la livrare / depozit", "Transfer bancar (OP)", "De discutat"];

/** Square two-way switch, same visual language as chips. */
function Toggle<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="grid grid-cols-2" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} className="chip -ml-px first:ml-0" onClick={() => onChange(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}

const Field = ({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) => (
  <label className="field">
    <span className="type-label text-muted">{label}</span>
    {children}
    {hint && <span className="text-xs text-steel">{hint}</span>}
  </label>
);

const openWa = (text: string) => {
  const url = waLink(text);
  const w = window.open(url, "_blank", "noopener");
  if (!w) window.location.href = url;
};

/**
 * The only place a WhatsApp message is built. Every line must be complete (all sizes + quantity),
 * so the owner always receives the exact product, never "I'd like some wood".
 * Required from the customer: name, phone, pickup or address. Everything else is folded away as optional.
 */
export function Checkout() {
  const { ready, lines, clear, addMany, orders, saveOrder, customer, saveCustomer } = useCart();
  const [c, setC] = useState<Customer>(emptyCustomer);
  const [error, setError] = useState("");
  const [sent, setSent] = useState<SavedOrder | null>(null);
  const [preview, setPreview] = useState(false);
  const [shared, setShared] = useState<NewLine[]>([]);
  const [copied, setCopied] = useState(false);

  // prefill the customer from last time; read a shared list from ?l=
  useEffect(() => {
    if (!ready) return;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time read of browser-only state */
    if (customer) setC((p) => ({ ...p, ...customer }));
    const l = new URLSearchParams(window.location.search).get("l");
    if (l) setShared(decodeList(l));
    /* eslint-enable react-hooks/set-state-in-effect */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const set = <K extends keyof Customer>(k: K, v: Customer[K]) => setC((p) => ({ ...p, [k]: v }));
  const incomplete = lines.filter((l) => !lineComplete(l)).length;
  const vol = totalVolume(lines);

  const validate = () => {
    if (!lines.length) return "Lista e goală. Adăugați cel puțin un produs.";
    if (incomplete) return `${incomplete === 1 ? "O poziție nu e completă" : `${incomplete} poziții nu sunt complete`}. Completați dimensiunile și cantitatea sau ștergeți-le.`;
    if (!c.name.trim()) return "Completați numele.";
    if (c.phone.replace(/\D/g, "").length < 9) return "Completați un număr de telefon valid.";
    if (c.type === "pj" && !c.company.trim()) return "Completați numele firmei.";
    if (c.delivery === "livrare" && c.address.trim().length < 5) return "Completați adresa de livrare.";
    return "";
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    setError("");
    const ref = orderRef();
    const order: SavedOrder = { ref, at: new Date().toISOString(), lines, customer: c };
    openWa(orderMessage(ref, lines, c));
    saveOrder(order);
    saveCustomer(c);
    setSent(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shareList = async () => {
    const url = `${window.location.origin}/cos/?l=${encodeList(lines)}`;
    try {
      if (navigator.share) await navigator.share({ title: "Listă materiale", url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      /* user cancelled share */
    }
  };

  const top = "container-x pt-[calc(var(--header-h)+40px)] pb-[var(--section-y)] lg:pt-[calc(var(--header-h)+72px)]";

  if (!ready) return <div className={top} aria-busy="true" />;

  /* ───────── după trimitere ───────── */
  if (sent)
    return (
      <div className={top}>
        <div className="grid max-w-3xl gap-8">
          <span className="grid size-14 place-items-center bg-signal text-asphalt">
            <Check className="size-7" />
          </span>
          <p className="type-label text-muted">Cerere {sent.ref}</p>
          <h1 className="type-h2">WhatsApp s-a deschis cu lista completă.</h1>
          <p className="type-lead text-muted">
            Apăsați <strong className="text-fg">Trimite</strong> în WhatsApp. Revenim cu prețul și ora de livrare. Păstrați codul <strong className="tabular whitespace-nowrap text-fg">{sent.ref}</strong>{" "}
            pentru referință.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <ActionBtn variant="wa" icon={<WhatsApp />} onClick={() => openWa(orderMessage(sent.ref, sent.lines, sent.customer))}>
              WhatsApp nu s-a deschis? Reîncearcă
            </ActionBtn>
            <ActionBtn
              variant="ghost"
              icon={<Trash />}
              onClick={() => {
                clear();
                setSent(null);
              }}
            >
              Am trimis, golește lista
            </ActionBtn>
          </div>
          <button type="button" onClick={() => setSent(null)} className="link-line w-fit text-sm font-semibold uppercase text-muted">
            Înapoi la listă
          </button>
        </div>
      </div>
    );

  return (
    <div className={top}>
      <p className="type-label text-muted">Lista de cerere</p>
      <h1 className="type-display mt-6">Verificați și trimiteți.</h1>

      {shared.length > 0 && (
        <div className="mt-10 flex flex-col gap-4 border border-signal bg-signal/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Ați primit o listă cu <strong>{shared.length}</strong> {shared.length === 1 ? "poziție" : "poziții"}.
          </p>
          <ActionBtn
            size="sm"
            onClick={() => {
              addMany(shared, "lista primită");
              setShared([]);
              history.replaceState(null, "", "/cos/");
            }}
          >
            Adaugă în lista mea
          </ActionBtn>
        </div>
      )}

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
        {/* ───────── lista ───────── */}
        <section aria-labelledby="lista" className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line-strong pb-4">
            <h2 id="lista" className="type-label">
              <span className="text-signal">01</span> · {lines.length} {lines.length === 1 ? "poziție" : "poziții"}
              {vol > 0 && <span className="tabular text-muted"> · ≈ {fmtNum(vol)} mc lemn</span>}
            </h2>
            {lines.length > 0 && (
              <div className="flex gap-4 text-sm font-semibold uppercase">
                <button type="button" onClick={shareList} className="flex min-h-11 items-center gap-2 text-muted hover:text-fg">
                  <Share className="size-4" /> {copied ? "Link copiat" : "Trimite lista"}
                </button>
                <button type="button" onClick={() => confirm("Ștergeți toată lista?") && clear()} className="flex min-h-11 items-center gap-2 text-muted hover:text-oxide">
                  <Trash className="size-4" /> Golește
                </button>
              </div>
            )}
          </div>

          {lines.length === 0 ? (
            <div className="grid gap-6 py-12">
              <p className="text-muted">Lista e goală. Alegeți produsul, dimensiunile și cantitatea, sau porniți de la un pachet calculat.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Btn href="/produse">Produse</Btn>
                <Btn href="/pachete" variant="ghost">
                  Pachete
                </Btn>
              </div>
            </div>
          ) : (
            <ul>
              {lines.map((l, i) => (
                <LineItem key={l.key} l={l} index={i} withNote />
              ))}
            </ul>
          )}
          <AddCustom />

          {orders.length > 0 && (
            <details className="group mt-16">
              <summary className="type-label flex min-h-11 cursor-pointer list-none items-center justify-between border-b border-line-strong pb-4 text-muted">
                Cererile dumneavoastră anterioare ({orders.length})
                <span className="text-signal group-open:rotate-45">+</span>
              </summary>
              <ul>
                {orders.map((o) => (
                  <li key={o.ref} className="flex flex-col gap-3 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="tabular font-semibold">{o.ref}</p>
                      <p className="text-sm text-muted">
                        {new Date(o.at).toLocaleString("ro-RO", { dateStyle: "medium", timeStyle: "short" })} · {o.lines.length} poziții
                        {o.customer.project ? ` · ${o.customer.project}` : ""}
                      </p>
                    </div>
                    <div className="flex gap-4 text-sm font-semibold uppercase">
                      <button type="button" className="min-h-11 text-muted hover:text-fg" onClick={() => addMany(o.lines, `cererea ${o.ref}`)}>
                        Comandă din nou
                      </button>
                      <button type="button" className="min-h-11 text-[#25d366] hover:text-fg" onClick={() => openWa(orderMessage(o.ref, o.lines, o.customer))}>
                        Retrimite
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>

        {/* ───────── date client: doar ce trebuie pentru ofertă ───────── */}
        <section aria-labelledby="date" className="lg:col-span-5">
          <form onSubmit={submit} noValidate className="grid gap-7 border border-line bg-asphalt-2 p-6 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:p-8">
            <h2 id="date" className="type-label">
              <span className="text-signal">02</span> · Cui trimitem oferta
            </h2>

            <Toggle
              label="Tip client"
              value={c.type}
              onChange={(v) => set("type", v)}
              options={[
                ["pf", "Persoană fizică"],
                ["pj", "Firmă"],
              ]}
            />
            <div className="grid gap-7 sm:grid-cols-2">
              <Field label="Nume *">
                <input value={c.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
              </Field>
              <Field label="Telefon *">
                <input value={c.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" inputMode="tel" placeholder="07xx xxx xxx" />
              </Field>
            </div>
            {c.type === "pj" && (
              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="Firmă *">
                  <input value={c.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />
                </Field>
                <Field label="CUI">
                  <input value={c.cui} onChange={(e) => set("cui", e.target.value)} placeholder="RO…" />
                </Field>
              </div>
            )}

            <Toggle
              label="Livrare"
              value={c.delivery}
              onChange={(v) => set("delivery", v)}
              options={[
                ["livrare", "Livrare"],
                ["ridicare", "Ridic din depozit"],
              ]}
            />
            {c.delivery === "livrare" && (
              <Field label="Adresa șantierului *" hint="Localitate, stradă, număr.">
                <input value={c.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" />
              </Field>
            )}

            <details className="group border-t border-line pt-5" open={!!(c.project || c.date || c.payment || c.notes)}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold uppercase text-muted hover:text-fg">
                Detalii opționale: șantier, dată, plată
                <span className="text-signal group-open:rotate-45">+</span>
              </summary>
              <div className="mt-5 grid gap-7">
                <Field label="Șantier / proiect" hint="Ex. „Casa Ionescu, Otopeni”. Vă ajută să regăsiți cererea.">
                  <input value={c.project} onChange={(e) => set("project", e.target.value)} />
                </Field>
                <div className="grid gap-7 sm:grid-cols-2">
                  <Field label={c.delivery === "livrare" ? "Data dorită" : "Data ridicării"}>
                    <input type="date" value={c.date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => set("date", e.target.value)} />
                  </Field>
                  <Field label="Plată preferată">
                    <select value={c.payment} onChange={(e) => set("payment", e.target.value)}>
                      <option value="">—</option>
                      {payments.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Mențiuni">
                  <textarea value={c.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Acces camion, interval orar, factură pe altă firmă…" />
                </Field>
              </div>
            </details>

            {error && (
              <p role="alert" className="border-l-2 border-oxide pl-3 text-sm text-oxide">
                {error}
              </p>
            )}

            <div className="grid gap-3">
              <ActionBtn type="submit" variant="wa" icon={<WhatsApp />} disabled={!lines.length || incomplete > 0} className="w-full">
                Trimite pe WhatsApp
              </ActionBtn>
              {incomplete > 0 && <p className="text-sm text-oxide">Completați pozițiile marcate în listă înainte de trimitere.</p>}
              <button type="button" onClick={() => setPreview((v) => !v)} className="min-h-11 text-sm font-semibold uppercase text-muted hover:text-fg" aria-expanded={preview}>
                {preview ? "Ascunde mesajul" : "Vezi mesajul înainte"}
              </button>
              {preview && (
                <pre className={cn("max-h-80 overflow-auto border border-line bg-asphalt p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-paper/85")} data-lenis-prevent>
                  {orderMessage(`${site.orderPrefix}-…`, lines, c)}
                </pre>
              )}
              <p className="text-xs text-steel">
                Datele rămân în browserul dumneavoastră și pleacă doar în mesajul de WhatsApp către {site.phone.label}. Prețul final îl confirmăm noi. Întrebări?{" "}
                <a href={site.phone.href} className="inline-flex items-center gap-1 font-semibold text-fg">
                  <Phone className="size-3.5" /> Sunați
                </a>
                .
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
