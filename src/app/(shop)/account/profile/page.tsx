import type { Metadata } from "next";
import { RequireUser } from "@/features/auth/components/require-user";
import { ProfileForm } from "@/features/profile/components/profile-form";

export const metadata: Metadata = { title: "Profile", robots: { index: false } };

export default function ProfilePage() {
  return (
    <div className="container-page py-8">
      <div className="max-w-md">
        <h1 className="mb-4 text-2xl font-bold">Profile</h1>
        <RequireUser returnUrl="/account/profile">
          <ProfileForm />
        </RequireUser>
      </div>
    </div>
  );
}