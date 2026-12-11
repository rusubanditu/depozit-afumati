import Link from "next/link";
import { categories, destinations, productImage, type Product } from "@/content/catalog";
import { Placeholder } from "@/components/ui/placeholder";
import { Arrow, Phone } from "@/components/ui/icons";
import { site } from "@/content/site";

/**
 * Card: photo, name, one line, uses. Whole top area links to the product page (where sizes and quantity are chosen).
 * Contact from a card is by phone only: a WhatsApp request must name the exact variant, and that happens from the list.
 */
export function ProductCard({ p, index }: { p: Product; index?: number }) {
  const cat = categories.find((c) => c.id === p.category);
  return (
    <article className="group flex flex-col border border-line bg-asphalt transition-colors hover:border-line-strong">
      <Link href={`/produse/${p.slug}`} className="flex flex-1 flex-col">
        <Placeholder
          shot={p.shot}
          src={productImage(p.slug)}
          alt={p.name}
          code={`IMG-${cat?.code ?? "P"}${String((index ?? 0) + 1).padStart(2, "0")}`}
          ratio="4 / 3"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          shutter={false}
        />
        <div className="flex flex-1 flex-col gap-3 p-5">
          <p className="type-label text-[0.6875rem] text-muted">
            <span className="text-signal">{cat?.code}</span> · {cat?.title}
          </p>
          <h3 className="type-h3 flex items-start justify-between gap-3">
            {p.name}
            <Arrow className="mt-1 size-5 shrink-0 text-steel transition-all group-hover:translate-x-1 group-hover:text-signal" />
          </h3>
          <p className="text-[0.9375rem] text-muted">{p.short}</p>
          <p className="mt-auto pt-2 text-sm">
            {p.price ? (
              <span className="font-semibold">
                de la {p.price.value.toLocaleString("ro-RO")} lei / {p.price.unit}
              </span>
            ) : (
              <span className="text-muted">Preț la cerere · {p.uses.slice(0, 3).map((u) => destinations[u]).join(", ")}</span>
            )}
          </p>
        </div>
      </Link>
      <a
        href={site.phone.href}
        aria-label={`Sună pentru ${p.name}: ${site.phone.label}`}
        className="flex min-h-12 items-center justify-center gap-2 border-t border-line text-sm font-semibold uppercase transition-colors hover:bg-paper hover:text-asphalt"
      >
        <Phone className="size-4 text-signal" /> Sună pentru detalii
      </a>
    </article>
  );
}
