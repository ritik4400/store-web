import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/lib/api/errors";

/** Puts server validation errors under the matching inputs (keys may be PascalCase). */
export function applyFieldErrors<T extends FieldValues>(
  error: unknown,
  fields: Path<T>[],
  setError: UseFormSetError<T>,
) {
  if (!(error instanceof ApiError)) return;

  for (const [key, messages] of Object.entries(error.fieldErrors)) {
    const field = fields.find((name) => name.toLowerCase() === key.toLowerCase());
    if (field) setError(field, { message: messages[0] });
  }
}