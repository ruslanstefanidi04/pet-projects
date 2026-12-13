import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { clearSessionCookie, logoutSession, SESSION_COOKIE } from "@/shared/auth";
import { redisConfigured } from "@/shared/redis";

export async function POST() {
  try {
    if (redisConfigured()) {
      const token = cookies().get(SESSION_COOKIE)?.value;
      if (token) await logoutSession(token);
    }
    clearSessionCookie();
    return NextResponse.json({ ok: true });
  } catch {
    clearSessionCookie();
    return NextResponse.json({ ok: true });
  }
}
