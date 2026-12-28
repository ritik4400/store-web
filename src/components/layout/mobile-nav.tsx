"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { shopNav } from "@/config/site";
import styles from "./mobile-nav.module.css";
import type { NavLink } from "./link-menu";

export function MobileNav({ categories }: { categories: NavLink[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <div className="md:hidden">
      <button type="button" aria-label="Open menu" className="grid size-11 place-items-center" onClick={() => ref.current?.showModal()}>
        <Menu className="size-5" />
      </button>

      {/* A native <dialog> gives focus trapping and Escape to close for free */}
      <dialog ref={ref} aria-label="Menu" className={styles.drawer} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="flex justify-end">
          <button type="button" aria-label="Close menu" className="grid size-11 place-items-center" onClick={close}>
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col">
          {shopNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className="border-b border-border py-3 font-medium">
              {item.label}
            </Link>
          ))}
        </nav>
      </dialog>
    </div>
  );
}