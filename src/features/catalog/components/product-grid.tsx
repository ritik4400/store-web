import Link from "next/link";
import { CardAddButton } from "@/features/cart/components/card-add-button";
import { formatPrice } from "@/lib/format";
import type { Product } from "../types";
import styles from "./product-card.module.css";
import { ProductImage } from "./product-image";
import { StockBadge } from "./stock-badge";
import { CardPending } from "./card-pending";

const gridClass = "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4";

export const firstImage = (product: Product) =>
  product.images.toSorted((a, b) => a.displayOrder - b.displayOrder)[0]?.url;

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={gridClass}>
      {products.map((product) => (
        <li key={product.id} className="flex flex-col gap-2">
          <Link href={`/products/${product.slug}`} className={styles.card}>
            <div className={styles.media}>
              <ProductImage
                src={firstImage(product)}
                alt={product.name}
                sizes="(min-width: 80rem) 16rem, (min-width: 48rem) 30vw, 50vw"
                className={styles.image}
              />
              <CardPending />
            </div>
            <div className="space-y-1 p-3">
              <p className="truncate text-xs text-muted">
                {product.categoryName}
              </p>
              <h3 className={styles.name}>{product.name}</h3>
              <p className="font-bold">{formatPrice(product.price)}</p>
              <StockBadge quantity={product.stockQuantity} />
            </div>
          </Link>
          <CardAddButton
            productId={product.id}
            slug={product.slug}
            name={product.name}
            stock={product.stockQuantity}
          />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton() {
  return (
    <div aria-busy="true" role="status" aria-label="Loading products" className={gridClass}>
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="aspect-3/5 animate-pulse rounded-card bg-border/60"
        />
      ))}
    </div>
  );
}
