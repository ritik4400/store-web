import type { Category } from "@/features/catalog/types";
import { apiClient } from "@/lib/api/client";
import type { CategoryValues } from "./schemas";

const BASE = "/api/backend/categories";

/** Includes inactive categories. */
export const getAdminCategories = () => apiClient<Category[]>(`${BASE}/admin`);

export const saveCategory = ({ id, values }: { id?: string; values: CategoryValues }) =>
  apiClient(id ? `${BASE}/${id}` : BASE, {
    method: id ? "PUT" : "POST",
    body: { ...values, parentCategoryId: values.parentCategoryId || null },
  });

export const deactivateCategory = (id: string) => apiClient(`${BASE}/${id}`, { method: "DELETE" });