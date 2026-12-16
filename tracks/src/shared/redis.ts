import { Redis } from "@upstash/redis";
import { redisCredentials, redisConfigured } from "@/shared/redis-env";

let client: Redis | null = null;

export { redisConfigured };

export function getRedis() {
  if (client) return client;
  const { url, token } = redisCredentials();
  if (!url || !token) {
    throw new Error("Redis REST url/token missing");
  }
  client = new Redis({ url, token });
  return client;
}
