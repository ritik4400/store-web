export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly fieldErrors: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const fallbackMessages: Record<number, string> = {
  401: "Please sign in.",
  403: "You do not have access to this.",
  404: "Not found.",
  429: "Too many attempts. Wait a minute and try again.",
};

/** Turns any failed response (including an empty body) into an ApiError. */
export async function toApiError(response: Response) {
  const body = await response.json().catch(() => null);
  const message =
    response.status >= 500
      ? "Something went wrong on our side. Please try again."
      : (fallbackMessages[response.status] ?? body?.title ?? "Request failed.");

  return new ApiError(response.status, message, body?.errors);
}