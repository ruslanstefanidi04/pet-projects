import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import Script from "next/script";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { isLocale, type Locale } from "@/shared/i18n";
import { LocaleProvider } from "@/shared/locale";
import { ThemeClass, themeScript } from "@/shared/theme";
import { SessionProvider } from "@/widgets/auth/session-context";
import { TrackNav } from "@/widgets/nav/track-nav";
import "./globals.css";

const display = Syne({ subsets: ["latin"], variable: "--font-display" });
const sans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
  ],
};

export const metadata: Metadata = {
  applicationName: "TRACKS",
  title: { default: "TRACKS", template: "%s · TRACKS" },
  description: "Personal study tracks.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const raw = cookies().get("tracks_locale")?.value;
  const locale: Locale = isLocale(raw) ? raw : "ru";

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} ${mono.variable} font-sans antialiased`}>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <ThemeClass />
        <LocaleProvider initial={locale}>
          <SessionProvider>
            <TrackNav />
            <Suspense fallback={null}>{children}</Suspense>
          </SessionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
