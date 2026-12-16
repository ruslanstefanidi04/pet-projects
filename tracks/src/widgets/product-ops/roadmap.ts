import type { Locale } from "@/shared/i18n";
import type { TrackCopy } from "@/shared/track-pack";
import { builds } from "./builds";
import { stagesA } from "./stages-a";
import { stagesA2 } from "./stages-a2";
import { stagesB1 } from "./stages-b1";
import { stagesB2 } from "./stages-b2";
import type { Text } from "./types";

const stages = [...stagesA, ...stagesA2, ...stagesB1, ...stagesB2];

const ui = {
  ru: {
    eyebrow: "Продакт-опс",
    title: "Система продукта",
    lead: "Профессия: product ops. В профиле так и пишешь: Product Operations. Не продакт-менеджер, который выбирает ставку, и не проджект, который двигает даты. 12 этапов, около 24 недель при 8-12 часах в неделю: роль, каденс, доска, спека, вход фидбека, события, запуск, разбор, эксперимент, статус, один источник правды, кейс квартала. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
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
      { k: "8-12 ч", v: "В неделю на этап. Доска и один документ, не новый продукт." },
      { k: "1 артефакт", v: "На этап: md-файл, который можно открыть без созвона." },
      { k: "1 сверка", v: "Раз в неделю: статус на доске и цифра в разборе про одно и то же." },
    ],
  },
  en: {
    eyebrow: "Product ops",
    title: "The product system",
    lead: "The profession: product ops. You write it that way on the profile: Product Operations. Not the product manager who picks the bet, and not the project manager who moves dates. 12 stages, about 24 weeks at 8-12 hours a week: role, cadence, board, spec, feedback intake, events, launch, review, experiment, status, one source of truth, a quarter case. A check closes a topic. When the topics in a block are done, the block folds itself.",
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
      { k: "8-12 h", v: "A week per stage. A board and one document, not a new product." },
      { k: "1 artifact", v: "Per stage: an md file someone can open without a call." },
      { k: "1 reconcile", v: "Once a week: the board status and the review number are about the same thing." },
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

export function productOpsCopy(locale: Locale): TrackCopy {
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
