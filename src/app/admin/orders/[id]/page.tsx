import { AdminOrderDetails } from "@/features/admin/orders/components/admin-order-details";

export default async function AdminOrderPage({ params }: PageProps<"/admin/orders/[id]">) {
  const { id } = await params;
  return <AdminOrderDetails id={id} />;
}