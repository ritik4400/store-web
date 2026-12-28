import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AccountMenu } from "@/features/auth/components/account-menu";
import { CartBadge } from "@/features/cart/components/cart-badge";
import { getCategoriesSafe } from "@/features/catalog/api";
import { productsHref } from "@/features/catalog/query";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const categories = (await getCategoriesSafe())
    .filter((category) => !category.parentCategoryId)
    .map((category) => ({ label: category.name, href: productsHref({ categoryId: category.id }) }));

  return (
    <>
      <SiteHeader account={<AccountMenu />} cart={<CartBadge />} categories={categories} />
      <main  id="main" className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}