import { formatPrice } from "@/lib/format";
import type { Order } from "../types";

/** Items and totals, as saved on the order. Used by the customer and admin views. */
export function OrderItems({ order }: { order: Order }) {
  return (
    <>
      <ul className="divide-y divide-border rounded-card border border-border bg-surface px-4">
        {order.items.map((item) => (
          <li key={item.productId} className="flex justify-between gap-4 py-3 text-sm">
            <span>{item.productName} × {item.quantity}</span>
            <span className="font-medium">{formatPrice(item.lineTotal)}</span>
          </li>
        ))}
      </ul>

      <dl className="space-y-1 rounded-card border border-border bg-surface p-4 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(order.subTotal)}</dd></div>
        <div className="flex justify-between"><dt>Shipping</dt><dd>{formatPrice(order.shippingFee)}</dd></div>
        <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatPrice(order.totalAmount)}</dd></div>
      </dl>
    </>
  );
}