import type { Metadata } from "next";
import { AddressBook } from "@/features/addresses/components/address-book";
import { RequireUser } from "@/features/auth/components/require-user";

export const metadata: Metadata = { title: "Addresses", robots: { index: false } };

export default function AddressesPage() {
  return (
    <div className="container-page py-8">
      <h1 className="mb-4 text-2xl font-bold">Addresses</h1>
      <RequireUser returnUrl="/account/addresses">
        <AddressBook />
      </RequireUser>
    </div>
  );
}