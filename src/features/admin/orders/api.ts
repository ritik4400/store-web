import type { PagedResult } from "@/features/catalog/types";
import type { Order, OrderStatus, OrderSummary } from "@/features/orders/types";
import { apiClient } from "@/lib/api/client";

const BASE = "/api/backend/admin/orders";

export function getAdminOrders({ status, page, pageSize }: { status?: OrderStatus; page: number; pageSize: number }) {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (status) params.set("status", status);
  return apiClient<PagedResult<OrderSummary>>(`${BASE}?${params}`);
}

export const getAdminOrder = (id: string) => apiClient<Order>(`${BASE}/${encodeURIComponent(id)}`);

export const updateOrderStatus = ({ id, status, note }: { id: string; status: OrderStatus; note?: string }) =>
  apiClient(`${BASE}/${encodeURIComponent(id)}/status`, { method: "PATCH", body: { status, note } });