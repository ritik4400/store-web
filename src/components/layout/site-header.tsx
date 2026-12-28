import Link from "next/link";
import { shopNav, siteConfig } from "@/config/site";
import { LinkMenu, type NavLink } from "./link-menu";
import { MobileNav } from "./mobile-nav";

type Props = { account: React.ReactNode; cart: React.ReactNode; categories: NavLink[] };

export function SiteHeader({ account, cart, categories }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-2">
        <MobileNav categories={categories} />
        <Link href="/" className="font-heading text-xl font-bold">
          {siteConfig.name}
        </Link>

        <nav className="ml-8 hidden gap-6 text-sm font-medium md:flex">
          {shopNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted transition-colors hover:text-text">
              {item.label}
            </Link>
          ))}
          {categories.length > 0 && <LinkMenu label="Categories" links={categories} />}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {cart}
          {account}
        </div>
      </div>
    </header>
  );
}