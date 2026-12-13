import type { Locale } from "@/shared/i18n";
import type { TrackCopy } from "@/shared/track-pack";
import { builds } from "./builds";
import { stagesA } from "./stages-a";
import { stagesA2 } from "./stages-a2";
import { stagesB1 } from "./stages-b1";
import { stagesB2 } from "./stages-b2";
import { stagesC } from "./stages-c";
import type { Text } from "./types";

const stages = [...stagesA, ...stagesA2, ...stagesB1, ...stagesB2, ...stagesC];

const ui = {
  ru: {
    eyebrow: "Лидерство",
    title: "Tech lead, EM, CTO",
    lead: "Профессия: тимлид, engineering manager, CTO. Не «просто старший разработчик». 15 этапов: роль, 1:1, найм, каденс, роудмап, продукт, фичи, техстратегия, качество, стейкхолдеры, рост людей, оргдизайн, операционка, личный контур, кейсы. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
    read: "Текст",
    make: "Сделать",
    study: "Что изучаем",
    what: "Что это",
    why: "Зачем",
    where: "Где смотреть",
    practice: "Практика",
    done: "Блок закрыт",
    reopen: "Открыть",
    fold: "Сложить блок",
    reset: "Сбросить галочки",
    resetArmed: "Нажми ещё раз, чтобы стереть",
    of: "из",
    day: [
      { k: "60 мин", v: "Текст этапа, абзац своими словами" },
      { k: "120 мин", v: "Артефакт этапа на своей команде или пет-проекте" },
      { k: "30 мин", v: "Что не сошлось с текстом" },
    ],
  },
  en: {
    eyebrow: "Leadership",
    title: "Tech lead, EM, CTO",
    lead: "The profession: tech lead, engineering manager, CTO. Not just a senior engineer. 15 stages: role, 1:1s, hiring, cadence, roadmap, product, features, tech strategy, quality, stakeholders, growth, org design, ops, personal OS, cases. A check closes a topic. When the topics in a block are done, the block folds itself.",
    read: "Text",
    make: "Make",
    study: "What you study",
    what: "What",
    why: "Why",
    where: "Where",
    practice: "Practice",
    done: "Block closed",
    reopen: "Open",
    fold: "Fold block",
    reset: "Reset checks",
    resetArmed: "Click again to erase",
    of: "of",
    day: [
      { k: "60 min", v: "The stage text, then a paragraph in your own words" },
      { k: "120 min", v: "The stage artifact on your team or a pet project" },
      { k: "30 min", v: "What did not match the text" },
    ],
  },
} as const;

function pick(text: Text, locale: Locale) {
  return text[locale];
}

function buildText(stage: { id: string; build?: Text }) {
  const text = stage.build ?? builds[stage.id];
  if (!text) throw new Error(`missing build: ${stage.id}`);
  return text;
}

export function ctoCopy(locale: Locale): TrackCopy {
  const strings = ui[locale];
  return {
    ...strings,
    day: strings.day.map((item) => ({ k: item.k, v: item.v })),
    stages: stages.map((stage) => ({
      id: stage.id,
      index: stage.index,
      title: pick(stage.title, locale),
      when: pick(stage.when, locale),
      summary: pick(stage.summary, locale),
      why: pick(stage.why, locale),
      build: pick(buildText(stage), locale),
      source: {
        label: pick(stage.source.label, locale),
        href: stage.source.href,
        note: pick(stage.source.note, locale),
      },
      practice: {
        label: pick(stage.practice.label, locale),
        href: stage.practice.href,
        note: pick(stage.practice.note, locale),
      },
      topics: stage.topics.map((topic) => ({
        id: topic.id,
        title: pick(topic.title, locale),
        detail: pick(topic.detail, locale),
        why: pick(topic.why, locale),
        where: pick(topic.where, locale),
        href: topic.href,
      })),
    })),
  };
}
