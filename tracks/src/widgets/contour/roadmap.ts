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
    eyebrow: "Кибербезопасность",
    title: "Защита систем",
    lead: "Профессия: специалист по кибербезопасности, направление защита. В профиле так и пишешь: Cybersecurity, defensive. Не пентестер и не человек, который ищет дыры. 12 этапов, около 37 недель, четыре часа в день: сеть, доступ, своя ВМ, облако, журнал, что закрыть первым. Чужие системы не открывать. Дыру не воспроизводить. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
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
      { k: "70 мин", v: "Текст этапа, абзац своими словами" },
      { k: "140 мин", v: "Практика этапа, только своё" },
      { k: "30 мин", v: "Что не сошлось с текстом" },
    ],
  },
  en: {
    eyebrow: "Cybersecurity",
    title: "Defense",
    lead: "The profession: cybersecurity specialist, defense. On a profile you write Cybersecurity, defensive. Not a pentester and not someone who hunts for holes. 12 stages, about 37 weeks, four hours a day: the network, access, your own VM, the cloud, the log, what to close first. Do not open other people's systems. Do not reproduce a bug. A check closes a topic. When the topics in a block are done, the block folds itself.",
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
      { k: "70 min", v: "The stage text, then a paragraph in your own words" },
      { k: "140 min", v: "The stage practice, on your own systems" },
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

export function contourCopy(locale: Locale): TrackCopy {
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
