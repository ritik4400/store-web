"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import type { Product } from "@/features/catalog/types";
import { useSingleFlight } from "@/lib/use-single-flight";
import { adjustStock } from "../api";

/** Stock changes are +/- amounts, so two admins do not overwrite each other. */
export function StockPanel({ product }: { product: Product }) {
  const adjust = useAuthedMutation(adjustStock, ["admin"]);
  const flight = useSingleFlight();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();

  function submit(event: React.SyntheticEvent) {
    event.preventDefault();
    const quantityChange = Number(value);
    if (!Number.isInteger(quantityChange) || quantityChange === 0) return setError("Enter a whole number, such as 10 or -2.");
    if (product.stockQuantity + quantityChange < 0) return setError("Stock cannot go below 0.");
    setError(undefined);
    if (!flight.start()) return;

    adjust.mutate(
      { id: product.id, quantityChange },
      {
        onSuccess: () => {
          setValue("");
          toast.success("Stock updated");
        },
        onSettled: flight.done,
      },
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-card border border-border bg-surface p-4">
      <h2 className="font-bold">Stock: {product.stockQuantity}</h2>
      <TextField label="Add or remove (use - to remove)" type="number" value={value} error={error} onChange={(e) => setValue(e.target.value)} />
      <Button type="submit" variant="secondary" disabled={adjust.isPending}>Update stock</Button>
    </form>
  );
}