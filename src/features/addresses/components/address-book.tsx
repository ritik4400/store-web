"use client";

import { useState } from "react";
import { LoadError, Loading } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { useAddresses, useDeleteAddress } from "../hooks";
import { MAX_ADDRESSES, type Address } from "../types";
import { AddressForm } from "./address-form";
import { AddressLines } from "./address-lines";

export function AddressBook() {
  const { data, isError, refetch } = useAddresses();
  const remove = useDeleteAddress();
  // null = form closed, "new" = adding, an Address = editing
  const [editing, setEditing] = useState<Address | "new" | null>(null);

  if (!data) {
    return isError
      ? <LoadError message="Could not load your addresses." onRetry={() => refetch()} />
      : <Loading label="Loading addresses" />;
  }

  if (editing) {
    return (
      <AddressForm
        address={editing === "new" ? undefined : editing}
        onSaved={() => setEditing(null)}
        onCancel={() => setEditing(null)}
      />
    );
  }

  return (
    <>
      {data.length === 0 && <p className="mb-4 text-muted">You have no saved addresses.</p>}
      <ul className="grid gap-3 md:grid-cols-2">
        {data.map((address) => (
          <li key={address.id} className="rounded-card border border-border bg-surface p-4">
            {address.isDefault && <p className="mb-1 text-xs font-bold text-primary">Default</p>}
            <AddressLines address={address} />
            <div className="mt-3 flex gap-4 text-sm font-medium">
              <button type="button" className="cursor-pointer text-primary underline" onClick={() => setEditing(address)}>Edit</button>
              <button type="button" className="cursor-pointer text-danger underline" disabled={remove.isPending} onClick={() => window.confirm("Delete this address?") && remove.mutate(address.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {data.length < MAX_ADDRESSES ? (
        <Button className="mt-4" onClick={() => setEditing("new")}>Add address</Button>
      ) : (
        <p className="mt-4 text-sm text-muted">You can save up to {MAX_ADDRESSES} addresses.</p>
      )}
    </>
  );
}