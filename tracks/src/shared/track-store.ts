import { getRedis } from "@/shared/redis";
import type { TrackPack } from "@/shared/track-pack";
import { validateTrackPack } from "@/shared/track-pack";

const DYNAMIC_LIST = "tracks:dynamic";

function trackKey(slug: string) {
  return `track:${slug}`;
}

export async function listDynamicSlugs() {
  const redis = getRedis();
  return (await redis.get<string[]>(DYNAMIC_LIST)) ?? [];
}

export async function getDynamicPack(slug: string) {
  const redis = getRedis();
  return redis.get<TrackPack>(trackKey(slug));
}

export async function saveDynamicPack(pack: TrackPack) {
  const redis = getRedis();
  await redis.set(trackKey(pack.slug), pack);
  const list = (await redis.get<string[]>(DYNAMIC_LIST)) ?? [];
  if (!list.includes(pack.slug)) {
    await redis.set(DYNAMIC_LIST, [...list, pack.slug]);
  }
}

export async function deleteDynamicPack(slug: string) {
  const redis = getRedis();
  await redis.del(trackKey(slug));
  const list = ((await redis.get<string[]>(DYNAMIC_LIST)) ?? []).filter((s) => s !== slug);
  await redis.set(DYNAMIC_LIST, list);
}

export async function importTrackPack(raw: unknown, staticSlugs: string[]) {
  const result = validateTrackPack(raw);
  if (!result.ok) return result;
  if (staticSlugs.includes(result.pack.slug)) {
    return { ok: false as const, error: `Slug занят статическим контуром: ${result.pack.slug}` };
  }
  await saveDynamicPack(result.pack);
  return result;
}
