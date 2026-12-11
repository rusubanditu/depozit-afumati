import type { Metadata } from "next";
import { Checkout } from "@/components/shop/checkout";

export const metadata: Metadata = {
  title: "Lista de cerere",
  description: "Verificați lista, completați datele de livrare și trimiteți cererea de ofertă pe WhatsApp.",
  robots: { index: false },
};

export default function CosPage() {
  return (
    <main id="continut">
      <Checkout />
    </main>
  );
}
