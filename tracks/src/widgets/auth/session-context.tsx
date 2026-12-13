"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PublicUser } from "@/shared/auth-types";
import type { Locale } from "@/shared/i18n";
import { useLocale } from "@/shared/locale";

export type NavTrack = {
  slug: string;
  kind: "static" | "dynamic";
  nav: Record<Locale, string>;
  title: string;
  lead: string;
};

type Ctx = {
  user: PublicUser | null;
  tracks: NavTrack[];
  ready: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const SessionContext = createContext<Ctx | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [tracks, setTracks] = useState<NavTrack[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) {
        setUser(null);
        setTracks([]);
        return;
      }
      const data = (await res.json()) as { user: PublicUser; tracks: NavTrack[] };
      setUser(data.user);
      setTracks(data.tracks);
    } catch {
      setUser(null);
      setTracks([]);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh, locale]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setTracks([]);
    window.location.href = "/login";
  }, []);

  const value = useMemo(
    () => ({ user, tracks, ready, refresh, logout }),
    [user, tracks, ready, refresh, logout],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession outside provider");
  return ctx;
}
