"use client";

import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/features/auth/hooks";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { deleteAddress, getAddresses, saveAddress } from "./api";

const addressesKey = ["addresses"];

export function useAddresses() {
  const { data: user } = useCurrentUser();
  return useQuery({ queryKey: addressesKey, queryFn: getAddresses, enabled: Boolean(user) });
}

export const useSaveAddress = () => useAuthedMutation(saveAddress, addressesKey);
export const useDeleteAddress = () => useAuthedMutation(deleteAddress, addressesKey);