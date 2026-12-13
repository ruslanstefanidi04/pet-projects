"use client";

import Link from "next/link";
import { useLocale } from "@/shared/locale";
import { useSession } from "@/widgets/auth/session-context";

export function TrackIndex() {
  const { locale } = useLocale();
  const { tracks, ready, user } = useSession();

  if (!ready) {
    return <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-muted">…</div>;
  }

  if (tracks.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-3xl">Пусто</h1>
        <p className="mt-2 text-sm text-muted">
          {user?.role === "admin"
            ? "Админу доступны все контуры после появления в реестре."
            : "Админ ещё не выдал доступ к контуру."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-8 md:px-6 md:py-12">
      {tracks.map((track) => (
        <Link
          key={track.slug}
          href={`/${track.slug}`}
          className="rounded-3xl border border-edge bg-panel px-5 py-5 shadow-soft transition hover:border-accent"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {track.nav[locale]}
          </p>
          <h2 className="mt-2 font-display text-3xl leading-none">{track.title}</h2>
          <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-muted">{track.lead}</p>
        </Link>
      ))}
    </div>
  );
}
