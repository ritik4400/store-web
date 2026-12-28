"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { cancelOrder } from "../api";
import type { OrderStatus } from "../types";

export function CancelOrder({ id, status }: { id: string; status: OrderStatus }) {
  // Prefix key: refreshes this order and the order list, also after a 409.
  const cancel = useAuthedMutation(cancelOrder, ["orders"]);

  // UX only: the API decides what can really be cancelled.
  if (status !== "Pending" && status !== "Confirmed") return null;

  function confirmCancel() {
    if (!window.confirm("Cancel this order? This cannot be undone.")) return;
    cancel.mutate(id, { onSuccess: () => toast.success("Order cancelled") });
  }

  return (
    <Button variant="danger" disabled={cancel.isPending} onClick={confirmCancel}>
      {cancel.isPending ? "Cancelling..." : "Cancel order"}
    </Button>
  );
}