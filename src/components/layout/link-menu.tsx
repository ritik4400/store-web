"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import styles from "./link-menu.module.css";

export type NavLink = { label: string; href: string };

export function LinkMenu({ label, links }: { label: string; links: NavLink[] }) {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <button type="button" popoverTarget="link-menu" className="flex cursor-pointer items-center gap-1 text-muted hover:text-text">
        {label} <ChevronDown aria-hidden className="size-4" />
      </button>
      <div ref={menu} id="link-menu" popover="auto" className={styles.menu}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => menu.current?.hidePopover()} className="block rounded-lg px-3 py-2 hover:bg-background">
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}