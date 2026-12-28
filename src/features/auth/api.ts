import { apiClient, withAuthLock } from "@/lib/api/client";
import { ApiError, toApiError } from "@/lib/api/errors";
import type { LoginValues, RegisterValues } from "./schemas";
import type { CurrentUser } from "./types";

// Plain fetch for login/register: a 401 here means wrong password, not an expired session.
async function post(url: string, body?: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => {
    throw new ApiError(0, "Network error. Check your connection and try again.");
  });

  if (response.ok) return;

  const error = await toApiError(response.clone());
  if (response.status !== 401) throw error;

  const problem = await response.json().catch(() => null);
  throw new ApiError(401, problem?.title ?? "Invalid email or password.");
}

export const login = (values: LoginValues) => post("/api/auth/login", values);

export const register = ({ phoneNumber, ...values }: RegisterValues) =>
  post("/api/auth/register", { ...values, phoneNumber: phoneNumber || null });

export const logout = () => withAuthLock(() => post("/api/auth/logout"));

/** Returns null for guests instead of throwing. */
export async function getCurrentUser() {
  try {
    return await apiClient<CurrentUser>("/api/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}