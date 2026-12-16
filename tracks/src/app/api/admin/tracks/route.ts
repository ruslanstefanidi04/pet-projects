import { NextResponse } from "next/server";
import { getRequestUser } from "@/shared/auth";
import { countTopics, trackPackTemplate, type TrackPackDownload } from "@/shared/track-pack";
import { deleteDynamicPack, importTrackPack, listDynamicSlugs, getDynamicPack } from "@/shared/track-store";
import { listAllTrackMeta, staticSlugs } from "@/tracks/registry";

export async function GET(req: Request) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  const url = new URL(req.url);
  if (url.searchParams.get("template") === "1") {
    const template: TrackPackDownload = trackPackTemplate();
    return NextResponse.json(template);
  }
  const tracks = await listAllTrackMeta();
  const dynamic = await listDynamicSlugs();
  const details = [];
  for (const slug of dynamic) {
    const pack = await getDynamicPack(slug);
    if (!pack) continue;
    details.push({
      slug: pack.slug,
      nav: pack.nav,
      stages: pack.stages.length,
      topics: countTopics(pack),
    });
  }
  return NextResponse.json({ tracks, dynamic: details });
}

export async function POST(req: Request) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  try {
    const raw = await req.json();
    const result = await importTrackPack(raw, staticSlugs());
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({
      pack: {
        slug: result.pack.slug,
        nav: result.pack.nav,
        stages: result.pack.stages.length,
        topics: countTopics(result.pack),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug")?.trim() ?? "";
  if (!slug) return NextResponse.json({ error: "slug" }, { status: 400 });
  if (staticSlugs().includes(slug)) {
    return NextResponse.json({ error: "Статический нельзя" }, { status: 400 });
  }
  await deleteDynamicPack(slug);
  return NextResponse.json({ ok: true });
}
