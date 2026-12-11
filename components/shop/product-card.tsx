import Link from "next/link";
import { categories, productImage, type Product } from "@/content/catalog";
import { Placeholder } from "@/components/ui/placeholder";
import { Phone } from "@/components/ui/icons";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Store card: photo with a badge, category, name, price line, orange action.
 * The action opens the product page, where sizes and quantity are chosen.
 * Contact from a card is by phone only: a WhatsApp request must name the exact variant, and that happens from the list.
 */
export function ProductCard({ p, index, className }: { p: Product; index?: number; className?: string }) {
  const cat = categories.find((c) => c.id === p.category);
  return (
    <article className={cn("card group flex flex-col overflow-hidden transition-shadow hover:shadow-pop", className)}>
      <Link href={`/produse/${p.slug}`} className="flex flex-1 flex-col">
        <div className="relative">
          <Placeholder
            shot={p.shot}
            src={productImage(p.slug)}
            alt={p.name}
            code={`IMG-${cat?.code ?? "P"}${String((index ?? 0) + 1).padStart(2, "0")}`}
            ratio="4 / 3"
            sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw"
            shutter={false}
            className="[&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
          />
          <span
            className={cn(
              "absolute top-2 left-2 rounded px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-white uppercase",
              p.featured ? "bg-cta" : "bg-brand",
            )}
          >
            {p.featured ? "Cel mai cerut" : "Din stoc"}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
          <p className="text-[0.7rem] font-semibold tracking-wide text-steel uppercase">{cat?.title}</p>
          <h3 className="line-clamp-2 text-[0.95rem] leading-snug font-bold group-hover:text-brand sm:text-base">{p.name}</h3>
          <p className="line-clamp-2 hidden text-sm text-muted sm:block">{p.short}</p>
          <p className="mt-auto pt-2">
            {p.price ? (
              <span className="block leading-tight">
                <span className="text-xs text-muted">de la </span>
                <span className="text-lg font-extrabold text-ink">{p.price.value.toLocaleString("ro-RO")} lei</span>
                <span className="text-xs text-muted"> / {p.price.unit}</span>
              </span>
            ) : (
              <span className="block text-[0.95rem] font-bold text-brand">Preț la cerere</span>
            )}
          </p>
        </div>
      </Link>
      <div className="flex gap-2 px-3 pb-3 sm:px-4 sm:pb-4">
        <Link href={`/produse/${p.slug}`} className="btn btn-sm flex-1 !px-2 text-[0.8rem] sm:text-sm">
          Alege dimensiuni
        </Link>
        <a
          href={site.phone.href}
          aria-label={`Sună pentru ${p.name}: ${site.phone.label}`}
          className="hidden size-10 shrink-0 place-items-center rounded-lg border border-line-strong text-brand sm:grid hover:border-brand hover:bg-surface-2"
        >
          <Phone className="size-[18px]" />
        </a>
      </div>
    </article>
  );
}
