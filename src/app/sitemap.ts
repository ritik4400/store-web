import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site-url";
import { getProducts } from "@/features/catalog/api";

// Built per request, so a build does not need the API to be running.
export const dynamic = "force-dynamic";

const MAX_PAGES = 100; // 50 per page is the API limit, so 5,000 products.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [{ url: siteUrl }, { url: `${siteUrl}/products` }];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const { items, totalPages } = await getProducts({ page, pageSize: 50 });
    entries.push(...items.map((product) => ({ url: `${siteUrl}/products/${encodeURIComponent(product.slug)}` })));
    if (page >= totalPages) break;
  }

  return entries;
}