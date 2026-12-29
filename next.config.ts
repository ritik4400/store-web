import type { NextConfig } from "next";
import { imageHosts, SUPABASE_PUBLIC_PATH, supabaseHost } from "./src/config/images";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowLocalIP: process.env.IMAGE_ALLOW_LOCAL_IP === "true",
    remotePatterns: [
      ...imageHosts.map((hostname) => ({ protocol: "https" as const, hostname })),
      ...(supabaseHost
        ? [{ protocol: "https" as const, hostname: supabaseHost, pathname: `${SUPABASE_PUBLIC_PATH}**` }]
        : []),
    ],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;