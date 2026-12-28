import { Button } from "@/components/ui/button";

export function Loading({ label }: { label: string }) {
  return <div aria-busy="true" aria-label={label} className="h-32 animate-pulse rounded-card bg-border/60" />;
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert">
      <p className="mb-4">{message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  );
}