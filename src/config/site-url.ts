/** Public address of the site, for canonical links and the sitemap. Server only. */
export const siteUrl = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");