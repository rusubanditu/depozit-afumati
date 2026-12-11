# Materiale de Construcții Afumați — site

Catalog de materiale cu listă de comandă care se trimite pe WhatsApp. Fără plată online, fără backend: site static.

Design preluat din `../constructii-exm` (Next.js 16, Tailwind 4, GSAP, Lenis; negru + galben).

## Pornire

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # site static în out/, se urcă pe orice hosting
```

## Ce se editează și unde

| Ce | Fișier |
|---|---|
| Telefon, WhatsApp, adresă, program, taxe livrare | `content/site.ts` |
| Produse, dimensiuni, prețuri, servicii firme, pachete | `content/catalog.ts` |
| Poze | `public/images/...` — lista completă în `IMAGE-BRIEF.md` |
| Analiza site-ului Forest ONE | `research/forestone-analiza.md` |

Căutați `DE CONFIRMAT` în cod: sunt valori presupuse (program, grosimi uzuale, taxe livrare, utilaj propriu, domeniu) care trebuie verificate cu proprietarul.

Prețuri: câmpul `price` din fiecare produs. Gol = „Preț la cerere".

## Cum funcționează cererea

Regula de bază: **pe WhatsApp ajunge doar produsul exact** (dimensiuni + cantitate). Întrebările fără produs ales merg la telefon.

1. **Cardurile de produs** (catalog, „Cele mai cerute", „Merg împreună") au un singur contact: **Sună**. Fără WhatsApp.
2. **Pagina produsului**: pași numerotați, fiecare opțiune (secțiune, lungime, grosime…) și apoi cantitatea. Nimic nu e preselectat, nu există cantitate implicită. Butonul „Adaugă în listă" rămâne blocat până la ultimul pas; deasupra lui scrie ce mai lipsește. Dacă aceeași variantă e deja în listă, se vede cantitatea existentă (la produse cantitatea se adună, la servicii se înlocuiește).
3. Echivalențe afișate peste tot: buc ↔ mc (cherestea, grinzi, lăteți), plăci/buc ↔ mp (OSB, lambriu). Lista arată volumul total de lemn (util pentru alegerea mașinii).
4. **Produs care nu e pe site**: în listă, „Adaug un produs care nu e pe site" (descriere + cantitate + unitate). Apare separat în mesaj.
5. Pe `/cos`: obligatoriu doar nume, telefon, livrare/ridicare (+ adresă, + firmă la PJ). Șantier/proiect, dată, plată, mențiuni sunt pliate ca opționale. „Trimite pe WhatsApp" e blocat cât timp o poziție e incompletă (ex. listă veche sau primită prin link căreia îi lipsește lungimea): poziția e marcată cu ce lipsește.
6. Mesajul are cod de cerere `AFU-AAMMZZ-XXXX`, produsele cu toate dimensiunile, volumul estimat, produsele scrise de mână, serviciile, clientul și livrarea.

Extra:
- **Pachete** (`/pachete`): clientul introduce suprafața/lungimea (câmpul pornește gol), opțional +10% pierderi; tot pachetul intră în listă.
- **Trimite lista**: link cu lista codată în URL (ex. șeful de șantier trimite lista către achiziții). Liniile primite sunt verificate cu catalogul.
- **Cererile anterioare**: istoric local, „Comandă din nou" și „Retrimite".
- **Firme & logistică** (`/firme`): servicii alese pe variante, intră în aceeași listă.
- Lista salvată în browser e verificată la încărcare: produse scoase din catalog sau variante care nu mai există sunt eliminate.

## Previzualizare când alt `next dev` rulează deja în folder

Next permite un singur `next dev` per folder. Pentru o verificare separată: `npm run build`, apoi configurația `afumati-static` din `.claude/launch.json` servește `out/` pe portul 3019.
