import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { Btn } from "@/components/ui/button";
import { Arrow, Cart, Phone, Pin } from "@/components/ui/icons";
import { ProductCard } from "@/components/shop/product-card";
import { categories, packs, products, services } from "@/content/catalog";
import { mapsEmbed, mapsLink, site } from "@/content/site";

const steps = [
  ["Alegeți", "Produsul, apoi fiecare dimensiune (secțiune, lungime, grosime) și cantitatea. Fără ele, produsul nu intră în listă."],
  ["Adunați", "Toate pozițiile într-o singură listă, cu echivalentul în mc sau mp. Ce nu e pe site adăugați scris de mână."],
  ["Trimiteți", "Nume, telefon, adresă. Mesajul de WhatsApp se scrie singur, cu fiecare dimensiune și cantitate."],
  ["Confirmăm", "Revenim cu prețul final, discountul de cantitate și ora de livrare. Nu știți ce vă trebuie? Sunați."],
] as const;

export default function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <main id="continut">
      <Hero />

      {/* 01 — categorii */}
      <Reveal className="section-y">
        <div className="container-x">
          <SectionHead
            index="01"
            label="Produse"
            title="Tot lemnul pentru casă, din stoc."
            aside="Peste 15 sortimente cu dimensiuni standard, plus debitare la cotă. Prețuri de depozit, cu reducere la cantitate."
          />
          <ul className="mt-16 border-t border-line-strong lg:mt-24" data-build>
            {categories.map((c) => (
              <li key={c.id} className="border-b border-line">
                <Link href={`/produse?categorie=${c.id}`} className="group grid gap-3 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
                  <span className="type-label text-signal lg:col-span-3">{c.code}</span>
                  <h3 className="type-h3 uppercase lg:col-span-4">{c.title}</h3>
                  <p className="flex items-start justify-between gap-6 text-muted lg:col-span-5">
                    <span className="max-w-[52ch]">{c.body}</span>
                    <Arrow className="mt-1 size-5 shrink-0 text-steel transition-all group-hover:translate-x-1 group-hover:text-signal" />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 02 — recomandate */}
      <Reveal className="section-y bg-asphalt-2">
        <div className="container-x">
          <SectionHead index="02" label="Cele mai cerute" title="Ce pleacă zilnic din curte." aside="Alegeți dimensiunile pe pagina produsului. Pentru o întrebare rapidă, sunați direct din card." />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3" data-build>
            {featured.map((p, i) => (
              <ProductCard key={p.slug} p={p} index={i} />
            ))}
          </div>
          <div className="mt-12">
            <Btn href="/produse" variant="ghost">
              Toate produsele
            </Btn>
          </div>
        </div>
      </Reveal>

      {/* 03 — cum comanzi */}
      <Reveal className="section-y">
        <div className="container-x">
          <SectionHead index="03" label="Cerere" title="Lista pleacă pe WhatsApp. Gata." aside="Fără cont, fără plată online. Primim lista exactă, cu dimensiuni și cantități, și vă răspundem cu oferta." />
          <ol className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4" data-build>
            {steps.map(([t, b], i) => (
              <li key={t} className="grid content-start gap-4 bg-asphalt p-6 lg:p-8">
                <span className="type-label text-signal">0{i + 1}</span>
                <h3 className="type-h3 uppercase">{t}</h3>
                <p className="text-muted">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* 04 — pachete: doar intrările; calculatorul e pe /pachete */}
      <Reveal id="pachete" className="section-y scroll-mt-[var(--header-h)] bg-asphalt-2">
        <div className="container-x">
          <SectionHead
            index="04"
            label="Pachete"
            title="Necesarul, calculat dinainte."
            aside="Spuneți-ne suprafața acoperișului sau lungimea gardului: calculăm lista de lemn, o ajustați și o trimiteți."
          />
          <ul className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4" data-build>
            {packs.map((p) => (
              <li key={p.id}>
                <Link href={`/pachete#${p.id}`} className="group grid h-full content-start gap-3 bg-asphalt p-6 transition-colors hover:bg-asphalt-3">
                  <span className="type-label text-signal">{p.base.label}</span>
                  <h3 className="type-h3 flex items-start justify-between gap-3 uppercase">
                    {p.name}
                    <Arrow className="mt-1 size-5 shrink-0 text-steel transition-all group-hover:translate-x-1 group-hover:text-signal" />
                  </h3>
                  <p className="text-sm text-muted">{p.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 05 — firme */}
      <Reveal className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="type-label flex gap-3 text-muted" data-fade>
              <span className="text-signal">05</span>Firme & logistică
            </p>
            <h2 className="type-h2 mt-6" data-split>
              Teren în aer liber, la poarta Bucureștiului.
            </h2>
            <p className="type-lead mt-6 text-muted" data-fade>
              Pe lângă materiale, punem la dispoziție curtea: depozitare pentru marfa care stă oricum afară, transbordare, parcare utilaje și stoc rezervat pe etape.
            </p>
            <div className="mt-10" data-fade>
              <Btn href="/firme">Servicii pentru firme</Btn>
            </div>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            <Placeholder
              shot="Vedere aeriană a terenului: platformă pietruită, paleți înfoliați, camion la descărcare, DN2 în fundal"
              src="/images/firme/teren-aerian.jpg"
              code="IMG-F00"
              ratio="16 / 9"
              parallax
            />
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2" data-build>
              {services.slice(0, 4).map((s) => (
                <li key={s.slug} className="grid gap-2 bg-asphalt p-5">
                  <span className="type-label text-[0.6875rem] text-signal">{s.code}</span>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-muted">{s.short}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* 06 — contact */}
      <Reveal id="contact" className="section-y scroll-mt-[var(--header-h)] bg-asphalt-2">
        <div className="container-x">
          <SectionHead index="06" label="Contact" title="Veniți la depozit sau scrieți-ne." aside="Materialul se vede pe loc, se încarcă din curte. Pentru întrebări sau comenzi mari, sunați înainte." />
          <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
            <div className="grid content-start gap-8 lg:col-span-5">
              <a href={mapsLink} target="_blank" rel="noopener" className="group flex gap-4">
                <Pin className="mt-1 size-6 shrink-0 text-signal" />
                <span>
                  <span className="type-h3 block">{site.address.street}</span>
                  <span className="text-muted">{site.address.city}</span>
                  <span className="link-line mt-2 block w-fit text-sm font-semibold uppercase">Deschide în Maps</span>
                </span>
              </a>
              <a href={site.phone.href} className="flex gap-4">
                <Phone className="mt-1 size-6 shrink-0 text-signal" />
                <span className="type-h3 tabular">{site.phone.label}</span>
              </a>
              <dl className="grid gap-2 border-t border-line pt-6">
                {site.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between gap-6">
                    <dt className="text-muted">{d}</dt>
                    <dd className="tabular font-medium">{h}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid gap-3 sm:grid-cols-2">
                <Btn href={site.phone.href} icon={<Phone />}>
                  Sună
                </Btn>
                <Btn href="/produse" variant="ghost" icon={<Cart />}>
                  Fă lista
                </Btn>
              </div>
            </div>
            <div className="min-h-[360px] border border-line lg:col-span-7">
              <iframe
                title="Harta depozitului"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full grayscale invert-[0.92] hue-rotate-180"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
