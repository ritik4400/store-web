import { backendFetch } from "@/lib/api/server";
import { clearAuthCookies, getAuthCookies } from "@/lib/auth/cookies";
import { forbidden, isSameOrigin } from "@/lib/auth/request";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbidden();

  const { refreshToken } = await getAuthCookies();
  if (refreshToken) {
    await backendFetch("/api/auth/logout", { method: "POST", body: JSON.stringify({ refreshToken }) });
  }

  await clearAuthCookies();
  return new Response(null, { status: 204 });
}