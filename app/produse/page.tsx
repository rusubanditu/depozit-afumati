import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/shop/catalog";

export const metadata: Metadata = {
  title: "Produse",
  description: "Cherestea, scândură, dulapi, grinzi, lăteți, lambriu, pazie, OSB 3 și materiale generale. Alegeți dimensiunile și trimiteți lista pe WhatsApp.",
};

export default function ProdusePage() {
  return (
    <main id="continut">
      <Suspense>
        <Catalog />
      </Suspense>
    </main>
  );
}
