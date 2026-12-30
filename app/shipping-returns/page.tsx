import type { Metadata } from "next";
import { Policy } from "@/components/policy";
import { shippingCents } from "@/lib/env";
import { money } from "@/lib/products";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Shipping and returns", alternates: { canonical: "/shipping-returns" } };
export default function Page() {
  const rate = shippingCents();
  return (
    <Policy title="Shipping and returns">
      <h2>Pickup</h2>
      <p>Pick up your order at {site.street}, {site.city}. We’ll contact you when it’s ready.</p>
      <h2>Shipping</h2>
      <p>{rate === null ? "Online orders are pickup only for now." : `We ship within the United States for ${money(rate)} an order.`}</p>
      <h2>Returns</h2>
      <p>The shop is finalizing its return policy. Until it’s posted here, call <a className="link" href={site.phoneHref}>{site.phone}</a> before you order if you have questions, or if something arrives wrong or damaged.</p>
    </Policy>
  );
}
