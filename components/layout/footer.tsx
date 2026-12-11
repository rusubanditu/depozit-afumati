import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Box, Percent, Phone, Ruler, Truck } from "@/components/ui/icons";
import { categories } from "@/content/catalog";
import { mapsLink, nav, site } from "@/content/site";

const perks = [
  [Box, "Din stoc", "Peste 15 sortimente în curte"],
  [Truck, "Livrare pe șantier", "Ilfov și București"],
  [Percent, "Reducere la cantitate", "Preț de depozit"],
  [Ruler, "Debitare la cotă", "Tăiem la dimensiunea cerută"],
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      {/* perks strip */}
      <div className="border-y border-line bg-surface">
        <ul className="container-x grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:grid-cols-4">
          {perks.map(([Icon, t, s]) => (
            <li key={t} className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold">{t}</span>
                <span className="block text-xs text-muted">{s}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-brand-deep text-white">
        <div className="container-x grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-5 max-w-[36ch] text-sm text-white/75">
              Lemn pentru construit și materiale de șantier, la ieșirea din București pe DN2. Comandă prin WhatsApp, livrare pe șantier.
            </p>
            <a href={site.phone.href} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 font-bold hover:bg-cta-deep">
              <Phone className="size-5" />
              <span className="tabular">{site.phone.label}</span>
            </a>
          </div>
          <div className="lg:col-span-3">
            <p className="mb-3 font-bold">Categorii</p>
            <ul className="grid gap-2 text-sm text-white/80">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/produse?categorie=${c.id}`} className="hover:text-white hover:underline">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <p className="mb-3 font-bold">Informații</p>
            <ul className="grid gap-2 text-sm text-white/80">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/cos" className="hover:text-white hover:underline">
                  Lista de cerere
                </Link>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="mb-3 font-bold">Depozit</p>
            <ul className="grid gap-2 text-sm text-white/80">
              <li>
                <a href={mapsLink} target="_blank" rel="noopener" className="hover:text-white hover:underline">
                  {site.address.street}
                  <br />
                  {site.address.city}
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                    {site.email}
                  </a>
                </li>
              )}
              {site.hours.map(([d, h]) => (
                <li key={d}>
                  {d}: <span className="tabular font-semibold text-white">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="container-x flex flex-col gap-1 py-5 text-xs text-white/65 sm:flex-row sm:justify-between">
            <p>
              © {year} {site.legalName}
            </p>
            <p>Prețurile se confirmă la ofertă. Cererile se trimit pe WhatsApp, întrebările la telefon.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
