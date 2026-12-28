import type { Metadata } from "next";
import { RequireUser } from "@/features/auth/components/require-user";
import { CheckoutView } from "@/features/checkout/components/checkout-view";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container-page py-8">
      <h1 className="mb-4 text-2xl font-bold">Checkout</h1>
      <RequireUser returnUrl="/checkout">
        <CheckoutView />
      </RequireUser>
    </div>
  );
}