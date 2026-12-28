import { apiClient } from "@/lib/api/client";
import type { Cart } from "./types";

const BASE = "/api/backend/cart";

export const getCart = () => apiClient<Cart>(BASE);

/** Adds to the quantity already in the cart. */
export const addItem = (body: { productId: string; quantity: number }) =>
  apiClient(`${BASE}/items`, { method: "POST", body });

/** Replaces the quantity. */
export const setQuantity = ({ productId, quantity }: { productId: string; quantity: number }) =>
  apiClient(`${BASE}/items/${productId}`, { method: "PUT", body: { quantity } });

export const removeItem = (productId: string) =>
  apiClient(`${BASE}/items/${productId}`, { method: "DELETE" });

export const clearCart = () => apiClient(BASE, { method: "DELETE" });