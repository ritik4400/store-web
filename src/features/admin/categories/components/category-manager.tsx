"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { LoadError, Loading } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import type { Category } from "@/features/catalog/types";
import { cn } from "@/lib/utils";
import { deactivateCategory, getAdminCategories } from "../api";
import { CategoryForm } from "./category-form";

export function CategoryManager() {
  const { data, isError, refetch } = useQuery({ queryKey: ["admin", "categories"], queryFn: getAdminCategories });
  const deactivate = useAuthedMutation(deactivateCategory, ["admin"]);
  // null = form closed, "new" = adding, a Category = editing
  const [editing, setEditing] = useState<Category | "new" | null>(null);

  if (!data) {
    return isError
      ? <LoadError message="Could not load categories." onRetry={() => refetch()} />
      : <Loading label="Loading categories" />;
  }

  if (editing) {
    return (
      <CategoryForm category={editing === "new" ? undefined : editing} categories={data} onClose={() => setEditing(null)} />
    );
  }

  const row = (category: Category, child: boolean) => (
    <li key={category.id} className={cn("flex items-center gap-3 p-3 text-sm", child && "pl-10")}>
      <span className={cn("flex-1", !child && "font-semibold")}>{category.name}</span>
      {!category.isActive && <span className="text-xs font-medium text-danger">Inactive</span>}
      <button type="button" className="cursor-pointer text-primary underline" onClick={() => setEditing(category)}>Edit</button>
      {category.isActive && (
        <button type="button" className="cursor-pointer text-danger underline" disabled={deactivate.isPending} onClick={() => window.confirm(`Deactivate ${category.name}?`) && deactivate.mutate(category.id)}>
          Deactivate
        </button>
      )}
    </li>
  );

  return (
    <>
      <Button className="mb-4" onClick={() => setEditing("new")}>Add category</Button>
      {data.length === 0 ? (
        <p className="text-muted">No categories yet.</p>
      ) : (
        <ul className="max-w-2xl divide-y divide-border rounded-card border border-border bg-surface">
          {data
            .filter((category) => !category.parentCategoryId)
            .flatMap((parent) => [
              row(parent, false),
              ...data.filter((child) => child.parentCategoryId === parent.id).map((child) => row(child, true)),
            ])}
        </ul>
      )}
    </>
  );
}