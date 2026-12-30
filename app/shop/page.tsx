import type { Metadata } from "next";
import Link from "next/link";
import { CapStage, OilStage } from "@/components/stages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop caps and beard oil",
  description: "Embroidered D’s Cutz caps in black, royal blue and red, plus D’s Cutz Beard Oil. Order online from our barbershop in Sparks, NV.",
  alternates: { canonical: "/shop" },
};

export default function Shop() {
  return (
    <div className="pt-[4.5rem]">
      <div className="wrap grid gap-4 py-12 md:grid-cols-[1.4fr_1fr] md:items-end md:py-16">
        <h1 className="h-section">The shop</h1>
        <p className="text-silver">Caps and beard oil from D’s Cutz. Questions about an order? Call <a className="link" href={site.phoneHref}>{site.phone}</a> or read <Link className="link" href="/shipping-returns">shipping and returns</Link>.</p>
      </div>
      <CapStage />
      <OilStage />
    </div>
  );
}
