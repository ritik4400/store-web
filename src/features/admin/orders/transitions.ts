import type { OrderStatus } from "@/features/orders/types";

/** Mirrors the API rules, only to decide which buttons to show. The API still enforces them. */
export const nextStatuses: Record<OrderStatus, OrderStatus[]> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["Shipped", "Cancelled"],
  Shipped: ["Delivered", "Cancelled"],
  Delivered: [],
  Cancelled: [],
};

export const actionLabels: Record<OrderStatus, string> = {
  Pending: "Mark pending",
  Confirmed: "Confirm order",
  Shipped: "Mark shipped",
  Delivered: "Mark delivered",
  Cancelled: "Cancel order",
};