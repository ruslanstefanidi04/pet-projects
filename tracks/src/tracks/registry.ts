import type { Locale } from "@/shared/i18n";
import type { TrackCopy, TrackPack } from "@/shared/track-pack";
import { packToCopy } from "@/shared/track-pack";
import { getDynamicPack, listDynamicSlugs } from "@/shared/track-store";
import { appliedCopy } from "@/widgets/applied/roadmap";
import { contourCopy } from "@/widgets/contour/roadmap";
import { affiliateCopy } from "@/widgets/affiliate/roadmap";
import { ctoCopy } from "@/widgets/cto/roadmap";
import { productOpsCopy } from "@/widgets/product-ops/roadmap";
import { studyCopy } from "@/widgets/study/roadmap";

export type StaticTrack = {
  slug: string;
  kind: "static";
  nav: Record<Locale, string>;
  load: (locale: Locale) => TrackCopy;
};

export const staticTracks: StaticTrack[] = [
  {
    slug: "study",
    kind: "static",
    nav: { ru: "Учёба", en: "Study" },
    load: studyCopy,
  },
  {
    slug: "applied",
    kind: "static",
    nav: { ru: "Тесты", en: "Testing" },
    load: appliedCopy,
  },
  {
    slug: "contour",
    kind: "static",
    nav: { ru: "Кибербез", en: "Security" },
    load: contourCopy,
  },
  {
    slug: "cto",
    kind: "static",
    nav: { ru: "Лидерство", en: "Leadership" },
    load: ctoCopy,
  },
  {
    slug: "affiliate",
    kind: "static",
    nav: { ru: "Аффилейт", en: "Affiliate" },
    load: affiliateCopy,
  },
  {
    slug: "product-ops",
    kind: "static",
    nav: { ru: "Продакт-опс", en: "Product ops" },
    load: productOpsCopy,
  },
];

export function getStaticTrack(slug: string) {
  return staticTracks.find((track) => track.slug === slug);
}

export function staticSlugs() {
  return staticTracks.map((track) => track.slug);
}

export type TrackMeta = {
  slug: string;
  kind: "static" | "dynamic";
  nav: Record<Locale, string>;
};

export async function listAllTrackMeta(): Promise<TrackMeta[]> {
  const staticMeta: TrackMeta[] = staticTracks.map((track) => ({
    slug: track.slug,
    kind: "static",
    nav: track.nav,
  }));
  try {
    const slugs = await listDynamicSlugs();
    const dynamic: TrackMeta[] = [];
    for (const slug of slugs) {
      const pack = await getDynamicPack(slug);
      if (!pack) continue;
      dynamic.push({
        slug: pack.slug,
        kind: "dynamic",
        nav: { ru: pack.nav.ru, en: pack.nav.en },
      });
    }
    return [...staticMeta, ...dynamic];
  } catch {
    return staticMeta;
  }
}

export async function loadTrackCopy(slug: string, locale: Locale): Promise<TrackCopy | null> {
  const staticTrack = getStaticTrack(slug);
  if (staticTrack) return staticTrack.load(locale);
  try {
    const pack = await getDynamicPack(slug);
    if (!pack) return null;
    return packToCopy(pack, locale);
  } catch {
    return null;
  }
}

export async function loadTrackPack(slug: string): Promise<TrackPack | null> {
  const staticTrack = getStaticTrack(slug);
  if (staticTrack) return null;
  try {
    return (await getDynamicPack(slug)) ?? null;
  } catch {
    return null;
  }
}

export async function topicCountForSlug(slug: string): Promise<number> {
  const copy = await loadTrackCopy(slug, "ru");
  if (!copy) return 0;
  return copy.stages.reduce((sum, stage) => sum + stage.topics.length, 0);
}

/** @deprecated use getStaticTrack / loadTrackCopy */
export function getTrack(slug: string) {
  return getStaticTrack(slug);
}

/** @deprecated */
export const tracks = staticTracks;
