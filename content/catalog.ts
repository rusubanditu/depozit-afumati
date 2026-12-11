/**
 * CATALOG: produse, servicii pentru firme și pachete.
 *
 * Cum adăugați un produs: copiați un bloc din `products`, schimbați `slug` (fără diacritice, cu cratimă)
 * și puneți poza în /public/images/produse/<slug>.jpg. Fără poză, site-ul afișează un cadru cu descrierea pozei.
 *
 * `price` e opțional. Gol = „Preț la cerere". Completat = afișat ca „de la X lei / unitate".
 * Dimensiunile marcate „DE CONFIRMAT" sunt valori uzuale din piață: verificați-le cu stocul real.
 */

export type Option = { key: string; label: string; values: string[] };

export type Destination =
  | "acoperis"
  | "cofraje"
  | "schele"
  | "planseu"
  | "terase"
  | "garduri"
  | "pereti"
  | "pardoseli"
  | "fundatii"
  | "zidarie";

export const destinations: Record<Destination, string> = {
  acoperis: "Acoperiș",
  cofraje: "Cofraje",
  schele: "Schele",
  planseu: "Planșeu",
  terase: "Terase & pergole",
  garduri: "Garduri",
  pereti: "Pereți & placări",
  pardoseli: "Pardoseli",
  fundatii: "Fundații",
  zidarie: "Zidărie",
};

export type CategoryId = "cherestea" | "grinzi" | "finisate" | "placi" | "generale";

export const categories: { id: CategoryId; code: string; title: string; body: string }[] = [
  { id: "cherestea", code: "A", title: "Cherestea", body: "Scândură și dulapi de rășinoase, dimensionați sau nedimensionați, pentru cofraje, astereală și schele." },
  { id: "grinzi", code: "B", title: "Grinzi & lăteți", body: "Lemn structural pentru șarpante, planșee și terase. Secțiuni de la 8×8 la 15×25 cm." },
  { id: "finisate", code: "C", title: "Lemn finisat", body: "Rindeluit, lambriu, pazie și scândură de gard. Gata de montat, vopsit sau lăcuit." },
  { id: "placi", code: "D", title: "Plăci OSB 3", body: "Plăci 2500×1250 mm în nouă grosimi, de la 9 la 25 mm." },
  { id: "generale", code: "E", title: "Materiale generale", body: "Ciment, BCA, fier beton, plasă sudată și agregate. Tot ce mai trebuie pe șantier." },
];

export type Product = {
  slug: string;
  kind: "product";
  name: string;
  category: CategoryId;
  short: string;
  body: string[];
  specs: [string, string][];
  uses: Destination[];
  options: Option[];
  units: string[];
  price?: { value: number; unit: string };
  /** chei de opțiuni din care se calculează volumul unei bucăți (mc) */
  calc?: { section?: string; thickness?: string; width?: string; length: string };
  /** suprafața acoperită de o bucată (mp): fixă (`perPiece`) sau din opțiuni (lățime × lungime) */
  area?: { perPiece?: number; width?: string; length?: string };
  shot: string;
  featured?: boolean;
};

const L36 = ["3 m", "4 m", "5 m", "6 m"];
const L35 = ["3 m", "4 m", "5 m"];

export const products: Product[] = [
  /* ───────── A. CHERESTEA ───────── */
  {
    slug: "scandura-dimensionata",
    kind: "product",
    name: "Scândură dimensionată",
    category: "cherestea",
    short: "Lățimi egale, clasa A–B. Pentru cofraje și astereală.",
    body: [
      "Scândură de rășinoase tăiată la lățime constantă, astfel încât se montează repede și fără pierderi. Clasa A–B, uscată, nerindeluită.",
      "Se folosește în principal la astereala acoperișului, unde rigidizează șarpanta și preia învelitoarea, și la cofraje de fundații și planșee.",
    ],
    specs: [
      ["Clasă", "A–B"],
      ["Stare", "uscată, nerindeluită"],
      ["Lățimi", "10, 12, 15, 18, 20, 25, 30 cm"],
      ["Lungimi", "3 – 6 m"],
    ],
    uses: ["acoperis", "cofraje", "fundatii"],
    options: [
      { key: "grosime", label: "Grosime", values: ["24 mm", "25 mm", "30 mm"] }, // DE CONFIRMAT
      { key: "latime", label: "Lățime", values: ["10 cm", "12 cm", "15 cm", "18 cm", "20 cm", "25 cm", "30 cm"] },
      { key: "lungime", label: "Lungime", values: L36 },
    ],
    units: ["buc", "mc"],
    calc: { thickness: "grosime", width: "latime", length: "lungime" },
    shot: "Stivă de scândură dimensionată de rășinoase, capete aliniate, lumină naturală laterală",
    featured: true,
  },
  {
    slug: "scandura-nedimensionata",
    kind: "product",
    name: "Scândură nedimensionată",
    category: "cherestea",
    short: "Lățimi mixte, clasa B–C. Varianta economică pentru cofraje.",
    body: [
      "Scândură cu lățimi diferite în același pachet, la un preț mai mic decât cea dimensionată. Potrivită acolo unde aspectul nu contează: cofraje, astereală sub învelitori grele, platforme temporare.",
    ],
    specs: [
      ["Clasă", "B–C"],
      ["Lățimi", "mixte"],
      ["Lungimi", "3 – 6 m"],
    ],
    uses: ["cofraje", "acoperis", "fundatii"],
    options: [
      { key: "grosime", label: "Grosime", values: ["24 mm", "25 mm"] }, // DE CONFIRMAT
      { key: "lungime", label: "Lungime", values: L36 },
    ],
    units: ["mc", "pachet"],
    shot: "Pachet de scândură netivită cu lățimi diferite, legat cu bandă, pe paleți în curte",
  },
  {
    slug: "scandura-vrac",
    kind: "product",
    name: "Scândură vrac",
    category: "cherestea",
    short: "Lungimi și lățimi la alegere din stoc. Pentru cofraje și schele.",
    body: [
      "Scândură din stoc curent, aleasă la vedere în depozit sau pregătită de noi după lista dumneavoastră. Soluția rapidă pentru șantierele care au nevoie azi de material.",
    ],
    specs: [
      ["Dimensiuni", "mixte, din stoc"],
      ["Utilizare", "cofraje, schele, platforme"],
    ],
    uses: ["cofraje", "schele"],
    options: [{ key: "lungime", label: "Lungime", values: ["mixt", ...L36] }],
    units: ["mc"],
    shot: "Scândură vrac stivuită în depozit, vedere frontală a capetelor",
  },
  {
    slug: "dulapi-dimensionati",
    kind: "product",
    name: "Dulapi dimensionați",
    category: "cherestea",
    short: "Molid clasa A/B, lățimi egale. Pentru cofraje subterane și schele.",
    body: [
      "Dulapi de molid cu patru fețe plane și paralele, tăiați pe gater multilamă. Uscați, bruți, nerindeluiți.",
      "Grosimea mare îi face potriviți pentru cofraje care preiau presiune (pereți subterani, fundații adânci) și pentru podina schelelor.",
    ],
    specs: [
      ["Specie", "molid"],
      ["Clasă", "A/B"],
      ["Lățimi", "10, 15, 20, 25, 30 cm"],
      ["Lungimi", "3, 4, 5 m"],
    ],
    uses: ["cofraje", "schele", "fundatii"],
    options: [
      { key: "grosime", label: "Grosime", values: ["48 mm", "50 mm"] }, // DE CONFIRMAT
      { key: "latime", label: "Lățime", values: ["10 cm", "15 cm", "20 cm", "25 cm", "30 cm"] },
      { key: "lungime", label: "Lungime", values: L35 },
    ],
    units: ["buc", "mc"],
    calc: { thickness: "grosime", width: "latime", length: "lungime" },
    shot: "Dulapi groși de molid stivuiți, detaliu pe secțiune și inele anuale",
    featured: true,
  },
  {
    slug: "dulapi-nedimensionati",
    kind: "product",
    name: "Dulapi nedimensionați",
    category: "cherestea",
    short: "Lățimi diferite, rezistență mare. Cofraje și schele.",
    body: ["Dulapi cu lățimi variabile, pentru lucrări unde contează rezistența, nu uniformitatea: cofraje grele, sprijiniri, podine de schelă."],
    specs: [
      ["Lățimi", "mixte"],
      ["Lungimi", "3, 4, 5 m"],
      ["Stare", "verde sau uscată"],
    ],
    uses: ["cofraje", "schele"],
    options: [
      { key: "stare", label: "Stare", values: ["uscată", "verde"] },
      { key: "lungime", label: "Lungime", values: L35 },
    ],
    units: ["mc"],
    shot: "Dulapi netiviți cu margini naturale, așezați pe distanțieri",
  },

  /* ───────── B. GRINZI & LĂTEȚI ───────── */
  {
    slug: "grinzi",
    kind: "product",
    name: "Grinzi",
    category: "grinzi",
    short: "Brad și molid, C22/C24. 11 secțiuni, 3 – 6 m.",
    body: [
      "Grinzi de rășinoase uscate la 18% ± 2%, clasă de rezistență C22/C24 pentru utilizare structurală. Selectate pentru noduri puține și deformare minimă.",
      "Pentru șarpante, planșee din lemn, terase, pergole și cabane. La cerere: rindeluire, tăiere la lungime și tratament împotriva insectelor și ciupercilor.",
    ],
    specs: [
      ["Specie", "brad, molid"],
      ["Umiditate", "18% ± 2%"],
      ["Clasă rezistență", "C22 / C24"],
      ["Secțiuni", "8×8 → 15×25 cm"],
      ["Lungimi", "3, 4, 5, 6 m"],
    ],
    uses: ["acoperis", "planseu", "terase", "schele"],
    options: [
      {
        key: "sectiune",
        label: "Secțiune",
        values: ["8×8 cm", "8×10 cm", "8×15 cm", "10×10 cm", "10×12 cm", "12×12 cm", "10×15 cm", "10×20 cm", "15×15 cm", "15×20 cm", "15×25 cm"],
      },
      { key: "lungime", label: "Lungime", values: L36 },
      { key: "prelucrare", label: "Prelucrare", values: ["brută", "rindeluită", "tratată"] },
    ],
    units: ["buc", "mc"],
    calc: { section: "sectiune", length: "lungime" },
    shot: "Grinzi de brad stivuite în cruce, secțiuni pătrate vizibile, lumină de după-amiază",
    featured: true,
  },
  {
    slug: "lateti",
    kind: "product",
    name: "Lăteți",
    category: "grinzi",
    short: "Suport pentru țiglă și tablă. 25×50, 30×50, 50×50 mm.",
    body: [
      "Lăteții se bat perpendicular pe căpriori și țin învelitoarea: țiglă, tablă sau șindrilă. Creează și golul de ventilare de sub acoperiș.",
      "Se mai folosesc la scheletul pentru gips-carton și lambriu, la garduri și la structuri ușoare. Uscați artificial la 12–14%.",
    ],
    specs: [
      ["Specie", "brad, molid, pin"],
      ["Umiditate", "12 – 14%"],
      ["Secțiuni", "25×50, 30×50, 50×50 mm"],
      ["Lungimi", "3, 4, 5 m"],
    ],
    uses: ["acoperis", "pereti", "garduri"],
    options: [
      { key: "sectiune", label: "Secțiune", values: ["2,5×5 cm", "3×5 cm", "5×5 cm"] },
      { key: "lungime", label: "Lungime", values: L35 },
    ],
    units: ["buc", "ml", "mc"],
    calc: { section: "sectiune", length: "lungime" },
    shot: "Lăteți montați pe căpriori, acoperiș în lucru, cer senin",
    featured: true,
  },

  /* ───────── C. FINISATE ───────── */
  {
    slug: "lemn-rindeluit",
    kind: "product",
    name: "Lemn rindeluit",
    category: "finisate",
    short: "Șipci și rigle rindeluite pe 4 fețe. Gata de vopsit.",
    body: [
      "Lemn rindeluit pe toate fețele, cu muchii curate, pentru zonele care rămân la vedere: pergole, foișoare, terase, mobilier de grădină.",
      "La cerere îl impregnăm în culoarea dorită și împotriva insectelor.",
    ],
    specs: [
      ["Secțiuni", "30×45, 30×60, 45×90, 45×105 mm"],
      ["Lungimi", "3, 4 m"],
      ["Finisaj", "rindeluit 4 fețe"],
    ],
    uses: ["terase", "garduri", "pereti"],
    options: [
      { key: "sectiune", label: "Secțiune", values: ["3×4,5 cm", "3×6 cm", "4,5×9 cm", "4,5×10,5 cm"] },
      { key: "lungime", label: "Lungime", values: ["3 m", "4 m"] },
      { key: "tratament", label: "Tratament", values: ["natur", "impregnat"] },
    ],
    units: ["buc", "ml"],
    calc: { section: "sectiune", length: "lungime" },
    shot: "Rigle rindeluite deschise la culoare, aliniate pe masă de lucru, detaliu muchii",
  },
  {
    slug: "lambriu",
    kind: "product",
    name: "Lambriu",
    category: "finisate",
    short: "Placare de pereți și tavane. Brad, molid, pin.",
    body: [
      "Lambriu din rășinoase pentru pereți și tavane. Se poate lăsa natur, baițui sau lăcui.",
      "Recomandat: la interior 2 straturi de lac; la exterior un strat de baiț și 2 de lac hidrorezistent. Opțional, tratament ignifug.",
    ],
    specs: [
      ["Specie", "brad, molid, pin"],
      ["Lățimi", "96, 108, 145 mm"],
      ["Lungimi", "3, 4 m"],
    ],
    uses: ["pereti"],
    options: [
      { key: "latime", label: "Lățime", values: ["96 mm", "108 mm", "145 mm"] },
      { key: "lungime", label: "Lungime", values: ["3 m", "4 m"] },
    ],
    units: ["mp", "buc"],
    area: { width: "latime", length: "lungime" },
    shot: "Perete placat cu lambriu de pin, lumină caldă, unghi de 45°",
  },
  {
    slug: "pazie",
    kind: "product",
    name: "Pazie",
    category: "finisate",
    short: "Închide streașina și ascunde capetele căpriorilor.",
    body: [
      "Scândura ornamentală montată vertical pe capetele căpriorilor, după astereală și înainte de jgheaburi.",
      "Recomandăm grund și lac aplicate înainte de montaj, ca să reziste la ploaie și soare.",
    ],
    specs: [
      ["Specie", "brad, molid, pin"],
      ["Lățimi", "20, 25 cm"],
    ],
    uses: ["acoperis"],
    options: [
      { key: "latime", label: "Lățime", values: ["20 cm", "25 cm"] },
      { key: "lungime", label: "Lungime", values: ["4 m", "5 m", "6 m"] }, // DE CONFIRMAT
    ],
    units: ["buc", "ml"],
    shot: "Streașină de casă cu pazie de lemn lăcuită, privită de jos",
  },
  {
    slug: "scandura-gard",
    kind: "product",
    name: "Scândură pentru gard",
    category: "finisate",
    short: "Uscată și tratată. Netivită, nerindeluită sau finisată.",
    body: [
      "Scândură de rășinoase uscată în cameră, tratată împotriva insectelor și mucegaiului. De la variante rustice, netivite, la scândură finisată gata de vopsit.",
      "Tăiem la dimensiune și vă ajutăm cu necesarul dacă ne spuneți lungimea și înălțimea gardului.",
    ],
    specs: [
      ["Specie", "brad, molid, pin"],
      ["Tratament", "anti-insecte, anti-mucegai"],
    ],
    uses: ["garduri"],
    options: [
      { key: "tip", label: "Tip", values: ["netivită", "tivită nerindeluită", "rindeluită"] },
      { key: "inaltime", label: "Înălțime", values: ["1,5 m", "1,8 m", "2 m"] }, // DE CONFIRMAT
    ],
    units: ["buc", "ml gard"],
    shot: "Gard rustic din scândură de brad în curte de casă, iarbă în prim-plan",
  },

  /* ───────── D. PLĂCI ───────── */
  {
    slug: "osb-3",
    kind: "product",
    name: "OSB 3",
    category: "placi",
    short: "Placă 2500×1250 mm (3,125 mp). Grosimi 9 – 25 mm.",
    body: [
      "Placă din așchii de lemn orientate în straturi încrucișate, presate cu rășini rezistente la umiditate. Mai stabilă decât placajul obișnuit și mai ușor de montat decât scândura.",
      "Ce grosime alegeți: până la 10 mm pentru pereți interiori, 12 mm pentru pereți exteriori, 18 mm pentru planșee de locuință, peste 22 mm pentru sarcini mari.",
    ],
    specs: [
      ["Format", "2500 × 1250 mm"],
      ["Suprafață / placă", "3,125 mp"],
      ["Grosimi", "9, 12, 15, 16, 18, 19, 22, 23, 25 mm"],
      ["Mediu", "interior și exterior protejat"],
    ],
    uses: ["pereti", "acoperis", "pardoseli", "cofraje", "planseu"],
    options: [{ key: "grosime", label: "Grosime", values: ["9 mm", "12 mm", "15 mm", "16 mm", "18 mm", "19 mm", "22 mm", "23 mm", "25 mm"] }],
    units: ["placă", "mp"],
    area: { perPiece: 3.125 },
    shot: "Teanc de plăci OSB pe palet, colțul de sus în prim-plan, textura așchiilor vizibilă",
    featured: true,
  },

  /* ───────── E. MATERIALE GENERALE (DE COMPLETAT cu sortimentul real) ───────── */
  {
    slug: "ciment",
    kind: "product",
    name: "Ciment",
    category: "generale",
    short: "Saci de 40 kg. Pentru betoane, șape și mortare.",
    body: ["Ciment Portland compozit pentru lucrări curente. Disponibil la sac sau la palet întreg, cu livrare împreună cu restul materialelor."],
    specs: [["Ambalare", "sac 40 kg, palet"]],
    uses: ["fundatii", "zidarie", "pardoseli"],
    options: [{ key: "tip", label: "Tip", values: ["CEM II 42,5R", "CEM II 32,5R"] }],
    units: ["sac", "palet"],
    shot: "Palet de saci de ciment înfoliați, depozit cu plafon înalt",
  },
  {
    slug: "bca",
    kind: "product",
    name: "BCA",
    category: "generale",
    short: "Blocuri pentru zidărie, la palet.",
    body: ["Blocuri din beton celular autoclavizat pentru pereți exteriori și compartimentări. Livrare la palet, cu adezivul potrivit."],
    specs: [["Ambalare", "palet înfoliat"]],
    uses: ["zidarie"],
    options: [{ key: "grosime", label: "Grosime", values: ["10 cm", "15 cm", "20 cm", "25 cm", "30 cm"] }],
    units: ["palet", "buc", "mc"],
    shot: "Paleți de BCA alb înfoliați, aliniați pe platformă exterioară",
  },
  {
    slug: "fier-beton",
    kind: "product",
    name: "Fier beton",
    category: "generale",
    short: "Bare PC52 la 12 m. Tăiere la cerere.",
    body: ["Oțel beton profilat pentru armături. Livrare în bare întregi sau tăiate la lungime pentru transport ușor."],
    specs: [["Lungime bară", "12 m"]],
    uses: ["fundatii", "planseu"],
    options: [{ key: "diametru", label: "Diametru", values: ["Ø8", "Ø10", "Ø12", "Ø14", "Ø16", "Ø18", "Ø20"] }],
    units: ["bară", "kg", "tonă"],
    shot: "Bare de fier beton legate în snopi, capete în prim-plan",
  },
  {
    slug: "plasa-sudata",
    kind: "product",
    name: "Plasă sudată",
    category: "generale",
    short: "Pentru plăci, șape și pardoseli industriale.",
    body: ["Plasă sudată din sârmă trasă, pentru armarea plăcilor și a șapelor."],
    specs: [["Format", "panouri standard"]],
    uses: ["pardoseli", "planseu", "fundatii"],
    options: [{ key: "tip", label: "Tip", values: ["Ø4 / 100×100", "Ø5 / 100×100", "Ø6 / 150×150", "Ø8 / 150×150"] }],
    units: ["buc"],
    shot: "Panouri de plasă sudată stivuite, umbre geometrice pe sol",
  },
  {
    slug: "agregate",
    kind: "product",
    name: "Agregate",
    category: "generale",
    short: "Nisip, pietriș, balast. Vrac sau big-bag.",
    body: ["Agregate pentru betoane, umpluturi și drumuri de șantier. Se livrează vrac, cu basculanta, sau în big-bag de 1 tonă."],
    specs: [["Livrare", "vrac, big-bag 1 t"]],
    uses: ["fundatii", "pardoseli"],
    options: [{ key: "tip", label: "Tip", values: ["nisip 0–4", "pietriș 4–8", "pietriș 8–16", "balast", "piatră spartă"] }],
    units: ["tonă", "mc", "big-bag"],
    shot: "Grămezi de nisip și pietriș în aer liber, încărcător frontal în fundal",
  },
];

/* ═══════════════ SERVICII PENTRU FIRME (terenul în aer liber) ═══════════════ */

export type Service = {
  slug: string;
  kind: "service";
  code: string;
  name: string;
  short: string;
  body: string[];
  fits: string[];
  options: Option[];
  units: string[];
  shot: string;
};

export const services: Service[] = [
  {
    slug: "platforma-depozitare",
    kind: "service",
    code: "S01",
    name: "Platformă de depozitare în aer liber",
    short: "Spațiu de curte pentru materialele care stau oricum afară.",
    body: [
      "Închiriem suprafață de teren pentru materiale care rezistă la intemperii. Plătiți doar metrii pătrați folosiți, pe lună, fără contract pe ani.",
      "Ideal pentru firmele care cumpără la volum ca să prindă un preț bun, dar n-au unde ține marfa până o duc pe șantier.",
    ],
    fits: ["paleți de BCA, cărămidă, pavele, borduri", "țiglă și tablă pe paleți înfoliați", "fier beton, plasă sudată, tuburi", "cofraje metalice, schele, popi", "agregate în grămadă sau big-bag"],
    options: [
      { key: "suprafata", label: "Suprafață", values: ["50 mp", "100 mp", "250 mp", "500 mp", "1.000 mp", "peste 1.000 mp"] },
      { key: "durata", label: "Durată", values: ["1 lună", "3 luni", "6 luni", "12 luni"] },
      { key: "acces", label: "Acces", values: ["ocazional", "zilnic"] },
    ],
    units: ["contract"],
    shot: "Curte mare de depozit cu paleți înfoliați aliniați pe pietriș, vedere de sus cu drona",
  },
  {
    slug: "stoc-rezervat",
    kind: "service",
    code: "S02",
    name: "Stoc rezervat și livrare în etape",
    short: "Cumpărați tot necesarul acum, la prețul de azi. Livrăm pe etape.",
    body: [
      "Pentru constructori cu mai multe faze de lucru: blocați prețul pe tot necesarul de material, iar noi îl ținem la noi și îl aducem pe șantier etapă cu etapă.",
      "Nu ocupați șantierul cu marfă, nu riscați furturi și nu plătiți scumpiri între faze.",
    ],
    fits: ["case și blocuri pe faze (fundație, structură, acoperiș)", "dezvoltatori cu mai multe loturi", "lucrări publice cu recepții pe etape"],
    options: [
      { key: "etape", label: "Număr etape", values: ["2", "3", "4", "5+"] },
      { key: "orizont", label: "Orizont", values: ["1 lună", "3 luni", "6 luni"] },
    ],
    units: ["proiect"],
    shot: "Camion cu macara descărcând un pachet de cherestea pe un șantier de casă",
  },
  {
    slug: "transbordare",
    kind: "service",
    code: "S03",
    name: "Transbordare TIR → București",
    short: "Descărcați camionul mare la noi. Ducem marfa în oraș cu vehicule mici.",
    body: [
      "Suntem pe DN2, la ieșirea din București. Camioanele mari descarcă la noi, fără restricțiile de tonaj din oraș, iar noi redistribuim pe șantiere cu vehicule de tonaj mic.",
      "Util pentru furnizori și importatori care livrează în București și au nevoie de un punct de tranzit cu stivuitor și spațiu de manevră.",
    ],
    fits: ["camioane de 24 t și semiremorci", "marfă paletizată sau în pachete", "livrări parțiale către mai multe șantiere"],
    options: [
      { key: "frecventa", label: "Frecvență", values: ["o singură dată", "săptămânal", "lunar"] },
      { key: "marfa", label: "Tip marfă", values: ["paletizată", "pachete lemn", "bare / profile", "mixt"] },
    ],
    units: ["transport"],
    shot: "Semiremorcă descărcată cu stivuitorul într-o curte de depozit, dimineața",
  },
  {
    slug: "parcare-utilaje",
    kind: "service",
    code: "S04",
    name: "Parcare utilaje și camioane",
    short: "Loc pe teren împrejmuit, între lucrări.",
    body: [
      "Parcare pentru excavatoare, buldoexcavatoare, remorci, platforme și camioane între două lucrări sau peste iarnă. Acces direct din DN2.",
    ],
    fits: ["utilaje de terasament", "remorci și platforme", "camioane și autoutilitare"],
    options: [
      { key: "vehicul", label: "Vehicul", values: ["utilaj", "camion", "remorcă / platformă", "autoutilitară"] },
      { key: "bucati", label: "Bucăți", values: ["1", "2–3", "4–10", "peste 10"] },
      { key: "durata", label: "Durată", values: ["1 săptămână", "1 lună", "3 luni", "sezon de iarnă"] },
    ],
    units: ["contract"],
    shot: "Excavator și camion basculant parcate pe teren pietruit, gard în fundal",
  },
  {
    slug: "inchiriere-cofraje-schele",
    kind: "service",
    code: "S05",
    name: "Închiriere cofraje și schele",
    short: "Material de lucru pe care nu merită să-l cumpărați.",
    body: [
      "Închiriem dulapi, popi metalici, panouri de cofraj și schele de fațadă, cu livrare și ridicare de pe șantier. Materialul se ține în curte și se verifică la retur.",
    ],
    fits: ["fundații și pereți subterani", "planșee", "fațade"],
    options: [
      { key: "material", label: "Material", values: ["popi metalici", "panouri cofraj", "schelă fațadă", "dulapi cofraj"] },
      { key: "durata", label: "Durată", values: ["1 săptămână", "2 săptămâni", "1 lună", "peste 1 lună"] },
    ],
    units: ["contract"],
    shot: "Popi metalici și panouri de cofraj stivuite în curte, culoare galbenă",
  },
  {
    slug: "debitare-tratare",
    kind: "service",
    code: "S06",
    name: "Debitare și tratare lemn",
    short: "Tăiem la cotă și tratăm înainte de livrare.",
    body: [
      "Trimiteți lista de debitare și primiți lemnul tăiat la lungime, gata de montaj. La cerere: impregnare împotriva insectelor și ciupercilor, tratament ignifug.",
    ],
    fits: ["șarpante după proiect", "pergole și terase", "garduri"],
    options: [
      { key: "lucrare", label: "Lucrare", values: ["debitare la lungime", "impregnare", "ignifugare", "debitare + tratare"] },
    ],
    units: ["comandă"],
    shot: "Fierăstrău circular tăind o grindă, rumeguș în aer, prim-plan",
  },
  {
    slug: "cont-firma",
    kind: "service",
    code: "S07",
    name: "Cont de firmă",
    short: "Preț de volum, factură, termen de plată, un singur om de contact.",
    body: [
      "Pentru firme de construcții, dezvoltatori și meseriași cu comenzi repetate: listă de prețuri dedicată, discount de volum, livrare prioritară și plată cu termen după primele comenzi.",
    ],
    fits: ["firme de construcții", "dezvoltatori imobiliari", "echipe de dulgheri și acoperișuri"],
    options: [
      { key: "volum", label: "Volum lunar estimat", values: ["sub 10.000 lei", "10.000 – 50.000 lei", "peste 50.000 lei"] },
    ],
    units: ["cerere"],
    shot: "Doi oameni dând mâna în fața unui stivuitor, curte de depozit, după-amiază",
  },
];

/* ═══════════════ PACHETE (necesar calculat orientativ) ═══════════════ */

export type PackageLine = { slug: string; options: Record<string, string>; qty: number; unit: string };
export type Pack = {
  id: string;
  name: string;
  short: string;
  /** cantitățile din `lines` sunt pentru această bază */
  base: { label: string; value: number; unit: string };
  lines: PackageLine[];
};

/** Cantități orientative. Clientul ajustează în coș, noi confirmăm necesarul exact. */
export const packs: Pack[] = [
  {
    id: "acoperis",
    name: "Pachet acoperiș",
    short: "Șarpantă, astereală, lăteți și pazie.",
    base: { label: "Suprafață acoperiș", value: 100, unit: "mp" },
    lines: [
      { slug: "grinzi", options: { sectiune: "15×15 cm", lungime: "6 m", prelucrare: "brută" }, qty: 6, unit: "buc" },
      { slug: "grinzi", options: { sectiune: "10×15 cm", lungime: "6 m", prelucrare: "brută" }, qty: 24, unit: "buc" },
      { slug: "scandura-dimensionata", options: { grosime: "24 mm", latime: "15 cm", lungime: "4 m" }, qty: 2.5, unit: "mc" },
      { slug: "lateti", options: { sectiune: "3×5 cm", lungime: "4 m" }, qty: 110, unit: "buc" },
      { slug: "pazie", options: { latime: "20 cm", lungime: "6 m" }, qty: 8, unit: "buc" },
    ],
  },
  {
    id: "fundatie",
    name: "Pachet cofraj fundație",
    short: "Scândură, dulapi și OSB pentru cofrat.",
    base: { label: "Lungime fundație", value: 50, unit: "ml" },
    lines: [
      { slug: "scandura-nedimensionata", options: { grosime: "24 mm", lungime: "4 m" }, qty: 2, unit: "mc" },
      { slug: "dulapi-dimensionati", options: { grosime: "48 mm", latime: "15 cm", lungime: "4 m" }, qty: 30, unit: "buc" },
      { slug: "lateti", options: { sectiune: "5×5 cm", lungime: "3 m" }, qty: 60, unit: "buc" },
      { slug: "fier-beton", options: { diametru: "Ø12" }, qty: 0.8, unit: "tonă" },
    ],
  },
  {
    id: "terasa",
    name: "Pachet terasă / pergolă",
    short: "Grinzi rindeluite și lemn finisat, tratat.",
    base: { label: "Suprafață terasă", value: 20, unit: "mp" },
    lines: [
      { slug: "grinzi", options: { sectiune: "12×12 cm", lungime: "3 m", prelucrare: "rindeluită" }, qty: 6, unit: "buc" },
      { slug: "grinzi", options: { sectiune: "10×15 cm", lungime: "5 m", prelucrare: "rindeluită" }, qty: 7, unit: "buc" },
      { slug: "lemn-rindeluit", options: { sectiune: "4,5×9 cm", lungime: "4 m", tratament: "impregnat" }, qty: 30, unit: "buc" },
    ],
  },
  {
    id: "gard",
    name: "Pachet gard",
    short: "Scândură tratată și lăteți pentru structură.",
    base: { label: "Lungime gard", value: 20, unit: "ml" },
    lines: [
      { slug: "scandura-gard", options: { tip: "tivită nerindeluită", inaltime: "1,8 m" }, qty: 20, unit: "ml gard" },
      { slug: "lateti", options: { sectiune: "5×5 cm", lungime: "4 m" }, qty: 15, unit: "buc" },
      { slug: "grinzi", options: { sectiune: "10×10 cm", lungime: "3 m", prelucrare: "tratată" }, qty: 9, unit: "buc" },
    ],
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findService = (slug: string) => services.find((s) => s.slug === slug);
export const findItem = (slug: string) => findProduct(slug) ?? findService(slug);
export const productImage = (slug: string) => `/images/produse/${slug}.jpg`;
export const serviceImage = (slug: string) => `/images/firme/${slug}.jpg`;

/** Products in one category, in catalog order. */
export const productsIn = (id: CategoryId) => products.filter((p) => p.category === id);
/** Cover photo for a category tile: its first product's photo. */
export const categoryImage = (id: CategoryId) => productImage(productsIn(id)[0]?.slug ?? "");
/** Destinations that at least one product is used for, with a representative product photo. */
export const usedDestinations = (Object.keys(destinations) as Destination[])
  .map((d) => ({ id: d, label: destinations[d], items: products.filter((p) => p.uses.includes(d)) }))
  .filter((d) => d.items.length > 0)
  .map((d) => ({ ...d, image: productImage(d.items[0].slug) }));
