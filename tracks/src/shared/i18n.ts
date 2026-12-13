export type Locale = "en" | "ru";

export function isLocale(v: string | undefined): v is Locale {
  return v === "en" || v === "ru";
}
