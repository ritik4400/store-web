import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/cart", "/checkout", "/orders", "/account"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}