import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./button.module.css";

type Variant = "primary" | "secondary" | "danger";

/** Use this on <Link> when a link should look like a button. */
export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(styles.button, styles[variant], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}