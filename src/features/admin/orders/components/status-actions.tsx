"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/form-fields";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import type { OrderStatus } from "@/features/orders/types";
import { useSingleFlight } from "@/lib/use-single-flight";
import { updateOrderStatus } from "../api";
import { actionLabels, nextStatuses } from "../transitions";

export function StatusActions({ id, status }: { id: string; status: OrderStatus }) {
  const update = useAuthedMutation(updateOrderStatus, ["admin"]);
  const flight = useSingleFlight();
  const [note, setNote] = useState("");
  const options = nextStatuses[status];

  if (options.length === 0) {
    return <p className="text-sm text-muted">This order is {status.toLowerCase()}. Its status cannot change.</p>;
  }

  function change(next: OrderStatus) {
    if (!window.confirm(`${actionLabels[next]}? This cannot be undone.`)) return;
    if (!flight.start()) return;

    update.mutate(
      { id, status: next, note: note.trim() || undefined },
      {
        onSuccess: () => {
          setNote("");
          toast.success(`Order marked ${next.toLowerCase()}`);
        },
        onSettled: flight.done,
      },
    );
  }

  return (
    <div className="space-y-3 rounded-card border border-border bg-surface p-4">
      <h2 className="font-bold">Update status</h2>
      <TextAreaField label="Note (optional, the customer can see it)" rows={2} maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} />
      <div className="flex flex-wrap gap-2">
        {options.map((next) => (
          <Button key={next} variant={next === "Cancelled" ? "danger" : "primary"} disabled={update.isPending} onClick={() => change(next)}>
            {actionLabels[next]}
          </Button>
        ))}
      </div>
    </div>
  );
}