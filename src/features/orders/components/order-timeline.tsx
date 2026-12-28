import { formatDateTime } from "@/lib/format";
import type { Order } from "../types";
import styles from "./timeline.module.css";

export function OrderTimeline({ history }: { history: Order["history"] }) {
  if (history.length === 0) return null;
  const steps = history.toSorted((a, b) => Date.parse(a.changedAt) - Date.parse(b.changedAt));

  return (
    <div className="rounded-card border border-border bg-surface p-4">
      <h2 className="mb-3 font-bold">Status history</h2>
      <ol className={styles.list}>
        {steps.map((step) => (
          <li key={`${step.status}-${step.changedAt}`} className={styles.step}>
            <p className="text-sm font-semibold">{step.status}</p>
            <p className="text-xs text-muted">{formatDateTime(step.changedAt)}</p>
            {step.note && <p className="text-sm">{step.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}