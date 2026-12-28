import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="container-page py-8 text-sm text-muted">
        {siteConfig.name} · Cash on delivery
      </div>
    </footer>
  );
}