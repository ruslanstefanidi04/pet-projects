import type { StageDef } from "./types";

export const stagesA2: StageDef[] = [
  {
    id: "spec",
    index: "04",
    title: { ru: "Спека", en: "Spec" },
    when: { ru: "Недели 7-8", en: "Weeks 7-8" },
    summary: {
      ru: "Спека ops это одностраничник, по которому можно начать сборку. Внутри проблема, кто пользователь, что считается успехом, что сознательно не делаем, какие вопросы ещё открыты. Pitch из Shape Up полезен тем, что режет аппетит: фиксированный кусок, не «платформа». RICE можно приложить, если ставок несколько, но число не заменяет текст проблемы. Ready ставит тот, кто будет собирать, а не автор спеки.",
      en: "An ops spec is a one-pager someone can start building from. Inside: the problem, who the user is, what counts as success, what you deliberately will not do, which questions are still open. A Shape Up pitch helps because it cuts appetite: a fixed slice, not a platform. RICE can sit next to it when there are several bets, but a number does not replace the problem text. Ready is set by the person who will build, not by the spec author.",
    },
    why: {
      ru: "В тикете одна строка «сделать нормально», и оценка превращается в допрос. Цель: spec.md с вердиктом ready или нет.",
      en: "The ticket is one line make it proper, and the estimate becomes an interrogation. The goal: spec.md with a ready or not verdict.",
    },
    source: {
      label: { ru: "Shape Up - Pitch", en: "Shape Up - Pitch" },
      href: "https://basecamp.com/shapeup/1.3-chapter-04",
      note: {
        ru: "Глава про pitch: проблема, аппетит, решение, кроличьи норы. Свой spec.md короче главы.",
        en: "The pitch chapter: problem, appetite, solution, rabbit holes. Your spec.md is shorter than the chapter.",
      },
    },
    practice: {
      label: { ru: "Atlassian - Project poster", en: "Atlassian - Project poster" },
      href: "https://www.atlassian.com/team-playbook/plays/project-poster",
      note: {
        ru: "Постер как проверка, что проблема и non-goals влезли на страницу. Не заполняй чужой шаблон ради шаблона.",
        en: "The poster checks that the problem and the non-goals fit on a page. Do not fill their template for the template.",
      },
    },
    topics: [
      {
        id: "spec-problem",
        title: { ru: "Проблема, не фича", en: "Problem, not a feature" },
        detail: {
          ru: "Первый абзац описывает, что болит и у кого, без названия кнопки. Фича появляется ниже как один из способов. Если абзац можно начать только с «добавить», проблемы ещё нет.",
          en: "The first paragraph says what hurts and for whom, without a button name. The feature shows up below as one way to deal with it. If the paragraph can only start with add, there is no problem yet.",
        },
        why: {
          ru: "Команда собирает кнопку, а боль была в другом шаге сценария.",
          en: "The team builds the button, and the pain was a different step in the flow.",
        },
        where: {
          ru: "spec.md, блок Problem. Пять-семь строк.",
          en: "spec.md, Problem block. Five to seven lines.",
        },
      },
      {
        id: "spec-metric",
        title: { ru: "Метрика успеха", en: "Success metric" },
        detail: {
          ru: "Одна основная метрика и одна защитная. Основная говорит, что ставка сработала. Защитная говорит, что не сломали соседнее: поддержку, ошибку оплаты, время ответа. «Сделать удобнее» метрикой не считается.",
          en: "One primary metric and one guardrail. The primary says the bet worked. The guardrail says you did not break the neighbor: support load, payment errors, response time. Make it nicer does not count as a metric.",
        },
        why: {
          ru: "После запуска нечего смотреть, и успех объявляют по настроению.",
          en: "After launch there is nothing to look at, and success is declared by mood.",
        },
        where: {
          ru: "spec.md, две строки Metric и Guardrail, с определением, не с названием графика.",
          en: "spec.md, two lines, Metric and Guardrail, with a definition, not a chart title.",
        },
      },
      {
        id: "spec-nongoal",
        title: { ru: "Non-goals", en: "Non-goals" },
        detail: {
          ru: "Три вещи, которые в этот кусок не входят, хотя их попросят. Non-goal спасает цикл от «раз уж делаем, давайте ещё». Каждая строка конкретная: не этот сегмент, не этот канал, не эта админка.",
          en: "Three things this slice does not include, even if someone asks. A non-goal saves the cycle from while we are here, let's also. Each line is concrete: not this segment, not this channel, not this admin screen.",
        },
        why: {
          ru: "Аппетит растёт на второй неделе, и ready превращается в платформу.",
          en: "Appetite grows in week two, and ready turns into a platform.",
        },
        where: {
          ru: "spec.md, список Non-goals из трёх строк.",
          en: "spec.md, a Non-goals list of three lines.",
        },
      },
      {
        id: "spec-ready",
        title: { ru: "Вердикт ready", en: "Ready verdict" },
        detail: {
          ru: "Внизу страницы да или нет. Нет, если открытый вопрос блокирует сборку. Да ставят после короткого чтения тем, кто будет делать, не после того как автор перечитал себя. Дата вердикта написана.",
          en: "The bottom of the page is yes or no. No, if an open question blocks the build. Yes is set after a short read by the person who will build it, not after the author rereads themselves. The verdict date is written.",
        },
        why: {
          ru: "Карточка стоит в ready, а инженер в первый день выясняет, для кого фича.",
          en: "The card sits in ready, and on day one the engineer is still asking who the feature is for.",
        },
        where: {
          ru: "spec.md, строка Verdict: ready / not ready, дата, одно имя.",
          en: "spec.md, a Verdict line: ready / not ready, a date, one name.",
        },
      },
    ],
  },
  {
    id: "intake",
    index: "05",
    title: { ru: "Вход фидбека", en: "Feedback intake" },
    when: { ru: "Недели 9-10", en: "Weeks 9-10" },
    summary: {
      ru: "Фидбек приходит пачкой: тикет саппорта, фраза сейлза, своё наблюдение, сообщение в чате. Очередь одна. Иначе самая громкая жалоба становится роадмапом. Разбор делит строку на шум, баг и ставку. Шум не заводят карточкой. Баг идёт в починку по правилу серьезности, не через продуктовый ритуал. Ставка попадает в inbox доски и ждёт спеки. RICE имеет смысл только на ставках, которые уже не шум.",
      en: "Feedback arrives as a pile: a support ticket, a sales line, your own note, a chat message. There is one queue. Otherwise the loudest complaint becomes the roadmap. Triage splits a line into noise, a bug, or a bet. Noise does not become a card. A bug goes to a fix by a severity rule, not through the product ritual. A bet lands in the board inbox and waits for a spec. RICE only makes sense for bets that are no longer noise.",
    },
    why: {
      ru: "Пять чатов, пять правд, и планирование начинается с «мне вчера написали». Цель: intake.md на десять строк.",
      en: "Five chats, five truths, and planning starts with someone wrote me yesterday. The goal: intake.md with ten lines.",
    },
    source: {
      label: { ru: "Linear - Method", en: "Linear - Method" },
      href: "https://linear.app/method",
      note: {
        ru: "Как запрос становится issue, а не вечной перепиской. Очередь в intake.md живёт по тому же правилу.",
        en: "How a request becomes an issue instead of a permanent thread. The queue in intake.md follows the same rule.",
      },
    },
    practice: {
      label: { ru: "Intercom - RICE", en: "Intercom - RICE" },
      href: "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers",
      note: {
        ru: "Посчитай RICE только для строк класса «ставка». Шум и баг в формулу не клади.",
        en: "Score RICE only for lines classed as a bet. Do not put noise and bugs into the formula.",
      },
    },
    topics: [
      {
        id: "intake-one",
        title: { ru: "Одна очередь", en: "One queue" },
        detail: {
          ru: "Все сырые входы за неделю попадают в один список: саппорт, сейлз, своё. Канал записывают, но решение принимают не в том чате, где кричали. Личные сообщения без строки в очереди не существуют для планирования.",
          en: "Every raw input for the week lands in one list: support, sales, your own. The channel is recorded, but the decision is not made in the chat where someone shouted. A direct message with no queue line does not exist for planning.",
        },
        why: {
          ru: "Побеждает тот, кто написал фаундеру, не тот, у кого чаще боль.",
          en: "The person who messaged the founder wins, not the pain that shows up more often.",
        },
        where: {
          ru: "intake.md, таблица: фраза, канал, дата. Десять строк.",
          en: "intake.md, a table: line, channel, date. Ten rows.",
        },
      },
      {
        id: "intake-class",
        title: { ru: "Шум, баг, ставка", en: "Noise, bug, bet" },
        detail: {
          ru: "Шум: единичное и без повтора, действие не нужно. Баг: обещанное поведение сломано. Ставка: повторяемая боль, под которую нужно решение и метрика. Сомневаешься между шумом и ставкой, оставь шумом, пока нет второго сигнала.",
          en: "Noise: a one-off with no repeat, no action. A bug: promised behavior is broken. A bet: a repeated pain that needs a decision and a metric. If you hesitate between noise and a bet, leave it as noise until there is a second signal.",
        },
        why: {
          ru: "Каждая жалоба становится проектом, и цикл забит единичными случаями.",
          en: "Every complaint becomes a project, and the cycle is full of one-off cases.",
        },
        where: {
          ru: "intake.md, колонка Class на тех же десяти строках.",
          en: "intake.md, a Class column on the same ten rows.",
        },
      },
      {
        id: "intake-sla",
        title: { ru: "Срок разбора", en: "Triage time" },
        detail: {
          ru: "Очередь разбирают в названный день, не «когда руки дойдут». Нормальный срок для учебной команды: два раза в неделю, строка не старше четырёх дней. Просрочка видна, её не прячут новым фильтром.",
          en: "The queue is triaged on a named day, not when someone has a minute. A fair rule for a practice team: twice a week, no line older than four days. A late line stays visible, you do not hide it with a new filter.",
        },
        why: {
          ru: "Сейлз думает, что его проигнорировали, и заводит вторую правду в таблице.",
          en: "Sales thinks they were ignored and starts a second truth in a spreadsheet.",
        },
        where: {
          ru: "intake.md, блок SLA. День недели и максимальный возраст строки.",
          en: "intake.md, SLA block. Weekday and the max age of a line.",
        },
      },
      {
        id: "intake-hand",
        title: { ru: "Куда уходит строка", en: "Where a line goes" },
        detail: {
          ru: "Шум остаётся в списке со статусом closed и причиной. Баг уходит в инженерный поток, в intake остаётся ссылка. Ставка становится карточкой inbox. Обратной дороги «просто в чат» нет.",
          en: "Noise stays in the list as closed, with a reason. A bug goes to the engineering stream, and intake keeps a link. A bet becomes an inbox card. There is no path back that says just put it in chat.",
        },
        why: {
          ru: "Очередь есть, но решения живут в переписке, и доска пустая.",
          en: "The queue exists, but the decisions live in a thread, and the board is empty.",
        },
        where: {
          ru: "intake.md, колонка Next: closed / bug link / inbox card.",
          en: "intake.md, a Next column: closed / bug link / inbox card.",
        },
      },
    ],
  },
  {
    id: "events",
    index: "06",
    title: { ru: "События", en: "Events" },
    when: { ru: "Недели 11-12", en: "Weeks 11-12" },
    summary: {
      ru: "Событие отвечает на вопрос, а не украшает аналитику. Имя говорит, что произошло с объектом: checkout_started, invite_sent, invoice_paid. Свойства только те, по которым будете резать. Кто шлёт событие, написано: клиент, сервер, оба. Таксономия Amplitude и схема Mixpanel нужны, чтобы не плодить синонимы. План событий пишут до сборки, иначе первое число в разборе будет случайным.",
      en: "An event answers a question, it does not decorate analytics. The name says what happened to an object: checkout_started, invite_sent, invoice_paid. Properties are only the ones you will slice by. Who sends the event is written: client, server, or both. Amplitude's taxonomy and Mixpanel's event shape exist so you do not grow synonyms. The tracking plan is written before the build, otherwise the first number in the review is an accident.",
    },
    why: {
      ru: "В проде три имени одного клика, и метрика успеха из спеки не считается. Цель: tracking-plan.md на восемь событий.",
      en: "Production has three names for one click, and the success metric from the spec cannot be counted. The goal: tracking-plan.md with eight events.",
    },
    source: {
      label: { ru: "Amplitude - Data taxonomy", en: "Amplitude - Data taxonomy" },
      href: "https://amplitude.com/blog/data-taxonomy-playbook",
      note: {
        ru: "Как называют события и зачем словарь. В план перенеси правила, не их примеры продуктов.",
        en: "How events are named and why a dictionary exists. Move the rules into the plan, not their product examples.",
      },
    },
    practice: {
      label: { ru: "Mixpanel - Events and properties", en: "Mixpanel - Events and properties" },
      href: "https://docs.mixpanel.com/docs/data-structure/events-and-properties",
      note: {
        ru: "Что такое event и property. Свой учебный сценарий распиши в тех же двух колонках.",
        en: "What an event and a property are. Write your practice flow in the same two columns.",
      },
    },
    topics: [
      {
        id: "events-name",
        title: { ru: "Имя с объектом", en: "A name with an object" },
        detail: {
          ru: "Форма object_action: invoice_paid, seat_invited. Не click, не button, не event_1. Одно и то же действие не имеет второго имени «для нового дашборда».",
          en: "The form is object_action: invoice_paid, seat_invited. Not click, not button, not event_1. The same action does not get a second name for the new dashboard.",
        },
        why: {
          ru: "Отчёт склеивают руками, и недельный разбор спорит о определении.",
          en: "The report is stitched by hand, and the weekly review argues about the definition.",
        },
        where: {
          ru: "tracking-plan.md, колонка Name. Восемь строк.",
          en: "tracking-plan.md, Name column. Eight rows.",
        },
      },
      {
        id: "events-question",
        title: { ru: "Вопрос к событию", en: "The question for an event" },
        detail: {
          ru: "У каждого события один вопрос: дошли ли до оплаты, отправили ли инвайт, дождались ли ответа. Если вопроса нет, событие в план не входит. «На всякий случай» раздувает схему и счёт за аналитику.",
          en: "Each event has one question: did they reach payment, did they send the invite, did they wait for an answer. If there is no question, the event stays out of the plan. Just in case bloats the schema and the analytics bill.",
        },
        why: {
          ru: "Через месяц никто не помнит, зачем слали click_header.",
          en: "A month later nobody remembers why click_header was sent.",
        },
        where: {
          ru: "tracking-plan.md, колонка Question. Одна строка, которую можно прочитать вслух.",
          en: "tracking-plan.md, Question column. One line you can read aloud.",
        },
      },
      {
        id: "events-props",
        title: { ru: "Мало свойств", en: "Few properties" },
        detail: {
          ru: "Свойство существует, если по нему режут: план, сегмент, источник, результат. Не клади в событие весь объект пользователя. Идентификатор пользователя и команды названы один раз и одинаково во всех событиях.",
          en: "A property exists if you slice by it: plan, segment, source, result. Do not put the whole user object on the event. The user id and the team id are named once and the same way on every event.",
        },
        why: {
          ru: "В одном событии userId, в другом user_id, и воронка разваливается.",
          en: "One event has userId, another has user_id, and the funnel falls apart.",
        },
        where: {
          ru: "tracking-plan.md, колонка Properties. Не больше пяти на событие.",
          en: "tracking-plan.md, Properties column. No more than five per event.",
        },
      },
      {
        id: "events-owner",
        title: { ru: "Кто шлёт", en: "Who sends it" },
        detail: {
          ru: "Клиент врёт, когда вкладку закрыли. Сервер не видит намерение до запроса. В плане написано client, server или both, и что считается правдой при расхождении. Для денег правда на сервере.",
          en: "The client lies when the tab is closed. The server does not see intent before the request. The plan says client, server, or both, and which one wins when they disagree. For money, the truth is on the server.",
        },
        why: {
          ru: "Воронка оплаты считается по клику, а списание есть только на сервере.",
          en: "The payment funnel is counted from a click, and the charge exists only on the server.",
        },
        where: {
          ru: "tracking-plan.md, колонка Source. У денежного события пометка server.",
          en: "tracking-plan.md, Source column. Money events marked server.",
        },
      },
    ],
  },
];
