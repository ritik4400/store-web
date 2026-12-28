import "server-only";

/** CSRF check for state-changing requests: the Origin must be this site. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  return URL.canParse(origin) && new URL(origin).host === host;
}

export const forbidden = () => Response.json({ status: 403, title: "Invalid origin." }, { status: 403 });

export const unauthorized = () => new Response(null, { status: 401 });