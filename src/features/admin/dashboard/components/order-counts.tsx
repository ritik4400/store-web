"use client";

import { useQueries } from "@tanstack/react-query";
import Link from "next/link";
import { LoadError } from "@/components/shared/states";
import { getAdminOrders } from "@/features/admin/orders/api";
import { ORDER_STATUSES } from "@/features/orders/types";

/** One tiny request per status; only totalCount is used. */
export function OrderCounts() {
  const results = useQueries({
    queries: ORDER_STATUSES.map((status) => ({
      queryKey: ["admin", "order-count", status],
      queryFn: () => getAdminOrders({ status, page: 1, pageSize: 1 }),
    })),
  });

  if (results.some((result) => result.isError && !result.data)) {
    return <LoadError message="Could not load order counts." onRetry={() => results.forEach((result) => result.refetch())} />;
  }

  return (
    <ul className="grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {ORDER_STATUSES.map((status, i) => (
        <li key={status}>
          <Link href={`/admin/orders?status=${status}`} className="block rounded-card border border-border bg-surface p-4 transition-shadow hover:shadow-soft">
            <span className="block text-sm text-muted">{status}</span>
            <span className="block text-3xl font-bold">{results[i].data?.totalCount ?? "…"}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}