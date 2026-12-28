import { AdminOrderList } from "@/features/admin/orders/components/admin-order-list";
import { parseProductQuery } from "@/features/catalog/query";
import { ORDER_STATUSES } from "@/features/orders/types";

export default async function AdminOrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const params = await searchParams;
  const status = ORDER_STATUSES.find((value) => value === params.status);
  const { page } = parseProductQuery(params);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Orders</h1>
      <AdminOrderList status={status} page={page ?? 1} />
    </>
  );
}