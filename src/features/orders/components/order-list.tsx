"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { buttonClass } from "@/components/ui/button";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { getOrders } from "../api";
import { ORDER_STATUSES, type OrderStatus } from "../types";
import { StatusBadge } from "./status-badge";

function ordersHref(status?: OrderStatus, page = 1) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/orders?${query}` : "/orders";
}

export function OrderList({ status, page }: { status?: OrderStatus; page: number }) {
  const { data, isError, refetch } = useQuery({
    queryKey: ["orders", "list", status, page],
    queryFn: () => getOrders({ status, page }),
  });

  return (
    <>
      <nav aria-label="Filter by status" className="mb-4 flex gap-2 overflow-x-auto p-1">
        {[undefined, ...ORDER_STATUSES].map((option) => (
          <Link
            key={option ?? "All"}
            href={ordersHref(option)}
            aria-current={option === status ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap",
              option === status ? "border-primary bg-primary text-white" : "border-border bg-surface",
            )}
          >
            {option ?? "All"}
          </Link>
        ))}
      </nav>

      {!data ? (
        isError
          ? <LoadError message="Could not load your orders." onRetry={() => refetch()} />
          : <Loading label="Loading orders" />
      ) : data.items.length === 0 ? (
        <div className="rounded-card border border-border bg-surface p-8 text-center">
          <p className="font-medium">No orders found</p>
          {status || page > 1
            ? <Link href="/orders" className={buttonClass("secondary", "mt-4")}>Show all orders</Link>
            : <Link href="/products" className={buttonClass("primary", "mt-4")}>Start shopping</Link>}
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {data.items.map((order) => (
              <li key={order.id}>
                <Link href={`/orders/${order.id}`} className="block rounded-card border border-border bg-surface p-4 transition-shadow hover:shadow-soft">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-bold">{order.orderNumber}</span>
                    <StatusBadge status={order.status} />
                  </span>
                  <span className="mt-2 flex justify-between gap-3 text-sm">
                    <span className="text-muted">{formatDate(order.createdAt)} · {order.itemCount} {order.itemCount === 1 ? "item" : "items"}</span>
                    <span className="font-semibold">{formatPrice(order.totalAmount)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {data.totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-4">
              {page > 1 && <Link href={ordersHref(status, page - 1)} className={buttonClass("secondary")}>Previous</Link>}
              <span className="text-sm">Page {data.page} of {data.totalPages}</span>
              {page < data.totalPages && <Link href={ordersHref(status, page + 1)} className={buttonClass("secondary")}>Next</Link>}
            </nav>
          )}
        </>
      )}
    </>
  );
}