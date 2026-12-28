"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/form-fields";
import { TextField } from "@/components/ui/text-field";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import type { Category } from "@/features/catalog/types";
import { applyFieldErrors } from "@/lib/forms";
import { useSingleFlight } from "@/lib/use-single-flight";
import { saveCategory } from "../api";
import { categorySchema, type CategoryValues } from "../schemas";

type Props = { category?: Category; categories: Category[]; onClose: () => void };

export function CategoryForm({ category, categories, onClose }: Props) {
  const save = useAuthedMutation(saveCategory, ["admin"]);
  const flight = useSingleFlight();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? "",
      parentCategoryId: category?.parentCategoryId ?? "",
      isActive: category?.isActive ?? true,
    },
  });

  // Two levels only: a category with children cannot get a parent.
  const hasChildren = categories.some((item) => item.parentCategoryId === category?.id && category);
  const parents = categories.filter((item) => !item.parentCategoryId && item.id !== category?.id);

  const submit = (values: CategoryValues) => {
    if (!flight.start()) return;
    save.mutate(
      { id: category?.id, values },
      {
        onSuccess: () => {
          toast.success("Category saved");
          onClose();
        },
        onError: (error) => applyFieldErrors(error, ["name", "parentCategoryId"], setError),
        onSettled: flight.done,
      },
    );
  };

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="max-w-md space-y-4 rounded-card border border-border bg-surface p-4">
      <h2 className="font-bold">{category ? "Edit category" : "New category"}</h2>
      <TextField label="Name" error={errors.name?.message} {...register("name")} />
      {hasChildren ? (
        <p className="text-sm text-muted">This category has subcategories, so it stays at the top level.</p>
      ) : (
        <SelectField label="Parent" error={errors.parentCategoryId?.message} {...register("parentCategoryId")}>
          <option value="">None (top level)</option>
          {parents.map((parent) => (
            <option key={parent.id} value={parent.id}>{parent.name}</option>
          ))}
        </SelectField>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
        Active
      </label>
      <div className="flex gap-2">
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save"}</Button>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </form>
  );
}