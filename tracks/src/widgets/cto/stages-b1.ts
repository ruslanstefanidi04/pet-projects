import type { StageDef } from "./types";

export const stagesB1: StageDef[] = [
  {
    id: "feature",
    index: "07",
    title: { ru: "Фича end-to-end", en: "Feature end-to-end" },
    when: { ru: "Недели 13-14", en: "Weeks 13-14" },
    summary: {
      ru: "Brief фичи держит проблему, пользователя, недельный slice и DoD. Тикет без brief размножает скрытый scope. Вне scope пишется явно, иначе оно просачивается через «заодно».",
      en: "A feature brief holds the problem, the user, a one-week slice, and DoD. A ticket without a brief breeds hidden scope. Out of scope is written explicitly, or it leaks through while we are at it.",
    },
    why: {
      ru: "Лид без brief управляет хаосом в Jira. Цель: feature.md на одну фичу.",
      en: "A lead without a brief manages Jira chaos. The goal: feature.md for one feature.",
    },
    source: {
      label: { ru: "Shape Up - shaping", en: "Shape Up - shaping" },
      href: "https://basecamp.com/shapeup/1.2-chapter-03",
      note: {
        ru: "Глава про shaping. Идея appetite и границ, не обязанность копировать термины.",
        en: "The shaping chapter. Appetite and boundaries, not a duty to copy the terms.",
      },
    },
    practice: {
      label: { ru: "Один brief", en: "One brief" },
      href: "https://basecamp.com/shapeup/1.3-chapter-04",
      note: {
        ru: "Advanced elements of shaping. Практика: brief на реальную или учебную фичу.",
        en: "Advanced elements of shaping. Practice: a brief for a real or practice feature.",
      },
    },
    topics: [
      {
        id: "feat-problem",
        title: { ru: "Проблема и кто страдает", en: "Problem and who hurts" },
        detail: {
          ru: "Одно предложение проблемы и роль пользователя. Не список хотелок.",
          en: "One problem sentence and a user role. Not a wish list.",
        },
        why: {
          ru: "Без боли команда полирует решение не той боли.",
          en: "Without the pain the team polishes the wrong solution.",
        },
        where: {
          ru: "Верх feature.md.",
          en: "Top of feature.md.",
        },
      },
      {
        id: "feat-slice",
        title: { ru: "Slice на неделю", en: "A one-week slice" },
        detail: {
          ru: "Самый тонкий кусок, который уже даёт ценность или учит. Не «фаза 1 из 12».",
          en: "The thinnest slice that already gives value or learning. Not phase 1 of 12.",
        },
        why: {
          ru: "Большой кусок прячет риск до конца.",
          en: "A fat slice hides risk until the end.",
        },
        where: {
          ru: "Блок Slice в feature.md.",
          en: "Slice block in feature.md.",
        },
      },
      {
        id: "feat-dod",
        title: { ru: "DoD короткий", en: "A short DoD" },
        detail: {
          ru: "Definition of Done: что должно быть правдой, чтобы сказать «готово» - тесты, доступ, мониторинг, дока.",
          en: "Definition of Done: what must be true to say done - tests, access, monitoring, docs.",
        },
        why: {
          ru: "Без DoD готово означает разное для QA, разраба и лида.",
          en: "Without DoD, done means different things to QA, eng, and lead.",
        },
        where: {
          ru: "Список из 4-6 пунктов в feature.md.",
          en: "A 4-6 item list in feature.md.",
        },
      },
      {
        id: "feat-out",
        title: { ru: "Вне scope", en: "Out of scope" },
        detail: {
          ru: "Три вещи, которые сознательно не входят в этот slice, даже если «логично рядом».",
          en: "Three things that stay out of this slice even if they feel nearby.",
        },
        why: {
          ru: "Незаписанный out-of-scope всё равно приедет в пятницу.",
          en: "Unwritten out-of-scope still arrives on Friday.",
        },
        where: {
          ru: "Блок Out в feature.md.",
          en: "Out block in feature.md.",
        },
      },
    ],
  },
  {
    id: "tech",
    index: "08",
    title: { ru: "Техстратегия и долг", en: "Tech strategy and debt" },
    when: { ru: "Недели 15-16", en: "Weeks 15-16" },
    summary: {
      ru: "ADR фиксирует решение и последствия. Долг без цены - это нытьё. Стратегия лида это набор явных ставок (что строим, что терпим, что выкидываем), а не слайд «микросервисы».",
      en: "An ADR records a decision and its consequences. Debt without a cost is whining. A lead's strategy is a set of explicit bets (build, tolerate, delete), not a microservices slide.",
    },
    why: {
      ru: "Без ADR команда заново спорит каждую неделю. Цель: tech.md с ADR и priced debt.",
      en: "Without ADRs the team re-argues every week. The goal: tech.md with an ADR and priced debt.",
    },
    source: {
      label: { ru: "ADR GitHub pages", en: "ADR GitHub pages" },
      href: "https://adr.github.io/",
      note: {
        ru: "Что такое Architecture Decision Record. Шаблон Context / Decision / Consequences.",
        en: "What an Architecture Decision Record is. Context / Decision / Consequences template.",
      },
    },
    practice: {
      label: { ru: "Один ADR", en: "One ADR" },
      href: "https://github.com/joelparkerhenderson/architecture-decision-record",
      note: {
        ru: "Примеры ADR. Практика: решение по стеку, хранилищу или границе сервиса на своём проекте.",
        en: "ADR examples. Practice: a stack, storage, or service-boundary decision on your project.",
      },
    },
    topics: [
      {
        id: "tech-adr",
        title: { ru: "ADR по шаблону", en: "ADR by template" },
        detail: {
          ru: "Контекст, решение, последствия (хорошие и плохие). Статус accepted.",
          en: "Context, decision, consequences (good and bad). Status accepted.",
        },
        why: {
          ru: "Решение в чате не находится через месяц.",
          en: "A chat decision is unfindable a month later.",
        },
        where: {
          ru: "Файл adr-NNN.md или секция в tech.md.",
          en: "File adr-NNN.md or a section in tech.md.",
        },
      },
      {
        id: "tech-debt",
        title: { ru: "Долг с ценой", en: "Debt with a price" },
        detail: {
          ru: "Пять пунктов: что болит, риск, часы или блокер поставки, идея фикса.",
          en: "Five items: what hurts, risk, hours or delivery blocker, fix idea.",
        },
        why: {
          ru: "Без цены долг всегда проигрывает новой фиче в споре.",
          en: "Without a price, debt always loses to a new feature in the argument.",
        },
        where: {
          ru: "Таблица в tech.md.",
          en: "A table in tech.md.",
        },
      },
      {
        id: "tech-bet",
        title: { ru: "Один пункт в план", en: "One item into the plan" },
        detail: {
          ru: "Самый дорогой долг попадает в Now/Next или получает дату «пока терпим».",
          en: "The costliest debt enters Now/Next or gets a tolerate until date.",
        },
        why: {
          ru: "Список без слота в роудмапе - украшение.",
          en: "A list with no roadmap slot is decoration.",
        },
        where: {
          ru: "Ссылка из tech.md в roadmap.md.",
          en: "A link from tech.md into roadmap.md.",
        },
      },
      {
        id: "tech-non",
        title: { ru: "Что не строим", en: "What we will not build" },
        detail: {
          ru: "Одна явная non-goal платформы или стека на квартал.",
          en: "One explicit platform or stack non-goal for the quarter.",
        },
        why: {
          ru: "Стратегия без non-goal расползается на всё интересное.",
          en: "A strategy without a non-goal spreads into everything interesting.",
        },
        where: {
          ru: "Строка Non-goals в tech.md.",
          en: "Non-goals line in tech.md.",
        },
      },
    ],
  },
  {
    id: "quality",
    index: "09",
    title: { ru: "Качество и инциденты", en: "Quality and incidents" },
    when: { ru: "Недели 17-18", en: "Weeks 17-18" },
    summary: {
      ru: "Bar ревью это правила «что должно быть в PR, иначе не мержим». Postmortem ищет системную причину и действия, не виноватого. Качество без инцидентного пути ломается в первый же прод-сбой.",
      en: "A review bar is the rule of what a PR must contain or it does not merge. A postmortem looks for system cause and actions, not a villain. Quality without an incident path breaks on the first prod failure.",
    },
    why: {
      ru: "Лид отвечает за планку, не за каждый комментарий в диффе. Цель: quality.md с bar и учебным postmortem.",
      en: "A lead owns the bar, not every diff comment. The goal: quality.md with a bar and a practice postmortem.",
    },
    source: {
      label: { ru: "Google SRE - postmortem", en: "Google SRE - postmortem" },
      href: "https://sre.google/sre-book/postmortem-culture/",
      note: {
        ru: "Postmortem culture. Blameless и actions. Не обязанность внедрять весь SRE.",
        en: "Postmortem culture. Blameless and actions. Not a duty to adopt all of SRE.",
      },
    },
    practice: {
      label: { ru: "Учебный postmortem", en: "A practice postmortem" },
      href: "https://sre.google/sre-book/example-postmortem/",
      note: {
        ru: "Пример postmortem. Практика: разбор своего инцидента или учебного сценария.",
        en: "Example postmortem. Practice: your incident or a practice scenario.",
      },
    },
    topics: [
      {
        id: "qual-bar",
        title: { ru: "Пять строк bar", en: "Five-line bar" },
        detail: {
          ru: "Что обязательно: тесты, миграции, флаги, мониторинг, размер PR. Что стопит мерж.",
          en: "What is required: tests, migrations, flags, monitoring, PR size. What blocks merge.",
        },
        why: {
          ru: "Без bar ревью зависит от настроения ревьюера.",
          en: "Without a bar, review depends on reviewer mood.",
        },
        where: {
          ru: "quality.md, блок Review bar.",
          en: "quality.md, Review bar block.",
        },
      },
      {
        id: "qual-timeline",
        title: { ru: "Timeline инцидента", en: "Incident timeline" },
        detail: {
          ru: "Время обнаружения, воздействия, фикса, коммуникации. Факты, не оценки людей.",
          en: "Detection, impact, fix, communication times. Facts, not people scores.",
        },
        why: {
          ru: "Без timeline спорят ощущениями.",
          en: "Without a timeline people argue feelings.",
        },
        where: {
          ru: "Секция Timeline в postmortem внутри quality.md.",
          en: "Timeline section of the postmortem inside quality.md.",
        },
      },
      {
        id: "qual-root",
        title: { ru: "Причина системная", en: "A system cause" },
        detail: {
          ru: "Root cause это дыра в процессе или защите, не «Вася забыл».",
          en: "Root cause is a hole in process or defense, not Vasya forgot.",
        },
        why: {
          ru: "Имя человека не чинит систему.",
          en: "A person's name does not fix the system.",
        },
        where: {
          ru: "Блок Cause в postmortem.",
          en: "Cause block in the postmortem.",
        },
      },
      {
        id: "qual-actions",
        title: { ru: "Actions с датами", en: "Actions with dates" },
        detail: {
          ru: "2-5 действий: владелец, срок, как проверим, что закрыто.",
          en: "2-5 actions: owner, due date, how we verify closed.",
        },
        why: {
          ru: "Postmortem без actions - блогпост.",
          en: "A postmortem without actions is a blog post.",
        },
        where: {
          ru: "Таблица actions в quality.md.",
          en: "Actions table in quality.md.",
        },
      },
    ],
  },
];
