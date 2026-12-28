import type { Address } from "@/features/addresses/types";

export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";

export type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  subTotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid" | "Cancelled";
  shippingAddress: Omit<Address, "id" | "isDefault">;
  items: { productId: string; productName: string; unitPrice: number; quantity: number; lineTotal: number }[];
  history: { status: OrderStatus; note: string | null; changedAt: string }[];
  createdAt: string;
};

export const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export type OrderSummary = Pick<Order, "id" | "orderNumber" | "status" | "totalAmount" | "createdAt"> & {
  itemCount: number;
};