"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { Button, buttonClass } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCurrentUser } from "@/features/auth/hooks";
import { ProductImage } from "@/features/catalog/components/product-image";
import { ApiError } from "@/lib/api/errors";
import { formatPrice } from "@/lib/format";
import { useCart, useClearCart, useRemoveItem, useSetQuantity } from "../hooks";
import { MAX_PER_PRODUCT, type CartItem } from "../types";
import { Loading } from "@/components/shared/states";

function CartRow({ item }: { item: CartItem }) {
  const update = useSetQuantity();
  const remove = useRemoveItem();
  const busy = update.isPending || remove.isPending;

  return (
    <li className="flex gap-4 rounded-card border border-border bg-surface p-3">
      <div className="relative h-25 w-20 shrink-0 overflow-hidden rounded-lg">
        <ProductImage src={item.imageUrl ?? undefined} alt={item.productName} sizes="5rem" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2">
          {item.slug ? (
            <Link href={`/products/${item.slug}`} className="font-semibold hover:underline">{item.productName}</Link>
          ) : (
            <span className="font-semibold">{item.productName}</span>
          )}
          <span className="font-bold">{formatPrice(item.lineTotal)}</span>
        </div>
        <p className="text-sm text-muted">{formatPrice(item.unitPrice)} each</p>
        {!item.isAvailable && (
          <p className="text-sm font-medium text-danger">Not available in this quantity. Reduce it or remove the item.</p>
        )}
        <div className="mt-2 flex items-center gap-2">
          <QuantityStepper
            label={`Quantity of ${item.productName}`}
            value={item.quantity}
            max={MAX_PER_PRODUCT}
            disabled={busy}
            onChange={(quantity) => update.mutate({ productId: item.productId, quantity })}
          />
          <button type="button" aria-label={`Remove ${item.productName}`} disabled={busy} onClick={() => remove.mutate(item.productId)} className="grid size-11 cursor-pointer place-items-center text-muted hover:text-danger">
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}

export function CartView() {
  const user = useCurrentUser();
  const cart = useCart();
  const clear = useClearCart();

  const signedOut = user.data === null || (cart.error instanceof ApiError && cart.error.status === 401);
  if (signedOut) {
    return (
      <p>
        <Link href="/login?returnUrl=/cart" className="font-medium text-primary underline">Sign in</Link> to see your cart.
      </p>
    );
  }

  const failed = (user.isError && !user.data) || (cart.isError && !cart.data);
  if (failed) {
    return (
      <div>
        <p className="mb-4">Could not load your cart.</p>
        <Button onClick={() => (user.data ? cart.refetch() : user.refetch())}>Try again</Button>
      </div>
    );
  }

  if (!cart.data) {
    return <Loading label="Loading cart" />;
  }

  const { items, subTotal } = cart.data;

  if (items.length === 0) {
    return (
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <p className="font-medium">Your cart is empty</p>
        <Link href="/products" className={buttonClass("primary", "mt-4")}>Browse products</Link>
      </div>
    );
  }

  const blocked = items.some((item) => !item.isAvailable);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div>
        <ul className="space-y-3">
          {items.map((item) => (
            <CartRow key={item.productId} item={item} />
          ))}
        </ul>
        <button type="button" disabled={clear.isPending} onClick={() => window.confirm("Remove all items from your cart?") && clear.mutate(undefined)} className="mt-4 cursor-pointer text-sm font-medium text-danger underline">
          Clear cart
        </button>
      </div>

      <aside className="rounded-card border border-border bg-surface p-4">
        <div className="flex justify-between font-bold">
          <span>Subtotal</span>
          <span>{formatPrice(subTotal)}</span>
        </div>
        <p className="mt-1 text-sm text-muted">Shipping is shown at checkout.</p>
        {blocked ? (
          <>
            <Button className="mt-4 w-full" disabled>Checkout</Button>
            <p className="mt-2 text-sm text-danger">Fix the unavailable items to continue.</p>
          </>
        ) : (
          <Link href="/checkout" className={buttonClass("primary", "mt-4 w-full")}>Checkout</Link>
        )}
      </aside>
    </div>
  );
}