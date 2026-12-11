"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Cart, ChevronDown, ChevronRight, Clock, Menu, Phone, Pin } from "@/components/ui/icons";
import { categories, productImage, productsIn, type CategoryId } from "@/content/catalog";
import { nav, site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { SearchBox } from "./search-box";

/** Any component can open the category drawer (e.g. the bottom bar) by dispatching this event. */
export const OPEN_MENU = "afumati:open-menu";
export const openMenu = () => window.dispatchEvent(new Event(OPEN_MENU));

/** Links in the blue nav row; "Produse" is the orange categories button instead. */
const navLinks = nav.filter((n) => n.href !== "/produse");

/**
 * Three tiers, as large DIY stores do it:
 *  1. thin blue strip: address, hours, phone (scrolls away)
 *  2. sticky white bar: menu (phones), logo, wide search, call + list
 *  3. desktop: orange "Categorii produse" button with a mega menu, then the page links.
 *     phones: the search drops to its own full-width row.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const { count, setOpen: openCart, ready } = useCart();
  const path = usePathname();
  const n = ready ? count : 0;

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(OPEN_MENU, on);
    return () => window.removeEventListener(OPEN_MENU, on);
  }, []);

  // close the mega menu on navigation (state adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setMega(false);
  }

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mega]);

  const activeCat = categories.find((c) => c.id === active)!;

  return (
    <>
      {/* 1 — info strip */}
      <div className="bg-brand-deep text-[0.8rem] text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <span className="flex min-w-0 items-center gap-1.5">
            <Pin className="size-4 shrink-0 text-cta" />
            <span className="truncate">
              Depozit Afumați, DN2 <span className="hidden sm:inline">· {site.address.street}</span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-5">
            <span className="hidden items-center gap-1.5 md:flex">
              <Clock className="size-4 text-cta" />
              L–V {site.hours[0][1]} · S {site.hours[1][1]}
            </span>
            <Link href="/livrare" className="hidden hover:underline lg:inline">
              Livrare
            </Link>
            <Link href="/firme" className="hidden hover:underline lg:inline">
              Pentru firme
            </Link>
            <a href={site.phone.href} className="flex items-center gap-1.5 font-semibold">
              <Phone className="size-3.5 text-cta" />
              <span className="tabular">{site.phone.label}</span>
            </a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-surface shadow-[0_1px_0_var(--line),0_4px_12px_-6px_rgb(16_24_40/0.12)]">
        {/* 2 — main bar */}
        <div className="container-x flex h-14 items-center gap-3 lg:h-20 lg:gap-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="meniu-mobil"
            className="-ml-1 flex flex-col items-center px-1 text-[0.65rem] font-semibold text-ink lg:hidden"
          >
            <Menu className="size-6" />
            Meniu
          </button>

          <Link href="/" aria-label={`${site.legalName}, acasă`} className="flex shrink-0 items-center">
            <Logo />
          </Link>

          <SearchBox className="hidden flex-1 lg:block lg:max-w-[720px]" />

          <div className="ml-auto flex items-center gap-1 lg:gap-3">
            <a href={site.phone.href} className="flex flex-col items-center gap-0.5 px-2 text-[0.65rem] font-semibold text-ink lg:flex-row lg:gap-2 lg:text-sm">
              <Phone className="size-6 text-brand lg:size-5" />
              <span className="lg:hidden">Sună</span>
              <span className="hidden lg:grid lg:leading-tight">
                <span className="text-xs font-normal text-muted">Comenzi telefonice</span>
                <span className="tabular">{site.phone.label}</span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => openCart(true)}
              className="relative flex flex-col items-center gap-0.5 px-2 text-[0.65rem] font-semibold text-ink lg:flex-row lg:gap-2 lg:rounded-lg lg:bg-brand lg:px-4 lg:py-2.5 lg:text-sm lg:text-white lg:hover:bg-brand-deep"
              aria-label={`Lista de cerere, ${n} poziții`}
            >
              <span className="relative">
                <Cart className="size-6 text-brand lg:size-5 lg:text-white" />
                <span className="tabular absolute -top-1.5 -right-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-cta px-1 text-[0.65rem] font-bold text-white">
                  {n}
                </span>
              </span>
              <span>Listă</span>
            </button>
          </div>
        </div>

        {/* 3a — phones: full-width search */}
        <div className="container-x pb-2.5 lg:hidden">
          <SearchBox />
        </div>

        {/* 3b — desktop: categories + links */}
        <nav aria-label="Principal" className="relative hidden border-t border-line lg:block" onMouseLeave={() => setMega(false)}>
          <div className="container-x flex h-12 items-center gap-2">
            <button
              type="button"
              onClick={() => setMega(true)}
              onMouseEnter={() => setMega(true)}
              aria-expanded={mega}
              aria-controls="mega-meniu"
              className={cn("flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-bold text-white transition-colors", mega ? "bg-cta-deep" : "bg-cta hover:bg-cta-deep")}
            >
              <Menu className="size-5" />
              Categorii produse
              <ChevronDown className={cn("size-4 transition-transform", mega && "rotate-180")} />
            </button>
            <ul className="flex items-center">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn("flex h-10 items-center rounded-lg px-3 text-sm font-semibold text-ink hover:bg-surface-2 hover:text-brand", path === item.href && "text-brand")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="ml-auto text-sm text-muted">
              Comandă pe WhatsApp · <span className="font-semibold text-ink">livrare pe șantier în Ilfov și București</span>
            </p>
          </div>

          {/* mega menu: categories on the left, the hovered category's products on the right */}
          <div
            id="mega-meniu"
            className={cn(
              "absolute inset-x-0 top-full border-t border-line bg-surface shadow-pop transition-[opacity,visibility] duration-150",
              mega ? "visible opacity-100" : "invisible opacity-0",
            )}
          >
            <div className="container-x grid grid-cols-[280px_1fr] gap-6 py-5">
              <ul className="border-r border-line pr-4">
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/produse?categorie=${c.id}`}
                      onMouseEnter={() => setActive(c.id)}
                      onFocus={() => setActive(c.id)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold",
                        active === c.id ? "bg-surface-2 text-brand" : "text-ink hover:bg-surface-2",
                      )}
                    >
                      {c.title}
                      <ChevronRight className="size-4 text-steel" />
                    </Link>
                  </li>
                ))}
                <li className="mt-2 border-t border-line pt-2">
                  <Link href="/produse" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-brand hover:bg-surface-2">
                    Toate produsele
                    <ChevronRight className="size-4" />
                  </Link>
                </li>
              </ul>
              <div>
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <p className="type-h3">{activeCat.title}</p>
                  <Link href={`/produse?categorie=${activeCat.id}`} className="text-sm font-semibold text-brand hover:underline">
                    Vezi toată categoria
                  </Link>
                </div>
                <p className="mb-4 max-w-[70ch] text-sm text-muted">{activeCat.body}</p>
                <ul className="grid grid-cols-3 gap-3 xl:grid-cols-5">
                  {productsIn(activeCat.id).map((p) => (
                    <li key={p.slug}>
                      <Link href={`/produse/${p.slug}`} className="group grid gap-2 rounded-lg border border-line p-2 hover:border-brand">
                        <span className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface-3">
                          <Image src={productImage(p.slug)} alt="" fill sizes="200px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                        </span>
                        <span className="px-1 pb-1 text-sm font-semibold leading-snug group-hover:text-brand">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
