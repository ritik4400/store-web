import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";
import { safeReturnUrl } from "@/lib/auth/return-url";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { returnUrl , passwordChanged } = await searchParams;

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">Sign in</h1>
      {passwordChanged === "1" && (
        <p role="status" className="mb-4 text-sm font-medium text-success">Password changed. Sign in with the new one.</p>
      )}
      <LoginForm returnUrl={safeReturnUrl(returnUrl)} />
    </>
  );
}