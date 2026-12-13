import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getRequestUser, userCanAccessTrack } from "@/shared/auth";
import { isLocale } from "@/shared/i18n";
import { loadTrackCopy, staticTracks } from "@/tracks/registry";
import { TrackScreen } from "@/widgets/track/track-screen";

type Params = { slug: string };

export function generateStaticParams() {
  return staticTracks.map((track) => ({ slug: track.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const raw = cookies().get("tracks_locale")?.value;
  const locale = isLocale(raw) ? raw : "ru";
  const copy = await loadTrackCopy(params.slug, locale);
  if (!copy) return {};
  return {
    title: copy.title,
    robots: { index: false, follow: false },
  };
}

export default async function TrackPage({ params }: { params: Params }) {
  const user = await getRequestUser();
  if (!user) redirect("/login");
  if (!userCanAccessTrack(user, params.slug)) notFound();

  const raw = cookies().get("tracks_locale")?.value;
  const locale = isLocale(raw) ? raw : "ru";
  const copy = await loadTrackCopy(params.slug, locale);
  if (!copy) notFound();

  return <TrackScreen slug={params.slug} copy={copy} />;
}
