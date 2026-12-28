"use client";

import Link from "next/link";
import { LoadError, Loading } from "@/components/shared/states";
import { useCurrentUser } from "../hooks";

/** Renders its children only for a signed-in user. UX only: the API enforces access. */
export function RequireUser({ returnUrl, children }: { returnUrl: string; children: React.ReactNode }) {
  const { data: user, isError, refetch } = useCurrentUser();

  if (user === null) {
    return (
      <p>
        <Link href={{ pathname: "/login", query: { returnUrl } }} className="font-medium text-primary underline">Sign in</Link> to continue.
      </p>
    );
  }
  if (user) return children;
  if (isError) return <LoadError message="Could not check your sign-in." onRetry={() => refetch()} />;
  return <Loading label="Loading" />;
}