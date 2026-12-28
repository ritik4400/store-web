import "server-only";
import { backendFetch, relay } from "@/lib/api/server";
import { setAuthCookies, type AuthTokens } from "./cookies";
import { forbidden, isSameOrigin } from "./request";

/** Shared by login and register: call .NET, keep the tokens in cookies. */
export async function startSession(request: Request, path: "/api/auth/login" | "/api/auth/register") {
  if (!isSameOrigin(request)) return forbidden();

  const response = await backendFetch(path, {
    method: "POST",
    body: await request.text(),
    clientIp: request.headers.get("x-forwarded-for"),
  });
  if (!response.ok) return relay(response);

  await setAuthCookies((await response.json()) as AuthTokens);
  return new Response(null, { status: 204 });
}