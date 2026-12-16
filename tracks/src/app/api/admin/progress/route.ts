import { NextResponse } from "next/server";
import { getRequestUser, listUsers, userCanAccessTrack } from "@/shared/auth";
import { loadProgress } from "@/shared/progress";
import { listAllTrackMeta, topicCountForSlug } from "@/tracks/registry";

export async function GET() {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  const [users, tracks] = await Promise.all([listUsers(), listAllTrackMeta()]);
  const totals: Record<string, number> = {};
  for (const track of tracks) {
    totals[track.slug] = await topicCountForSlug(track.slug);
  }
  const rows = [];
  for (const user of users) {
    const progress: Record<string, { done: number; total: number }> = {};
    for (const track of tracks) {
      if (!userCanAccessTrack(user, track.slug)) continue;
      const store = await loadProgress(user.id, track.slug);
      progress[track.slug] = {
        done: store.checked.length,
        total: totals[track.slug] ?? 0,
      };
    }
    rows.push({ user, progress });
  }
  return NextResponse.json({
    tracks: tracks.map((t) => ({ slug: t.slug, nav: t.nav, kind: t.kind, total: totals[t.slug] ?? 0 })),
    rows,
  });
}
