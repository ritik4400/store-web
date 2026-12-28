import { Minus, Plus } from "lucide-react";

type Props = {
  value: number;
  max: number;
  label: string;
  disabled?: boolean;
  onChange: (value: number) => void;
};

const buttonClass =
  "grid size-11 cursor-pointer place-items-center disabled:cursor-not-allowed disabled:opacity-40";

export function QuantityStepper({
  value,
  max,
  label,
  disabled,
  onChange,
}: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-lg border border-border bg-surface"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        className={buttonClass}
        disabled={disabled || value <= 1}
        onClick={() => onChange(Math.min(value - 1, max))}
      >
        <Minus className="size-4" />
      </button>
      <output className="w-8 text-center text-sm font-semibold">{value}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        className={buttonClass}
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
