// Product image URLs are free text, so only these sources are optimised by next/image.
export const imageHosts = ["images.unsplash.com", "placehold.co"];

// Uploaded images. NEXT_PUBLIC_ because the browser needs it too; it is not a secret.
const projectRef = process.env.NEXT_PUBLIC_SUPABASE_PROJECT_REF;
export const supabaseHost = projectRef ? `${projectRef}.supabase.co` : undefined;
export const SUPABASE_PUBLIC_PATH = "/storage/v1/object/public/";

export function isAllowedImage(url: string) {
  if (!URL.canParse(url)) return false;
  const { protocol, hostname, pathname } = new URL(url);
  if (protocol !== "https:") return false;
  if (hostname === supabaseHost) return pathname.startsWith(SUPABASE_PUBLIC_PATH);
  return imageHosts.includes(hostname);
}