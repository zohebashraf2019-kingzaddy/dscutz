import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
// Crawling stays open so search engines can read the page-level "noindex" on the demo.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
