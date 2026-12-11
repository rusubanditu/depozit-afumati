import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { PageHead } from "@/components/page/page-head";
import { SectionHead } from "@/components/ui/section-head";
import { Placeholder } from "@/components/ui/placeholder";
import { Btn } from "@/components/ui/button";
import { Check, Close, Phone } from "@/components/ui/icons";
import { Configurator } from "@/components/shop/configurator";
import { serviceImage, services } from "@/content/catalog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Firme & logistică",
  description:
    "Platformă de depozitare în aer liber, transbordare TIR, parcare utilaje, stoc rezervat cu livrare pe etape și cont de firmă. Afumați, pe DN2, la ieșirea din București.",
};

/** Honest up front: open-air yard. Say clearly what fits and what does not, so the right clients call. */
const yes = [
  "Paleți înfoliați: BCA, cărămidă, pavele, borduri, țiglă",
  "Metal: fier beton, plasă sudată, profile, tuburi",
  "Agregate în grămadă sau big-bag",
  "Cofraje metalice, popi, schele",
  "Utilaje, camioane, remorci",
  "Cherestea sub prelată, pe termen scurt",
];
const no = ["Ciment, adezivi, ipsos în saci neprotejați", "Gips-carton, vată, izolații", "Electrice, scule, marfă sensibilă la umezeală", "Mobilier, textile, marfă de retail"];

const why = [
  ["Locație", "Pe DN2 (București–Urziceni), la ieșirea din oraș. Camioanele mari nu intră în restricțiile de tonaj din București."],
  ["Flexibil", "Plătiți metrii pătrați folosiți, pe lună. Fără contracte pe ani."],
  ["Totul într-un loc", "Materialele pe care le cumpărați de la noi stau deja aici: le livrăm când aveți nevoie."],
  ["Utilaj propriu", "Descărcare și încărcare cu stivuitorul nostru, livrare cu vehicule proprii."], // DE CONFIRMAT
] as const;

export default function FirmePage() {
  return (
    <main id="continut">
      <Reveal as="div">
        <PageHead
          label="Firme & logistică"
          title={
            <>
              Curtea noastră, <span className="text-brand">depozitul vostru.</span>
            </>
          }
          lead="Avem teren în aer liber, împrejmuit, chiar la ieșirea din București. Îl punem la dispoziția firmelor de construcții, furnizorilor și transportatorilor."
        >
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Btn href="#servicii">Vezi serviciile</Btn>
            <Btn href={site.phone.href} variant="ghost" icon={<Phone />}>
              Sună: {site.phone.label}
            </Btn>
          </div>
        </PageHead>
      </Reveal>

      <Reveal className="pb-[var(--section-y)]">
        <div className="container-x">
          <Placeholder
            shot="Panoramă a platformei exterioare: zone delimitate cu marcaj, paleți aliniați, gard și poartă de acces, camion intrând"
            src="/images/firme/platforma.jpg"
            code="IMG-F01"
            ratio="21 / 9"
            className="rounded-[var(--radius)]"
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-build>
            {why.map(([t, b]) => (
              <div key={t} className="card grid content-start gap-2 p-5">
                <h3 className="type-label text-brand">{t}</h3>
                <p className="text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ce se potrivește */}
      <Reveal className="section-y">
        <div className="container-x">
          <SectionHead
            index="01"
            label="Spus direct"
            title="E teren deschis, nu hală."
            aside="Spunem de la început ce putem ține și ce nu. Marfa potrivită pentru curte o depozitați aici la o fracțiune din prețul unui spațiu închis."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="card p-6 lg:p-8" data-fade>
              <p className="type-label text-brand">Se potrivește</p>
              <ul className="mt-6 grid gap-4">
                {yes.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6 lg:p-8" data-fade data-delay="0.1">
              <p className="type-label text-muted">Nu se potrivește</p>
              <ul className="mt-6 grid gap-4 text-muted">
                {no.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Close className="mt-0.5 size-5 shrink-0 text-oxide" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
                Pentru marfa sensibilă putem discuta containere închise amplasate pe teren. Întrebați-ne de disponibilitate.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* servicii */}
      <section id="servicii" className="section-y scroll-mt-[var(--header-h)] bg-surface">
        <div className="container-x">
          <Reveal as="div">
            <SectionHead index="02" label="Servicii" title="Alegeți ce vă trebuie." aside="Alegeți variantele fiecărui serviciu: intră în aceeași listă cu materialele și pleacă într-un singur mesaj." />
          </Reveal>
          <div className="mt-6 grid gap-6">
            {services.map((s) => (
              <Reveal key={s.slug} as="article" id={s.slug} className="grid scroll-mt-[calc(var(--header-h)+24px)] card gap-6 p-5 lg:grid-cols-12 lg:p-8 lg:gap-10">
                <div className="grid content-start gap-6 lg:col-span-6">
                  <p className="type-label text-brand">{s.code}</p>
                  <h3 className="type-h2 !text-[clamp(1.75rem,1.2rem+2vw,3rem)]" data-split>
                    {s.name}
                  </h3>
                  <p className="type-lead text-muted" data-fade>
                    {s.short}
                  </p>
                  <Placeholder shot={s.shot} src={serviceImage(s.slug)} code={`IMG-${s.code}`} ratio="16 / 10" />
                  {s.body.map((t, i) => (
                    <p key={i} className="max-w-[60ch] text-ink/85">
                      {t}
                    </p>
                  ))}
                  <ul className="grid gap-2 border-t border-line pt-6">
                    {s.fits.map((f) => (
                      <li key={f} className="flex gap-3 text-muted">
                        <Check className="mt-1 size-4 shrink-0 text-brand" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-5 lg:col-start-8">
                  <div className="rounded-lg bg-surface-2 p-5 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:p-8">
                    <p className="type-label mb-8 text-muted">Ce vă trebuie</p>
                    <Configurator item={s} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
