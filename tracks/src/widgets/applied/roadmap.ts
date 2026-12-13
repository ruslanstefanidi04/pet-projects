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
    eyebrow: "Тестирование",
    title: "Автоматизация тестирования",
    lead: "Профессия: инженер по автоматизации тестирования. В профиле так и пишешь: QA Automation, Playwright. Не ручной тестировщик с короткого курса и не разработчик, который собирает платформу. 12 этапов, около года при 15-20 часах в неделю. Язык: TypeScript. Ты берёшь чужой продукт и ставишь автотесты: оплата, чужой доступ, красный прогон в CI. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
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
      { k: "15-20 ч", v: "В неделю. Если TypeScript и веб уже есть, первые этапы короче." },
      { k: "1 текст", v: "На этап, потом абзац своими словами." },
      { k: "1 практика", v: "На этап. Код и кейсы только свои." },
    ],
  },
  en: {
    eyebrow: "Testing",
    title: "Test automation",
    lead: "The profession: test automation engineer. On a profile you write QA Automation, Playwright. Not a manual tester from a short course, and not a developer who builds the platform. 12 stages, about a year at 15-20 hours a week. The language is TypeScript. You take someone else's product and add automated tests: payment, someone else's access, a red CI run. A check closes a topic. When the topics in a block are done, the block folds itself.",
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
      { k: "15-20 h", v: "A week. If you already have TypeScript and the web, the first stages are shorter." },
      { k: "1 text", v: "Per stage, then a paragraph in your own words." },
      { k: "1 practice", v: "Per stage. Code and cases are yours." },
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

export function appliedCopy(locale: Locale): TrackCopy {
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
