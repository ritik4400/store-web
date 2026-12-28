import type { Metadata } from "next";
import { RequireUser } from "@/features/auth/components/require-user";
import { PasswordForm } from "@/features/profile/components/password-form";

export const metadata: Metadata = { title: "Change password", robots: { index: false } };

export default function PasswordPage() {
  return (
    <div className="container-page py-8">
      <div className="max-w-md">
        <h1 className="mb-4 text-2xl font-bold">Change password</h1>
        <RequireUser returnUrl="/account/password">
          <PasswordForm />
        </RequireUser>
      </div>
    </div>
  );
}