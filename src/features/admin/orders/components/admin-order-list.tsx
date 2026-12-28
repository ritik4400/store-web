"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Pagination } from "@/components/shared/pagination";
import { LoadError, Loading } from "@/components/shared/states";
import { StatusBadge } from "@/features/orders/components/status-badge";
import { ORDER_STATUSES, type OrderStatus } from "@/features/orders/types";
import { formatDateTime, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { getAdminOrders } from "../api";

function ordersHref(status?: OrderStatus, page = 1) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/orders?${query}` : "/admin/orders";
}

export function AdminOrderList({ status, page }: { status?: OrderStatus; page: number }) {
  const { data, isError, refetch } = useQuery({
    queryKey: ["admin", "orders", status, page],
    queryFn: () => getAdminOrders({ status, page, pageSize: 20 }),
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
          ? <LoadError message="Could not load orders." onRetry={() => refetch()} />
          : <Loading label="Loading orders" />
      ) : (
        <>
          {data.items.length === 0 ? (
            <p className="text-muted">No orders found.</p>
          ) : (
            <div className="relative overflow-x-auto rounded-card border border-border bg-surface">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="border-b border-border text-muted">
                  <tr>
                    {["Order", "Placed", "Items", "Total", "Status"].map((title) => (
                      <th key={title} scope="col" className="p-3 font-medium">{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.items.map((order) => (
                    <tr key={order.id}>
                      <th scope="row" className="p-3 font-semibold">
                        <Link href={`/admin/orders/${order.id}`} className="text-primary underline">{order.orderNumber}</Link>
                      </th>
                      <td className="p-3">{formatDateTime(order.createdAt)}</td>
                      <td className="p-3">{order.itemCount}</td>
                      <td className="p-3">{formatPrice(order.totalAmount)}</td>
                      <td className="p-3"><StatusBadge status={order.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Pagination page={page} totalPages={data.totalPages} hrefFor={(target) => ordersHref(status, target)} />
        </>
      )}
    </>
  );
}