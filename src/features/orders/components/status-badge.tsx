import { cn } from "@/lib/utils";
import type { OrderStatus } from "../types";

// The text carries the meaning; colour is only a hint.
const colors: Record<OrderStatus, string> = {
  Pending: "bg-accent/20 text-text",
  Confirmed: "bg-primary/10 text-primary",
  Shipped: "bg-primary/10 text-primary",
  Delivered: "bg-success/10 text-green-800",
  Cancelled: "bg-danger/10 text-red-800",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", colors[status])}>{status}</span>;
}