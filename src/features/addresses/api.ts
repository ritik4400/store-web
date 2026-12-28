import { apiClient } from "@/lib/api/client";
import type { AddressValues } from "./schemas";
import type { Address } from "./types";

const BASE = "/api/backend/addresses";
const toBody = (values: AddressValues) => ({ ...values, line2: values.line2 || null });

export const getAddresses = () => apiClient<Address[]>(BASE);

export const saveAddress = ({ id, values }: { id?: string; values: AddressValues }) =>
  apiClient<Address | undefined>(id ? `${BASE}/${id}` : BASE, {
    method: id ? "PUT" : "POST",
    body: toBody(values),
  });

export const deleteAddress = (id: string) => apiClient(`${BASE}/${id}`, { method: "DELETE" });