"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { parseProductQuery, productsHref, type ProductQuery } from "../query";
import type { Category } from "../types";

type Props = { query: ProductQuery; categories: Category[] };

const inputClass = "h-11 w-full rounded-lg border border-border bg-surface px-3";

/** Parents first, each followed by its children. */
function toOptions(categories: Category[]) {
  return categories
    .filter((category) => !category.parentCategoryId)
    .flatMap((parent) => [
      { id: parent.id, label: parent.name },
      ...categories
        .filter((child) => child.parentCategoryId === parent.id)
        .map((child) => ({ id: child.id, label: `\u00a0\u00a0\u00a0${child.name}` })),
    ]);
}

export function FilterPanel({ query, categories }: Props) {
  const router = useRouter();

  const apply = (patch: ProductQuery) =>
    router.push(productsHref({ ...query, ...patch, page: undefined }), { scroll: false });

  function applyPrice(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const { minPrice, maxPrice } = parseProductQuery(Object.fromEntries(data) as Record<string, string>);
    apply({ minPrice, maxPrice });
  }

  return (
    <div className="space-y-6 text-sm">
      <label className="block font-medium">
        Category
        <select className={`${inputClass} mt-1`} value={query.categoryId ?? ""} onChange={(e) => apply({ categoryId: e.target.value || undefined })}>
          <option value="">All categories</option>
          {toOptions(categories).map((option) => (
            <option key={option.id} value={option.id}>{option.label}</option>
          ))}
        </select>
      </label>

      {/* The key resets the inputs when the URL changes */}
      <form key={`${query.minPrice}-${query.maxPrice}`} onSubmit={applyPrice}>
        <fieldset>
          <legend className="mb-1 font-medium">Price (₹)</legend>
          <div className="flex gap-2">
            <input name="minPrice" type="number" min={0} placeholder="Min" aria-label="Minimum price" defaultValue={query.minPrice} className={inputClass} />
            <input name="maxPrice" type="number" min={0} placeholder="Max" aria-label="Maximum price" defaultValue={query.maxPrice} className={inputClass} />
          </div>
          <Button type="submit" variant="secondary" className="mt-2 w-full">Apply price</Button>
        </fieldset>
      </form>

      <label className="flex items-center gap-2 font-medium">
        <input type="checkbox" className="size-4 accent-primary" checked={query.inStock ?? false} onChange={(e) => apply({ inStock: e.target.checked || undefined })} />
        In stock only
      </label>

      <Link href="/products" className="inline-block font-medium text-primary underline">Clear all</Link>
    </div>
  );
}