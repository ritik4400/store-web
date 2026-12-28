import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategories } from "@/features/catalog/api";
import { FilterPanel } from "@/features/catalog/components/filter-panel";
import { ProductGridSkeleton } from "@/features/catalog/components/product-grid";
import { ProductResults } from "@/features/catalog/components/product-results";
import { Toolbar } from "@/features/catalog/components/toolbar";
import { parseProductQuery, toQueryString } from "@/features/catalog/query";

export const metadata: Metadata = { title: "Products" };

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const query = parseProductQuery(await searchParams);
  const categories = await getCategories();

  return (
    <div className="container-page py-8">
      <h1 className="mb-4 text-2xl font-bold">Products</h1>
      <Toolbar query={query} categories={categories} />

      <div className="mt-6 flex gap-8">
        <aside className="hidden w-60 shrink-0 md:block">
          <FilterPanel query={query} categories={categories} />
        </aside>
        <div className="min-w-0 flex-1">
          {/* A new key per query shows the skeleton while filters change */}
          <Suspense key={toQueryString(query)} fallback={<ProductGridSkeleton />}>
            <ProductResults query={query} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}