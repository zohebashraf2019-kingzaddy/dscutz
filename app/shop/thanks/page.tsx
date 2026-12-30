import type { Metadata } from "next";
import Link from "next/link";
import Stripe from "stripe";
import { ClearCart } from "@/components/clear-cart";
import { paymentsLive } from "@/lib/env";
import { money } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

async function paidOrder(id: string) {
  if (!process.env.STRIPE_SECRET_KEY || !/^cs_[\w]+$/.test(id)) return null;
  try {
    const s = await new Stripe(process.env.STRIPE_SECRET_KEY).checkout.sessions.retrieve(id, { expand: ["line_items"] });
    return s.payment_status === "paid" ? s : null;
  } catch { return null; }
}

export default async function Thanks({ searchParams }: { searchParams: Promise<{ session_id?: string | string[]; demo?: string }> }) {
  const q = await searchParams;
  const order = typeof q.session_id === "string" ? await paidOrder(q.session_id) : null;
  const demo = q.demo === "1" && !paymentsLive();
  return (
    <div className="wrap min-h-[80svh] max-w-3xl pb-20 pt-40">
      {order ? (
        <>
          <ClearCart />
          <h1 className="h-section">Thanks, your order is in.</h1>
          <ul className="mt-8 divide-y divide-gunmetal border-y border-gunmetal">
            {order.line_items?.data.map((l) => (
              <li key={l.id} className="flex justify-between gap-6 py-3"><span>{l.quantity} × {l.description}</span><span className="tabular-nums">{money(l.amount_total)}</span></li>
            ))}
            <li className="flex justify-between py-3 font-semibold"><span>Total paid</span><span className="tabular-nums">{money(order.amount_total ?? 0)}</span></li>
          </ul>
          <p className="mt-6">{order.metadata?.method === "ship" ? "We’ll ship it to the address you gave at checkout." : `Pick it up at ${site.street}, ${site.city}. We’ll contact you when it’s ready.`} Questions? Call <a className="link" href={site.phoneHref}>{site.phone}</a>.</p>
        </>
      ) : demo ? (
        <>
          <ClearCart />
          <h1 className="h-section">Demo order complete.</h1>
          <p className="mt-6">No payment was taken and nothing was ordered. Once the shop’s payment account is connected, customers pay on a secure Stripe page and see their receipt here.</p>
        </>
      ) : (
        <>
          <h1 className="h-section">We can’t confirm this order here.</h1>
          <p className="mt-6">If you just paid, check your email for a receipt before trying again, or call <a className="link" href={site.phoneHref}>{site.phone}</a> and we’ll look it up.</p>
        </>
      )}
      <Link href="/shop" className="btn btn-silver mt-8">Back to the shop</Link>
    </div>
  );
}
