import { NextResponse } from "next/server";
import { createUser, getRequestUser, listUsers } from "@/shared/auth";

export async function GET() {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  const users = await listUsers();
  return NextResponse.json({ users });
}

export async function POST(req: Request) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  try {
    const body = (await req.json()) as {
      login?: string;
      password?: string;
      trackSlugs?: string[];
      role?: "admin" | "user";
    };
    const user = await createUser({
      login: body.login ?? "",
      password: body.password ?? "",
      trackSlugs: Array.isArray(body.trackSlugs) ? body.trackSlugs : [],
      role: body.role === "admin" ? "admin" : "user",
    });
    return NextResponse.json({ user });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
