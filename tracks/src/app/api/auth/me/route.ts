import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ensureAdminSeed, getRequestUser } from "@/shared/auth";
import { isLocale } from "@/shared/i18n";
import { redisConfigured } from "@/shared/redis";
import { listTrackSummariesForUser } from "@/tracks/access";

export async function GET() {
  try {
    if (!redisConfigured()) {
      return NextResponse.json({ error: "Redis не настроен" }, { status: 503 });
    }
    await ensureAdminSeed();
    const user = await getRequestUser();
    if (!user) return NextResponse.json({ user: null }, { status: 401 });
    const raw = cookies().get("tracks_locale")?.value;
    const locale = isLocale(raw) ? raw : "ru";
    const tracks = await listTrackSummariesForUser(user, locale);
    return NextResponse.json({ user, tracks });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
