"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "../hooks";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { data: user, isPending, isError, refetch } = useCurrentUser();

  useEffect(() => {
    if (user === null) router.replace("/login?returnUrl=/admin");
  }, [user, router]);

  if (isError && !user) {
    return (
      <div>
        <p className="mb-4">Could not check your access.</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    );
  }
  if (isPending || !user) return <p className="text-muted">Checking access...</p>;
  if (user.role !== "Admin") return <p>You do not have access to the admin area.</p>;

  return children;
}