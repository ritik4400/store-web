"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { productsHref, sortOptions, type ProductQuery } from "../query";
import type { Category } from "../types";
import { FilterPanel } from "./filter-panel";
import { SearchBox } from "./search-box";
import styles from "./toolbar.module.css";

export function Toolbar({ query, categories }: { query: ProductQuery; categories: Category[] }) {
  const router = useRouter();
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <div className="flex flex-wrap gap-2">
      <div className="w-full sm:w-auto sm:flex-1">
        <SearchBox query={query} />
      </div>

      {/* The wrapper hides it: button.module.css sets display, which beats utility classes */}
      <div className="md:hidden">
        <Button variant="secondary" onClick={() => drawer.current?.showModal()}>
          <SlidersHorizontal aria-hidden className="size-4" /> Filters
        </Button>
      </div>

      <select
        aria-label="Sort by"
        value={query.sort ?? "Newest"}
        onChange={(e) => router.push(productsHref({ ...query, sort: e.target.value, page: undefined }), { scroll: false })}
        className="h-11 flex-1 rounded-lg border border-border bg-surface px-3 text-sm sm:flex-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      <dialog ref={drawer} aria-label="Filters" className={styles.drawer} onClick={(e) => e.target === e.currentTarget && drawer.current?.close()}>
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Filters</h2>
          <button type="button" aria-label="Close filters" className="grid size-11 place-items-center" onClick={() => drawer.current?.close()}>
            <X className="size-5" />
          </button>
        </div>
        <FilterPanel query={query} categories={categories} />
      </dialog>
    </div>
  );
}