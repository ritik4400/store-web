import { useId, type ComponentProps } from "react";

type FieldProps = { label: string; error?: string };

const controlClass = "w-full rounded-lg border border-border bg-surface px-3 aria-invalid:border-danger";

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? <p id={id} role="alert" className="mt-1 text-sm text-danger">{error}</p> : null;
}

export function SelectField({ label, error, ...props }: ComponentProps<"select"> & FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <select aria-describedby={error ? `${id}-error` : undefined} id={id} aria-invalid={Boolean(error)} className={`${controlClass} h-11`} {...props} />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

export function TextAreaField({ label, error, ...props }: ComponentProps<"textarea"> & FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <textarea aria-describedby={error ? `${id}-error` : undefined} id={id} rows={5} aria-invalid={Boolean(error)} className={`${controlClass} py-2`} {...props} />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}