"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { AddressLines } from "@/features/addresses/components/address-lines";
import { OrderItems } from "@/features/orders/components/order-items";
import { OrderTimeline } from "@/features/orders/components/order-timeline";
import { StatusBadge } from "@/features/orders/components/status-badge";
import { ApiError } from "@/lib/api/errors";
import { formatDateTime } from "@/lib/format";
import { getAdminOrder } from "../api";
import { StatusActions } from "./status-actions";

export function AdminOrderDetails({ id }: { id: string }) {
  const { data: order, error, refetch } = useQuery({
    queryKey: ["admin", "order", id],
    queryFn: () => getAdminOrder(id),
  });

  if (!order) {
    if (error instanceof ApiError && error.status === 404) return <p>Order not found.</p>;
    return error
      ? <LoadError message="Could not load this order." onRetry={() => refetch()} />
      : <Loading label="Loading order" />;
  }

  return (
    <div className="max-w-2xl space-y-4">
      <Link href="/admin/orders" className="text-sm font-medium text-primary underline">Back to orders</Link>
      <div>
        <h1 className="text-2xl font-bold">Order {order.orderNumber}</h1>
        <p className="mt-1 flex items-center gap-2 text-sm text-muted">
          {formatDateTime(order.createdAt)} <StatusBadge status={order.status} />
        </p>
        <p className="mt-1 text-sm text-muted">Cash on delivery · Payment {order.paymentStatus.toLowerCase()}</p>
      </div>

      <StatusActions id={order.id} status={order.status} />
      <OrderItems order={order} />

      <div className="rounded-card border border-border bg-surface p-4">
        <h2 className="mb-2 font-bold">Deliver to</h2>
        <AddressLines address={order.shippingAddress} />
      </div>

      <OrderTimeline history={order.history} />
    </div>
  );
}