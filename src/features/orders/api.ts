import { apiClient } from "@/lib/api/client";
import type { Order , OrderStatus, OrderSummary } from "./types";
import type { PagedResult } from "@/features/catalog/types";

const BASE = "/api/backend/orders";

export const getOrder = (id: string) => apiClient<Order>(`${BASE}/${encodeURIComponent(id)}`);

/** Cash on delivery. The API builds the order from the server cart. */
export const placeOrder = (addressId: string) =>
  apiClient<Order>(BASE, { method: "POST", body: { addressId } });

export function getOrders({ status, page }: { status?: OrderStatus; page: number }) {
  const params = new URLSearchParams({ page: String(page), pageSize: "10" });
  if (status) params.set("status", status);
  return apiClient<PagedResult<OrderSummary>>(`${BASE}?${params}`);
}

export const cancelOrder = (id: string) =>
  apiClient(`${BASE}/${encodeURIComponent(id)}/cancel`, { method: "POST" });