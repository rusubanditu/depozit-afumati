import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { CategoryTabs } from "@/components/home/category-tabs";
import { SectionHead } from "@/components/ui/section-head";
import { Rail } from "@/components/ui/rail";
import { Btn } from "@/components/ui/button";
import { Building, Cart, ChevronRight, Clock, Phone, Pin, Ruler, Truck } from "@/components/ui/icons";
import { ProductCard } from "@/components/shop/product-card";
import { categories, categoryImage, packs, products, productsIn, serviceImage, services, usedDestinations } from "@/content/catalog";
import { mapsEmbed, mapsLink, site } from "@/content/site";

const steps = [
  ["Alegeți", "Produsul, apoi fiecare dimensiune și cantitatea."],
  ["Adunați", "Toate pozițiile într-o singură listă, cu echivalentul în mc sau mp."],
  ["Trimiteți", "Nume, telefon, adresă. Mesajul de WhatsApp se scrie singur."],
  ["Confirmăm", "Revenim cu prețul final, discountul de cantitate și ora de livrare."],
] as const;

/** Two wide shortcut tiles under the slider, like a store's catalogue / inspiration tiles. */
const tiles = [
  { href: "/pachete", icon: Ruler, title: "Pachete calculate", body: "Spuneți suprafața: calculăm lemnul pentru acoperiș, planșeu, terasă sau gard." },
  { href: "/livrare", icon: Truck, title: "Livrare pe șantier", body: `Comenzile confirmate până la ${site.sameDayCutoff} pot pleca în aceeași zi.` },
  { href: "/firme", icon: Building, title: "Pentru firme", body: "Depozitare, transbordare, parcare utilaje și stoc rezervat pe etape." },
] as const;

export default function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <main id="continut" className="container-x grid gap-8 pt-4 lg:gap-12 lg:pt-6">
      <Hero />

      {/* shortcut tiles */}
      <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
        {tiles.map(({ href, icon: Icon, title, body }) => (
          <li key={href}>
            <Link href={href} className="card group flex h-full items-center gap-4 p-4 transition-shadow hover:shadow-pop lg:p-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                <Icon className="size-7" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1 font-bold group-hover:text-brand">
                  {title}
                  <ChevronRight className="size-4 text-cta" />
                </span>
                <span className="mt-0.5 block text-sm text-muted">{body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* categories grid */}
      <section aria-labelledby="categorii" className="grid gap-4">
        <SectionHead title={<span id="categorii">Categorii</span>} more={{ href: "/produse", label: "Toate produsele" }} />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/produse?categorie=${c.id}`} className="card group flex h-full flex-col p-3 transition-shadow hover:shadow-pop lg:p-4">
                <span className="relative aspect-square overflow-hidden rounded-lg bg-surface-3">
                  <Image src={categoryImage(c.id)} alt="" fill sizes="(min-width: 1024px) 16vw, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="mt-3 flex items-start justify-between gap-1 text-[0.95rem] leading-snug font-bold group-hover:text-brand">
                  {c.title}
                  <ChevronRight className="mt-0.5 size-4 shrink-0 text-cta" />
                </span>
                <span className="text-xs text-muted">{productsIn(c.id).length} produse</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/produse" className="group flex h-full flex-col items-center justify-center gap-3 rounded-[var(--radius)] bg-brand p-4 text-center text-white shadow-card hover:bg-brand-deep">
              <span className="grid size-14 place-items-center rounded-full bg-white/15">
                <ChevronRight className="size-7" />
              </span>
              <span className="font-bold">Toate produsele</span>
              <span className="text-xs text-white/75">{products.length} produse în catalog</span>
            </Link>
          </li>
        </ul>
      </section>

      {/* best sellers */}
      <section aria-labelledby="cerute" className="grid gap-4">
        <SectionHead title={<span id="cerute">Cele mai cerute</span>} aside="Ce pleacă zilnic din curte. Alegeți dimensiunile pe pagina produsului." more={{ href: "/produse", label: "Vezi toate" }} />
        <Rail label="Cele mai cerute">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} className="w-full" />
          ))}
        </Rail>
      </section>

      {/* shop by job */}
      <section aria-labelledby="lucrari" className="grid gap-4">
        <SectionHead title={<span id="lucrari">Cumpără după lucrare</span>} aside="Ce construiți? Vedeți tot ce trebuie pentru lucrarea respectivă." />
        <ul className="no-scrollbar -mx-[var(--gutter)] flex gap-4 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:grid lg:grid-cols-10 lg:px-0">
          {usedDestinations.map((d) => (
            <li key={d.id} className="w-[88px] shrink-0 lg:w-auto">
              <Link href={`/produse?lucrare=${d.id}`} className="group grid justify-items-center gap-2 text-center">
                <span className="relative size-[84px] overflow-hidden rounded-full border-4 border-surface bg-surface-3 shadow-card transition-shadow group-hover:shadow-pop lg:size-24">
                  <Image src={d.image} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="text-sm leading-tight font-semibold group-hover:text-brand">{d.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* recommendations by category */}
      <section aria-labelledby="recomandari" className="grid gap-4">
        <SectionHead title={<span id="recomandari">Recomandări pe categorii</span>} />
        <CategoryTabs />
      </section>

      {/* packs */}
      <section id="pachete" aria-labelledby="pachete-t" className="grid scroll-mt-[calc(var(--header-h)+16px)] gap-4">
        <SectionHead
          title={<span id="pachete-t">Necesarul, calculat dinainte</span>}
          aside="Spuneți-ne suprafața acoperișului sau lungimea gardului: calculăm lista de lemn, o ajustați și o trimiteți."
          more={{ href: "/pachete", label: "Toate pachetele" }}
        />
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {packs.map((p) => (
            <li key={p.id}>
              <Link href={`/pachete#${p.id}`} className="card group flex h-full flex-col gap-2 border-t-4 border-cta p-4 transition-shadow hover:shadow-pop lg:p-5">
                <span className="text-[0.7rem] font-bold tracking-wide text-cta-deep uppercase">{p.base.label}</span>
                <span className="font-bold group-hover:text-brand lg:text-lg">{p.name}</span>
                <span className="hidden text-sm text-muted sm:block">{p.short}</span>
                <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-brand">
                  Calculează <ChevronRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* companies banner */}
      <section aria-labelledby="firme" className="card grid overflow-hidden lg:grid-cols-2">
        <div className="relative aspect-[16/9] lg:aspect-auto">
          <Image src="/images/firme/teren-aerian.jpg" alt="Vedere aeriană a terenului depozitului" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="grid content-center gap-4 p-5 lg:p-10">
          <p className="type-label text-brand">Firme & logistică</p>
          <h2 id="firme" className="type-h2">
            Teren în aer liber, la poarta Bucureștiului
          </h2>
          <p className="text-muted">Pe lângă materiale, punem la dispoziție curtea: depozitare, transbordare, parcare utilaje și stoc rezervat pe etape.</p>
          <ul className="grid grid-cols-2 gap-2">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <Link href={`/firme#${s.slug}`} className="flex items-center gap-2 rounded-lg border border-line p-2 text-sm font-semibold hover:border-brand hover:text-brand">
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-md bg-surface-3">
                    <Image src={serviceImage(s.slug)} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                  <span className="leading-tight">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Btn href="/firme" variant="blue" className="w-fit">
            Servicii pentru firme
          </Btn>
        </div>
      </section>

      {/* how ordering works */}
      <section aria-labelledby="cum" className="grid gap-4">
        <SectionHead title={<span id="cum">Cum comandați</span>} aside="Fără cont, fără plată online. Primim lista exactă, cu dimensiuni și cantități, și vă răspundem cu oferta." />
        <ol className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {steps.map(([t, b], i) => (
            <li key={t} className="card grid content-start gap-2 p-4 lg:p-5">
              <span className="grid size-9 place-items-center rounded-full bg-cta font-extrabold text-white">{i + 1}</span>
              <h3 className="font-bold">{t}</h3>
              <p className="text-sm text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* contact */}
      <section id="contact" aria-labelledby="contact-t" className="card grid scroll-mt-[calc(var(--header-h)+16px)] overflow-hidden lg:grid-cols-12">
        <div className="grid content-start gap-5 p-5 lg:col-span-5 lg:p-8">
          <h2 id="contact-t" className="type-h2">
            Veniți la depozit sau sunați-ne
          </h2>
          <a href={mapsLink} target="_blank" rel="noopener" className="group flex gap-3">
            <Pin className="mt-0.5 size-6 shrink-0 text-brand" />
            <span>
              <span className="block font-bold">{site.address.street}</span>
              <span className="text-sm text-muted">{site.address.city}</span>
              <span className="mt-1 block text-sm font-bold text-brand group-hover:underline">Deschide în Maps</span>
            </span>
          </a>
          <a href={site.phone.href} className="flex items-center gap-3">
            <Phone className="size-6 shrink-0 text-brand" />
            <span className="tabular text-xl font-extrabold">{site.phone.label}</span>
          </a>
          <div className="flex gap-3">
            <Clock className="mt-0.5 size-6 shrink-0 text-brand" />
            <dl className="grid flex-1 gap-1 text-sm">
              {site.hours.map(([d, h]) => (
                <div key={d} className="flex justify-between gap-6">
                  <dt className="text-muted">{d}</dt>
                  <dd className="tabular font-semibold">{h}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Btn href={site.phone.href} variant="blue" icon={<Phone />}>
              Sună acum
            </Btn>
            <Btn href="/produse" icon={<Cart />}>
              Fă lista
            </Btn>
          </div>
        </div>
        <div className="min-h-[300px] lg:col-span-7">
          <iframe title="Harta depozitului" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[300px] w-full" />
        </div>
      </section>
    </main>
  );
}
