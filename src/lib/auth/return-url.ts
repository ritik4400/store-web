const BASE = "http://internal.invalid";

/** Only allows paths on this site, to prevent open redirects. */
export function safeReturnUrl(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";

  const url = new URL(value, BASE);
  const path = `${url.pathname}${url.search}${url.hash}`;
  return url.origin === BASE && !path.startsWith("//") ? path : "/";
}