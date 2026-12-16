import type { StageDef } from "./types";

export const stagesA: StageDef[] = [
  {
    id: "role",
    index: "01",
    title: { ru: "Роль и границы", en: "Role and boundaries" },
    when: { ru: "Недели 1-2", en: "Weeks 1-2" },
    summary: {
      ru: "Tech lead тянет технику и людей в одном потоке. EM отвечает за команду как систему. CTO отвечает за технологию продукта и оргконтур инженерии. Пока роли смешаны в одной голове, решения выглядят как «сделаю сам».",
      en: "A tech lead owns tech and people in one stream. An EM owns the team as a system. A CTO owns product technology and the engineering org shape. While the roles are mixed in one head, decisions look like I will just do it myself.",
    },
    why: {
      ru: "Без one-pager роли ты берёшь чужую работу и не эскалируешь вовремя. Цель этапа: role.md с зоной, границами и тремя решениями.",
      en: "Without a role one-pager you take other people's work and escalate too late. The goal: role.md with the zone, the limits, and three decisions.",
    },
    source: {
      label: { ru: "Google re:Work - Managers", en: "Google re:Work - Managers" },
      href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/",
      note: {
        ru: "re:Work, Managers guide. Бери определение роли менеджера и список ожиданий. Не конспектируй всё подряд.",
        en: "re:Work, Managers guide. Take the manager role definition and the expectations list. Do not outline everything.",
      },
    },
    practice: {
      label: { ru: "Свой role.md", en: "Your own role.md" },
      href: "https://staffeng.com/guides/staff-archetypes/",
      note: {
        ru: "Staff Eng archetypes как зеркало: чем твой день похож на tech lead / right hand / и чем нет. Пишешь только про себя.",
        en: "Staff Eng archetypes as a mirror: how your day looks like tech lead / right hand / and how it does not. Write only about yourself.",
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
          ru: "Граница это список дел, которые ты сознательно не берёшь: чужой roadmap продукта без запроса, личный код вместо делегирования, HR-процесс без мандата.",
          en: "A boundary is a list of work you refuse on purpose: someone else's product roadmap without a request, personal coding instead of delegation, an HR process without a mandate.",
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
    source: {
      label: { ru: "re:Work - 1:1s", en: "re:Work - 1:1s" },
      href: "https://rework.withgoogle.com/intl/en/guides/managers-guide/one-on-ones/",
      note: {
        ru: "Раздел про one-on-ones. Бери структуру повестки, не корпоративный тон.",
        en: "The one-on-ones section. Take the agenda shape, not the corporate tone.",
      },
    },
    practice: {
      label: { ru: "Три сессии", en: "Three sessions" },
      href: "https://www.manager-tools.com/2024/04/manager-tools-one-ones-updated-part-1",
      note: {
        ru: "Manager Tools Basics (обзор тем). Практика - на своей команде или учебном партнёре. Секреты людей в файл не кладёшь.",
        en: "Manager Tools Basics overview. Practice on your team or a practice partner. Do not put people's secrets in the file.",
      },
    },
    topics: [
      {
        id: "ones-template",
        title: { ru: "Шаблон 1:1", en: "A 1:1 template" },
        detail: {
          ru: "Четыре блока: как человек, блокеры работы, рост, договорённости до следующей встречи.",
          en: "Four blocks: how the person is, work blockers, growth, agreements until the next meeting.",
        },
        why: {
          ru: "Без каркаса 1:1 скатывается в разбор тикетов.",
          en: "Without a frame, a 1:1 collapses into ticket triage.",
        },
        where: {
          ru: "ones.md, первая страница.",
          en: "ones.md, first page.",
        },
      },
      {
        id: "ones-cadence",
        title: { ru: "Ритм, не случайность", en: "A rhythm, not a coincidence" },
        detail: {
          ru: "Слот в календаре на каждого. Отмена только с переносом в ту же неделю.",
          en: "A calendar slot per person. Cancel only with a same-week reschedule.",
        },
        why: {
          ru: "Сорванные 1:1 читаются как «ты не важен».",
          en: "Dropped 1:1s read as you do not matter.",
        },
        where: {
          ru: "Календарь + строка в ones.md со списком людей и днями.",
          en: "Calendar plus a line in ones.md with people and days.",
        },
      },
      {
        id: "ones-notes",
        title: { ru: "Три короткие записи", en: "Three short notes" },
        detail: {
          ru: "После встречи: 5-8 строк. Что услышали, что обещали, дата проверки.",
          en: "After the meeting: 5-8 lines. What you heard, what you promised, a check date.",
        },
        why: {
          ru: "Память лида врёт. Запись нет.",
          en: "A lead's memory lies. A note does not.",
        },
        where: {
          ru: "ones.md или личный сейф заметок. Не публичный канал.",
          en: "ones.md or a private notes vault. Not a public channel.",
        },
      },
      {
        id: "ones-feedback",
        title: { ru: "Фидбек по факту", en: "Feedback on a fact" },
        detail: {
          ru: "Один фидбек: ситуация, поведение, эффект, просьба на будущее. Без ярлыков характера.",
          en: "One feedback: situation, behavior, effect, ask for next time. No character labels.",
        },
        why: {
          ru: "Ярлык («ты токсичный») закрывает слух. Факт открывает действие.",
          en: "A label (you are toxic) closes the ear. A fact opens an action.",
        },
        where: {
          ru: "Блок Feedback в ones.md. Можно учебный сценарий.",
          en: "Feedback block in ones.md. A practice scenario is fine.",
        },
      },
    ],
  },
  {
    id: "hire",
    index: "03",
    title: { ru: "Найм и онбординг", en: "Hiring and onboarding" },
    when: { ru: "Недели 5-6", en: "Weeks 5-6" },
    summary: {
      ru: "Scorecard это измеримые критерии роли до собеседований. 30-60-90 это план входа: что человек сдаёт к дате. Найм без scorecard спорит вкусами. Онбординг без плана оставляет новичка один на один с чатом.",
      en: "A scorecard is measurable role criteria before interviews. A 30-60-90 is an entry plan: what the person delivers by date. Hiring without a scorecard argues about taste. Onboarding without a plan leaves a new hire alone with chat.",
    },
    why: {
      ru: "Плохой найм дороже пустого слота. Цель: hire.md со scorecard и 30-60-90.",
      en: "A bad hire costs more than an empty seat. The goal: hire.md with a scorecard and a 30-60-90.",
    },
    source: {
      label: { ru: "re:Work - hiring", en: "re:Work - hiring" },
      href: "https://rework.withgoogle.com/intl/en/guides/hiring-checklist/",
      note: {
        ru: "Hiring checklist. Бери идею структурированного интервью и критериев, не бренд Google.",
        en: "Hiring checklist. Take structured interview and criteria ideas, not the Google brand.",
      },
    },
    practice: {
      label: { ru: "Scorecard одной роли", en: "One role scorecard" },
      href: "https://www.ycombinator.com/library/4H-how-to-hire-your-first-engineer",
      note: {
        ru: "YC How to Hire как доп. взгляд. Практика: закрытая вакансия или учебная роль в пет-проекте.",
        en: "YC How to Hire as a second view. Practice: a real closed role or a pet-project role.",
      },
    },
    topics: [
      {
        id: "hire-score",
        title: { ru: "Must / nice / red", en: "Must / nice / red" },
        detail: {
          ru: "Scorecard: обязательное, желательное, красные флаги. Каждый пункт проверяется вопросом или заданием.",
          en: "Scorecard: must-have, nice-to-have, red flags. Each item maps to a question or a task.",
        },
        why: {
          ru: "Без must команда нанимает «приятного» вместо нужного.",
          en: "Without must-haves the team hires someone pleasant instead of someone needed.",
        },
        where: {
          ru: "hire.md, таблица критериев.",
          en: "hire.md, criteria table.",
        },
      },
      {
        id: "hire-loop",
        title: { ru: "Одинаковый контур", en: "The same loop" },
        detail: {
          ru: "Один набор этапов для всех кандидатов роли. Оценки пишутся до общего обсуждения.",
          en: "One stage set for every candidate of the role. Scores are written before the group debrief.",
        },
        why: {
          ru: "Разный контур даёт несравнимые мнения.",
          en: "A different loop gives incomparable opinions.",
        },
        where: {
          ru: "hire.md, схема скрининг → интервью → решение.",
          en: "hire.md, screen → interview → decision diagram.",
        },
      },
      {
        id: "hire-306090",
        title: { ru: "30-60-90", en: "30-60-90" },
        detail: {
          ru: "К 30 дням: окружение и первый маленький шип. К 60: самостоятельный кусок. К 90: измеримый вклад и обратная связь.",
          en: "By day 30: environment and a first small ship. By 60: an independent slice. By 90: measurable impact and feedback.",
        },
        why: {
          ru: "Новичок без вех не понимает, успешен ли он.",
          en: "A new hire without milestones cannot tell if they are succeeding.",
        },
        where: {
          ru: "Вторая страница hire.md.",
          en: "Second page of hire.md.",
        },
      },
      {
        id: "hire-buddy",
        title: { ru: "Бадди и доступ", en: "Buddy and access" },
        detail: {
          ru: "Имя бадди, список доступов в день 1, первый PR в первую неделю.",
          en: "Buddy name, access list on day 1, first PR in week one.",
        },
        why: {
          ru: "Без доступов онбординг это театр.",
          en: "Without access, onboarding is theater.",
        },
        where: {
          ru: "Чеклист в конце hire.md.",
          en: "Checklist at the end of hire.md.",
        },
      },
    ],
  },
];
