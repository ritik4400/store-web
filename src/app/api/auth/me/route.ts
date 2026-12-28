import { backendFetch, relay } from "@/lib/api/server";
import { getAuthCookies } from "@/lib/auth/cookies";
import { unauthorized } from "@/lib/auth/request";

export async function GET() {
  const { accessToken } = await getAuthCookies();
  if (!accessToken) return unauthorized();

  return relay(await backendFetch("/api/auth/me", { accessToken }));
}