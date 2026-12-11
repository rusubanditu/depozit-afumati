/**
 * Date firmă. Totul ce ține de contact se schimbă DOAR aici.
 * Valorile marcate „DE CONFIRMAT" sunt presupuneri: verificați-le cu proprietarul înainte de lansare.
 */
export const site = {
  name: "Materiale Afumați",
  legalName: "Materiale de Construcții Afumați",
  tagline: "Lemn și materiale de construcții",
  url: "https://materiale-afumati.ro", // DE CONFIRMAT: domeniul final
  phone: { label: "0771 562 690", href: "tel:+40771562690" },
  /** număr WhatsApp în format internațional, fără + și fără spații */
  whatsapp: "40771562690",
  email: "", // DE CONFIRMAT: adăugați adresa de email dacă există; gol = ascuns pe site
  address: {
    street: "Șoseaua București–Urziceni 85",
    city: "077010 Afumați, jud. Ilfov",
    plusCode: "G68P+7R Afumați",
    mapsQuery: "Materiale de constructii Afumati, Soseaua Bucuresti - Urziceni 85, Afumati",
  },
  /** DE CONFIRMAT: programul real */
  hours: [
    ["Luni – Vineri", "08:00 – 17:00"],
    ["Sâmbătă", "08:00 – 13:00"],
    ["Duminică", "Închis"],
  ] as const,
  /** comenzile primite până la această oră pot pleca în aceeași zi (DE CONFIRMAT) */
  sameDayCutoff: "12:00",
  orderPrefix: "AFU",
};

export const nav = [
  { label: "Produse", href: "/produse" },
  { label: "Pachete", href: "/pachete" },
  { label: "Firme & logistică", href: "/firme" },
  { label: "Livrare", href: "/livrare" },
  { label: "Contact", href: "/#contact" },
] as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapsQuery)}&output=embed`;

/**
 * Taxe de livrare pe praguri de valoare. DE CONFIRMAT cu proprietarul.
 * Model preluat de la piață: cu cât comanda e mai mare, cu atât transportul e mai ieftin.
 */
export const deliveryTiers = [
  { range: "sub 1.000 lei", fee: "de la 150 lei" },
  { range: "1.000 – 2.999 lei", fee: "de la 75 lei" },
  { range: "peste 3.000 lei", fee: "gratuit în zona Afumați" },
] as const;
