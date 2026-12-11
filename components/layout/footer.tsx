import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { categories } from "@/content/catalog";
import { mapsLink, nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line pb-20 lg:pb-0">
      <div className="container-x grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-[34ch] text-muted">
            Lemn pentru construit și materiale de șantier, la ieșirea din București pe DN2. Comandă prin WhatsApp, livrare pe șantier.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-muted">Produse</p>
          <ul className="grid gap-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/produse?categorie=${c.id}`} className="hover:text-signal">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="type-label mb-4 text-muted">Navigare</p>
          <ul className="grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cos" className="hover:text-signal">
                Lista de cerere
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="type-label mb-4 text-muted">Contact</p>
          <ul className="grid gap-2">
            <li>
              <a href={site.phone.href} className="tabular hover:text-signal">
                {site.phone.label}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-signal">
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a href={mapsLink} target="_blank" rel="noopener" className="hover:text-signal">
                {site.address.street}
                <br />
                {site.address.city}
              </a>
            </li>
            {site.hours.map(([d, h]) => (
              <li key={d} className="text-muted">
                {d}: <span className="tabular text-fg">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {year} {site.legalName}
        </p>
        <p>Prețurile se confirmă la ofertă. Cererile se trimit pe WhatsApp, întrebările la telefon.</p>
      </div>
    </footer>
  );
}
