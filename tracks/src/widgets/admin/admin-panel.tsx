"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type TrackMeta = {
  slug: string;
  kind: "static" | "dynamic";
  nav: { ru: string; en: string };
  total?: number;
};

type PublicUser = {
  id: string;
  login: string;
  role: "admin" | "user";
  trackSlugs: string[];
};

type ProgressRow = {
  user: PublicUser;
  progress: Record<string, { done: number; total: number }>;
};

type DynamicDetail = {
  slug: string;
  nav: { ru: string; en: string };
  stages: number;
  topics: number;
};

export function AdminPanel() {
  const [tab, setTab] = useState<"users" | "progress" | "tracks">("users");
  const [tracks, setTracks] = useState<TrackMeta[]>([]);
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [rows, setRows] = useState<ProgressRow[]>([]);
  const [dynamic, setDynamic] = useState<DynamicDetail[]>([]);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [ownPass, setOwnPass] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [meId, setMeId] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const reload = useCallback(async () => {
    setError("");
    const [uRes, pRes, tRes, meRes] = await Promise.all([
      fetch("/api/admin/users"),
      fetch("/api/admin/progress"),
      fetch("/api/admin/tracks"),
      fetch("/api/auth/me"),
    ]);
    if (!uRes.ok || !pRes.ok || !tRes.ok) {
      setError("Не удалось загрузить");
      return;
    }
    if (meRes.ok) {
      const meData = (await meRes.json()) as { user?: { id: string } };
      if (meData.user?.id) setMeId(meData.user.id);
    }
    const uData = (await uRes.json()) as { users: PublicUser[] };
    const pData = (await pRes.json()) as { tracks: TrackMeta[]; rows: ProgressRow[] };
    const tData = (await tRes.json()) as { tracks: TrackMeta[]; dynamic: DynamicDetail[] };
    setUsers(uData.users);
    setTracks(pData.tracks);
    setRows(pData.rows);
    setDynamic(tData.dynamic);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  function toggleSlug(slug: string) {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }

  async function createAccount(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password, trackSlugs: selected }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Ошибка");
        setBusy(false);
        return;
      }
      setLogin("");
      setPassword("");
      setSelected([]);
      await reload();
    } catch {
      setError("Сеть");
    }
    setBusy(false);
  }

  async function saveAccess(user: PublicUser, trackSlugs: string[]) {
    setError("");
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trackSlugs }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Ошибка");
      return;
    }
    await reload();
  }

  async function changePassword(id: string, next: string, clear: () => void) {
    setError("");
    setOk("");
    if (next.length < 6) {
      setError("Пароль от 6 символов");
      return;
    }
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: next }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || "Ошибка");
      return;
    }
    clear();
    setOk("Пароль обновлён");
  }

  async function removeUser(user: PublicUser) {
    if (!window.confirm(`Удалить ${user.login}?`)) return;
    const res = await fetch(`/api/admin/users/${user.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Ошибка");
      return;
    }
    await reload();
  }

  async function downloadTemplate() {
    const res = await fetch("/api/admin/tracks?template=1");
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "track-pack-template.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onUpload(file: File | null) {
    if (!file) return;
    setError("");
    try {
      const text = await file.text();
      const raw = JSON.parse(text) as unknown;
      const res = await fetch("/api/admin/tracks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Ошибка импорта");
        return;
      }
      await reload();
    } catch {
      setError("Битый JSON");
    }
  }

  async function removeTrack(slug: string) {
    if (!window.confirm(`Удалить контур ${slug}?`)) return;
    const res = await fetch(`/api/admin/tracks?slug=${encodeURIComponent(slug)}`, { method: "DELETE" });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Ошибка");
      return;
    }
    await reload();
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
      <header className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">Админ</p>
        <h1 className="font-display text-4xl leading-none">Микро-админка</h1>
        <p className="text-sm text-muted">Акки, доступ к контурам, прогресс, импорт паков.</p>
      </header>

      <div className="flex gap-1 rounded-xl border border-edge bg-panel p-1">
        {(
          [
            ["users", "Юзеры"],
            ["progress", "Прогресс"],
            ["tracks", "Контуры"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex-1 rounded-lg px-3 py-2 text-sm transition ${
              tab === id ? "bg-accent text-white" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {ok && <p className="text-sm text-accent">{ok}</p>}

      {tab === "users" && (
        <div className="space-y-6">
          <form
            className="space-y-4 rounded-3xl border border-edge bg-panel p-5"
            onSubmit={(e) => {
              e.preventDefault();
              void changePassword(meId, ownPass, () => setOwnPass(""));
            }}
          >
            <h2 className="font-display text-2xl leading-none">Свой пароль</h2>
            <label className="block space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Новый пароль</span>
              <input
                type="password"
                value={ownPass}
                onChange={(e) => setOwnPass(e.target.value)}
                autoComplete="new-password"
                className="w-full rounded-2xl border border-edge bg-surface/40 px-3 py-2.5 text-sm outline-none focus:border-accent"
              />
            </label>
            <button
              type="submit"
              disabled={!meId}
              className="rounded-2xl bg-accent px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
            >
              Сменить
            </button>
          </form>

          <form onSubmit={createAccount} className="space-y-4 rounded-3xl border border-edge bg-panel p-5">
            <h2 className="font-display text-2xl leading-none">Новый аккаунт</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Логин</span>
                <input
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  className="w-full rounded-2xl border border-edge bg-surface/40 px-3 py-2.5 text-sm outline-none focus:border-accent"
                />
              </label>
              <label className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Пароль</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-edge bg-surface/40 px-3 py-2.5 text-sm outline-none focus:border-accent"
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              {tracks.map((track) => (
                <label
                  key={track.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-edge px-3 py-1.5 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(track.slug)}
                    onChange={() => toggleSlug(track.slug)}
                  />
                  {track.nav.ru}
                </label>
              ))}
            </div>
            <button
              type="submit"
              disabled={busy}
              className="rounded-2xl bg-accent px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60"
            >
              Создать
            </button>
          </form>

          <ul className="space-y-3">
            {users.map((user) => (
              <li key={user.id} className="rounded-3xl border border-edge bg-panel p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{user.login}</div>
                    <div className="font-mono text-xs text-muted">{user.role}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="password"
                      value={drafts[user.id] ?? ""}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [user.id]: e.target.value }))}
                      autoComplete="new-password"
                      className="w-36 rounded-xl border border-edge bg-surface/40 px-2.5 py-1.5 text-sm outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        void changePassword(user.id, drafts[user.id] ?? "", () =>
                          setDrafts((prev) => ({ ...prev, [user.id]: "" })),
                        )
                      }
                      className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
                    >
                      Сменить
                    </button>
                    {user.role !== "admin" && (
                      <button
                        type="button"
                        onClick={() => void removeUser(user)}
                        className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
                      >
                        Удалить
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tracks.map((track) => {
                    const on = user.role === "admin" || user.trackSlugs.includes(track.slug);
                    return (
                      <label
                        key={track.slug}
                        className="inline-flex items-center gap-2 rounded-full border border-edge px-3 py-1.5 text-sm"
                      >
                        <input
                          type="checkbox"
                          disabled={user.role === "admin"}
                          checked={on}
                          onChange={() => {
                            const next = user.trackSlugs.includes(track.slug)
                              ? user.trackSlugs.filter((s) => s !== track.slug)
                              : [...user.trackSlugs, track.slug];
                            void saveAccess(user, next);
                          }}
                        />
                        {track.nav.ru}
                      </label>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "progress" && (
        <ul className="space-y-3">
          {rows.map((row) => {
            const allowed = tracks.filter(
              (track) => row.user.role === "admin" || row.user.trackSlugs.includes(track.slug),
            );
            return (
              <li key={row.user.id} className="rounded-3xl border border-edge bg-panel p-4 md:p-5">
                <div className="font-medium">{row.user.login}</div>
                {allowed.length === 0 ? (
                  <p className="mt-3 text-sm text-muted">Пусто</p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {allowed.map((track) => {
                      const cell = row.progress[track.slug] ?? { done: 0, total: 0 };
                      const pct = cell.total > 0 ? Math.min(100, Math.round((cell.done / cell.total) * 100)) : 0;
                      return (
                        <li key={track.slug}>
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-sm">{track.nav.ru}</span>
                            <span className="font-mono text-xs text-muted">
                              {cell.done} / {cell.total}
                            </span>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-edge">
                            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {tab === "tracks" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void downloadTemplate()}
              className="rounded-2xl border border-edge bg-panel px-4 py-2.5 text-sm hover:border-accent"
            >
              Скачать шаблон JSON
            </button>
            <label className="cursor-pointer rounded-2xl bg-accent px-4 py-2.5 text-sm font-medium text-white">
              Загрузить пак
              <input
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => void onUpload(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
          <p className="text-sm text-muted">
            Шаблон: гайд `_authoring` + плотный пример как у CTO. При импорте гайд срезается.
          </p>
          <ul className="space-y-2">
            {tracks.map((track) => (
              <li
                key={track.slug}
                className="flex items-center justify-between gap-3 rounded-2xl border border-edge bg-panel px-4 py-3"
              >
                <div>
                  <div className="font-medium">{track.nav.ru}</div>
                  <div className="font-mono text-xs text-muted">
                    {track.slug} · {track.kind}
                    {typeof track.total === "number" ? ` · ${track.total} тем` : ""}
                  </div>
                </div>
                {track.kind === "dynamic" && (
                  <button
                    type="button"
                    onClick={() => void removeTrack(track.slug)}
                    className="text-sm text-muted underline-offset-2 hover:text-ink hover:underline"
                  >
                    Удалить
                  </button>
                )}
              </li>
            ))}
          </ul>
          {dynamic.length === 0 && (
            <p className="text-sm text-muted">Динамических контуров пока нет.</p>
          )}
        </div>
      )}
    </div>
  );
}
