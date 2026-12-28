"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { getAdminCategories } from "@/features/admin/categories/api";
import { ApiError } from "@/lib/api/errors";
import { getAdminProduct } from "../api";
import { ImagePanel } from "./image-panel";
import { ProductForm } from "./product-form";
import { StockPanel } from "./stock-panel";

/** Without an id it creates a product; with one it edits. */
export function ProductEditor({ id }: { id?: string }) {
  const categories = useQuery({ queryKey: ["admin", "categories"], queryFn: getAdminCategories });
  const product = useQuery({
    queryKey: ["admin", "product", id],
    queryFn: () => getAdminProduct(id!),
    enabled: Boolean(id),
  });

  if (product.error instanceof ApiError && product.error.status === 404 && !product.data) {
    return <p>Product not found. If it exists, check that GET /api/products/admin/{"{id}"} is in the API.</p>;
  }
  if (!categories.data || (id && !product.data)) {
    return categories.isError || product.isError
      ? <LoadError message="Could not load the product." onRetry={() => { categories.refetch(); if (id) product.refetch(); }} />
      : <Loading label="Loading product" />;
  }

  return (
    <>
      <Link href="/admin/products" className="text-sm font-medium text-primary underline">Back to products</Link>
      <h1 className="mt-2 mb-4 text-2xl font-bold">{product.data ? product.data.name : "New product"}</h1>
      <div className="grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_22rem]">
        {/* The key gives each product its own form state */}
        <ProductForm key={id ?? "new"} product={product.data} categories={categories.data} />
        {product.data && (
          <div className="space-y-6">
            <StockPanel key={`stock-${id}`} product={product.data} />
            <ImagePanel key={`images-${id}`} product={product.data} />
          </div>
        )}
      </div>
    </>
  );
}