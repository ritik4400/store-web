import "server-only";
import { env } from "@/lib/env";

type BackendOptions = {
  method?: string;
  body?: string | ArrayBuffer;
  /** Defaults to JSON. */
  contentType?: string | null;
  timeoutMs?: number;
  accessToken?: string;
  clientIp?: string | null;
  /** Seconds to cache a public GET. Leave empty for user data. */
  revalidate?: number;
};

/** The only place that talks to the .NET API. */
export async function backendFetch(path: string, options: BackendOptions = {}) {
  const headers = new Headers();
  if (options.body) headers.set("Content-Type", options.contentType ?? "application/json");
  if (options.accessToken) headers.set("Authorization", `Bearer ${options.accessToken}`);
  const clientIp = options.clientIp?.split(",").at(-1)?.trim();
const proxySecret = process.env.PROXY_SECRET;

if (clientIp && proxySecret) {
  headers.set("X-Client-IP", clientIp);
  headers.set("X-Proxy-Secret", proxySecret);
}

  try {
    return await fetch(`${env.apiUrl}${path}`, {
      method: options.method ?? "GET",
      body: options.body,
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return Response.json({ status: 503, title: "The API is unreachable." }, { status: 503 });
  }
}

/** Copies a backend response to the browser without leaking backend headers. */
export async function relay(response: Response) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  const contentType = response.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  const body = response.status === 204 ? null : await response.text();
  return new Response(body, { status: response.status, headers });
}