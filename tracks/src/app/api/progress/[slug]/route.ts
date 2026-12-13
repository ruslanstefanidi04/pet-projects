import { NextResponse } from "next/server";
import { getRequestUser, userCanAccessTrack } from "@/shared/auth";
import { loadProgress, saveProgress, type ProgressStore } from "@/shared/progress";
import { loadTrackCopy } from "@/tracks/registry";

type Ctx = { params: { slug: string } };

export async function GET(_req: Request, { params }: Ctx) {
  const user = await getRequestUser();
  if (!user) return NextResponse.json({ error: "Нужен вход" }, { status: 401 });
  if (!userCanAccessTrack(user, params.slug)) {
    return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
  }
  const copy = await loadTrackCopy(params.slug, "ru");
  if (!copy) return NextResponse.json({ error: "Нет контура" }, { status: 404 });
  const store = await loadProgress(user.id, params.slug);
  return NextResponse.json(store);
}

export async function PUT(req: Request, { params }: Ctx) {
  const user = await getRequestUser();
  if (!user) return NextResponse.json({ error: "Нужен вход" }, { status: 401 });
  if (!userCanAccessTrack(user, params.slug)) {
    return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
  }
  const copy = await loadTrackCopy(params.slug, "ru");
  if (!copy) return NextResponse.json({ error: "Нет контура" }, { status: 404 });
  const body = (await req.json()) as Partial<ProgressStore>;
  const store = await saveProgress(user.id, params.slug, {
    checked: Array.isArray(body.checked) ? body.checked : [],
    forced: Array.isArray(body.forced) ? body.forced : [],
  });
  return NextResponse.json(store);
}
