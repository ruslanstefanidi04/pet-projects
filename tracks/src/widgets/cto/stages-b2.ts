import type { StageDef } from "./types";

export const stagesB2: StageDef[] = [
  {
    id: "stake",
    index: "10",
    title: { ru: "Стейкхолдеры", en: "Stakeholders" },
    when: { ru: "Недели 19-20", en: "Weeks 19-20" },
    summary: {
      ru: "Статус одной страницей: цель, прогресс, риск, просьба. Эскалация это заранее согласованный путь, не крик в общий чат. Лид переводит инженерный риск на язык решения для бизнеса.",
      en: "A one-page status: goal, progress, risk, ask. Escalation is a pre-agreed path, not a shout in a shared chat. A lead translates engineering risk into a decision language for the business.",
    },
    why: {
      ru: "Без короткого статуса тебя дергают каждый день. Цель: status.md и шаблон эскалации.",
      en: "Without a short status people poke you every day. The goal: status.md and an escalation template.",
    },
    source: {
      label: { ru: "Manager Tools - status", en: "Manager Tools ideas via public notes" },
      href: "https://www.manager-tools.com/map-universe",
      note: {
        ru: "Карта тем Manager Tools. Бери идею регулярного статуса, не подписку как обязательство.",
        en: "Manager Tools topic map. Take the idea of a regular status, not a subscription duty.",
      },
    },
    practice: {
      label: { ru: "Один статус стейкхолдеру", en: "One stakeholder status" },
      href: "https://www.atlassian.com/work-management/project-management/status-reports",
      note: {
        ru: "Заметки про status reports. Практика: одно реальное или учебное письмо/док.",
        en: "Notes on status reports. Practice: one real or practice note/doc.",
      },
    },
    topics: [
      {
        id: "stake-page",
        title: { ru: "Четыре поля статуса", en: "Four status fields" },
        detail: {
          ru: "Цель периода, что сдвинулось, главный риск, одна просьба (решение / ресурс / ожидание).",
          en: "Period goal, what moved, top risk, one ask (decision / resource / expectation).",
        },
        why: {
          ru: "Длинный статус не читают. Короткий без просьбы бесполезен.",
          en: "A long status is unread. A short one with no ask is useless.",
        },
        where: {
          ru: "status.md на одну страницу.",
          en: "status.md on one page.",
        },
      },
      {
        id: "stake-risk",
        title: { ru: "Риск на языке решения", en: "Risk in decision language" },
        detail: {
          ru: "Не «техдолг высокий», а «если не чиним X до даты, ломается Y / дорожает Z».",
          en: "Not tech debt is high, but if we do not fix X by date, Y breaks / Z gets expensive.",
        },
        why: {
          ru: "Жаргон инженерии не запускает решение у стейкхолдера.",
          en: "Engineering jargon does not trigger a stakeholder decision.",
        },
        where: {
          ru: "Поле Risk в status.md.",
          en: "Risk field in status.md.",
        },
      },
      {
        id: "stake-esc",
        title: { ru: "Шаблон эскалации", en: "Escalation template" },
        detail: {
          ru: "Когда эскалируем, кому, какой пакет фактов, какой ответ нужен к какой дате.",
          en: "When we escalate, to whom, which fact pack, which answer is needed by which date.",
        },
        why: {
          ru: "Эскалация без пакета выглядит как паника.",
          en: "Escalation without a pack looks like panic.",
        },
        where: {
          ru: "Второй блок status.md.",
          en: "Second block of status.md.",
        },
      },
      {
        id: "stake-send",
        title: { ru: "Отправка без воды", en: "Send without fluff" },
        detail: {
          ru: "Одно сообщение стейкхолдеру по шаблону. Приветствие короткое, суть сверху.",
          en: "One stakeholder message from the template. Short greeting, substance first.",
        },
        why: {
          ru: "Практика убивает страх «написать наверх».",
          en: "Practice kills the fear of writing upward.",
        },
        where: {
          ru: "Черновик или отправленное рядом со status.md.",
          en: "A draft or sent copy next to status.md.",
        },
      },
    ],
  },
  {
    id: "growth",
    index: "11",
    title: { ru: "Грейды и рост", en: "Ladders and growth" },
    when: { ru: "Недели 21-22", en: "Weeks 21-22" },
    summary: {
      ru: "Ladder описывает ожидаемое поведение уровней, не тайный клуб. План роста на 90 дней: навык, практика, сигнал готовности. Лид выращивает людей письменно, не намёками в курилке.",
      en: "A ladder describes expected level behavior, not a secret club. A 90-day growth plan: skill, practice, readiness signal. A lead grows people in writing, not with hints in the smoking area.",
    },
    why: {
      ru: "Без ladder повышение выглядит лотереей. Цель: growth.md с куском ladder и планом одного человека.",
      en: "Without a ladder, promotion looks like a lottery. The goal: growth.md with a ladder slice and one person's plan.",
    },
    source: {
      label: { ru: "eng-ladder examples", en: "eng-ladder examples" },
      href: "https://github.com/jorgef/engineeringladders",
      note: {
        ru: "Примеры engineering ladders. Бери структуру измерений, не копируй чужие уровни один в один.",
        en: "Engineering ladder examples. Take the dimension structure, do not copy levels one-to-one.",
      },
    },
    practice: {
      label: { ru: "План на 90 дней", en: "A 90-day plan" },
      href: "https://www.progression.fyi/",
      note: {
        ru: "Каталог progression frameworks. Практика: план роста для себя или человека из команды (без чужих тайн).",
        en: "Progression frameworks catalog. Practice: a growth plan for yourself or a teammate (no private secrets).",
      },
    },
    topics: [
      {
        id: "grow-ladder",
        title: { ru: "Три уровня рядом", en: "Three nearby levels" },
        detail: {
          ru: "Выписываешь уровень ниже, текущий, выше: поведение в коде, влиянии, лидерстве.",
          en: "You write the level below, current, above: behavior in code, influence, leadership.",
        },
        why: {
          ru: "Без соседей человек не видит следующий шаг.",
          en: "Without neighbors a person cannot see the next step.",
        },
        where: {
          ru: "Таблица в growth.md.",
          en: "A table in growth.md.",
        },
      },
      {
        id: "grow-skill",
        title: { ru: "Один навык", en: "One skill" },
        detail: {
          ru: "План на 90 дней целится в один навык, не в «стань сильнее во всём».",
          en: "A 90-day plan aims at one skill, not get better at everything.",
        },
        why: {
          ru: "Размытая цель не проверяется.",
          en: "A fuzzy goal cannot be checked.",
        },
        where: {
          ru: "Заголовок плана в growth.md.",
          en: "Plan title in growth.md.",
        },
      },
      {
        id: "grow-practice",
        title: { ru: "Практика в работе", en: "Practice in the work" },
        detail: {
          ru: "Где навык тренируется: конкретные задачи, ревью, фасилитация, дизайн-сессии.",
          en: "Where the skill is trained: concrete tasks, reviews, facilitation, design sessions.",
        },
        why: {
          ru: "Курс без применения в работе не двигает грейд.",
          en: "A course with no application at work does not move a level.",
        },
        where: {
          ru: "Список практик в плане.",
          en: "Practice list in the plan.",
        },
      },
      {
        id: "grow-signal",
        title: { ru: "Сигнал готовности", en: "Readiness signal" },
        detail: {
          ru: "Что увидят другие, когда навык есть: артефакт, поведение, результат.",
          en: "What others will see when the skill is there: artifact, behavior, result.",
        },
        why: {
          ru: "Без сигнала рост обсуждают ощущениями.",
          en: "Without a signal, growth is argued with feelings.",
        },
        where: {
          ru: "Строка Done looks like в growth.md.",
          en: "Done looks like line in growth.md.",
        },
      },
    ],
  },
  {
    id: "org",
    index: "12",
    title: { ru: "Оргдизайн", en: "Org design" },
    when: { ru: "Недели 23-24", en: "Weeks 23-24" },
    summary: {
      ru: "Сплит команды нужен, когда домен, нагрузка или bus factor уже ломают поставку. Platform-команда имеет смысл при повторяющейся боли многих команд. Сплит «потому что люди поругались» размножает хаос.",
      en: "A team split is needed when domain, load, or bus factor already breaks delivery. A platform team makes sense when many teams share the same pain. A split because people argued multiplies chaos.",
    },
    why: {
      ru: "CTO без оргмодели чинит структуру случайными наймами. Цель: org.md со схемой и решением.",
      en: "A CTO without an org model fixes structure with random hires. The goal: org.md with a map and a decision.",
    },
    source: {
      label: { ru: "Team Topologies overview", en: "Team Topologies overview" },
      href: "https://teamtopologies.com/key-concepts",
      note: {
        ru: "Ключевые типы команд. Бери язык stream / platform, не обязанность купить книгу сразу.",
        en: "Key team types. Take stream / platform language, not a duty to buy the book immediately.",
      },
    },
    practice: {
      label: { ru: "Схема и триггер", en: "Map and trigger" },
      href: "https://teamtopologies.com/",
      note: {
        ru: "Обзор сайта. Практика: нарисовать свою (или учебную) оргсхему и критерий сплита.",
        en: "Site overview. Practice: draw your (or a practice) org map and a split criterion.",
      },
    },
    topics: [
      {
        id: "org-map",
        title: { ru: "Текущая схема", en: "Current map" },
        detail: {
          ru: "Команды, домены, зависимости стрелками. Где очередь и где один человек-ключ.",
          en: "Teams, domains, dependency arrows. Where the queue is and where a single key person sits.",
        },
        why: {
          ru: "Без схемы спорят воображаемой структурой.",
          en: "Without a map people argue an imagined structure.",
        },
        where: {
          ru: "Рисунок или список в org.md.",
          en: "A drawing or list in org.md.",
        },
      },
      {
        id: "org-trigger",
        title: { ru: "Триггер сплита", en: "Split trigger" },
        detail: {
          ru: "Число: WIP, инциденты, ожидание ревью, доля времени на чужие домены.",
          en: "A number: WIP, incidents, review wait, share of time on foreign domains.",
        },
        why: {
          ru: "Триггер без числа срабатывает от настроения.",
          en: "A trigger without a number fires on mood.",
        },
        where: {
          ru: "Блок Trigger в org.md.",
          en: "Trigger block in org.md.",
        },
      },
      {
        id: "org-platform",
        title: { ru: "Platform или нет", en: "Platform or not" },
        detail: {
          ru: "Если боль одна и та же у двух+ команд - кандидат в platform. Если боль локальная - нет.",
          en: "If the same pain hits two+ teams - a platform candidate. If the pain is local - no.",
        },
        why: {
          ru: "Ложная platform-команда становится узким горлом.",
          en: "A fake platform team becomes a bottleneck.",
        },
        where: {
          ru: "Решение Platform? да/нет + почему в org.md.",
          en: "Platform? yes/no + why in org.md.",
        },
      },
      {
        id: "org-review",
        title: { ru: "Дата пересмотра", en: "Review date" },
        detail: {
          ru: "Если «пока не сплитуем» - дата, когда смотрим триггер снова.",
          en: "If we do not split yet - a date when the trigger is checked again.",
        },
        why: {
          ru: "«Пока» без даты становится навсегда.",
          en: "Not yet without a date becomes forever.",
        },
        where: {
          ru: "Календарь + строка в org.md.",
          en: "Calendar plus a line in org.md.",
        },
      },
    ],
  },
];
