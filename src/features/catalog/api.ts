import "server-only";
import { cache } from "react";
import { backendFetch } from "@/lib/api/server";
import { toQueryString, type ProductQuery } from "./query";
import type { Category, PagedResult, Product } from "./types";

// Public data, fetched on the server and cached for a short time.
const REVALIDATE = 60;

async function get<T>(path: string) {
  const response = await backendFetch(path, { revalidate: REVALIDATE });
  if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
  return (await response.json()) as T;
}

export const getCategories = cache(() => get<Category[]>("/api/categories"));

/** For optional UI (menu, home): an API outage should not break the whole page. */
export const getCategoriesSafe = () => getCategories().catch((): Category[] => []);

export const getProducts = (query: ProductQuery) =>
  get<PagedResult<Product>>(`/api/products${toQueryString(query)}`);

/** Returns null when the product does not exist or is inactive. */
export const getProductBySlug = cache(async (slug: string) => {
  const response = await backendFetch(`/api/products/slug/${encodeURIComponent(slug)}`, {
    revalidate: REVALIDATE,
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Product request failed: ${response.status}`);
  return (await response.json()) as Product;
});