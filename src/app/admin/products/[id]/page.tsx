import { ProductEditor } from "@/features/admin/products/components/product-editor";

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  return <ProductEditor id={id} />;
}