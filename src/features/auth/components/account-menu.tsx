"use client";

import { CircleUser } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { buttonClass } from "@/components/ui/button";
import { useCurrentUser, useLogout } from "../hooks";
import styles from "./account-menu.module.css";

export function AccountMenu() {
  const { data: user, isPending } = useCurrentUser();
  const logout = useLogout();
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  if (isPending)
    return (
      <div
        aria-hidden
        className="size-11 animate-pulse rounded-full bg-border"
      />
    );
  if (!user)
    return (
      <Link href="/login" className={buttonClass("secondary")}>
        Sign in
      </Link>
    );

  return (
    <>
      <button
        type="button"
        popoverTarget="account-menu"
        aria-label="Account menu"
        className="grid size-11 cursor-pointer place-items-center"
      >
        <CircleUser className="size-5" />
      </button>
      <div ref={menu} id="account-menu" popover="auto" className={styles.menu}>
        <p className="truncate px-3 py-2 text-sm text-muted">{user.email}</p>
        <Link href="/account/profile" onClick={close} className={styles.item}>
          Profile
        </Link>
        <Link href="/orders" onClick={close} className={styles.item}>
          My orders
        </Link>
        <Link href="/account/addresses" onClick={close} className={styles.item}>Addresses</Link>

        {user.role === "Admin" && (
          <Link href="/admin" onClick={close} className={styles.item}>
            Admin
          </Link>
        )}
        <button
          type="button"
          className={styles.item}
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
        >
          Sign out
        </button>
      </div>
    </>
  );
}
