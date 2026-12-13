import type { StageDef } from "./types";

export const stagesA2: StageDef[] = [
  {
    id: "cadence",
    index: "04",
    title: { ru: "Ритуалы поставки", en: "Delivery rituals" },
    when: { ru: "Недели 7-8", en: "Weeks 7-8" },
    summary: {
      ru: "Каденс это повторяемый ритм: планирование куска, демо результата, ретро улучшений. Scrum и kanban здесь инструменты, не религия. Если ритуал не меняет поведение на следующей неделе, это совещание, не каденс.",
      en: "Cadence is a repeating rhythm: plan a slice, demo a result, retro an improvement. Scrum and kanban are tools here, not a religion. If a ritual does not change next week's behavior, it is a meeting, not a cadence.",
    },
    why: {
      ru: "Без ритма команда живёт в тушении. Цель: cadence.md с расписанием и одним ретро с владельцами.",
      en: "Without rhythm the team lives in firefighting. The goal: cadence.md with a schedule and one retro with owners.",
    },
    source: {
      label: { ru: "Atlassian team playbook", en: "Atlassian team playbook" },
      href: "https://www.atlassian.com/team-playbook/plays",
      note: {
        ru: "Plays: retrospective, standup. Бери структуру фасилитации, не бренд.",
        en: "Plays: retrospective, standup. Take facilitation structure, not the brand.",
      },
    },
    practice: {
      label: { ru: "Одно ретро", en: "One retro" },
      href: "https://retrospectivewiki.org/index.php?title=Main_Page",
      note: {
        ru: "Форматы ретро. Практика на своей команде или учебной группе пет-проекта.",
        en: "Retro formats. Practice on your team or a pet-project group.",
      },
    },
    topics: [
      {
        id: "cad-plan",
        title: { ru: "План куска", en: "Plan a slice" },
        detail: {
          ru: "Планирование отвечает: что будет готово к демо, что явно вне. Не переписывание бэклога на три месяца.",
          en: "Planning answers: what will be demo-ready, what is explicitly out. Not rewriting a three-month backlog.",
        },
        why: {
          ru: "План без границы scope расползается в середине недели.",
          en: "A plan with no scope edge melts mid-week.",
        },
        where: {
          ru: "cadence.md, блок Plan.",
          en: "cadence.md, Plan block.",
        },
      },
      {
        id: "cad-demo",
        title: { ru: "Демо результата", en: "Demo the result" },
        detail: {
          ru: "Демо показывает работающее поведение, не слайд. Зрители - те, кому нужен исход, не вся компания.",
          en: "A demo shows working behavior, not a slide. Audience is who needs the outcome, not the whole company.",
        },
        why: {
          ru: "Без демо «готово» значит «запушено».",
          en: "Without a demo, done means pushed.",
        },
        where: {
          ru: "Запись даты демо и ссылки на артефакт в cadence.md.",
          en: "Demo date and artifact link in cadence.md.",
        },
      },
      {
        id: "cad-retro",
        title: { ru: "Ретро с владельцами", en: "Retro with owners" },
        detail: {
          ru: "Три действия максимум. У каждого имя и дата. Старые открытые пункты видны до новых.",
          en: "Three actions max. Each has a name and a date. Old open items show before new ones.",
        },
        why: {
          ru: "Ретро без владельцев это групповая жалоба.",
          en: "A retro without owners is a group complaint.",
        },
        where: {
          ru: "Таблица actions в cadence.md.",
          en: "Actions table in cadence.md.",
        },
      },
      {
        id: "cad-facil",
        title: { ru: "Кто ведёт", en: "Who facilitates" },
        detail: {
          ru: "Фасилитатор ритуала ротируется или явно назначен. Лид не обязан вести всё.",
          en: "The ritual facilitator rotates or is named. The lead does not have to run everything.",
        },
        why: {
          ru: "Один ведущий навсегда делает ритуал хрупким.",
          en: "One forever facilitator makes the ritual fragile.",
        },
        where: {
          ru: "Строка facilitator в расписании cadence.md.",
          en: "Facilitator line in the cadence.md schedule.",
        },
      },
    ],
  },
  {
    id: "roadmap",
    index: "05",
    title: { ru: "Приоритеты и роудмап", en: "Priorities and roadmap" },
    when: { ru: "Недели 9-10", en: "Weeks 9-10" },
    summary: {
      ru: "Роудмап это обещание порядка, не список желаний. Now / next / later / no заставляет сказать «нет». Приоритет без expected outcome - это название тикета в красивой рамке.",
      en: "A roadmap is an order promise, not a wish list. Now / next / later / no forces a no. A priority without an expected outcome is a ticket title in a pretty frame.",
    },
    why: {
      ru: "Без явного «нет» команда делает всё по чуть-чуть. Цель: roadmap.md на квартал.",
      en: "Without an explicit no the team does everything a little. The goal: roadmap.md for the quarter.",
    },
    source: {
      label: { ru: "Shape Up - betting", en: "Shape Up - betting" },
      href: "https://basecamp.com/shapeup/1.5-chapter-05",
      note: {
        ru: "Глава про betting table. Идея ставок и отказа, не обязанность внедрять Shape Up целиком.",
        en: "The betting table chapter. The idea of bets and refusal, not a duty to adopt all of Shape Up.",
      },
    },
    practice: {
      label: { ru: "Доска Now/Next/Later/No", en: "A Now/Next/Later/No board" },
      href: "https://basecamp.com/shapeup",
      note: {
        ru: "Обзор Shape Up. Практика: переложить текущие инициативы в четыре колонки.",
        en: "Shape Up overview. Practice: move current initiatives into four columns.",
      },
    },
    topics: [
      {
        id: "road-columns",
        title: { ru: "Четыре колонки", en: "Four columns" },
        detail: {
          ru: "Now - в работе. Next - следующий слот. Later - важно, но не сейчас. No - сознательный отказ с причиной.",
          en: "Now - in flight. Next - next slot. Later - important, not now. No - a deliberate refusal with a reason.",
        },
        why: {
          ru: "Колонка No снимает повторные споры.",
          en: "The No column stops the same argument returning.",
        },
        where: {
          ru: "roadmap.md или доска, скрин/таблица в файле.",
          en: "roadmap.md or a board, screenshot/table in the file.",
        },
      },
      {
        id: "road-outcome",
        title: { ru: "Outcome, не задача", en: "Outcome, not a task" },
        detail: {
          ru: "Пункт пишется как изменение для пользователя или системы, не как «сделать API».",
          en: "An item is written as a change for a user or system, not as build an API.",
        },
        why: {
          ru: "Задача маскирует, зачем работа нужна.",
          en: "A task hides why the work matters.",
        },
        where: {
          ru: "Три пункта Now/Next с outcome в roadmap.md.",
          en: "Three Now/Next items with outcomes in roadmap.md.",
        },
      },
      {
        id: "road-capacity",
        title: { ru: "Ёмкость честная", en: "Honest capacity" },
        detail: {
          ru: "В Now не больше, чем команда реально тянет с учётом саппорта и отпусков.",
          en: "Now holds no more than the team can carry with support and leave included.",
        },
        why: {
          ru: "Переполненный Now это враньё календарю.",
          en: "An overflowing Now lies to the calendar.",
        },
        where: {
          ru: "Строка capacity в roadmap.md.",
          en: "Capacity line in roadmap.md.",
        },
      },
      {
        id: "road-review",
        title: { ru: "Пересмотр даты", en: "A review date" },
        detail: {
          ru: "Дата, когда колонки пересматривают вместе со стейкхолдером. Не «когда будет минутка».",
          en: "A date when columns are reviewed with the stakeholder. Not whenever we have a minute.",
        },
        why: {
          ru: "Без даты роудмап гниёт и все делают вид, что он живой.",
          en: "Without a date the roadmap rots while everyone pretends it is alive.",
        },
        where: {
          ru: "Календарь + дата в шапке roadmap.md.",
          en: "Calendar plus the date in the roadmap.md header.",
        },
      },
    ],
  },
  {
    id: "product",
    index: "06",
    title: { ru: "Продукт для CTO", en: "Product for a CTO" },
    when: { ru: "Недели 11-12", en: "Weeks 11-12" },
    summary: {
      ru: "Лид инженерии читает продукт через метрики и discovery, не через вкус дизайна. Success metric говорит, что улучшили. Health metric говорит, что не сломали. Гипотеза без способа убить её - это мнение.",
      en: "An engineering lead reads product through metrics and discovery, not design taste. A success metric says what improved. A health metric says what did not break. A hypothesis with no kill switch is an opinion.",
    },
    why: {
      ru: "Без метрик спорят про кнопки. Цель: product.md с метриками, заметками discovery и гипотезой.",
      en: "Without metrics people argue about buttons. The goal: product.md with metrics, discovery notes, and a hypothesis.",
    },
    source: {
      label: { ru: "SVPG - discovery", en: "SVPG - discovery" },
      href: "https://www.svpg.com/product-discovery-basics/",
      note: {
        ru: "Product discovery basics. Идея проверки до большой разработки.",
        en: "Product discovery basics. The idea of validating before a big build.",
      },
    },
    practice: {
      label: { ru: "Пять заметок discovery", en: "Five discovery notes" },
      href: "https://www.svpg.com/",
      note: {
        ru: "Обзор SVPG. Практика: пять коротких интервью/сессий по одной фиче или пет-проекту.",
        en: "SVPG overview. Practice: five short interviews/sessions on one feature or pet project.",
      },
    },
    topics: [
      {
        id: "prod-success",
        title: { ru: "Метрика успеха", en: "Success metric" },
        detail: {
          ru: "Одна цифра или доля, которая должна сдвинуться, если фича сработала.",
          en: "One number or rate that should move if the feature worked.",
        },
        why: {
          ru: "Без неё «запустили» путают с «помогло».",
          en: "Without it, shipped is confused with helped.",
        },
        where: {
          ru: "product.md, строка success.",
          en: "product.md, success line.",
        },
      },
      {
        id: "prod-health",
        title: { ru: "Метрика здоровья", en: "Health metric" },
        detail: {
          ru: "Что не должно ухудшиться: ошибки, время, отток, нагрузка поддержки.",
          en: "What must not get worse: errors, latency, churn, support load.",
        },
        why: {
          ru: "Рост одной метрики ценой пожара в другой - плохая победа.",
          en: "Growing one metric by lighting another on fire is a bad win.",
        },
        where: {
          ru: "product.md, строка health.",
          en: "product.md, health line.",
        },
      },
      {
        id: "prod-notes",
        title: { ru: "Пять заметок", en: "Five notes" },
        detail: {
          ru: "У каждой заметки: кто, боль, цитата или факт, вывод. Не стенограмма.",
          en: "Each note: who, pain, quote or fact, takeaway. Not a transcript.",
        },
        why: {
          ru: "Discovery без записи испаряется в споре у доски.",
          en: "Discovery without notes evaporates in a whiteboard fight.",
        },
        where: {
          ru: "Список в product.md.",
          en: "A list in product.md.",
        },
      },
      {
        id: "prod-kill",
        title: { ru: "Как убить гипотезу", en: "How to kill the hypothesis" },
        detail: {
          ru: "Одно наблюдение или порог, после которого фичу не делаете или режете scope.",
          en: "One observation or threshold after which you do not build or you cut scope.",
        },
        why: {
          ru: "Гипотеза без смерти живёт вечно в бэклоге.",
          en: "A hypothesis that cannot die lives forever in the backlog.",
        },
        where: {
          ru: "Блок Kill switch в product.md.",
          en: "Kill switch block in product.md.",
        },
      },
    ],
  },
];
