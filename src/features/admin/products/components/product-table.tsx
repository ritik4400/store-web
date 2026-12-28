"use client";

import { useQuery } from "@tanstack/react-query";
import Form from "next/form";
import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { Button, buttonClass } from "@/components/ui/button";
import { toQueryString } from "@/features/catalog/query";
import { formatPrice } from "@/lib/format";
import { getAdminProducts } from "../api";

export function ProductTable({ search, page }: { search?: string; page: number }) {
  const { data, isError, refetch } = useQuery({
    queryKey: ["admin", "products", search, page],
    queryFn: () => getAdminProducts({ search, page, pageSize: 20 }),
  });
  const href = (target: number) => `/admin/products${toQueryString({ search, page: target })}`;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Form action="/admin/products" className="flex flex-1 gap-2">
          <input key={search} name="search" type="search" defaultValue={search} maxLength={100} placeholder="Search products" aria-label="Search products" className="h-11 w-full max-w-sm rounded-lg border border-border bg-surface px-3" />
          <Button type="submit" variant="secondary">Search</Button>
        </Form>
        <Link href="/admin/products/new" className={buttonClass("primary")}>Add product</Link>
      </div>

      {!data ? (
        isError
          ? <LoadError message="Could not load products." onRetry={() => refetch()} />
          : <Loading label="Loading products" />
      ) : data.items.length === 0 ? (
        <p className="text-muted">No products found.</p>
      ) : (
        <>
          {/* "relative" keeps the sr-only header text inside the scroll box */}
          <div className="relative overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="border-b border-border text-muted">
                <tr>
                  {["Name", "SKU", "Category", "Price", "Stock", "Status", ""].map((title, i) => (
                    <th key={i} scope="col" className="p-3 font-medium">{title || <span className="sr-only">Actions</span>}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.items.map((product) => (
                  <tr key={product.id}>
                    <th scope="row" className="p-3 font-semibold">{product.name}</th>
                    <td className="p-3">{product.sku}</td>
                    <td className="p-3">{product.categoryName}</td>
                    <td className="p-3">{formatPrice(product.price)}</td>
                    <td className="p-3">{product.stockQuantity}</td>
                    <td className="p-3">{product.isActive ? "Active" : <span className="text-danger">Inactive</span>}</td>
                    <td className="p-3">
                      <Link href={`/admin/products/${product.id}`} aria-label={`Edit ${product.name}`} className="text-primary underline">Edit</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {data.totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-4 flex items-center gap-4">
              {page > 1 && <Link href={href(page - 1)} className={buttonClass("secondary")}>Previous</Link>}
              <span className="text-sm">Page {data.page} of {data.totalPages}</span>
              {page < data.totalPages && <Link href={href(page + 1)} className={buttonClass("secondary")}>Next</Link>}
            </nav>
          )}
        </>
      )}
    </>
  );
}