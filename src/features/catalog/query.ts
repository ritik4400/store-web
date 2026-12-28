export const sortOptions = [
  { value: "Newest", label: "Newest" },
  { value: "PriceAsc", label: "Price: low to high" },
  { value: "PriceDesc", label: "Price: high to low" },
  { value: "Name", label: "Name" },
] as const;

export type ProductQuery = {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: string;
  page?: number;
  pageSize?: number;
};

type RawParams = Record<string, string | string[] | undefined>;

const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** URL params are user input: drop anything the API would reject. */
export function parseProductQuery(params: RawParams): ProductQuery {
  const text = (key: string) => (typeof params[key] === "string" ? params[key].trim() : "");
  const price = (key: string) => {
    const value = Number(text(key));
    return text(key) && Number.isFinite(value) && value >= 0 ? value : undefined;
  };

  let minPrice = price("minPrice");
  let maxPrice = price("maxPrice");
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const page = Number(text("page"));

  return {
    search: text("search").slice(0, 100) || undefined,
    categoryId: GUID.test(text("categoryId")) ? text("categoryId") : undefined,
    minPrice,
    maxPrice,
    inStock: text("inStock") === "true" || undefined,
    sort: sortOptions.find((option) => option.value === text("sort"))?.value,
    page: Number.isSafeInteger(page) && page > 1 && page <= 10_000 ? page : undefined,
  };
}

export function toQueryString(query: ProductQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const result = params.toString();
  return result ? `?${result}` : "";
}

export const productsHref = (query: ProductQuery) => `/products${toQueryString(query)}`;