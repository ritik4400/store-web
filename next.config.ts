import type { NextConfig } from "next";
import { imageHosts, SUPABASE_PUBLIC_PATH, supabaseHost } from "./src/config/images";

const nextConfig: NextConfig = {
  images: {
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