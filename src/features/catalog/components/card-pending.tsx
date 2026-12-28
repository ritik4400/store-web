"use client";

import { useLinkStatus } from "next/link";
import styles from "./product-card.module.css";

/** Feedback on the clicked card while the product page loads. Must be inside a <Link>. */
export function CardPending() {
  const { pending } = useLinkStatus();
  return pending ? <span role="status" aria-label="Loading product" className={styles.pending} /> : null;
}