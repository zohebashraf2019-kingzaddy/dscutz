import type { Metadata } from "next";
import { Policy } from "@/components/policy";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Terms and conditions", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <Policy title="Terms and conditions">
      <h2>Prices and services</h2>
      <p>Service prices here are starting prices and can change. The price and time shown on Booksy when you book are the ones that count.</p>
      <h2>Appointments</h2>
      <p>Booking, rescheduling and cancelling happen through Booksy, under the terms shown there.</p>
      <h2>Orders</h2>
      <p>Orders are confirmed once payment goes through. If something you ordered turns out to be unavailable, we’ll contact you and refund it.</p>
      <h2>In the shop</h2>
      <p>We’re a family-friendly shop. Please keep your language respectful.</p>
      <h2>Contact</h2>
      <p>{site.name}, {site.street}, {site.city}, {site.state} {site.zip}. <a className="link" href={site.phoneHref}>{site.phone}</a></p>
    </Policy>
  );
}
