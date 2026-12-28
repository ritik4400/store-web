import { startSession } from "@/lib/auth/start-session";

export function POST(request: Request) {
  return startSession(request, "/api/auth/register");
}