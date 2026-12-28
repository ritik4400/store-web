"use client";

import { Button } from "@/components/ui/button";
import { useAddToCart } from "../hooks";
import { MAX_PER_PRODUCT } from "../types";

type Props = { productId: string; slug: string; name: string; stock: number };

export function CardAddButton({ productId, slug, name, stock }: Props) {
  const { add, busy, inCart } = useAddToCart(productId, slug);
  const soldOut = stock <= 0;
  const atLimit = !soldOut && inCart >= Math.min(stock, MAX_PER_PRODUCT);

  return (
    <Button variant="secondary" className="w-full" aria-label={`Add ${name} to cart`} disabled={busy || soldOut || atLimit} onClick={() => add(1)}>
      {soldOut ? "Sold out" : atLimit ? "In cart" : "Add to cart"}
    </Button>
  );
}