import "server-only";

const apiUrl = process.env.API_URL;
if (!apiUrl) throw new Error("API_URL is missing. Copy .env.local.example to .env.local.");

export const env = { apiUrl: apiUrl.replace(/\/$/, "") };