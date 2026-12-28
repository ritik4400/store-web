"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SelectField, TextAreaField } from "@/components/ui/form-fields";
import { TextField } from "@/components/ui/text-field";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import type { Category, Product } from "@/features/catalog/types";
import { applyFieldErrors } from "@/lib/forms";
import { useSingleFlight } from "@/lib/use-single-flight";
import { createProduct, updateProduct } from "../api";
import { productSchema, type ProductValues } from "../schemas";

const fieldNames = ["categoryId", "name", "sku", "description", "price", "stockQuantity"] as const;

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const router = useRouter();
  const create = useAuthedMutation(createProduct, ["admin"]);
  const update = useAuthedMutation(updateProduct, ["admin"]);
  const flight = useSingleFlight();
  const pending = create.isPending || update.isPending;

  const { register, handleSubmit, reset, setError, formState: { errors } } = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      categoryId: product?.categoryId ?? "",
      name: product?.name ?? "",
      sku: product?.sku ?? "",
      description: product?.description ?? "",
      price: product?.price,
      stockQuantity: product?.stockQuantity ?? 0,
      isActive: product?.isActive ?? true,
    },
  });

  const onError = (error: unknown) => applyFieldErrors(error, [...fieldNames], setError);

  const submit = (values: ProductValues) => {
    if (!flight.start()) return;

    if (product) {
      update.mutate(
        { id: product.id, values },
        {
          onSuccess: () => {
            reset(values);
            toast.success("Product saved");
          },
          onError,
          onSettled: flight.done,
        },
      );
    } else {
      create.mutate(values, {
        onSuccess: (created) => {
          toast.success("Product created. Add images next.");
          router.replace(created?.id ? `/admin/products/${created.id}` : "/admin/products");
        },
        onError: (error) => {
          flight.done();
          onError(error);
        },
      });
    }
  };

  // Keep the current category selectable even if it is now inactive.
  const options = categories.filter((item) => item.isActive || item.id === product?.categoryId);

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="space-y-4 rounded-card border border-border bg-surface p-4">
      <TextField label="Name" error={errors.name?.message} {...register("name")} />
      <SelectField label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
        <option value="">Choose...</option>
        {options.map((item) => (
          <option key={item.id} value={item.id}>{item.name}</option>
        ))}
      </SelectField>
      <TextAreaField label="Description" error={errors.description?.message} {...register("description")} />
      <TextField label="Price (₹)" type="number" step="0.01" min={0} error={errors.price?.message} {...register("price", { valueAsNumber: true })} />

      {product ? (
        <>
          <p className="text-sm text-muted">SKU: {product.sku} (cannot be changed)</p>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
            Active (visible in the shop)
          </label>
        </>
      ) : (
        <>
          <TextField label="SKU" error={errors.sku?.message} {...register("sku")} />
          <TextField label="Opening stock" type="number" min={0} error={errors.stockQuantity?.message} {...register("stockQuantity", { valueAsNumber: true })} />
        </>
      )}

      <Button type="submit" disabled={pending || create.isSuccess}>
        {pending ? "Saving..." : product ? "Save changes" : "Create product"}
      </Button>
    </form>
  );
}