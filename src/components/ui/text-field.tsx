import { useId, type ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & { label: string; error?: string };

export function TextField({ label, error, ...props }: TextFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-11 w-full rounded-lg border border-border bg-surface px-3 aria-invalid:border-danger"
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}