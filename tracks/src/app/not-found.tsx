import Link from "next/link";
import { cookies } from "next/headers";
import { isLocale } from "@/shared/i18n";

export default function NotFound() {
  const raw = cookies().get("tracks_locale")?.value;
  const locale = isLocale(raw) ? raw : "ru";
  const title = locale === "ru" ? "Нет такой карты" : "No such track";
  const back = locale === "ru" ? "К списку" : "To the list";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-16 md:px-6">
      <h1 className="font-display text-4xl leading-none">{title}</h1>
      <Link href="/" className="text-sm text-accent">
        {back}
      </Link>
    </div>
  );
}
