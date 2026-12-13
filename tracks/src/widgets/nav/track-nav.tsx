"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LocaleToggle, useLocale } from "@/shared/locale";
import { cn } from "@/shared/cn";
import { useSession } from "@/widgets/auth/session-context";

export function TrackNav() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const { user, tracks, logout } = useSession();

  if (pathname === "/login") return null;

  return (
    <header className="sticky top-0 z-20 border-b border-edge bg-bg/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-3 md:px-6">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink"
        >
          Tracks
        </Link>
        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {tracks.map((track) => {
            const href = `/${track.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={track.slug}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-lg px-2.5 py-1.5 text-sm transition",
                  active ? "bg-accent text-white" : "text-muted hover:text-ink",
                )}
              >
                {track.nav[locale]}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-sm transition",
                pathname.startsWith("/admin") ? "bg-accent text-white" : "text-muted hover:text-ink",
              )}
            >
              Админ
            </Link>
          )}
          <LocaleToggle />
          {user && (
            <button
              type="button"
              onClick={() => void logout()}
              className="rounded-lg px-2.5 py-1.5 text-sm text-muted hover:text-ink"
            >
              Выйти
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
