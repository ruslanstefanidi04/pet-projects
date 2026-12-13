import { getRedis } from "@/shared/redis";

export type ProgressStore = { checked: string[]; forced: string[] };

function progressKey(userId: string, slug: string) {
  return `progress:${userId}:${slug}`;
}

export async function loadProgress(userId: string, slug: string): Promise<ProgressStore> {
  const redis = getRedis();
  const raw = await redis.get<ProgressStore>(progressKey(userId, slug));
  if (!raw) return { checked: [], forced: [] };
  return {
    checked: Array.isArray(raw.checked) ? raw.checked.filter((id) => typeof id === "string") : [],
    forced: Array.isArray(raw.forced) ? raw.forced.filter((id) => typeof id === "string") : [],
  };
}

export async function saveProgress(userId: string, slug: string, store: ProgressStore) {
  const redis = getRedis();
  const payload: ProgressStore = {
    checked: store.checked.filter((id) => typeof id === "string"),
    forced: store.forced.filter((id) => typeof id === "string"),
  };
  await redis.set(progressKey(userId, slug), payload);
  return payload;
}
