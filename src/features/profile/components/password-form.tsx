"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { logout } from "@/features/auth/api";
import { useAuthedMutation } from "@/features/auth/use-authed-mutation";
import { applyFieldErrors } from "@/lib/forms";
import { changePassword } from "../api";
import { passwordSchema, type PasswordValues } from "../schemas";

export function PasswordForm() {
  const change = useAuthedMutation(changePassword, ["profile"]);
  const submitting = useRef(false); // the endpoint is rate limited
  const { register, handleSubmit, setError, formState: { errors } } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  // The API ends all refresh sessions, so sign out here and log in again.
  async function signOut() {
    try {
      await logout();
      // A full page load on purpose: it drops all cached user data.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login?passwordChanged=1&returnUrl=/account/profile");
    } catch {
      toast.error("Password changed, but sign out failed. Sign out from the account menu.");
    }
  }

  const submit = (values: PasswordValues) => {
    if (submitting.current) return;
    submitting.current = true;
    change.mutate(values, {
      onSuccess: signOut,
      onError: (error) => {
        submitting.current = false;
        applyFieldErrors(error, ["currentPassword", "newPassword"], setError);
      },
    });
  };

  return (
    <form method="post" onSubmit={(event) => handleSubmit(submit)(event)} noValidate className="space-y-4">
      <TextField label="Current password" type="password" autoComplete="current-password" error={errors.currentPassword?.message} {...register("currentPassword")} />
      <TextField label="New password" type="password" autoComplete="new-password" error={errors.newPassword?.message} {...register("newPassword")} />
      <TextField label="Confirm new password" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      <p className="text-sm text-muted">You will need to sign in again afterwards.</p>
      <Button type="submit" disabled={change.isPending || change.isSuccess}>
        {change.isPending || change.isSuccess ? "Changing..." : "Change password"}
      </Button>
    </form>
  );
}