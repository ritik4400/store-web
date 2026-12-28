import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <h1 className="text-2xl font-bold">Product not found</h1>
      <p className="mt-2 text-muted">It may have been removed.</p>
      <Link href="/products" className={buttonClass("primary", "mt-6")}>Browse products</Link>
    </div>
  );
}