import type { PublicUser } from "@/shared/auth-types";
import type { Locale } from "@/shared/i18n";
import { userCanAccessTrack } from "@/shared/auth";
import { listAllTrackMeta, loadTrackCopy, type TrackMeta } from "@/tracks/registry";

export type TrackSummary = TrackMeta & {
  title: string;
  lead: string;
};

export async function listTrackSummariesForUser(user: PublicUser, locale: Locale = "ru") {
  const all = await listAllTrackMeta();
  const allowed = all.filter((track) => userCanAccessTrack(user, track.slug));
  const out: TrackSummary[] = [];
  for (const track of allowed) {
    const copy = await loadTrackCopy(track.slug, locale);
    if (!copy) continue;
    out.push({
      ...track,
      title: copy.title,
      lead: copy.lead,
    });
  }
  return out;
}

export function filterMetaForUser(user: PublicUser, all: TrackMeta[]) {
  return all.filter((track) => userCanAccessTrack(user, track.slug));
}
