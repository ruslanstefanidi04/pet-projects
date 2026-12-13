import type { Locale } from "@/shared/i18n";

export type Text = { ru: string; en: string };

export type TopicDef = {
  id: string;
  title: Text;
  detail: Text;
  why: Text;
  where: Text;
  href?: string;
};

export type StageDef = {
  id: string;
  index: string;
  title: Text;
  when: Text;
  summary: Text;
  why: Text;
  build?: Text;
  source: { label: Text; href: string; note: Text };
  practice: { label: Text; href: string; note: Text };
  topics: TopicDef[];
};

export type TrackUiStrings = {
  eyebrow: Text;
  title: Text;
  lead: Text;
  read: Text;
  make: Text;
  study: Text;
  what: Text;
  why: Text;
  where: Text;
  practice: Text;
  done: Text;
  reopen: Text;
  fold: Text;
  reset: Text;
  resetArmed: Text;
  of: Text;
  day: { k: Text; v: Text }[];
};

export type TrackPack = {
  version: 1;
  slug: string;
  nav: Text;
  ui: TrackUiStrings;
  stages: StageDef[];
};

export type TrackCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  read: string;
  practice: string;
  make: string;
  study: string;
  what: string;
  why: string;
  where: string;
  done: string;
  reopen: string;
  fold: string;
  reset: string;
  resetArmed: string;
  of: string;
  day: { k: string; v: string }[];
  stages: {
    id: string;
    index: string;
    title: string;
    when: string;
    summary: string;
    why: string;
    build: string;
    source: { label: string; href: string; note: string };
    practice: { label: string; href: string; note: string };
    topics: { id: string; title: string; detail: string; why: string; where: string; href?: string }[];
  }[];
};

const SLUG_RE = /^[a-z][a-z0-9-]{1,31}$/;

function isText(v: unknown): v is Text {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.ru === "string" && typeof o.en === "string" && o.ru.length > 0 && o.en.length > 0;
}

function isUrl(v: unknown): v is string {
  if (typeof v !== "string" || !v) return false;
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function packToCopy(pack: TrackPack, locale: Locale): TrackCopy {
  const ui = pack.ui;
  return {
    eyebrow: ui.eyebrow[locale],
    title: ui.title[locale],
    lead: ui.lead[locale],
    read: ui.read[locale],
    make: ui.make[locale],
    study: ui.study[locale],
    what: ui.what[locale],
    why: ui.why[locale],
    where: ui.where[locale],
    practice: ui.practice[locale],
    done: ui.done[locale],
    reopen: ui.reopen[locale],
    fold: ui.fold[locale],
    reset: ui.reset[locale],
    resetArmed: ui.resetArmed[locale],
    of: ui.of[locale],
    day: ui.day.map((item) => ({ k: item.k[locale], v: item.v[locale] })),
    stages: pack.stages.map((stage) => ({
      id: stage.id,
      index: stage.index,
      title: stage.title[locale],
      when: stage.when[locale],
      summary: stage.summary[locale],
      why: stage.why[locale],
      build: (stage.build ?? { ru: "", en: "" })[locale],
      source: {
        label: stage.source.label[locale],
        href: stage.source.href,
        note: stage.source.note[locale],
      },
      practice: {
        label: stage.practice.label[locale],
        href: stage.practice.href,
        note: stage.practice.note[locale],
      },
      topics: stage.topics.map((topic) => ({
        id: topic.id,
        title: topic.title[locale],
        detail: topic.detail[locale],
        why: topic.why[locale],
        where: topic.where[locale],
        href: topic.href,
      })),
    })),
  };
}

export function countTopics(pack: { stages: { topics: unknown[] }[] }) {
  return pack.stages.reduce((sum, stage) => sum + stage.topics.length, 0);
}

export function validateTrackPack(raw: unknown): { ok: true; pack: TrackPack } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Ожидался JSON-объект" };
  const o = raw as Record<string, unknown>;
  if (o.version !== 1) return { ok: false, error: "version должен быть 1" };
  if (typeof o.slug !== "string" || !SLUG_RE.test(o.slug)) {
    return { ok: false, error: "slug: латиница, цифры, дефис, 2-32 символа" };
  }
  if (!isText(o.nav)) return { ok: false, error: "nav.ru / nav.en обязательны" };
  if (!o.ui || typeof o.ui !== "object") return { ok: false, error: "ui обязателен" };
  const ui = o.ui as Record<string, unknown>;
  const uiKeys = [
    "eyebrow",
    "title",
    "lead",
    "read",
    "make",
    "study",
    "what",
    "why",
    "where",
    "practice",
    "done",
    "reopen",
    "fold",
    "reset",
    "resetArmed",
    "of",
  ] as const;
  for (const key of uiKeys) {
    if (!isText(ui[key])) return { ok: false, error: `ui.${key} обязателен (ru/en)` };
  }
  if (!Array.isArray(ui.day) || ui.day.length < 1 || ui.day.length > 6) {
    return { ok: false, error: "ui.day: 1-6 пунктов" };
  }
  for (const item of ui.day) {
    if (!item || typeof item !== "object") return { ok: false, error: "ui.day: плохой пункт" };
    const d = item as Record<string, unknown>;
    if (!isText(d.k) || !isText(d.v)) return { ok: false, error: "ui.day: k и v (ru/en)" };
  }
  if (!Array.isArray(o.stages) || o.stages.length < 1 || o.stages.length > 30) {
    return { ok: false, error: "stages: 1-30 этапов" };
  }

  const stageIds = new Set<string>();
  const topicIds = new Set<string>();

  for (const stageRaw of o.stages) {
    if (!stageRaw || typeof stageRaw !== "object") return { ok: false, error: "пустой этап" };
    const s = stageRaw as Record<string, unknown>;
    if (typeof s.id !== "string" || !s.id || stageIds.has(s.id)) {
      return { ok: false, error: `дубль или пустой id этапа: ${String(s.id)}` };
    }
    stageIds.add(s.id);
    if (typeof s.index !== "string" || !s.index) return { ok: false, error: `index у ${s.id}` };
    for (const key of ["title", "when", "summary", "why"] as const) {
      if (!isText(s[key])) return { ok: false, error: `${s.id}.${key}` };
    }
    if (s.build !== undefined && !isText(s.build)) return { ok: false, error: `${s.id}.build` };
    if (!s.source || typeof s.source !== "object") return { ok: false, error: `${s.id}.source` };
    const source = s.source as Record<string, unknown>;
    if (!isText(source.label) || !isText(source.note) || !isUrl(source.href)) {
      return { ok: false, error: `${s.id}.source поля` };
    }
    if (!s.practice || typeof s.practice !== "object") return { ok: false, error: `${s.id}.practice` };
    const practice = s.practice as Record<string, unknown>;
    if (!isText(practice.label) || !isText(practice.note) || !isUrl(practice.href)) {
      return { ok: false, error: `${s.id}.practice поля` };
    }
    if (!Array.isArray(s.topics) || s.topics.length < 1 || s.topics.length > 12) {
      return { ok: false, error: `${s.id}.topics: 1-12` };
    }
    for (const topicRaw of s.topics) {
      if (!topicRaw || typeof topicRaw !== "object") return { ok: false, error: `${s.id}: пустая тема` };
      const t = topicRaw as Record<string, unknown>;
      if (typeof t.id !== "string" || !t.id || topicIds.has(t.id)) {
        return { ok: false, error: `дубль или пустой id темы: ${String(t.id)}` };
      }
      topicIds.add(t.id);
      for (const key of ["title", "detail", "why", "where"] as const) {
        if (!isText(t[key])) return { ok: false, error: `${t.id}.${key}` };
      }
      if (t.href !== undefined && !isUrl(t.href)) return { ok: false, error: `${t.id}.href` };
    }
  }

  return { ok: true, pack: o as unknown as TrackPack };
}

export function trackPackTemplate(): TrackPack {
  return {
    version: 1,
    slug: "example",
    nav: { ru: "Пример", en: "Example" },
    ui: {
      eyebrow: { ru: "Пример", en: "Example" },
      title: { ru: "Название контура", en: "Track title" },
      lead: {
        ru: "Короткий лид: кого учим, сколько этапов, что на выходе.",
        en: "Short lead: who this is for, how many stages, what you ship.",
      },
      read: { ru: "Текст", en: "Text" },
      make: { ru: "Сделать", en: "Make" },
      study: { ru: "Что изучаем", en: "What you study" },
      what: { ru: "Что это", en: "What" },
      why: { ru: "Зачем", en: "Why" },
      where: { ru: "Где смотреть", en: "Where" },
      practice: { ru: "Практика", en: "Practice" },
      done: { ru: "Блок закрыт", en: "Block closed" },
      reopen: { ru: "Открыть", en: "Open" },
      fold: { ru: "Сложить блок", en: "Fold block" },
      reset: { ru: "Сбросить галочки", en: "Reset checks" },
      resetArmed: { ru: "Нажми ещё раз, чтобы стереть", en: "Click again to erase" },
      of: { ru: "из", en: "of" },
      day: [
        { k: { ru: "70 мин", en: "70 min" }, v: { ru: "Текст этапа", en: "Stage text" } },
        { k: { ru: "140 мин", en: "140 min" }, v: { ru: "Практика", en: "Practice" } },
        { k: { ru: "30 мин", en: "30 min" }, v: { ru: "Сверка", en: "Check" } },
      ],
    },
    stages: [
      {
        id: "first",
        index: "01",
        title: { ru: "Первый этап", en: "First stage" },
        when: { ru: "Недели 1-2", en: "Weeks 1-2" },
        summary: {
          ru: "О чём этап своими словами.",
          en: "What the stage is about in plain words.",
        },
        why: {
          ru: "Зачем этап и какой артефакт на выходе.",
          en: "Why the stage exists and which artifact you leave with.",
        },
        build: {
          ru: "Файл или заметка, которую сдаёшь.",
          en: "The file or note you hand in.",
        },
        source: {
          label: { ru: "Источник", en: "Source" },
          href: "https://example.com",
          note: { ru: "Что читать в источнике.", en: "What to read in the source." },
        },
        practice: {
          label: { ru: "Практика", en: "Practice" },
          href: "https://example.com/practice",
          note: { ru: "Что сделать руками.", en: "What to do by hand." },
        },
        topics: [
          {
            id: "first-one",
            title: { ru: "Первая тема", en: "First topic" },
            detail: { ru: "Что это.", en: "What it is." },
            why: { ru: "Зачем.", en: "Why." },
            where: { ru: "Где смотреть.", en: "Where to look." },
          },
        ],
      },
    ],
  };
}
