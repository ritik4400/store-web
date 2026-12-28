import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false } };


export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="mb-6 font-heading text-2xl font-bold">{siteConfig.name}</Link>
      <div className="w-full max-w-sm rounded-card border border-border bg-surface p-6 shadow-soft">
        {children}
      </div>
    </main>
  );
}