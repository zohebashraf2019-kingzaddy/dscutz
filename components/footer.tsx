import Link from "next/link";
import { Hours } from "./hours";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-obsidian">
      <div className="strip" />
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.svg" alt="D’s Cutz, haircuts and shaves" width={280} height={118} loading="lazy" />
          <p className="mt-5 max-w-xs text-steel-lit">Barbershop in Sparks, Nevada. Open since May 2018.</p>
          <a href={site.booking} target="_blank" rel="noopener" className="btn btn-silver mt-6">Book now</a>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-2xl">Look around</h2>
          <ul>{nav.map(([l, h]) => <li key={h}><Link href={h} className="block py-1 text-silver hover:text-chrome">{l}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-2xl">Hours</h2>
          <Hours />
        </div>
        <div>
          <h2 className="mb-3 text-2xl">Find us</h2>
          <address className="space-y-2 not-italic text-silver">
            <a href={site.directions} target="_blank" rel="noopener" className="block hover:text-chrome">{site.street}<br />{site.city}, {site.state} {site.zip}</a>
            <a href={site.phoneHref} className="block py-1 hover:text-chrome">{site.phone}</a>
            <a href={site.tiktok} target="_blank" rel="noopener" className="block py-1 hover:text-chrome">TikTok @_dscutz</a>
          </address>
        </div>
      </div>
      <div className="border-t border-gunmetal">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-sm text-steel-lit">
          <p className="mr-auto">© {new Date().getFullYear()} D’s Cutz Barbershop. All rights reserved.</p>
          <Link href="/privacy" className="py-1 hover:text-chrome">Privacy</Link>
          <Link href="/terms" className="py-1 hover:text-chrome">Terms</Link>
          <Link href="/shipping-returns" className="py-1 hover:text-chrome">Shipping and returns</Link>
          <p>Designed &amp; developed by <a href="https://www.nexoradigital.live" target="_blank" rel="noopener" className="link">Nexora Digital LLC</a></p>
        </div>
      </div>
    </footer>
  );
}
