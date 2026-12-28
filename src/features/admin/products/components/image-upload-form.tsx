"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { ApiError } from "@/lib/api/errors";
import { resizeImage } from "@/lib/resize-image";
import { useSingleFlight } from "@/lib/use-single-flight";
import { uploadImage } from "../api";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SOURCE_BYTES = 25 * 1024 * 1024; // before resizing
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // the API limit

export function ImageUploadForm({ productId, nextOrder }: { productId: string; nextOrder: number }) {
  const upload = useAuthedMutation(uploadImage, ["admin"]);
  const flight = useSingleFlight();
  const input = useRef<HTMLInputElement>(null);
  // Empty until the admin types, so it follows the next free number.
  const [order, setOrder] = useState<string>();
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function submit(event: React.SyntheticEvent) {
    event.preventDefault();
    const file = input.current?.files?.[0];
    const displayOrder = Number(order ?? nextOrder);

    if (!file) return setError("Choose an image.");
    if (!TYPES.includes(file.type)) return setError("Use a JPG, PNG or WebP image.");
    if (file.size > MAX_SOURCE_BYTES) return setError("Choose a file under 25 MB.");
    if (!Number.isInteger(displayOrder) || displayOrder < 0) return setError("Order must be 0 or more.");
    if (!flight.start()) return;
    setError(undefined);
    setBusy(true);

    const done = () => {
      flight.done();
      setBusy(false);
    };

    let resized: File;
    try {
      resized = await resizeImage(file);
    } catch {
      done();
      return setError("This file could not be read as an image.");
    }
    if (resized.size > MAX_UPLOAD_BYTES) {
      done();
      return setError("The image is still over 5 MB after resizing.");
    }

    upload.mutate(
      { id: productId, file: resized, displayOrder },
      {
        onSuccess: () => {
          if (input.current) input.current.value = "";
          setOrder(undefined);
          toast.success("Image uploaded");
        },
        onError: (failure) => {
          if (failure instanceof ApiError) setError(Object.values(failure.fieldErrors)[0]?.[0]);
        },
        onSettled: done,
      },
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div>
        <label htmlFor="image-file" className="mb-1 block text-sm font-medium">Upload a file (JPG, PNG, WebP)</label>
        <input
          ref={input}
          id="image-file"
          type="file"
          accept={TYPES.join(",")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "image-file-error" : undefined}
          onChange={() => setError(undefined)}
          className="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-border file:bg-surface file:px-3 file:py-2 file:font-medium"
        />
        {error && <p id="image-file-error" role="alert" className="mt-1 text-sm text-danger">{error}</p>}
      </div>
      <TextField label="Order for the upload (lowest shows first)" type="number" min={0} value={order ?? String(nextOrder)} onChange={(event) => setOrder(event.target.value)} />
      <Button type="submit" disabled={busy}>{busy ? "Uploading..." : "Upload image"}</Button>
    </form>
  );
}