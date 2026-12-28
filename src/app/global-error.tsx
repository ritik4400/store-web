"use client";

import "./globals.css";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-items-center text-center">
        <title>Something went wrong</title>
        <div>
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <button type="button" className="mt-4 underline" onClick={() => retry()}>Try again</button>
        </div>
      </body>
    </html>
  );
}