"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Product } from "../types";
import { ProductImage } from "./product-image";

export function Gallery({ name, images }: { name: string; images: Product["images"] }) {
  const sorted = images.toSorted((a, b) => a.displayOrder - b.displayOrder);
  const [selected, setSelected] = useState(0);

  return (
    <div className="w-full max-w-lg">
      <div className="relative aspect-4/5 overflow-hidden rounded-card border border-border">
        <ProductImage src={sorted[selected]?.url} alt={name} sizes="(min-width: 48rem) 40rem, 100vw" priority />
      </div>

      {sorted.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {sorted.map((image, index) => (
            <button
              key={image.id}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={cn("relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2", index === selected ? "border-primary" : "border-border")}
            >
              <ProductImage src={image.url} alt="" sizes="4rem" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}