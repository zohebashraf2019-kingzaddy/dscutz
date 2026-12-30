import type { Metadata } from "next";
import { Policy } from "@/components/policy";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <Policy title="Privacy">
      <p>This page covers what happens to your details when you use this website.</p>
      <h2>When you send a message</h2>
      <p>Your name, email, phone and message go to the shop so we can reply. We don’t sell them.</p>
      <h2>When you buy something</h2>
      <p>Payment happens on a secure page run by Stripe. Your card number goes to Stripe and never reaches this website. The shop sees your order, contact details and, for shipped orders, your address.</p>
      <h2>When you book</h2>
      <p>Appointments are booked on Booksy, which has its own privacy policy.</p>
      <h2>On your device</h2>
      <p>Your cart is saved in your browser so it’s still there when you come back. The map on the home page is loaded from Google, which may set its own cookies.</p>
      <h2>Questions</h2>
      <p>Call <a className="link" href={site.phoneHref}>{site.phone}</a> to ask what we hold about you or to have it removed.</p>
    </Policy>
  );
}
