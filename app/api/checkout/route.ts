import { NextResponse } from "next/server";
import Stripe from "stripe";
import { shippingCents } from "@/lib/env";
import { findLine, MAX_QTY } from "@/lib/products";
import { site } from "@/lib/site";

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: { items?: unknown; method?: unknown };
  try { body = await req.json(); } catch { return bad("That cart couldn’t be read. Refresh the page and try again."); }
  if (!body || !Array.isArray(body.items) || body.items.length === 0 || body.items.length > 20) return bad("Your cart is empty.");

  // Only the product and quantity come from the browser. Prices always come from lib/products.ts.
  const lines = [];
  for (const item of body.items) {
    const line = findLine(String(item?.key));
    const qty = item?.qty;
    if (!line || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return bad("Something in your cart is no longer available. Remove it and try again.");
    lines.push({ product: line.product, label: line.label, size: line.size, qty: qty as number });
  }

  const ship = body.method === "ship";
  const rate = shippingCents();
  if (ship && rate === null) return bad("Shipping isn’t available right now. Choose shop pickup.");

  const origin = new URL(req.url).origin;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ url: "/shop/thanks?demo=1" });

  try {
    const session = await new Stripe(key).checkout.sessions.create({
      mode: "payment",
      line_items: lines.map(({ product, label, size, qty }) => ({
        quantity: qty,
        price_data: {
          currency: "usd",
          unit_amount: product.price,
          tax_behavior: "exclusive",
          product_data: { name: label, images: origin.startsWith("https") ? [origin + product.image] : undefined, metadata: { slug: product.slug, ...(size && { size }) } },
        },
      })),
      phone_number_collection: { enabled: true },
      ...(ship
        ? {
            shipping_address_collection: { allowed_countries: ["US"] },
            shipping_options: [{ shipping_rate_data: { type: "fixed_amount", display_name: "Shipping", fixed_amount: { amount: rate!, currency: "usd" }, tax_behavior: "exclusive" } }],
          }
        : { custom_text: { submit: { message: `Pickup at ${site.street}, ${site.city}, ${site.state}. We’ll contact you when it’s ready.` } } }),
      ...(process.env.STRIPE_AUTOMATIC_TAX === "true" && { automatic_tax: { enabled: true } }),
      metadata: { method: ship ? "ship" : "pickup" },
      payment_intent_data: { description: `D’s Cutz shop order, ${ship ? "ship" : "PICKUP"}: ${lines.map((l) => `${l.qty} x ${l.label}`).join("; ")}`.slice(0, 900) },
      success_url: `${origin}/shop/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout failed:", e instanceof Error ? e.message : e);
    return bad(`Checkout didn’t open and you haven’t been charged. Try again, or call ${site.phone} to order.`, 502);
  }
}
