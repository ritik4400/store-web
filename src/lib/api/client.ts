import { ApiError, toApiError } from "./errors";

type RequestOptions = { method?: string; body?: unknown };

// REPLACE only the send function
async function send(url: string, { method = "GET", body }: RequestOptions) {
  // For FormData the browser sets Content-Type itself, including the boundary.
  const isJson = body !== undefined && !(body instanceof FormData);

  try {
    return await fetch(url, {
      method,
      headers: isJson ? { "Content-Type": "application/json" } : undefined,
      body: isJson ? JSON.stringify(body) : (body as FormData | undefined),
    });
  } catch {
    throw new ApiError(0, "Network error. Check your connection and try again.");
  }
}

async function read<T>(response: Response) {
  if (!response.ok) throw await toApiError(response);
  return (response.status === 204 ? undefined : await response.json()) as T;
}

/**
 * Refresh tokens are single use, so only one tab may refresh at a time.
 * Web Locks needs HTTPS or localhost.
 */
export function withAuthLock<T>(task: () => Promise<T>) {
  return navigator.locks.request("auth-refresh", task);
}

export async function apiClient<T>(url: string, options: RequestOptions = {}) {
  const response = await send(url, options);
  if (response.status !== 401) return read<T>(response);

  return withAuthLock(async () => {
    // Another tab may have refreshed while we waited for the lock.
    let retry = await send(url, options);

    if (retry.status === 401) {
      const refresh = await send("/api/auth/refresh", { method: "POST" });
      if (refresh.ok) retry = await send(url, options);
      else if (refresh.status !== 401) throw await toApiError(refresh);
    }

    return read<T>(retry);
  });
}