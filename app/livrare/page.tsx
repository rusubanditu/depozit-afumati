import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { PageHead } from "@/components/page/page-head";
import { deliveryTiers, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Livrare și retur",
  description: "Livrare pe șantier în Ilfov și București, din depozitul din Afumați. Taxe pe praguri de valoare, livrare în aceeași zi pentru comenzile confirmate dimineața.",
};

/* DE CONFIRMAT: toate valorile de pe această pagină, cu proprietarul. */
const sections: [string, string[]][] = [
  [
    "Termene",
    [
      `Produsele din stoc, confirmate până la ora ${site.sameDayCutoff}, pot pleca în aceeași zi în zona Afumați, Ilfov și București.`,
      "Comenzile speciale (debitare, tratare, cantități mari) și livrările în alte județe pleacă în 1–5 zile lucrătoare.",
      "Ora exactă o confirmăm telefonic sau pe WhatsApp, după verificarea stocului.",
    ],
  ],
  [
    "Cum livrăm",
    [
      "Cu vehicule proprii, adaptate pentru lemn lung și paleți. Descărcarea se face la poarta șantierului, pe teren accesibil.",
      "Pentru acces dificil sau descărcare cu macara, spuneți-ne din mesaj: ținem cont la alegerea vehiculului.",
      "Puteți ridica și singuri din depozit, în programul de lucru.",
    ],
  ],
  [
    "Retur și schimb",
    [
      "Fiind produse grele, voluminoase și alese pe bucată, primim înapoi doar marfa neconformă, semnalată la recepție.",
      "Schimbăm produse nefolosite și nedebitate, în funcție de stoc. Transportul pentru schimb îl suportă clientul, cu excepția erorilor noastre.",
    ],
  ],
];

export default function LivrarePage() {
  return (
    <main id="continut">
      <Reveal as="div">
        <PageHead label="Livrare" title="Pe șantier, cu mașinile noastre." lead="Cu cât comanda e mai mare, cu atât transportul costă mai puțin. Peste un anumit prag, e gratuit." />
      </Reveal>
      <Reveal className="container-x pb-[var(--section-y)]">
        <table className="w-full border-t border-line-strong text-left" data-fade>
          <caption className="type-label mb-4 text-left text-muted">Taxă de livrare, după valoarea comenzii</caption>
          <tbody>
            {deliveryTiers.map((t) => (
              <tr key={t.range} className="border-b border-line">
                <th scope="row" className="tabular py-5 pr-6 font-medium">
                  {t.range}
                </th>
                <td className="py-5 text-right font-semibold text-signal">{t.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">Valori orientative pentru zona apropiată. Pentru distanțe mai mari, costul se calculează după kilometri, greutate și volum.</p>

        <div className="mt-20 grid gap-16">
          {sections.map(([t, ps], i) => (
            <section key={t} className="grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10">
              <h2 className="type-label flex gap-3 text-muted lg:col-span-3">
                <span className="text-signal">0{i + 1}</span>
                {t}
              </h2>
              <div className="grid gap-4 lg:col-span-9">
                {ps.map((p) => (
                  <p key={p} className="max-w-[62ch] text-paper/85">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Reveal>
    </main>
  );
}
