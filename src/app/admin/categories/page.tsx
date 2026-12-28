import { CategoryManager } from "@/features/admin/categories/components/category-manager";

export default function AdminCategoriesPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Categories</h1>
      <CategoryManager />
    </>
  );
}