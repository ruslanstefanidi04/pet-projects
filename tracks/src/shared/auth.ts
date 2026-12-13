import { cookies } from "next/headers";
import { randomBytes } from "crypto";
import type { PublicUser, SessionRecord, UserRecord, UserRole } from "@/shared/auth-types";
import { hashPassword, verifyPassword } from "@/shared/password";
import { getRedis } from "@/shared/redis";
import { SESSION_COOKIE } from "@/shared/session";

export type { PublicUser, UserRecord, UserRole, SessionRecord };
export { SESSION_COOKIE };

const SESSION_TTL = 60 * 60 * 24 * 30;

function userKey(id: string) {
  return `user:${id}`;
}

function loginKey(login: string) {
  return `user:login:${login.toLowerCase()}`;
}

function sessionKey(token: string) {
  return `session:${token}`;
}

export function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    login: user.login,
    role: user.role,
    trackSlugs: user.trackSlugs,
  };
}

export async function ensureAdminSeed() {
  const redis = getRedis();
  const login = process.env.TRACKS_ADMIN_LOGIN?.trim();
  const password = process.env.TRACKS_ADMIN_PASSWORD;
  if (!login || !password) return null;

  const existingId = await redis.get<string>(loginKey(login));
  if (existingId) {
    const user = await redis.get<UserRecord>(userKey(existingId));
    return user ? toPublicUser(user) : null;
  }

  const id = randomBytes(8).toString("hex");
  const user: UserRecord = {
    id,
    login,
    passHash: hashPassword(password),
    role: "admin",
    trackSlugs: [],
    createdAt: new Date().toISOString(),
  };
  await redis.set(userKey(id), user);
  await redis.set(loginKey(login), id);
  const list = (await redis.get<string[]>("users:list")) ?? [];
  if (!list.includes(id)) {
    await redis.set("users:list", [...list, id]);
  }
  return toPublicUser(user);
}

export async function createUser(input: {
  login: string;
  password: string;
  role?: UserRole;
  trackSlugs?: string[];
}) {
  const login = input.login.trim();
  if (!login || login.length < 2 || login.length > 32) {
    throw new Error("Логин 2-32 символа");
  }
  if (!input.password || input.password.length < 6) {
    throw new Error("Пароль от 6 символов");
  }
  const redis = getRedis();
  const exists = await redis.get<string>(loginKey(login));
  if (exists) throw new Error("Логин занят");

  const id = randomBytes(8).toString("hex");
  const user: UserRecord = {
    id,
    login,
    passHash: hashPassword(input.password),
    role: input.role ?? "user",
    trackSlugs: input.trackSlugs ?? [],
    createdAt: new Date().toISOString(),
  };
  await redis.set(userKey(id), user);
  await redis.set(loginKey(login), id);
  const list = (await redis.get<string[]>("users:list")) ?? [];
  await redis.set("users:list", [...list, id]);
  return toPublicUser(user);
}

export async function listUsers() {
  const redis = getRedis();
  const ids = (await redis.get<string[]>("users:list")) ?? [];
  const users: PublicUser[] = [];
  for (const id of ids) {
    const user = await redis.get<UserRecord>(userKey(id));
    if (user) users.push(toPublicUser(user));
  }
  return users;
}

export async function getUserById(id: string) {
  const redis = getRedis();
  return redis.get<UserRecord>(userKey(id));
}

export async function updateUser(
  id: string,
  patch: { trackSlugs?: string[]; password?: string; role?: UserRole },
) {
  const redis = getRedis();
  const user = await redis.get<UserRecord>(userKey(id));
  if (!user) throw new Error("Нет пользователя");
  if (patch.trackSlugs) user.trackSlugs = patch.trackSlugs;
  if (patch.role) user.role = patch.role;
  if (patch.password) {
    if (patch.password.length < 6) throw new Error("Пароль от 6 символов");
    user.passHash = hashPassword(patch.password);
  }
  await redis.set(userKey(id), user);
  return toPublicUser(user);
}

export async function deleteUser(id: string) {
  const redis = getRedis();
  const user = await redis.get<UserRecord>(userKey(id));
  if (!user) return;
  await redis.del(userKey(id));
  await redis.del(loginKey(user.login));
  const list = ((await redis.get<string[]>("users:list")) ?? []).filter((x) => x !== id);
  await redis.set("users:list", list);
}

export async function loginUser(login: string, password: string) {
  await ensureAdminSeed();
  const redis = getRedis();
  const id = await redis.get<string>(loginKey(login.trim()));
  if (!id) return null;
  const user = await redis.get<UserRecord>(userKey(id));
  if (!user) return null;
  if (!verifyPassword(password, user.passHash)) return null;

  const token = randomBytes(24).toString("hex");
  const session: SessionRecord = {
    userId: user.id,
    login: user.login,
    role: user.role,
    createdAt: new Date().toISOString(),
  };
  await redis.set(sessionKey(token), session, { ex: SESSION_TTL });
  return { token, user: toPublicUser(user) };
}

export async function logoutSession(token: string) {
  const redis = getRedis();
  await redis.del(sessionKey(token));
}

export async function getSessionUser(token: string | undefined) {
  if (!token) return null;
  await ensureAdminSeed();
  const redis = getRedis();
  const session = await redis.get<SessionRecord>(sessionKey(token));
  if (!session) return null;
  const user = await redis.get<UserRecord>(userKey(session.userId));
  if (!user) return null;
  return toPublicUser(user);
}

export async function getRequestUser() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return getSessionUser(token);
}

export function setSessionCookie(token: string) {
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL,
  });
}

export function clearSessionCookie() {
  cookies().set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function userCanAccessTrack(user: PublicUser, slug: string) {
  if (user.role === "admin") return true;
  return user.trackSlugs.includes(slug);
}
