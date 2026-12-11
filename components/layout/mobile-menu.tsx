"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { nav, site } from "@/content/site";
import { Logo } from "@/components/brand/logo";
import { ActionBtn } from "@/components/ui/button";
import { Cart, Close, Phone } from "@/components/ui/icons";
import { lockScroll } from "@/components/motion/smooth-scroll";
import { pad2 } from "@/lib/utils";
import { useCart } from "@/lib/cart";

/** Full-screen sheet. Drops like a shutter, rows land in sequence. Focus trapped, Esc closes. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { count, ready, setOpen } = useCart();

  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    const reduced = prefersReducedMotion();
    if (open) {
      lockScroll(true);
      const tl = gsap.timeline();
      tl.fromTo(panel, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: reduced ? 0 : 0.55, ease: "power3.inOut" });
      if (!reduced)
        tl.fromTo(panel.querySelectorAll("[data-menu-item]"), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power4.out", stagger: 0.05 }, "-=0.2");
      closeRef.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
        if (e.key !== "Tab") return;
        const f = panel.querySelectorAll<HTMLElement>("a[href], button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
        tl.kill();
      };
    }
    gsap.to(panel, { clipPath: "inset(0% 0% 100% 0%)", duration: reduced ? 0 : 0.45, ease: "power3.inOut" });
    lockScroll(false);
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      id="meniu-mobil"
      role="dialog"
      aria-modal="true"
      aria-label="Meniu"
      inert={!open}
      className="fixed inset-0 z-[60] flex flex-col bg-asphalt text-paper [clip-path:inset(0_0_100%_0)] lg:hidden"
    >
      <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <Link href="/" onClick={onClose} className="flex min-h-11 items-center" aria-label={`${site.legalName}, acasă`}>
          <Logo />
        </Link>
        <button ref={closeRef} type="button" onClick={onClose} className="flex min-h-11 items-center gap-2 text-sm font-semibold uppercase">
          Închide <Close className="size-5 text-signal" />
        </button>
      </div>

      <nav aria-label="Meniu mobil" className="container-x flex flex-1 flex-col justify-center overflow-y-auto py-4">
        <ul className="border-t border-line">
          {nav.map((item, i) => (
            <li key={item.href} data-menu-item className="border-b border-line">
              <Link href={item.href} onClick={onClose} className="flex items-baseline gap-4 py-4">
                <span className="type-label w-6 text-signal">{pad2(i + 1)}</span>
                <span className="text-[clamp(2rem,10vw,3.25rem)] leading-[0.95] font-bold uppercase tracking-[-0.02em]">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x grid shrink-0 gap-3 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div data-menu-item>
          <a href={site.phone.href} className="flex items-center gap-3 py-2 text-lg font-semibold">
            <Phone className="size-5 text-signal" /> <span className="tabular">{site.phone.label}</span>
          </a>
        </div>
        <div data-menu-item>
          <ActionBtn
            icon={<Cart />}
            className="w-full"
            onClick={() => {
              onClose();
              setOpen(true);
            }}
          >
            Lista mea · {ready ? count : 0}
          </ActionBtn>
        </div>
      </div>
    </div>
  );
}
