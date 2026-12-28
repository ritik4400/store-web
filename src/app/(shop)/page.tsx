import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { getCategoriesSafe, getProducts } from "@/features/catalog/api";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { productsHref } from "@/features/catalog/query";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [categories, newest] = await Promise.all([
    getCategoriesSafe(),
    getProducts({ pageSize: 8 }).then((result) => result.items).catch(() => []),
  ]);
  const topCategories = categories.filter((category) => !category.parentCategoryId);

  return (
    <div className="container-page">
      <section className="max-w-xl py-12 md:py-24">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Good things, delivered to your door.</h1>
        <p className="mt-4 text-lg text-muted">Browse the catalog and pay in cash when your order arrives.</p>
        <Link href="/products" className={buttonClass("primary", "mt-8")}>Shop products</Link>
      </section>

      {topCategories.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold">Categories</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {topCategories.map((category) => (
              <li key={category.id}>
                <Link href={productsHref({ categoryId: category.id })} className="block rounded-card border border-border bg-surface p-6 font-semibold transition-shadow hover:shadow-soft">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {newest.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold">New arrivals</h2>
          <ProductGrid products={newest} />
        </section>
      )}
    </div>
  );
}