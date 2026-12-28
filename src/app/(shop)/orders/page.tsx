import type { Metadata } from "next";
import { RequireUser } from "@/features/auth/components/require-user";
import { OrderList } from "@/features/orders/components/order-list";
import { ORDER_STATUSES } from "@/features/orders/types";

export const metadata: Metadata = { title: "My orders", robots: { index: false } };

export default async function OrdersPage({ searchParams }: PageProps<"/orders">) {
  const params = await searchParams;
  const status = ORDER_STATUSES.find((value) => value === params.status);
  const page = Number(params.page);

  return (
    <div className="container-page max-w-3xl py-8">
      <h1 className="mb-4 text-2xl font-bold">My orders</h1>
      <RequireUser returnUrl="/orders">
        <OrderList status={status} page={Number.isSafeInteger(page) && page > 1 ? page : 1} />
      </RequireUser>
    </div>
  );
}