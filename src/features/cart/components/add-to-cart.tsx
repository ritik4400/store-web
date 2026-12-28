"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useAddToCart } from "../hooks";
import { MAX_PER_PRODUCT } from "../types";
import styles from "./add-to-cart.module.css";

type Props = { productId: string; slug: string; stock: number };

export function AddToCart({ productId, slug, stock }: Props) {
  const { add, busy, inCart } = useAddToCart(productId, slug);
  const [selected, setSelected] = useState(1);

  const remaining = Math.max(Math.min(stock, MAX_PER_PRODUCT) - inCart, 0);
  const quantity = Math.min(selected, Math.max(remaining, 1));
  const label = stock <= 0 ? "Out of stock" : remaining === 0 ? "Limit reached" : "Add to cart";

  return (
    <div>
      {inCart > 0 && <p className="mb-2 text-sm text-muted">{inCart} already in your cart</p>}
      <div className={styles.bar}>
        {remaining > 0 && <QuantityStepper label="Quantity" value={quantity} max={remaining} disabled={busy} onChange={setSelected} />}
        <div className={styles.action}>
          <Button className="w-full" disabled={busy || remaining === 0} onClick={() => add(quantity)}>
            {label}
          </Button>
        </div>
      </div>
    </div>
  );
}