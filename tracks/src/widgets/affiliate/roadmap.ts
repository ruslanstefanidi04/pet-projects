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
    eyebrow: "Аффилейт",
    title: "Медиабаинг и трекинг",
    lead: "Профессия: affiliate / media buyer с упором на трафик, офферы и сквозную аналитику. Не «арбитраж с одного канала в Telegram» и не маркетолог бренда без цифр. 15 этапов: цепочка, метрики, СНГ-контекст, источники, воронка, оффер, трекер, postback, subid, срезы, фрод, капы, финансы, комплаенс, портфолио. Галочка закрывает тему. Когда темы блока кончились, блок сам складывается.",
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
      { k: "10-15 ч", v: "В неделю на этап. Первые три можно плотнее, если метрики уже знаешь." },
      { k: "1 артефакт", v: "На этап: md-файл или скрин отчёта с подписью." },
      { k: "1 сверка", v: "Раз в неделю: трекер и кабинет сети сходятся по кликам." },
    ],
  },
  en: {
    eyebrow: "Affiliate",
    title: "Media buying and tracking",
    lead: "The profession: affiliate / media buyer focused on traffic, offers, and end-to-end analytics. Not one-channel Telegram arbitrage and not a brand marketer with no numbers. 15 stages: chain, metrics, CIS context, sources, funnel, offer, tracker, postback, subid, slices, fraud, caps, finance, compliance, portfolio. A check closes a topic. When the topics in a block are done, the block folds itself.",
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
      { k: "10-15 h", v: "A week per stage. The first three can be denser if you already know metrics." },
      { k: "1 artifact", v: "Per stage: an md file or a labeled report screenshot." },
      { k: "1 reconcile", v: "Once a week: tracker and network dashboard clicks match." },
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

export function affiliateCopy(locale: Locale): TrackCopy {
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