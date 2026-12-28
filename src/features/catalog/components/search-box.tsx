"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { productsHref, type ProductQuery } from "../query";

export function SearchBox({ query }: { query: ProductQuery }) {
  const router = useRouter();
  const fromUrl = query.search ?? "";
  const [value, setValue] = useState(fromUrl);
  const [sent, setSent] = useState(fromUrl);
  const [seen, setSeen] = useState(fromUrl);

  // The URL can change from outside (Back button, "Clear filters").
  if (fromUrl !== seen) {
    setSeen(fromUrl);
    if (fromUrl !== sent) {
      setValue(fromUrl);
      setSent(fromUrl);
    }
  }

  useEffect(() => {
    const next = value.trim();
    if (next === sent) return;

    const timer = setTimeout(() => {
      setSent(next);
      router.replace(productsHref({ ...query, search: next, page: undefined }), { scroll: false });
    }, 400);
    return () => clearTimeout(timer);
  }, [value, sent, query, router]);

  return (
    <input
      type="search"
      value={value}
      maxLength={100}
      onChange={(event) => setValue(event.target.value)}
      placeholder="Search products"
      aria-label="Search products"
      className="h-11 w-full rounded-lg border border-border bg-surface px-3"
    />
  );
}