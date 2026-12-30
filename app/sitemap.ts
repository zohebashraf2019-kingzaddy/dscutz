import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { products } from "@/lib/products";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shop", ...products.map((p) => `/shop/${p.slug}`), "/privacy", "/terms", "/shipping-returns"].map((p) => ({ url: siteUrl + p }));
}
