"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { safeReturnUrl } from "@/lib/auth/return-url";
import { getCurrentUser, login, logout, register } from "./api";

export const useCurrentUser = () =>
  useQuery({ queryKey: ["auth", "me"], queryFn: getCurrentUser, staleTime: 5 * 60 * 1000 });

// A full page load after auth changes guarantees no other user's data stays cached.
const goTo = (url: string) => window.location.assign(url);

export const useLogin = (returnUrl: string) =>
  useMutation({ mutationFn: login, onSuccess: () => goTo(safeReturnUrl(returnUrl)) });

export const useRegister = (returnUrl: string) =>
  useMutation({ mutationFn: register, onSuccess: () => goTo(safeReturnUrl(returnUrl)) });

export const useLogout = () =>
  useMutation({
    mutationFn: logout,
    onSuccess: () => goTo("/"),
    onError: (error) => toast.error(error.message),
  });