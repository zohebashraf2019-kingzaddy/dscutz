"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "./cart";
import { nav, site } from "@/lib/site";

export function Header() {
  const { count, setOpen } = useCart();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  // Already on the home page: scroll up to the top. Anywhere else: the link goes home as usual.
  function goHome(e: React.MouseEvent) {
    setMenu(false);
    if (path !== "/" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  const dark = solid || menu || path !== "/";
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${dark ? "bg-obsidian" : ""}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" onClick={goHome} aria-label="D’s Cutz, back to top of home page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/wordmark.svg" alt="" width={97} height={56} className="h-14 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}
              className="py-2 underline-offset-8 decoration-2 decoration-silver hover:underline aria-[current=page]:underline">{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <button type="button" onClick={() => { setMenu(false); setOpen(true); }} className="relative grid size-11 place-items-center" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <ShoppingBag size={22} />
            {count > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center bg-chrome px-1 text-xs font-bold text-obsidian">{count}</span>}
          </button>
          <a href={site.booking} target="_blank" rel="noopener" className="btn btn-silver hidden min-h-11 sm:inline-flex">Book now</a>
          <button type="button" className="grid size-11 place-items-center lg:hidden" aria-expanded={menu} aria-controls="menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav id="menu" aria-label="Menu" className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gunmetal bg-obsidian pb-24 lg:hidden">
          <ul className="wrap py-4">
            {nav.map(([label, href]) => (
              <li key={href}><Link href={href} onClick={() => setMenu(false)} className="block py-3 font-display text-4xl">{label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
