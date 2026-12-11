import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { PageHead } from "@/components/page/page-head";
import { Packs } from "@/components/home/packs";

export const metadata: Metadata = {
  title: "Pachete și calculator de necesar",
  description: "Necesarul de lemn pentru acoperiș, cofraj de fundație, terasă și gard, calculat după suprafață sau lungime. Adăugați pachetul în listă și trimiteți cererea pe WhatsApp.",
};

export default function PachetePage() {
  return (
    <main id="continut">
      <Reveal as="div">
        <PageHead
          label="Pachete"
          title="Necesarul, calculat dinainte."
          lead="Introduceți suprafața sau lungimea lucrării. Cantitățile sunt orientative: le ajustați în listă, iar noi verificăm necesarul înainte de livrare."
        />
      </Reveal>
      {/* Reveal is required: [data-build] children stay hidden until its GSAP scope shows them */}
      <Reveal className="container-x pb-[var(--section-y)]">
        <Packs />
      </Reveal>
    </main>
  );
}
