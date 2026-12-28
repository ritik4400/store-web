import type { Metadata } from "next";
import { RequireUser } from "@/features/auth/components/require-user";
import { OrderDetails } from "@/features/orders/components/order-details";

export const metadata: Metadata = { title: "Order", robots: { index: false } };

export default async function OrderPage({ params, searchParams }: PageProps<"/orders/[id]">) {
  const { id } = await params;
  const { placed } = await searchParams;

  return (
    <div className="container-page py-8">
      <RequireUser returnUrl={`/orders/${id}`}>
        <OrderDetails id={id} justPlaced={placed === "1"} />
      </RequireUser>
    </div>
  );
}