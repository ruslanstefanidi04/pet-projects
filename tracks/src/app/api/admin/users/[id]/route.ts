import { NextResponse } from "next/server";
import { deleteUser, getRequestUser, updateUser } from "@/shared/auth";

type Ctx = { params: { id: string } };

export async function PATCH(req: Request, { params }: Ctx) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  try {
    const body = (await req.json()) as {
      trackSlugs?: string[];
      password?: string;
      role?: "admin" | "user";
    };
    const user = await updateUser(params.id, {
      trackSlugs: body.trackSlugs,
      password: body.password,
      role: body.role,
    });
    return NextResponse.json({ user });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ошибка";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const me = await getRequestUser();
  if (!me || me.role !== "admin") {
    return NextResponse.json({ error: "Только админ" }, { status: 403 });
  }
  if (me.id === params.id) {
    return NextResponse.json({ error: "Себя нельзя" }, { status: 400 });
  }
  await deleteUser(params.id);
  return NextResponse.json({ ok: true });
}
