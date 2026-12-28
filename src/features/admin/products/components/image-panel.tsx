"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { isAllowedImage } from "@/config/images";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { ProductImage } from "@/features/catalog/components/product-image";
import type { Product } from "@/features/catalog/types";
import { applyFieldErrors } from "@/lib/forms";
import { useSingleFlight } from "@/lib/use-single-flight";
import { addImage, removeImage } from "../api";
import { imageSchema, type ImageValues } from "../schemas";
import { ImageUploadForm } from "./image-upload-form";

export function ImagePanel({ product }: { product: Product }) {
  const remove = useAuthedMutation(removeImage, ["admin"]);
  const images = product.images.toSorted((a, b) => a.displayOrder - b.displayOrder);
  const nextOrder = (images.at(-1)?.displayOrder ?? -1) + 1;

  return (
    <div className="space-y-3 rounded-card border border-border bg-surface p-4">
      <h2 className="font-bold">Images</h2>
      {images.length > 0 && (
        <ul className="grid grid-cols-3 gap-3">
          {images.map((image) => (
            <li key={image.id}>
              <div className="relative aspect-4/5 overflow-hidden rounded-lg border border-border">
                <ProductImage src={image.url} alt={`Image ${image.displayOrder}`} sizes="8rem" />
              </div>
              <button type="button" aria-label={`Remove image ${image.displayOrder}`} disabled={remove.isPending} onClick={() => window.confirm("Remove this image?") && remove.mutate({ id: product.id, imageId: image.id })} className="mt-1 cursor-pointer text-sm text-danger underline">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <ImageUploadForm productId={product.id} nextOrder={nextOrder} />

      <h3 className="border-t border-border pt-3 text-sm font-bold">Or add by URL</h3>
      {/* The key refreshes the suggested order after an upload or removal */}
      <ImageUrlForm key={nextOrder} productId={product.id} nextOrder={nextOrder} />
    </div>
  );
}

function ImageUrlForm({ productId, nextOrder }: { productId: string; nextOrder: number }) {
  const add = useAuthedMutation(addImage, ["admin"]);
  const flight = useSingleFlight();

  const { register, handleSubmit, reset, setError, control, formState: { errors } } = useForm<ImageValues>({
    resolver: zodResolver(imageSchema),
    defaultValues: { url: "", displayOrder: nextOrder },
  });
  const url = useWatch({ control, name: "url" });

  const submit = (values: ImageValues) => {
    if (!flight.start()) return;
    add.mutate(
      { id: productId, ...values },
      {
        onSuccess: () => reset({ url: "", displayOrder: values.displayOrder + 1 }),
        onError: (error) => applyFieldErrors(error, ["url", "displayOrder"], setError),
        onSettled: flight.done,
      },
    );
  };

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="space-y-3">
      <TextField label="Image URL" type="url" error={errors.url?.message} {...register("url")} />
      {URL.canParse(url) && !isAllowedImage(url) && (
        <p className="text-sm text-danger">This image source is not allowed in src/config/images.ts, so the shop will show a placeholder.</p>
      )}
      <TextField label="Order (lowest shows first)" type="number" min={0} error={errors.displayOrder?.message} {...register("displayOrder", { valueAsNumber: true })} />
      <Button type="submit" variant="secondary" disabled={add.isPending}>Add image</Button>
    </form>
  );
}