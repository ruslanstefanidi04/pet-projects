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
import { useRouter } from "next/navigation";
import type { Locale } from "@/shared/i18n";
import { cn } from "@/shared/cn";

type Ctx = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({
  children,
  initial,
}: {
  children: ReactNode;
  initial: Locale;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initial);
  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      document.cookie = `tracks_locale=${next};path=/;max-age=31536000`;
      router.refresh();
    },
    [router],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale outside provider");
  return ctx;
}

export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  return (
    <div
      className={cn(
        "inline-flex h-8 items-center rounded-lg border border-edge bg-panel/70 p-0.5",
        className,
      )}
      role="group"
      aria-label={locale === "ru" ? "Язык" : "Language"}
    >
      <button
        type="button"
        onClick={() => setLocale("ru")}
        className={cn(
          "h-7 min-w-9 rounded-md px-2 text-xs font-medium tracking-wide transition",
          locale === "ru" ? "bg-accent text-white" : "text-muted hover:text-ink",
        )}
      >
        RU
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "h-7 min-w-9 rounded-md px-2 text-xs font-medium tracking-wide transition",
          locale === "en" ? "bg-accent text-white" : "text-muted hover:text-ink",
        )}
      >
        EN
      </button>
    </div>
  );
}
