"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "../hooks";

export function CartBadge() {
  const { data } = useCart();
  const count = data?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;

  return (
    <Link href="/cart" aria-label={count ? `Cart, ${count} items` : "Cart"} className="relative grid size-11 place-items-center">
      <ShoppingBag className="size-5" />
      {count > 0 && (
        <span aria-hidden className="absolute top-1 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}