import { backendFetch, relay } from "@/lib/api/server";
import { getAuthCookies } from "@/lib/auth/cookies";
import { forbidden, isSameOrigin, unauthorized } from "@/lib/auth/request";

// Letters, numbers, "-" and "_" only: no "..", slashes or encoded characters.
const SAFE_SEGMENT = /^[A-Za-z0-9_-]+$/;
// The API allows 5 MB files; the extra room is for the multipart wrapping.
const MAX_BODY_BYTES = 6 * 1024 * 1024;

const tooLarge = () => Response.json({ status: 413, title: "The file is too large." }, { status: 413 });

async function handler(request: Request, context: RouteContext<"/api/backend/[...path]">) {
  const { path } = await context.params;

  // Auth responses contain tokens, so they must never pass through here.
  // Lower-cased because ASP.NET routing ignores case.
  if (path[0].toLowerCase() === "auth" || !path.every((segment) => SAFE_SEGMENT.test(segment))) {
    return new Response(null, { status: 404 });
  }

  const isRead = request.method === "GET";
  if (!isRead && !isSameOrigin(request)) return forbidden();

  const { accessToken } = await getAuthCookies();
  if (!accessToken) return unauthorized();

  // Raw bytes, so file uploads arrive unchanged (the boundary is in Content-Type).
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return tooLarge();
  const body = isRead ? undefined : await request.arrayBuffer();
  if (body && body.byteLength > MAX_BODY_BYTES) return tooLarge();
  const contentType = request.headers.get("content-type");
  const isUpload = contentType?.startsWith("multipart/form-data");

  const response = await backendFetch(`/api/${path.join("/")}${new URL(request.url).search}`, {
    method: request.method,
    body: body?.byteLength ? body : undefined,
    contentType,
    timeoutMs: isUpload ? 60_000 : undefined,
    accessToken,
    clientIp: request.headers.get("x-forwarded-for"),
  });

  return relay(response);
}

export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE };