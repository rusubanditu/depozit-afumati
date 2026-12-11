import type { Metadata } from "next";
import { Suspense } from "react";
import { Reveal } from "@/components/motion/reveal";
import { PageHead } from "@/components/page/page-head";
import { Catalog } from "@/components/shop/catalog";

export const metadata: Metadata = {
  title: "Produse",
  description: "Cherestea, scândură, dulapi, grinzi, lăteți, lambriu, pazie, OSB 3 și materiale generale. Alegeți dimensiunile și trimiteți lista pe WhatsApp.",
};

export default function ProdusePage() {
  return (
    <main id="continut">
      <Reveal as="div">
        <PageHead label="Catalog" title="Produse" lead="Filtrați după categorie sau după lucrare. Fiecare produs se configurează pe dimensiuni și intră în aceeași listă de comandă." />
      </Reveal>
      <Suspense>
        <Catalog />
      </Suspense>
    </main>
  );
}
