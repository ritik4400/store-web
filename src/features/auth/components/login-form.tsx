"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { applyFieldErrors } from "@/lib/forms";
import { useLogin } from "../hooks";
import { loginSchema, type LoginValues } from "../schemas";

export function LoginForm({ returnUrl }: { returnUrl: string }) {
  const login = useLogin(returnUrl);
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const busy = login.isPending || login.isSuccess;

  const onSubmit = handleSubmit((values) =>
    login.mutate(values, {
      onError: (error) => applyFieldErrors(error, ["email", "password"], setError),
    }),
  );

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      {login.error && <p role="alert" className="text-sm text-danger">{login.error.message}</p>}
      <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</Button>
      <p className="text-center text-sm text-muted">
        New here?{" "}
        <Link href={{ pathname: "/register", query: { returnUrl } }} className="font-medium text-primary underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}