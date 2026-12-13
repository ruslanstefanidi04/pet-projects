import type { StageDef } from "./types";

export const stagesC: StageDef[] = [
  {
    id: "ops",
    index: "13",
    title: { ru: "Операционка", en: "Operations" },
    when: { ru: "Недели 25-26", en: "Weeks 25-26" },
    summary: {
      ru: "OKR или цели квартала связывают инженерную работу с исходом. Бюджет времени и денег делает trade-off видимым. Build vs buy решается критериями (скорость, контроль, стоимость владения), не модой.",
      en: "OKRs or quarter goals tie engineering work to an outcome. A time and money budget makes the trade-off visible. Build vs buy is decided by criteria (speed, control, ownership cost), not fashion.",
    },
    why: {
      ru: "Без операционки стратегия остаётся постером. Цель: ops.md с целями, бюджетом и одним build/buy.",
      en: "Without ops, strategy stays a poster. The goal: ops.md with goals, a budget, and one build/buy.",
    },
    source: {
      label: { ru: "What Matters - OKR basics", en: "What Matters - OKR basics" },
      href: "https://www.whatmatters.com/faqs/okr-meaning-definition-example",
      note: {
        ru: "Определение OKR и пример. Не обязанность внедрять корпоративный ритуал целиком.",
        en: "OKR definition and example. Not a duty to adopt the full corporate ritual.",
      },
    },
    practice: {
      label: { ru: "Три цели квартала", en: "Three quarter goals" },
      href: "https://www.whatmatters.com/",
      note: {
        ru: "Обзор What Matters. Практика: три цели на свой контур + одно решение make/buy.",
        en: "What Matters overview. Practice: three goals for your scope plus one make/buy decision.",
      },
    },
    topics: [
      {
        id: "ops-okr",
        title: { ru: "Три цели", en: "Three goals" },
        detail: {
          ru: "Цель + как измерить. Не больше трёх на контур лида.",
          en: "Goal + how you measure. No more than three for the lead's scope.",
        },
        why: {
          ru: "Десять OKR = ноль фокуса.",
          en: "Ten OKRs means zero focus.",
        },
        where: {
          ru: "Список в ops.md.",
          en: "A list in ops.md.",
        },
      },
      {
        id: "ops-budget",
        title: { ru: "Грубый бюджет", en: "A rough budget" },
        detail: {
          ru: "Люди/недели и деньги на инструменты или подряд. Куда уходит 100% ёмкости.",
          en: "People/weeks and money for tools or vendors. Where 100% of capacity goes.",
        },
        why: {
          ru: "Без бюджета «да» ничему не стоит.",
          en: "Without a budget, yes costs nothing.",
        },
        where: {
          ru: "Таблица capacity в ops.md.",
          en: "Capacity table in ops.md.",
        },
      },
      {
        id: "ops-buy",
        title: { ru: "Build vs buy", en: "Build vs buy" },
        detail: {
          ru: "Одно решение: критерии, вариант, почему, цена ошибки.",
          en: "One decision: criteria, choice, why, cost of being wrong.",
        },
        why: {
          ru: "Случайный build размножает поддержку. Случайный buy размножает vendor lock.",
          en: "A random build multiplies support. A random buy multiplies vendor lock.",
        },
        where: {
          ru: "Блок Buy в ops.md.",
          en: "Buy block in ops.md.",
        },
      },
      {
        id: "ops-check",
        title: { ru: "Дата проверки", en: "Check date" },
        detail: {
          ru: "Когда смотрите цели и бюджет снова. Не «в конце года».",
          en: "When goals and budget are reviewed again. Not end of year.",
        },
        why: {
          ru: "Операционка без даты проверки гниёт как роудмап без review.",
          en: "Ops without a check date rots like a roadmap without review.",
        },
        where: {
          ru: "Шапка ops.md + календарь.",
          en: "ops.md header plus calendar.",
        },
      },
    ],
  },
  {
    id: "personal",
    index: "14",
    title: { ru: "Личный контур лида", en: "A lead's personal OS" },
    when: { ru: "Недели 27-28", en: "Weeks 27-28" },
    summary: {
      ru: "Недельный OS лида: фокус, 1:1, письмо, глубокая работа. Письменные решения снимают повторные споры с собой. Без личного каденса лид живёт во входящих других людей.",
      en: "A lead's weekly OS: focus, 1:1s, writing, deep work. Written decisions stop re-arguing with yourself. Without a personal cadence a lead lives in other people's inbox.",
    },
    why: {
      ru: "Методологии команды не спасают, если личный день рваный. Цель: os.md и журнал из пяти решений.",
      en: "Team methods do not save a shredded personal day. The goal: os.md and a journal of five decisions.",
    },
    source: {
      label: { ru: "Cal Newport - deep work ideas", en: "Cal Newport - deep work ideas" },
      href: "https://www.calnewport.com/blog/2016/06/18/deep-work-rules-for-focused-success-in-a-distracted-world/",
      note: {
        ru: "Идея deep work блоками. Не обязанность купить все книги автора.",
        en: "The idea of deep work in blocks. Not a duty to buy every book by the author.",
      },
    },
    practice: {
      label: { ru: "Неделя по OS", en: "A week on the OS" },
      href: "https://www.calnewport.com/blog/",
      note: {
        ru: "Блог как доп. чтение. Практика: прожить одну неделю по своему os.md и сверить.",
        en: "Blog as extra reading. Practice: live one week by your os.md and review.",
      },
    },
    topics: [
      {
        id: "pers-week",
        title: { ru: "Недельный каркас", en: "Weekly frame" },
        detail: {
          ru: "Слоты: фокус-тема недели, 1:1, письмо статуса, 2+ блока глубокой работы.",
          en: "Slots: week focus theme, 1:1s, status writing, 2+ deep work blocks.",
        },
        why: {
          ru: "Без слотов побеждает срочность чужих чатов.",
          en: "Without slots, other people's chat urgency wins.",
        },
        where: {
          ru: "os.md + календарь.",
          en: "os.md plus calendar.",
        },
      },
      {
        id: "pers-focus",
        title: { ru: "Одна тема недели", en: "One week theme" },
        detail: {
          ru: "Тема, которую нельзя вытеснить мелочью без явной записи почему.",
          en: "A theme that cannot be displaced by trivia without writing why.",
        },
        why: {
          ru: "Неделя без темы растворяется в чужих приоритетах.",
          en: "A week without a theme dissolves into other people's priorities.",
        },
        where: {
          ru: "Строка Focus в os.md.",
          en: "Focus line in os.md.",
        },
      },
      {
        id: "pers-write",
        title: { ru: "Пять решений", en: "Five decisions" },
        detail: {
          ru: "Журнал: дата, вопрос, решение, почему. Хотя бы одно «нет».",
          en: "Journal: date, question, decision, why. At least one no.",
        },
        why: {
          ru: "Незаписанное решение лид перерешает под давлением.",
          en: "An unwritten decision gets re-decided under pressure.",
        },
        where: {
          ru: "journal в os.md.",
          en: "journal in os.md.",
        },
      },
      {
        id: "pers-protect",
        title: { ru: "Защита слотов", en: "Protect the slots" },
        detail: {
          ru: "Правило: что можно сдвинуть, а что только переносится целиком с пометкой.",
          en: "A rule: what may move, and what only reschedules as a whole with a note.",
        },
        why: {
          ru: "OS без защиты - пожелание.",
          en: "An OS without protection is a wish.",
        },
        where: {
          ru: "Блок Rules в os.md.",
          en: "Rules block in os.md.",
        },
      },
    ],
  },
  {
    id: "cases",
    index: "15",
    title: { ru: "Портфель кейсов", en: "Case portfolio" },
    when: { ru: "Недели 29-30", en: "Weeks 29-30" },
    summary: {
      ru: "Кейс лида: ситуация, действие, результат, урок. Три оси - команда, продукт, инцидент - показывают ширину практики. Без кейсов сложно доказать опыт на собесе или себе.",
      en: "A lead case: situation, action, result, lesson. Three axes - team, product, incident - show practice width. Without cases it is hard to prove experience in an interview or to yourself.",
    },
    why: {
      ru: "Методологии без историй применения пустые. Цель: cases.md с тремя кейсами.",
      en: "Methods with no application stories are empty. The goal: cases.md with three cases.",
    },
    source: {
      label: { ru: "STAR method overview", en: "STAR method overview" },
      href: "https://www.themuse.com/advice/star-interview-method",
      note: {
        ru: "STAR как каркас рассказа. Для кейса лида хватает Situation / Action / Result + Lesson.",
        en: "STAR as a story frame. For a lead case, Situation / Action / Result + Lesson is enough.",
      },
    },
    practice: {
      label: { ru: "Три кейса", en: "Three cases" },
      href: "https://www.themuse.com/advice/star-interview-method",
      note: {
        ru: "Та же статья как шпаргалка структуры. Практика: три полустраницы без секретных данных.",
        en: "Same article as a structure cheat sheet. Practice: three half-pages with no secret data.",
      },
    },
    topics: [
      {
        id: "case-team",
        title: { ru: "Кейс про команду", en: "A team case" },
        detail: {
          ru: "Конфликт, рост, найм или ритуал: что было, что сделал, что изменилось.",
          en: "Conflict, growth, hiring, or ritual: what was, what you did, what changed.",
        },
        why: {
          ru: "Людская ось отличает лида от сильного индивидуала.",
          en: "The people axis separates a lead from a strong individual contributor.",
        },
        where: {
          ru: "cases.md, кейс 1.",
          en: "cases.md, case 1.",
        },
      },
      {
        id: "case-product",
        title: { ru: "Кейс про продукт", en: "A product case" },
        detail: {
          ru: "Фича или приоритет: гипотеза, решение scope, исход по метрике или явный провал.",
          en: "A feature or priority: hypothesis, scope decision, metric outcome or an explicit miss.",
        },
        why: {
          ru: "Провал с уроком ценнее красивой сказки.",
          en: "A miss with a lesson beats a pretty fairy tale.",
        },
        where: {
          ru: "cases.md, кейс 2.",
          en: "cases.md, case 2.",
        },
      },
      {
        id: "case-incident",
        title: { ru: "Кейс про инцидент", en: "An incident case" },
        detail: {
          ru: "Сбой или риск: timeline, твоя роль, действие системы после.",
          en: "An outage or risk: timeline, your role, the system change after.",
        },
        why: {
          ru: "Инцидент показывает лидерство под давлением и культуру postmortem.",
          en: "An incident shows leadership under pressure and postmortem culture.",
        },
        where: {
          ru: "cases.md, кейс 3.",
          en: "cases.md, case 3.",
        },
      },
      {
        id: "case-clean",
        title: { ru: "Без секретов", en: "No secrets" },
        detail: {
          ru: "Имена клиентов, цифры выручки, внутренние коды - вырезаны или обобщены.",
          en: "Client names, revenue figures, internal codes - removed or generalized.",
        },
        why: {
          ru: "Портфель не должен стать утечкой.",
          en: "A portfolio must not become a leak.",
        },
        where: {
          ru: "Проход по cases.md перед шарингом.",
          en: "A pass over cases.md before sharing.",
        },
      },
    ],
  },
];
