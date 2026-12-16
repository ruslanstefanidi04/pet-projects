import type { Locale } from "@/shared/i18n";
import type { TrackCopy } from "@/shared/track-pack";
import { builds } from "./builds";
import { stages } from "./stages";
import type { Text } from "./types";

const ui = {
  ru: {
    eyebrow: "Учёба",
    title: "Как проходить контуры",
    lead: "Короткий контур про то, как учиться по остальным. Не профессия. Одна цель, один контур за раз, час фокуса без разрыва, галочка только после файла, что делать если застрял, разбор недели. Шесть этапов, около недели-двух. Практика важнее ещё одной статьи. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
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
      { k: "60 мин", v: "Один блок на одну тему, без паузы посередине. Второй час только если первый кончился файлом." },
      { k: "1 файл", v: "Важнее главы. Нет файла, нет галочки." },
      { k: "1 контур", v: "На неделю. Остальные вкладки не сегодня." },
    ],
  },
  en: {
    eyebrow: "Study",
    title: "How to go through the tracks",
    lead: "A short track about how to study the others. Not a profession. One aim, one track at a time, an hour of focus without a break, a check only after the file, what to do when you are stuck, a weekly review. Six stages, about one or two weeks. Practice beats one more article. A check closes a topic. When the topics in a block are done, the block folds itself.",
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
      { k: "60 min", v: "One block on one topic, no break in the middle. A second hour only if the first ended with a file." },
      { k: "1 file", v: "Beats a chapter. No file, no check." },
      { k: "1 track", v: "For the week. The other tabs are not today." },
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

export function studyCopy(locale: Locale): TrackCopy {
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
