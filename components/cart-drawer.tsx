"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "./cart";
import { Qty } from "./qty";
import { money } from "@/lib/products";
import { site } from "@/lib/site";

export function CartDrawer({ live, shipping }: { live: boolean; shipping: number | null }) {
  const { lines, subtotal, open, setOpen, setQty } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const [method, setMethod] = useState<"pickup" | "ship">("pickup");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  // Coming back from Stripe with the browser's Back button restores this page as it was left.
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function checkout() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })) }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error);
      window.location.assign(data.url);
    } catch (e) {
      setError((e instanceof Error && e.message) || `Checkout didn’t open. Try again, or call ${site.phone} to order.`);
      setBusy(false);
    }
  }

  const total = subtotal + (method === "ship" && shipping !== null ? shipping : 0);

  return (
    <dialog
      ref={ref}
      aria-labelledby="cart-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === ref.current && setOpen(false)}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh w-full max-w-md bg-charcoal backdrop:bg-black/75"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-gunmetal px-6 py-4">
          <h2 id="cart-title" className="text-3xl">Your cart</h2>
          <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center" aria-label="Close cart"><X /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-6">
            <p>Nothing in here yet. Caps and beard oil are in the shop.</p>
            <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-silver">Go to the shop</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gunmetal overflow-y-auto px-6">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4 py-5">
                  <div className="relative size-24 shrink-0 bg-silver">
                    <Image src={product.image} alt="" fill sizes="96px" className={product.kind === "cap" ? "on-silver object-contain p-1.5" : "object-cover"} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold leading-snug">{product.name}</p>
                      <p className="tabular-nums">{money(product.price * qty)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <Qty value={qty} label={product.name} onChange={(n) => setQty(product.slug, n)} />
                      <button type="button" className="link min-h-11 text-sm text-silver" onClick={() => setQty(product.slug, 0)} aria-label={`Remove ${product.name}`}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t border-gunmetal px-6 py-5">
              {shipping !== null ? (
                <fieldset className="flex gap-6">
                  <legend className="sr-only">How would you like to get it?</legend>
                  {([["pickup", "Pick up at the shop"], ["ship", `Ship it, ${money(shipping)}`]] as const).map(([v, label]) => (
                    <label key={v} className="flex min-h-11 items-center gap-2">
                      <input type="radio" name="method" className="size-4 accent-silver" checked={method === v} onChange={() => setMethod(v)} />
                      {label}
                    </label>
                  ))}
                </fieldset>
              ) : (
                <p className="text-sm text-silver">Pick up at {site.street}, {site.city}.</p>
              )}
              <div className="flex items-baseline justify-between">
                <span>Total before tax</span>
                <span className="font-display text-3xl tabular-nums">{money(total)}</span>
              </div>
              {!live && (
                <p className="border border-dashed border-steel p-3 text-sm text-silver">
                  Demo checkout. No payment is taken and no order is placed.
                </p>
              )}
              {error && <p role="alert" className="border-l-4 border-chrome pl-3 text-sm">{error}</p>}
              <button type="button" className="btn btn-silver w-full" onClick={checkout} disabled={busy}>
                {busy ? "Opening checkout…" : live ? "Check out" : "Try demo checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
