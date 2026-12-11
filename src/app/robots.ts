import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!seo.indexar) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${seo.url}/sitemap.xml` };
}
