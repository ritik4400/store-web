import { ProductTable } from "@/features/admin/products/components/product-table";
import { parseProductQuery } from "@/features/catalog/query";

export default async function AdminProductsPage({ searchParams }: PageProps<"/admin/products">) {
  const { search, page } = parseProductQuery(await searchParams);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Products</h1>
      <ProductTable search={search} page={page ?? 1} />
    </>
  );
}