import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { getProducts } from "../api";
import { productsHref, type ProductQuery } from "../query";
import { ProductGrid } from "./product-grid";

export async function ProductResults({ query }: { query: ProductQuery }) {
  const { items, page, totalPages, totalCount } = await getProducts({ ...query, pageSize: 12 });

  if (items.length === 0) {
    return (
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <p className="font-medium">No products found</p>
        <Link href="/products" className={buttonClass("secondary", "mt-4")}>Clear filters</Link>
      </div>
    );
  }

  return (
    <>
    <h2 className="sr-only">Results</h2>
      <p className="mb-3 text-sm text-muted">{totalCount} products</p>
      <ProductGrid products={items} />

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4">
          {page > 1 && (
            <Link href={productsHref({ ...query, page: page - 1 })} className={buttonClass("secondary")}>Previous</Link>
          )}
          <span className="text-sm">Page {page} of {totalPages}</span>
          {page < totalPages && (
            <Link href={productsHref({ ...query, page: page + 1 })} className={buttonClass("secondary")}>Next</Link>
          )}
        </nav>
      )}
    </>
  );
}