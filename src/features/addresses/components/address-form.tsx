"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { applyFieldErrors } from "@/lib/forms";
import { useSaveAddress } from "../hooks";
import { addressSchema, type AddressValues } from "../schemas";
import type { Address } from "../types";

const fields = [
  { name: "fullName", label: "Full name", autoComplete: "name" },
  { name: "phoneNumber", label: "Phone", autoComplete: "tel" },
  { name: "line1", label: "Address line 1", autoComplete: "address-line1" },
  { name: "line2", label: "Address line 2 (optional)", autoComplete: "address-line2" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "postalCode", label: "PIN code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name" },
] as const;

type Props = { address?: Address; onSaved: (id?: string) => void; onCancel: () => void };

export function AddressForm({ address, onSaved, onCancel }: Props) {
  const save = useSaveAddress();
  const submitting = useRef(false); // stops a double-click saving two addresses
  const { register, handleSubmit, setError, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: address?.fullName ?? "",
      phoneNumber: address?.phoneNumber ?? "",
      line1: address?.line1 ?? "",
      line2: address?.line2 ?? "",
      city: address?.city ?? "",
      state: address?.state ?? "",
      postalCode: address?.postalCode ?? "",
      country: address?.country ?? "India",
      isDefault: address?.isDefault ?? false,
    },
  });

  const submit = (values: AddressValues) => {
    if (submitting.current) return;
    submitting.current = true;
    save.mutate(
      { id: address?.id, values },
      {
        onSuccess: (saved) => onSaved(saved?.id ?? address?.id),
        onError: (error) => applyFieldErrors(error, fields.map((field) => field.name), setError),
        onSettled: () => { submitting.current = false; },
      },
    );
  };

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="rounded-card border border-border bg-surface p-4">
      <h2 className="mb-4 font-bold">{address ? "Edit address" : "New address"}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <TextField key={field.name} label={field.label} autoComplete={field.autoComplete} error={errors[field.name]?.message} {...register(field.name)} />
        ))}
      </div>

      {/* The API does not allow removing the default, only moving it */}
      {address?.isDefault ? (
        <p className="mt-4 text-sm text-muted">This is your default address.</p>
      ) : (
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-primary" {...register("isDefault")} />
          Make this my default address
        </label>
      )}

      <div className="mt-4 flex gap-2">
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save address"}</Button>
        <Button variant="secondary" disabled={save.isPending} onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}