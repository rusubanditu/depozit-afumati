"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Cart, Phone } from "@/components/ui/icons";
import { nav, site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { cn, pad2 } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

/** Fixed bar. Hides on scroll down, returns on scroll up. Cart button always visible with item count. */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const { count, setOpen: openCart, ready } = useCart();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      const d = y - lastY.current;
      if (Math.abs(d) > 8) {
        setHidden(d > 0 && y > 200);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-slide", hidden && !open ? "-translate-y-full" : "translate-y-0")}>
        <div
          aria-hidden="true"
          className={cn("absolute inset-0 -z-10 border-b bg-asphalt transition-[border-color] duration-500", solid ? "border-line" : "border-transparent")}
        />
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.legalName}, acasă`} className="flex min-h-11 items-center text-paper">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-baseline gap-1.5 px-3 py-2 whitespace-nowrap text-[0.9375rem] font-medium text-paper/80 transition-colors hover:text-paper"
                  >
                    <span className="type-label text-[0.625rem] text-steel group-hover:text-signal">{pad2(i + 1)}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            <a href={site.phone.href} className="hidden items-center gap-2 text-sm font-semibold text-paper xl:flex">
              <Phone className="size-4 text-signal" />
              <span className="tabular">{site.phone.label}</span>
            </a>
            <button
              type="button"
              onClick={() => openCart(true)}
              className="relative flex min-h-11 items-center gap-2 bg-signal px-3 text-sm font-semibold uppercase text-asphalt lg:px-4"
              aria-label={`Lista de cerere, ${count} poziții`}
            >
              <Cart className="size-5" />
              <span className="hidden sm:inline">Listă</span>
              <span className="tabular grid min-w-6 place-items-center bg-asphalt px-1 text-xs text-signal">{ready ? count : 0}</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="meniu-mobil"
              className="flex min-h-11 items-center gap-3 px-1 text-sm font-semibold uppercase text-paper lg:hidden"
            >
              <span className="sr-only sm:not-sr-only">Meniu</span>
              <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                <span className="h-[1.5px] w-full bg-current" />
                <span className="h-[1.5px] w-2/3 self-end bg-signal" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
