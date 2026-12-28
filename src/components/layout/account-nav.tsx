"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { label: "Profile", href: "/account/profile" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Password", href: "/account/password" },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="container-page flex gap-6 overflow-x-auto border-b border-border pt-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className={cn(
            "border-b-2 pb-2 text-sm font-medium",
            pathname === link.href ? "border-primary text-primary" : "border-transparent text-muted",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}