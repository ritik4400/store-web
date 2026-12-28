import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCart } from "@/features/cart/components/add-to-cart";
import { siteUrl } from "@/config/site-url";
import { getCategoriesSafe, getProductBySlug } from "@/features/catalog/api";
import { Gallery } from "@/features/catalog/components/gallery";
import { firstImage } from "@/features/catalog/components/product-grid";
import { RelatedProducts } from "@/features/catalog/components/related-products";
import { StockBadge } from "@/features/catalog/components/stock-badge";
import { productsHref } from "@/features/catalog/query";
import { formatPrice } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return { title: "Product not found" };

  const description = product.description?.slice(0, 160);
  const image = firstImage(product);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description, images: image ? [image] : [] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const categories = await getCategoriesSafe();
  const category = categories.find((item) => item.id === product.categoryId);
  const parent = categories.find((item) => item.id === category?.parentCategoryId);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    ...(parent ? [{ label: parent.name, href: productsHref({ categoryId: parent.id }) }] : []),
    { label: product.categoryName, href: productsHref({ categoryId: product.categoryId }) },
  ];

  // Structured data lets search engines show price and stock.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description ?? undefined,
    image: product.images.map((image) => image.url),
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: `https://schema.org/${product.stockQuantity > 0 ? "InStock" : "OutOfStock"}`,
      url: `${siteUrl}/products/${product.slug}`,
    },
  };

  return (
    <div className="container-page py-6">
      {/* "<" is escaped so product text cannot close the script tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 text-sm text-muted">
          {crumbs.map((crumb) => (
            <li key={crumb.href} className="after:ml-2 after:content-['/']">
              <Link href={crumb.href} className="hover:text-text">{crumb.label}</Link>
            </li>
          ))}
          <li aria-current="page" className="text-text">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <Gallery key={product.id} name={product.name} images={product.images} />
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
          <StockBadge quantity={product.stockQuantity} />
          {product.description && <p className="whitespace-pre-line text-muted">{product.description}</p>}
          <p className="text-xs text-muted">SKU: {product.sku}</p>
          <AddToCart key={product.id} productId={product.id} slug={product.slug} stock={product.stockQuantity} />
        </div>
      </div>

      {/* Slower and optional, so it streams in after the product */}
      <Suspense>
        <RelatedProducts categoryId={product.categoryId} excludeId={product.id} />
      </Suspense>
    </div>
  );
}