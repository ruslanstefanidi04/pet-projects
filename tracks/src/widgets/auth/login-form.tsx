"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { useSession } from "@/widgets/auth/session-context";

export function LoginForm() {
  const params = useSearchParams();
  const { refresh } = useSession();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Ошибка входа");
        setBusy(false);
        return;
      }
      await refresh();
      const next = params.get("next") || "/";
      window.location.assign(next.startsWith("/") ? next : "/");
    } catch {
      setError("Сеть");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <label className="block space-y-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Логин</span>
        <input
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          autoComplete="username"
          className="w-full rounded-2xl border border-edge bg-panel px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </label>
      <label className="block space-y-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Пароль</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="w-full rounded-2xl border border-edge bg-panel px-4 py-3 text-sm outline-none focus:border-accent"
        />
      </label>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {busy ? "…" : "Войти"}
      </button>
    </form>
  );
}
