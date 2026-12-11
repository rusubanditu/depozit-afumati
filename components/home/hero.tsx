"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type Slide = { img: string; alt: string; kicker: string; title: string; body: string; cta: { href: string; label: string } };

const slides: Slide[] = [
  {
    img: "/images/hero/hero-depozit.jpg",
    alt: "Curtea depozitului din Afumați, cu stive de cherestea",
    kicker: "Depozit Afumați · DN2",
    title: "Lemn pentru construit, din stoc",
    body: "Cherestea, grinzi, lăteți, OSB și materiale de șantier. Alegeți dimensiunile, trimiteți lista pe WhatsApp.",
    cta: { href: "/produse", label: "Vezi produsele" },
  },
  {
    img: "/images/produse/grinzi.jpg",
    alt: "Grinzi de rășinoase stivuite",
    kicker: "Pachete calculate",
    title: "Acoperiș, planșeu, terasă, gard",
    body: "Introduceți suprafața sau lungimea: calculăm lista de lemn, o ajustați și o trimiteți.",
    cta: { href: "/pachete", label: "Calculează necesarul" },
  },
  {
    img: "/images/firme/teren-aerian.jpg",
    alt: "Vedere aeriană a terenului depozitului",
    kicker: "Pentru firme",
    title: "Depozitare, transbordare, stoc rezervat",
    body: "Teren în aer liber la poarta Bucureștiului, pentru marfa și utilajele dumneavoastră.",
    cta: { href: "/firme", label: "Servicii pentru firme" },
  },
  {
    img: "/images/produse/osb-3.jpg",
    alt: "Plăci OSB stivuite",
    kicker: "Livrare pe șantier",
    title: "Cu mașinile noastre, în Ilfov și București",
    body: "Cu cât comanda e mai mare, cu atât transportul costă mai puțin.",
    cta: { href: "/livrare", label: "Detalii livrare" },
  },
];

/** Promo slider: swipeable banners with dots, auto-advance every 6 s, paused while hovered or focused. */
export function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  // which slide is in view
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const k = (n + slides.length) % slides.length;
    el.scrollTo({ left: k * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(i + 1), 6000);
    return () => clearInterval(t);
  }, [i, paused]);

  return (
    <section
      aria-roledescription="carusel"
      aria-label="Noutăți și oferte"
      className="relative overflow-hidden rounded-[var(--radius)] bg-brand-deep shadow-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
        {slides.map((s, k) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} din ${slides.length}`}
            className="relative flex aspect-square w-full shrink-0 snap-start snap-always sm:aspect-[16/8] lg:aspect-[16/5.6]"
          >
            <Image src={s.img} alt={s.alt} fill priority={k === 0} sizes="(min-width: 1440px) 1380px, 100vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/55 to-transparent sm:bg-gradient-to-r sm:via-brand-deep/70" />
            <div className="relative mt-auto grid max-w-xl gap-3 p-5 pb-12 text-white sm:my-auto sm:p-10 lg:p-14">
              <span className="w-fit rounded bg-cta px-2 py-1 text-[0.7rem] font-bold tracking-wide uppercase">{s.kicker}</span>
              {k === 0 ? <h1 className="type-display">{s.title}</h1> : <p className="type-display">{s.title}</p>}
              <p className="text-[0.95rem] text-white/85 sm:text-base">{s.body}</p>
              <Link href={s.cta.href} tabIndex={k === i ? 0 : -1} className="btn mt-1 w-fit">
                {s.cta.label}
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 sm:bottom-5">
        {slides.map((s, k) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Slide ${k + 1}`}
            aria-current={k === i}
            onClick={() => go(k)}
            className={cn("h-1.5 rounded-full transition-all", k === i ? "w-8 bg-cta" : "w-4 bg-white/50 hover:bg-white/80")}
          />
        ))}
      </div>
      {(["prev", "next"] as const).map((d) => (
        <button
          key={d}
          type="button"
          aria-label={d === "prev" ? "Slide anterior" : "Slide următor"}
          onClick={() => go(d === "prev" ? i - 1 : i + 1)}
          className={cn(
            "absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand shadow-pop hover:bg-white sm:grid",
            d === "prev" ? "left-4" : "right-4",
          )}
        >
          {d === "prev" ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
        </button>
      ))}
    </section>
  );
}
