import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Placeholder } from "@/components/ui/placeholder";
import { Configurator } from "@/components/shop/configurator";
import { ProductCard } from "@/components/shop/product-card";
import { categories, destinations, findProduct, productImage, products } from "@/content/catalog";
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
  const related = products.filter((x) => x.slug !== p.slug && (x.category === p.category || x.uses.some((u) => p.uses.includes(u)))).slice(0, 3);

  return (
    <main id="continut">
      <Reveal as="div" className="container-x pt-[calc(var(--header-h)+32px)] pb-[var(--section-y)] lg:pt-[calc(var(--header-h)+56px)]">
        <nav aria-label="Navigare" className="type-label flex flex-wrap gap-2 text-muted" data-fade="load">
          <Link href="/produse" className="hover:text-fg">
            Produse
          </Link>
          <span>/</span>
          <Link href={`/produse?categorie=${cat.id}`} className="hover:text-fg">
            {cat.title}
          </Link>
          <span>/</span>
          <span className="text-fg">{p.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="grid content-start gap-10 lg:col-span-6">
            <Placeholder shot={p.shot} src={productImage(p.slug)} alt={p.name} code={`IMG-${cat.code}`} ratio="4 / 3" priority shutter="load" sizes="(min-width: 1024px) 50vw, 100vw" />

            <div className="grid gap-4" data-fade>
              {p.body.map((t, i) => (
                <p key={i} className="max-w-[62ch] text-paper/85">
                  {t}
                </p>
              ))}
            </div>

            <dl className="border-t border-line-strong" data-build>
              {p.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(8rem,1fr)_2fr] gap-6 border-b border-line py-3">
                  <dt className="type-label self-center text-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[minmax(8rem,1fr)_2fr] gap-6 border-b border-line py-3">
                <dt className="type-label self-center text-muted">Lucrări</dt>
                <dd className="flex flex-wrap gap-x-3 gap-y-1 font-medium">
                  {p.uses.map((u) => (
                    <Link key={u} href={`/produse?lucrare=${u}`} className="link-line">
                      {destinations[u]}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)]">
              <p className="type-label text-muted">
                <span className="text-signal">{cat.code}</span> · {cat.title}
              </p>
              <h1 className="type-h2 mt-4" data-split="load">
                {p.name}
              </h1>
              <p className="type-lead mt-4 text-muted">{p.short}</p>
              <p className="mt-4 text-sm">
                {p.price ? (
                  <span className="font-semibold">
                    de la {p.price.value.toLocaleString("ro-RO")} lei / {p.price.unit}
                  </span>
                ) : (
                  <span className="text-muted">Preț la cerere: îl confirmăm în ofertă, cu reducere la cantitate.</span>
                )}
              </p>
              <div className="mt-10 border-t border-line pt-8">
                <Configurator item={p} />
              </div>
              <p className="mt-6 text-sm text-muted">
                Comenzile confirmate până la ora {site.sameDayCutoff} pot pleca în aceeași zi. <Link href="/livrare" className="link-line text-fg">Detalii livrare</Link>
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {related.length > 0 && (
        <Reveal className="section-y border-t border-line bg-asphalt-2">
          <div className="container-x">
            <p className="type-label text-muted">Merg împreună</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-build>
              {related.map((r, i) => (
                <ProductCard key={r.slug} p={r} index={i} />
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </main>
  );
}
