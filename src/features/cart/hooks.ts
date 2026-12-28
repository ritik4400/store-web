"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCurrentUser } from "@/features/auth/hooks";
import { ApiError } from "@/lib/api/errors";
import { addItem, clearCart, getCart, removeItem, setQuantity } from "./api";
import { useHydrated } from "@/lib/use-hydrated";
import { useSingleFlight } from "@/lib/use-single-flight";

const cartKey = ["cart"];

export function useCart() {
  const { data: user } = useCurrentUser();
  return useQuery({ queryKey: cartKey, queryFn: getCart, enabled: Boolean(user) });
}

function useCartMutation<T>(mutationFn: (input: T) => Promise<unknown>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onError: (error) => {
      // The session ended, so show the app as signed out.
      if (error instanceof ApiError && error.status === 401) queryClient.setQueryData(["auth", "me"], null);
      toast.error(error.message);
    },
    // Refetch after success and failure (e.g. 409). Returning it keeps buttons disabled until then.
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKey }),
  });
}

export const useSetQuantity = () => useCartMutation(setQuantity);
export const useRemoveItem = () => useCartMutation(removeItem);
export const useClearCart = () => useCartMutation(clearCart);

/** Guests are sent to login, because there is no guest cart. */
export function useAddToCart(productId: string, slug: string) {
  const router = useRouter();
  const { data: user, isPending: checkingUser } = useCurrentUser();
  const { data: cart } = useCart();
  const mutation = useCartMutation(addItem);
  const flight = useSingleFlight();
  // Grids that stream in late hydrate after the user and cart have already loaded.
  // Without this, React keeps the server's "disabled" button.
  const hydrated = useHydrated();

  function add(quantity: number) {
    if (!user) {
      router.push(`/login?returnUrl=${encodeURIComponent(`/products/${slug}`)}`);
      return;
    }
    // Adding is not idempotent, so a double-click must not send it twice.
    if (!flight.start()) return;
    mutation.mutate(
      { productId, quantity },
      {
        onSuccess: () =>
          toast.success("Added to cart", { action: { label: "View cart", onClick: () => router.push("/cart") } }),
        onSettled: flight.done,
      },
    );
  }

  return {
    add,
    busy: !hydrated || checkingUser || mutation.isPending,
    inCart: (hydrated && cart?.items.find((item) => item.productId === productId)?.quantity) || 0,
  };
}