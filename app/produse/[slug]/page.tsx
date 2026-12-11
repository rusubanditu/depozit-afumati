import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page/page-head";
import { Rail } from "@/components/ui/rail";
import { Truck } from "@/components/ui/icons";
import { Placeholder } from "@/components/ui/placeholder";
import { Configurator } from "@/components/shop/configurator";
import { ProductCard } from "@/components/shop/product-card";
import { categories, destinations, findProduct, productImage, products, type Product } from "@/content/catalog";
import { site } from "@/content/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.name}: ${p.short} Din stoc în Afumați, comandă pe WhatsApp, livrare pe șantier.` };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.category)!;
  const related = products.filter((x) => x.slug !== p.slug && (x.category === p.category || x.uses.some((u) => p.uses.includes(u)))).slice(0, 8);

  return (
    <main id="continut" className="container-x pt-4 lg:pt-5">
      <Breadcrumbs items={[{ href: "/produse", label: "Produse" }, { href: `/produse?categorie=${cat.id}`, label: cat.title }, { label: p.name }]} />

      <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="grid content-start gap-4 lg:col-span-7">
          <div className="card overflow-hidden">
            <Placeholder shot={p.shot} src={productImage(p.slug)} alt={p.name} code={`IMG-${cat.code}`} ratio="4 / 3" priority shutter={false} sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>

          {/* phones: title + configurator come right after the photo */}
          <div className="card p-4 sm:p-6 lg:hidden">
            <Summary p={p} catTitle={cat.title} />
          </div>

          <section className="card p-4 sm:p-6" aria-labelledby="descriere">
            <h2 id="descriere" className="type-h3">
              Descriere
            </h2>
            <div className="mt-3 grid gap-3">
              {p.body.map((t, i) => (
                <p key={i} className="max-w-[70ch] text-ink/85">
                  {t}
                </p>
              ))}
            </div>
          </section>

          <section className="card p-4 sm:p-6" aria-labelledby="specificatii">
            <h2 id="specificatii" className="type-h3">
              Specificații
            </h2>
            <dl className="mt-3 overflow-hidden rounded-lg border border-line text-[0.95rem]">
              {p.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-4 px-3 py-2.5 odd:bg-surface-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(7rem,1fr)_2fr] gap-4 px-3 py-2.5 odd:bg-surface-2">
                <dt className="text-muted">Lucrări</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {p.uses.map((u) => (
                    <Link key={u} href={`/produse?lucrare=${u}`} className="rounded-full bg-brand/10 px-2.5 py-0.5 text-sm font-semibold text-brand hover:bg-brand/20">
                      {destinations[u]}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="card p-6 lg:sticky lg:top-[calc(var(--header-h)+16px)]">
            <Summary p={p} catTitle={cat.title} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="impreuna" className="mt-10 grid gap-4">
          <h2 id="impreuna" className="type-h2">
            Merg împreună
          </h2>
          <Rail label="Produse care merg împreună">
            {related.map((r, i) => (
              <ProductCard key={r.slug} p={r} index={i} className="w-full" />
            ))}
          </Rail>
        </section>
      )}
    </main>
  );
}

/** Title, price and the size picker: on the right column on desktop, under the photo on phones. */
function Summary({ p, catTitle }: { p: Product; catTitle: string }) {
  return (
    <>
      <p className="text-xs font-bold tracking-wide text-brand uppercase">{catTitle}</p>
      <h1 className="type-h2 mt-1">{p.name}</h1>
      <p className="mt-2 text-muted">{p.short}</p>
      <div className="mt-4 rounded-lg bg-surface-2 p-3">
        {p.price ? (
          <p>
            <span className="text-sm text-muted">de la </span>
            <span className="text-2xl font-extrabold">{p.price.value.toLocaleString("ro-RO")} lei</span>
            <span className="text-sm text-muted"> / {p.price.unit}</span>
          </p>
        ) : (
          <p>
            <span className="block text-lg font-extrabold text-brand">Preț la cerere</span>
            <span className="text-sm text-muted">Îl confirmăm în ofertă, cu reducere la cantitate.</span>
          </p>
        )}
      </div>
      <div className="mt-5 border-t border-line pt-5">
        <Configurator item={p} />
      </div>
      <p className="mt-5 flex gap-2 rounded-lg border border-line p-3 text-sm text-muted">
        <Truck className="size-5 shrink-0 text-brand" />
        <span>
          Comenzile confirmate până la ora {site.sameDayCutoff} pot pleca în aceeași zi.{" "}
          <Link href="/livrare" className="font-semibold text-brand hover:underline">
            Detalii livrare
          </Link>
        </span>
      </p>
    </>
  );
}
