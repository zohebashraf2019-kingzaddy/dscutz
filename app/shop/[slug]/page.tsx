import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { CapStage, ItemStage, OilStage } from "@/components/stages";
import { siteUrl } from "@/lib/env";
import { findProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.short, alternates: { canonical: `/shop/${p.slug}` }, openGraph: { title: p.name, description: p.short, images: [p.image] } };
}

export default async function ProductPage({ params }: Props) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  return (
    <div className="pt-[4.5rem]">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.short, image: siteUrl + p.image,
        brand: { "@type": "Brand", name: p.slug === "suavecito-pomade" ? "Suavecito" : "D’s Cutz" }, ...(p.color && { color: p.color.label }),
        offers: { "@type": "Offer", price: (p.price / 100).toFixed(2), priceCurrency: "USD", url: `${siteUrl}/shop/${p.slug}` },
      }} />
      <nav aria-label="Breadcrumb" className="wrap py-5"><Link href="/shop" className="link py-2">Back to the shop</Link></nav>
      {p.kind === "cap" ? <CapStage start={p.slug} as="h1" /> : p.kind === "oil" ? <OilStage as="h1" /> : <ItemStage slug={p.slug} />}
    </div>
  );
}
