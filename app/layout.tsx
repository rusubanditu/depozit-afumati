import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBar } from "@/components/layout/mobile-bar";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { CartProvider } from "@/lib/cart";
import { site } from "@/content/site";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin", "latin-ext"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${site.legalName} · Cherestea, grinzi, OSB, livrare pe șantier`,
    template: `%s · ${site.legalName}`,
  },
  description:
    "Depozit de materiale de construcții în Afumați, pe DN2: cherestea, grinzi, lăteți, OSB 3, lemn finisat și materiale generale. Comandă rapidă pe WhatsApp, livrare în Ilfov și București.",
  formatDetection: { telephone: false },
  metadataBase: new URL(site.url),
  openGraph: { type: "website", locale: "ro_RO", siteName: site.legalName },
};

export const viewport: Viewport = { themeColor: "#0b0b0a", width: "device-width", initialScale: 1, viewportFit: "cover" };

/* Hide reveal targets before first paint only when motion is allowed; unhide after 4s if JS never booted. */
const motionBoot = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__motion)d.classList.remove('js-motion')},4000)}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: site.legalName,
  telephone: site.phone.href.replace("tel:", ""),
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Afumați", postalCode: "077010", addressRegion: "Ilfov", addressCountry: "RO" },
  url: site.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro-RO" className={`${archivo.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <CartProvider>
          <a href="#continut" className="fixed top-2 left-2 z-[100] -translate-y-24 bg-signal px-4 py-3 font-semibold text-asphalt focus:translate-y-0">
            Sari la conținut
          </a>
          <Header />
          {children}
          <Footer />
          <MobileBar />
          <CartDrawer />
          <SmoothScroll />
        </CartProvider>
      </body>
    </html>
  );
}
