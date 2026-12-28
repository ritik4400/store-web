import { OrderCounts } from "@/features/admin/dashboard/components/order-counts";

export default function AdminDashboardPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
      <h2 className="mb-3 font-semibold">Orders by status</h2>
      <OrderCounts />
    </>
  );
}