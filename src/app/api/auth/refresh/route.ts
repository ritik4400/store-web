import { backendFetch, relay } from "@/lib/api/server";
import { clearAuthCookies, getAuthCookies, setAuthCookies, type AuthTokens } from "@/lib/auth/cookies";
import { forbidden, isSameOrigin, unauthorized } from "@/lib/auth/request";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbidden();

  const { refreshToken } = await getAuthCookies();
  if (!refreshToken) return unauthorized();

  const response = await backendFetch("/api/auth/refresh", {
    method: "POST",
    body: JSON.stringify({ refreshToken }),
    clientIp: request.headers.get("x-forwarded-for"),
  });

  if (response.ok) {
    await setAuthCookies((await response.json()) as AuthTokens);
    return new Response(null, { status: 204 });
  }

  // The token was rejected, so the session is over.
  if ([400, 401, 403].includes(response.status)) {
    await clearAuthCookies();
    return unauthorized();
  }

  // 429, 500 or API down: keep the cookies so the user can retry.
  return relay(response);
}