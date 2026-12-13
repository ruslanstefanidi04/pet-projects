import { Redis } from "@upstash/redis";
import type { PublicUser, SessionRecord, UserRecord, UserRole } from "@/shared/auth-types";

export const SESSION_COOKIE = "tracks_session";

function redis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function readSessionUser(token: string | undefined): Promise<PublicUser | null> {
  if (!token) return null;
  const client = redis();
  if (!client) return null;
  const session = await client.get<SessionRecord>(`session:${token}`);
  if (!session) return null;
  const user = await client.get<UserRecord>(`user:${session.userId}`);
  if (!user) return null;
  return {
    id: user.id,
    login: user.login,
    role: user.role as UserRole,
    trackSlugs: user.trackSlugs,
  };
}
