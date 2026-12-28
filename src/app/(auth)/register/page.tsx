import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/components/register-form";
import { safeReturnUrl } from "@/lib/auth/return-url";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const { returnUrl } = await searchParams;

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">Create account</h1>
      <RegisterForm returnUrl={safeReturnUrl(returnUrl)} />
    </>
  );
}