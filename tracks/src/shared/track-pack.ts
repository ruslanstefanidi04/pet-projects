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
  const day: TrackUiStrings["day"] = [];
  for (const item of ui.day) {
    if (!item || typeof item !== "object") return { ok: false, error: "ui.day: плохой пункт" };
    const d = item as Record<string, unknown>;
    if (!isText(d.k) || !isText(d.v)) return { ok: false, error: "ui.day: k и v (ru/en)" };
    day.push({ k: d.k, v: d.v });
  }
  if (!Array.isArray(o.stages) || o.stages.length < 1 || o.stages.length > 30) {
    return { ok: false, error: "stages: 1-30 этапов" };
  }

  const stageIds = new Set<string>();
  const topicIds = new Set<string>();
  const stages: StageDef[] = [];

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
    const topics: TopicDef[] = [];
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
      topics.push({
        id: t.id,
        title: t.title as Text,
        detail: t.detail as Text,
        why: t.why as Text,
        where: t.where as Text,
        ...(typeof t.href === "string" ? { href: t.href } : {}),
      });
    }
    stages.push({
      id: s.id,
      index: s.index,
      title: s.title as Text,
      when: s.when as Text,
      summary: s.summary as Text,
      why: s.why as Text,
      ...(isText(s.build) ? { build: s.build } : {}),
      source: {
        label: source.label as Text,
        href: source.href as string,
        note: source.note as Text,
      },
      practice: {
        label: practice.label as Text,
        href: practice.href as string,
        note: practice.note as Text,
      },
      topics,
    });
  }

  const pack: TrackPack = {
    version: 1,
    slug: o.slug,
    nav: o.nav as Text,
    ui: {
      eyebrow: ui.eyebrow as Text,
      title: ui.title as Text,
      lead: ui.lead as Text,
      read: ui.read as Text,
      make: ui.make as Text,
      study: ui.study as Text,
      what: ui.what as Text,
      why: ui.why as Text,
      where: ui.where as Text,
      practice: ui.practice as Text,
      done: ui.done as Text,
      reopen: ui.reopen as Text,
      fold: ui.fold as Text,
      reset: ui.reset as Text,
      resetArmed: ui.resetArmed as Text,
      of: ui.of as Text,
      day,
    },
    stages,
  };

  return { ok: true, pack };
}

/** Guide for AI / authors. Stripped on import; download only. */
export type TrackPackAuthoring = {
  use: string;
  layout: string;
  voice: string;
  budgets: string;
  stages: string;
  topics: string;
  links: string;
  do_not: string;
};

export type TrackPackDownload = TrackPack & { _authoring: TrackPackAuthoring };

export function trackPackAuthoring(): TrackPackAuthoring {
  return {
    use: "Replace slug/nav/ui/stages with a real contour. Keep _authoring out of the final upload or leave it: import strips it. Every string is {ru,en}. UI chrome labels (read/make/study/what/why/where/practice/done/fold/reset/of) stay short like the sample. The board layout is fixed: hero, day strip, then stage cards with progress, study/why, build box, two link rows, checkbox topics.",
    layout:
      "Hero: ui.eyebrow (mono accent), ui.title (display), ui.lead (muted). Day strip: ui.day[] as 3 cards, k = time, v = what that slice is for. Stage card: index + title + when; copy.study + summary; copy.why + why; accent build box (copy.make + stage.build); grid of source (copy.read) and practice (copy.practice); topics as check rows with what/why/where and optional href. Closed stage folds to a compact reopen row.",
    voice:
      "Match existing roadmaps (cto / applied / contour): concrete profession, plain words, artifact on every stage, no course fluff, no motivational slogans. Lead names who this is for, how many stages, what they leave with, and that a check closes a topic. Stage summary teaches; stage.why ends with the file/artifact goal. Topic detail = definition in your own words; why = failure mode if skipped; where = exact place (file, section, tool), not a vague 'google it'.",
    budgets:
      "ui.lead: 2-4 sentences. stage.summary: 3-5 sentences. stage.why: 1-2 sentences ending with the artifact. stage.build: 1-3 sentences naming the file and what is inside. source.note / practice.note: what to take from the link, what to skip. topic.title: 2-5 words. topic.detail: 2-4 sentences. topic.why / where: 1-2 sentences each. Prefer 3 day cards. Prefer 8-15 stages, 3-5 topics per stage.",
    stages:
      "id: kebab unique. index: '01'.. zero-padded. title: short skill name. when: weeks or phase. Always set build. source = reading/watching; practice = hands-on. Real https URLs only.",
    topics:
      "id unique across the whole pack (prefix with stage id). Optional href when a deep link helps; host shows under the topic. Closing all topics folds the stage.",
    links:
      "source.label / practice.label = name of the material. href must be http(s). Notes tell the learner which section to use, not 'read the whole book'.",
    do_not:
      "Do not invent layout fields. Do not write UI explanations ('this button closes the block'). Do not use em/en dashes. Do not paste marketing blurbs. Do not leave placeholder 'TODO' / 'lorem'. Do not reuse topic ids. Do not put secrets or private names in examples.",
  };
}

export function trackPackTemplate(): TrackPackDownload {
  return {
    _authoring: trackPackAuthoring(),
    version: 1,
    slug: "lead-starter",
    nav: { ru: "Лид старт", en: "Lead starter" },
    ui: {
      eyebrow: { ru: "Лидерство", en: "Leadership" },
      title: { ru: "Стартовый контур лида", en: "Lead starter track" },
      lead: {
        ru: "Профессия: тимлид на своей команде или пет-проекте. Не «просто старший разработчик». 2 учебных этапа в этом файле показывают плотность текста как у боевых контуров: роль и 1:1. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается. Перед загрузкой замени slug и допиши остальные этапы.",
        en: "The profession: a tech lead on your team or a pet project. Not just a senior engineer. The 2 sample stages show the same text density as live tracks: role and 1:1s. A check closes a topic. When the topics in a block are done, the block folds itself. Before upload, change the slug and add the rest of the stages.",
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
        {
          k: { ru: "60 мин", en: "60 min" },
          v: { ru: "Текст этапа, потом абзац своими словами", en: "Stage text, then a paragraph in your own words" },
        },
        {
          k: { ru: "120 мин", en: "120 min" },
          v: {
            ru: "Артефакт этапа на своей команде или пет-проекте",
            en: "The stage artifact on your team or a pet project",
          },
        },
        {
          k: { ru: "30 мин", en: "30 min" },
          v: { ru: "Что не сошлось с текстом", en: "What did not match the text" },
        },
      ],
    },
    stages: [
      {
        id: "role",
        index: "01",
        title: { ru: "Роль и границы", en: "Role and boundaries" },
        when: { ru: "Недели 1-2", en: "Weeks 1-2" },
        summary: {
          ru: "Tech lead тянет технику и людей в одном потоке. Пока зона не записана, каждое срочное дело становится «твоим» по умолчанию. Роль это не должность в Slack, а список решений, которые ты берёшь и от которых отказываешься.",
          en: "A tech lead owns tech and people in one stream. Until the zone is written down, every urgent item becomes yours by default. The role is not a Slack title; it is the list of decisions you take and the ones you refuse.",
        },
        why: {
          ru: "Без one-pager роли ты берёшь чужую работу и не эскалируешь вовремя. Цель этапа: role.md с зоной, границами и тремя решениями.",
          en: "Without a role one-pager you take other people's work and escalate too late. The goal: role.md with the zone, the limits, and three decisions.",
        },
        build: {
          ru: "role.md на одну страницу: зона (люди / поставка / технология), что твоё, что нет, кому эскалируешь. Три примера решений за месяц. Без чужих имён, если нельзя.",
          en: "role.md on one page: zone (people / delivery / technology), what is yours, what is not, who you escalate to. Three decision examples from the month. No private names you cannot share.",
        },
        source: {
          label: { ru: "Google re:Work - Managers", en: "Google re:Work - Managers" },
          href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/",
          note: {
            ru: "Managers guide. Бери определение роли и список ожиданий. Не конспектируй всё подряд.",
            en: "Managers guide. Take the manager role definition and the expectations list. Do not outline everything.",
          },
        },
        practice: {
          label: { ru: "Staff Eng archetypes", en: "Staff Eng archetypes" },
          href: "https://staffeng.com/guides/staff-archetypes/",
          note: {
            ru: "Зеркало: чем твой день похож на tech lead / right hand и чем нет. Пишешь только про себя в role.md.",
            en: "A mirror: how your day looks like tech lead / right hand and how it does not. Write only about yourself in role.md.",
          },
        },
        topics: [
          {
            id: "role-zone",
            title: { ru: "Зона на одной странице", en: "A one-page zone" },
            detail: {
              ru: "Зона это три столбца: люди, поставка, технология. В каждом - что ты решаешь сам и что только рекомендуешь.",
              en: "The zone is three columns: people, delivery, technology. In each - what you decide alone and what you only recommend.",
            },
            why: {
              ru: "Иначе каждый срочный тикет становится «твоей» задачей по умолчанию.",
              en: "Otherwise every urgent ticket becomes your job by default.",
            },
            where: {
              ru: "role.md, верх страницы. Не слайд на десять экранов.",
              en: "role.md, top of the page. Not a ten-slide deck.",
            },
          },
          {
            id: "role-edge",
            title: { ru: "Что не твоё", en: "What is not yours" },
            detail: {
              ru: "Граница это список дел, которые ты сознательно не берёшь: чужой roadmap без запроса, личный код вместо делегирования, HR-процесс без мандата.",
              en: "A boundary is a list of work you refuse on purpose: someone else's roadmap without a request, personal coding instead of delegation, an HR process without a mandate.",
            },
            why: {
              ru: "Лид без границ выгорает и оставляет команду без роста.",
              en: "A lead without boundaries burns out and leaves the team without growth.",
            },
            where: {
              ru: "Второй блок role.md, пять строк максимум.",
              en: "Second block in role.md, five lines max.",
            },
          },
          {
            id: "role-escalation",
            title: { ru: "Кому эскалируешь", en: "Who you escalate to" },
            detail: {
              ru: "Эскалация это имя роли и триггер: бюджет, конфликт, юридический риск, блокер дольше N дней.",
              en: "Escalation is a role name and a trigger: budget, conflict, legal risk, a blocker longer than N days.",
            },
            why: {
              ru: "Без триггера эскалация превращается в жалобу или молчание.",
              en: "Without a trigger, escalation becomes a complaint or silence.",
            },
            where: {
              ru: "role.md, таблица триггер → кому.",
              en: "role.md, a trigger → who table.",
            },
            href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/",
          },
          {
            id: "role-decisions",
            title: { ru: "Три решения месяца", en: "Three decisions this month" },
            detail: {
              ru: "Записываешь три решения: контекст, вариант, исход. Хотя бы одно - отказ что-то делать.",
              en: "You write three decisions: context, choice, outcome. At least one is a refusal to do something.",
            },
            why: {
              ru: "Роль видна по решениям, не по должности в Slack.",
              en: "The role shows in decisions, not in a Slack title.",
            },
            where: {
              ru: "Низ role.md. Без секретных данных клиентов.",
              en: "Bottom of role.md. No secret client data.",
            },
          },
        ],
      },
      {
        id: "ones",
        index: "02",
        title: { ru: "1:1 и фидбек", en: "1:1s and feedback" },
        when: { ru: "Недели 3-4", en: "Weeks 3-4" },
        summary: {
          ru: "1:1 это регулярная встреча про человека и работу, не статус задач. Фидбек это факт + эффект + просьба. Без записи договорённости исчезают через неделю.",
          en: "A 1:1 is a recurring meeting about the person and the work, not a task status. Feedback is fact + effect + ask. Without notes, agreements vanish in a week.",
        },
        why: {
          ru: "Команда без 1:1 узнаёт новости из коридора. Цель: ones.md со шаблоном, тремя сессиями и одним фидбеком.",
          en: "A team without 1:1s hears news from the hallway. The goal: ones.md with a template, three sessions, and one piece of feedback.",
        },
        build: {
          ru: "ones.md: шаблон 1:1 (повестка, блокеры, рост, договорённости). Три короткие записи реальных или учебных сессий. Один конкретный фидбек по факту.",
          en: "ones.md: a 1:1 template (agenda, blockers, growth, agreements). Three short notes from real or practice sessions. One concrete feedback on a fact.",
        },
        source: {
          label: { ru: "re:Work - 1:1s", en: "re:Work - 1:1s" },
          href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/one-on-ones/",
          note: {
            ru: "Раздел про one-on-ones. Бери структуру повестки, не корпоративный тон.",
            en: "The one-on-ones section. Take the agenda shape, not the corporate tone.",
          },
        },
        practice: {
          label: { ru: "Свой ones.md", en: "Your own ones.md" },
          href: "https://www.manager-tools.com/2024/04/manager-tools-one-ones-updated-part-1",
          note: {
            ru: "Три учебных или реальных 1:1 по шаблону. Пишешь только свои слова, чужие имена можно заменить.",
            en: "Three practice or real 1:1s from the template. Write your own words; swap private names if needed.",
          },
        },
        topics: [
          {
            id: "ones-template",
            title: { ru: "Шаблон 1:1", en: "A 1:1 template" },
            detail: {
              ru: "Повестка в четыре блока: как человек, блокеры работы, рост, договорённости. Время фиксированное, статус тикетов вынесен в другое место.",
              en: "An agenda in four blocks: how the person is, work blockers, growth, agreements. Fixed time; ticket status lives elsewhere.",
            },
            why: {
              ru: "Без шаблона 1:1 скатывается в разбор борда.",
              en: "Without a template the 1:1 collapses into a board review.",
            },
            where: {
              ru: "Верх ones.md. Один шаблон на всех, не десять версий.",
              en: "Top of ones.md. One template for everyone, not ten versions.",
            },
          },
          {
            id: "ones-notes",
            title: { ru: "Три записи", en: "Three notes" },
            detail: {
              ru: "После встречи три-пять строк: что услышали, что обещали, дата следующей. Не стенограмма.",
              en: "After the meeting, three to five lines: what you heard, what you promised, the next date. Not a transcript.",
            },
            why: {
              ru: "Память врёт через неделю. Запись держит договорённость.",
              en: "Memory lies after a week. The note holds the agreement.",
            },
            where: {
              ru: "ones.md, три коротких блока под шаблоном.",
              en: "ones.md, three short blocks under the template.",
            },
          },
          {
            id: "ones-feedback",
            title: { ru: "Один фидбек", en: "One piece of feedback" },
            detail: {
              ru: "Фидбек: факт (что увидели), эффект (на команду или поставку), просьба (что изменить). Без ярлыков характера.",
              en: "Feedback: fact (what you saw), effect (on the team or delivery), ask (what to change). No character labels.",
            },
            why: {
              ru: "«Будь внимательнее» не работает. Факт + просьба работает.",
              en: "Be more careful does not work. Fact plus ask does.",
            },
            where: {
              ru: "Низ ones.md или отдельная строка в записи сессии.",
              en: "Bottom of ones.md or a line inside a session note.",
            },
            href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/giving-feedback/",
          },
        ],
      },
    ],
  };
}
