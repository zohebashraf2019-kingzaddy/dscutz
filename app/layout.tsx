import type { Metadata, Viewport } from "next";
import "@fontsource/rozha-one/latin.css";
import "@fontsource-variable/saira";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { CartDrawer } from "@/components/cart-drawer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileBar } from "@/components/mobile-bar";
import { isLiveDomain, paymentsLive, shippingCents, siteUrl } from "@/lib/env";

const title = "D’s Cutz Barbershop | Haircuts & Beard Grooming in Sparks, NV";
const description =
  "Haircuts, bald fades, beard trims and shaves at D’s Cutz Barbershop in Sparks, Nevada, serving Reno-Sparks since 2018. Book your appointment online.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | D’s Cutz Barbershop" },
  description,
  openGraph: { type: "website", siteName: "D’s Cutz Barbershop", title, description, images: [{ url: "/img/share.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  robots: isLiveDomain ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#080808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="pb-16 md:pb-0">
        <CartProvider>
          <a href="#main" className="btn btn-silver fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <CartDrawer live={paymentsLive()} shipping={shippingCents()} />
        </CartProvider>
      </body>
    </html>
  );
}
