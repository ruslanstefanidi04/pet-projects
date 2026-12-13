import { NextResponse } from "next/server";
import { loginUser, setSessionCookie } from "@/shared/auth";
import { redisConfigured } from "@/shared/redis";

export async function POST(req: Request) {
  try {
    if (!redisConfigured()) {
      return NextResponse.json({ error: "Redis не настроен" }, { status: 503 });
    }
    const body = (await req.json()) as { login?: string; password?: string };
    const login = body.login?.trim() ?? "";
    const password = body.password ?? "";
    if (!login || !password) {
      return NextResponse.json({ error: "Логин и пароль" }, { status: 400 });
    }
    const result = await loginUser(login, password);
    if (!result) {
      return NextResponse.json({ error: "Неверный логин или пароль" }, { status: 401 });
    }
    setSessionCookie(result.token);
    return NextResponse.json({ user: result.user });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка входа";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
