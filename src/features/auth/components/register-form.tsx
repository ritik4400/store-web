"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { applyFieldErrors } from "@/lib/forms";
import { useRegister } from "../hooks";
import { registerSchema, type RegisterValues } from "../schemas";

export function RegisterForm({ returnUrl }: { returnUrl: string }) {
  const signUp = useRegister(returnUrl);
  const { register, handleSubmit, setError, formState: { errors } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", phoneNumber: "" },
  });
  const busy = signUp.isPending || signUp.isSuccess;

  const onSubmit = handleSubmit((values) =>
    signUp.mutate(values, {
      onError: (error) =>
        applyFieldErrors(error, ["fullName", "email", "password", "phoneNumber"], setError),
    }),
  );

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      {signUp.error && <p role="alert" className="text-sm text-danger">{signUp.error.message}</p>}
      <TextField label="Full name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
      <TextField label="Phone (optional)" type="tel" autoComplete="tel" error={errors.phoneNumber?.message} {...register("phoneNumber")} />
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating..." : "Create account"}</Button>
      <p className="text-center text-sm text-muted">
        Have an account?{" "}
        <Link href={{ pathname: "/login", query: { returnUrl } }} className="font-medium text-primary underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}