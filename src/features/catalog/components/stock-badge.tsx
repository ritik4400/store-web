export function StockBadge({ quantity }: { quantity: number }) {
  if (quantity <= 0) return <span className="text-xs font-medium text-danger">Out of stock</span>;
  if (quantity <= 5) return <span className="text-xs font-medium text-text">Only {quantity} left</span>;
  return <span className="text-xs font-medium text-success">In stock</span>;
}