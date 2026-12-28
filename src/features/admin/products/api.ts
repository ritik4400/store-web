import { toQueryString, type ProductQuery } from "@/features/catalog/query";
import type { PagedResult, Product } from "@/features/catalog/types";
import { apiClient } from "@/lib/api/client";
import type { ProductValues } from "./schemas";

const BASE = "/api/backend/products";

/** Includes inactive products. */
export const getAdminProducts = (query: ProductQuery) =>
  apiClient<PagedResult<Product>>(`${BASE}/admin${toQueryString(query)}`);

// Needs the backend endpoint GET /api/products/admin/{id}.
export const getAdminProduct = (id: string) =>
  apiClient<Product>(`${BASE}/admin/${encodeURIComponent(id)}`);

export const createProduct = ({ categoryId, name, sku, description, price, stockQuantity }: ProductValues) =>
  apiClient<Product | undefined>(BASE, {
    method: "POST",
    body: { categoryId, name, sku, description: description || null, price, stockQuantity },
  });

/** SKU, slug and stock are never changed here. */
export const updateProduct = ({ id, values }: { id: string; values: ProductValues }) => {
  const { categoryId, name, description, price, isActive } = values;
  return apiClient(`${BASE}/${id}`, {
    method: "PUT",
    body: { categoryId, name, description: description || null, price, isActive },
  });
};

export const adjustStock = ({ id, quantityChange }: { id: string; quantityChange: number }) =>
  apiClient(`${BASE}/${id}/stock`, { method: "PATCH", body: { quantityChange } });

export const addImage = ({ id, url, displayOrder }: { id: string; url: string; displayOrder: number }) =>
  apiClient(`${BASE}/${id}/images`, { method: "POST", body: { url, displayOrder } });

export const removeImage = ({ id, imageId }: { id: string; imageId: string }) =>
  apiClient(`${BASE}/${id}/images/${imageId}`, { method: "DELETE" });

/** Multipart upload; the API stores the file and returns the product. */
export const uploadImage = ({ id, file, displayOrder }: { id: string; file: File; displayOrder: number }) => {
  const form = new FormData();
  form.set("file", file);
  form.set("displayOrder", String(displayOrder));
  return apiClient<Product>(`${BASE}/${id}/images/upload`, { method: "POST", body: form });
};