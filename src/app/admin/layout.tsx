import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/layout/admin-nav";
import { siteConfig } from "@/config/site";
import { AdminGuard } from "@/features/auth/components/admin-guard";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// The role guard is added in Phase 2.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="border-b border-border bg-surface p-4 md:w-60 md:border-r md:border-b-0">
        <Link href="/" className="mb-4 block font-heading text-lg font-bold">
          {siteConfig.name} admin
        </Link>
        <AdminNav />
      </aside>
      <main id="main" className="min-w-0 flex-1 p-4 md:p-8"><AdminGuard>{children}</AdminGuard></main>
    </div>
  );
}