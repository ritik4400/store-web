"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { LoadError, Loading } from "@/components/shared/states";
import { Button, buttonClass } from "@/components/ui/button";
import { AddressForm } from "@/features/addresses/components/address-form";
import { AddressLines } from "@/features/addresses/components/address-lines";
import { useAddresses } from "@/features/addresses/hooks";
import { MAX_ADDRESSES } from "@/features/addresses/types";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { useCart } from "@/features/cart/hooks";
import { placeOrder } from "@/features/orders/api";
import { ApiError } from "@/lib/api/errors";
import { formatPrice } from "@/lib/format";
import { getQuote } from "../api";

export function CheckoutView() {
  const router = useRouter();
  const cart = useCart();
  const addresses = useAddresses();
  // Under the "cart" key, so every cart change also refreshes the quote.
  const quote = useQuery({ queryKey: ["cart", "quote"], queryFn: getQuote, enabled: Boolean(cart.data?.items.length) });
  const order = useAuthedMutation(placeOrder, ["cart"]);
  const [selectedId, setSelectedId] = useState<string>();
  const [adding, setAdding] = useState(false);
  // Set immediately on click. isPending re-renders too late to stop a double-click.
  const submitting = useRef(false);

  // Checked first: the cart is already empty once the order exists.
  if (order.isSuccess) return <p role="status">Order placed. Opening it...</p>;

  if (!cart.data || !addresses.data) {
    return cart.isError || addresses.isError
      ? <LoadError message="Could not load checkout." onRetry={() => { cart.refetch(); addresses.refetch(); }} />
      : <Loading label="Loading checkout" />;
  }

  const { items } = cart.data;
  if (items.length === 0) {
    return (
      <div>
        <p className="mb-4">Your cart is empty.</p>
        <Link href="/products" className={buttonClass("primary")}>Browse products</Link>
      </div>
    );
  }

  const list = addresses.data;
  const selected =
    list.find((address) => address.id === selectedId) ??
    list.find((address) => address.isDefault) ??
    list[0];
  const blocked = items.some((item) => !item.isAvailable);
  const showForm = adding || list.length === 0;
  const canOrder = Boolean(selected && quote.data) && !blocked && !showForm && !quote.isFetching && !order.isPending;

  function submit() {
    if (!selected || submitting.current) return;
    submitting.current = true;
    order.mutate(selected.id, {
      onSuccess: (created) => router.replace(`/orders/${created.id}?placed=1`),
      onError: (error) => {
        submitting.current = false;
        // The request may have reached the server before failing.
        if (error instanceof ApiError && (error.status === 0 || error.status >= 500)) {
          toast.warning("Check My orders before trying again.", { duration: 10_000 });
        }
      },
    });
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <section>
        <h2 className="mb-3 font-bold">Delivery address</h2>
        {showForm ? (
          <AddressForm
            onSaved={(id) => { setSelectedId(id); setAdding(false); }}
            onCancel={() => (list.length ? setAdding(false) : router.push("/cart"))}
          />
        ) : (
          <>
            <fieldset className="space-y-3">
              <legend className="sr-only">Choose a delivery address</legend>
              {list.map((address) => (
                <label key={address.id} className="flex cursor-pointer gap-3 rounded-card border border-border bg-surface p-4 has-checked:border-primary">
                  <input type="radio" name="address" className="mt-1 accent-primary" checked={address.id === selected?.id} onChange={() => setSelectedId(address.id)} />
                  <AddressLines address={address} />
                </label>
              ))}
            </fieldset>
            {list.length < MAX_ADDRESSES && (
              <Button variant="secondary" className="mt-3" onClick={() => setAdding(true)}>Add new address</Button>
            )}
          </>
        )}
      </section>

      <aside className="rounded-card border border-border bg-surface p-4">
        <h2 className="mb-3 font-bold">Order summary</h2>
        <ul className="space-y-2 border-b border-border pb-3 text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-3">
              <span>{item.productName} × {item.quantity}{!item.isAvailable && <span className="text-danger"> (unavailable)</span>}</span>
              <span>{formatPrice(item.lineTotal)}</span>
            </li>
          ))}
        </ul>

        {quote.data ? (
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(quote.data.subTotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{quote.data.shippingFee ? formatPrice(quote.data.shippingFee) : "Free"}</dd></div>
            <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatPrice(quote.data.totalAmount)}</dd></div>
          </dl>
        ) : quote.isError ? (
          <div className="mt-3 text-sm"><LoadError message="Could not calculate shipping." onRetry={() => quote.refetch()} /></div>
        ) : (
          <p className="mt-3 text-sm text-muted">Calculating total...</p>
        )}

        <p className="mt-4 rounded-lg bg-background p-3 text-sm">Cash on delivery. Pay when your order arrives.</p>
        <Button className="mt-4 w-full" disabled={!canOrder} onClick={submit}>
          {order.isPending ? "Placing order..." : "Place order"}
        </Button>
        {blocked && (
          <p className="mt-2 text-sm text-danger">
            Some items are unavailable. <Link href="/cart" className="underline">Fix your cart</Link>.
          </p>
        )}
      </aside>
    </div>
  );
}