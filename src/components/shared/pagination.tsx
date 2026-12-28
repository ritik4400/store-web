import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

type Props = { page: number; totalPages: number; hrefFor: (page: number) => string };

export function Pagination({ page, totalPages, hrefFor }: Props) {
  // Also shown when the URL points past the last page, so there is a way back.
  if (totalPages <= 1 && page <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center gap-4">
      {page > 1 && <Link href={hrefFor(page - 1)} className={buttonClass("secondary")}>Previous</Link>}
      <span className="text-sm">Page {page} of {Math.max(totalPages, 1)}</span>
      {page < totalPages && <Link href={hrefFor(page + 1)} className={buttonClass("secondary")}>Next</Link>}
    </nav>
  );
}