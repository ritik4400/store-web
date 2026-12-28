import { getProducts } from "../api";
import { ProductGrid } from "./product-grid";

export async function RelatedProducts({ categoryId, excludeId }: { categoryId: string; excludeId: string }) {
  // Optional content, so a failure here should not break the page.
  const related = await getProducts({ categoryId, pageSize: 5 })
    .then((result) => result.items.filter((item) => item.id !== excludeId).slice(0, 4))
    .catch(() => []);

  if (related.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="mb-4 text-xl font-bold">Related products</h2>
      <ProductGrid products={related} />
    </section>
  );
}