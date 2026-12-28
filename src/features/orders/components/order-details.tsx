"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { AddressLines } from "@/features/addresses/components/address-lines";
import { ApiError } from "@/lib/api/errors";
import { formatDate } from "@/lib/format";
import { getOrder } from "../api";
import { CancelOrder } from "./cancel-order"; // ADD
import { OrderTimeline } from "./order-timeline"; // ADD
import { StatusBadge } from "./status-badge";
import { OrderItems } from "./order-items";

// Phase 6 adds the status timeline and cancel.
export function OrderDetails({
  id,
  justPlaced,
}: {
  id: string;
  justPlaced: boolean;
}) {
  const {
    data: order,
    error,
    refetch,
  } = useQuery({ queryKey: ["orders", id], queryFn: () => getOrder(id) });

  if (!order) {
    if (error instanceof ApiError && error.status === 404)
      return <p>Order not found.</p>;
    return error ? (
      <LoadError
        message="Could not load this order."
        onRetry={() => refetch()}
      />
    ) : (
      <Loading label="Loading order" />
    );
  }

  return (
    <div className="max-w-2xl space-y-4">

      <Link href="/orders" className="text-sm font-medium text-primary underline">Back to my orders</Link>

      {justPlaced && order.status === "Pending" && (
        <p role="status" className="rounded-card border border-success bg-surface p-4 font-medium text-success">
          Order placed. Pay in cash when it arrives.
        </p>
      )}
      <div>
        <h1 className="text-2xl font-bold">Order {order.orderNumber}</h1>
        <p className="mt-1 flex items-center gap-2 text-sm text-muted">
          {formatDate(order.createdAt)} <StatusBadge status={order.status} />
        </p>
        <p className="mt-1 text-sm text-muted">Cash on delivery · Payment {order.paymentStatus.toLowerCase()}</p>
      </div>

      <OrderItems order={order} />

      <div className="rounded-card border border-border bg-surface p-4">
        <h2 className="mb-2 font-bold">Delivering to</h2>
        <OrderTimeline history={order.history} />
        <CancelOrder id={order.id} status={order.status} />
        <AddressLines address={order.shippingAddress} />
      </div>
      
      
    </div>
  );
}
