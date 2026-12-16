import type { StageDef } from "./types";

export const stagesA: StageDef[] = [
  {
    id: "role",
    index: "01",
    title: { ru: "Роль и граница", en: "Role and boundary" },
    when: { ru: "Недели 1-2", en: "Weeks 1-2" },
    summary: {
      ru: "Product ops держит систему, в которой продукт принимают, собирают и смотрят после запуска. PM выбирает ставку: какую проблему решать и какую метрику двигать. Инженер решает, как собрать. Проджект следит за датой, если дата вообще обещана. Ops делает так, чтобы ставка была записана, доска не врала, событие доезжало, а запуск можно было выключить. Если ops сам пишет роадмап «по ощущению», это уже другой человек.",
      en: "Product ops runs the system in which a product is decided, built, and watched after launch. The PM picks the bet: which problem to take and which metric to move. Engineering decides how to build it. A project manager watches a date, if a date was promised at all. Ops makes the bet written down, the board honest, the event arrive, and the launch possible to turn off. If ops writes the roadmap by feel, that is already a different job.",
    },
    why: {
      ru: "Без границы тебя зовут и на приоритет, и на статус, и на «ну напиши тикет». Цель: role.md с DACI на один запуск.",
      en: "Without a boundary you get called for the priority, the status, and just write the ticket. The goal: role.md with a DACI for one launch.",
    },
    source: {
      label: { ru: "Productboard - Product operations", en: "Productboard - Product operations" },
      href: "https://www.productboard.com/glossary/product-operations/",
      note: {
        ru: "Определение роли. Сверь со своей таблицей: что из текста ты берёшь, что оставляешь PM.",
        en: "The role definition. Check it against your table: what you take from the text, what stays with the PM.",
      },
    },
    practice: {
      label: { ru: "Atlassian - DACI", en: "Atlassian - DACI" },
      href: "https://www.atlassian.com/team-playbook/plays/daci",
      note: {
        ru: "Один запуск, четыре роли. Не заполняй DACI на всю компанию.",
        en: "One launch, four roles. Do not fill a DACI for the whole company.",
      },
    },
    topics: [
      {
        id: "role-bet",
        title: { ru: "Кто выбирает ставку", en: "Who picks the bet" },
        detail: {
          ru: "Ставка это проблема, сегмент и метрика успеха. Её называет PM или фаундер, не ops. Ops может сказать, что метрика не считается, и вернуть ставку. Ops не подменяет решение своим списком хотелок.",
          en: "A bet is a problem, a segment, and a success metric. The PM or the founder names it, not ops. Ops can say the metric cannot be counted and send the bet back. Ops does not replace the decision with a private wish list.",
        },
        why: {
          ru: "Иначе в профиле написано Product Operations, а на деле ты тайный PM без мандата.",
          en: "Otherwise the profile says Product Operations and the job is a shadow PM with no mandate.",
        },
        where: {
          ru: "role.md, блок Bet. Одна ставка чужими словами и твоя пометка, почему это не твоё решение.",
          en: "role.md, Bet block. One bet in someone else's words and your note on why it is not your decision.",
        },
      },
      {
        id: "role-daci",
        title: { ru: "DACI на запуск", en: "DACI for a launch" },
        detail: {
          ru: "Driver ведёт запуск. Approver говорит да или нет. Contributors делают куски. Informed узнают после решения. На одном запуске Approver один. Два Approver значат, что решения нет.",
          en: "The driver runs the launch. The approver says yes or no. Contributors do the pieces. Informed hear about it after the decision. One launch has one approver. Two approvers means there is no decision.",
        },
        why: {
          ru: "Созвон заканчивается фразой «ну давайте ещё подумаем», и дата молча уезжает.",
          en: "The call ends with let's think more, and the date slips without a sentence.",
        },
        where: {
          ru: "role.md, таблица из четырёх строк на один конкретный запуск.",
          en: "role.md, a four-row table for one concrete launch.",
        },
      },
      {
        id: "role-not",
        title: { ru: "Что ops не делает", en: "What ops does not do" },
        detail: {
          ru: "Не оценивает задачи в часах за инженера. Не обещает дату клиенту. Не правит тексты маркетинга как владелец. Не закрывает тикет, чтобы доска стала зелёной. Может принести шаблон, чеклист и дыру в данных.",
          en: "Does not estimate tasks in hours for an engineer. Does not promise a date to a customer. Does not own marketing copy. Does not close a ticket so the board looks green. Can bring a template, a checklist, and a hole in the data.",
        },
        why: {
          ru: "Команда привыкает, что ops допишет всё, и система так и не появляется.",
          en: "The team gets used to ops finishing everything, and the system never appears.",
        },
        where: {
          ru: "role.md, пять строк Not mine.",
          en: "role.md, five Not mine lines.",
        },
      },
      {
        id: "role-proof",
        title: { ru: "Доказательство роли", en: "Proof of the role" },
        detail: {
          ru: "Доказательство ops это работающая петля: фидбек попал в очередь, спека стала ready, событие есть в плане, запуск можно откатить, недельный разбор смотрит в ту же метрику. Не слайд «я выстроил процессы».",
          en: "The proof of ops is a working loop: feedback landed in a queue, a spec became ready, the event is in the plan, the launch can roll back, the weekly review looks at the same metric. Not a slide that says I built processes.",
        },
        why: {
          ru: "На собеседовании спросят, что изменилось в поведении команды, не как называется фреймворк.",
          en: "In an interview they ask what changed in the team's behavior, not the framework name.",
        },
        where: {
          ru: "role.md, блок Proof. Три наблюдаемых следа, без прилагательных.",
          en: "role.md, Proof block. Three observable traces, no adjectives.",
        },
      },
    ],
  },
  {
    id: "cadence",
    index: "02",
    title: { ru: "Каденс", en: "Cadence" },
    when: { ru: "Недели 3-4", en: "Weeks 3-4" },
    summary: {
      ru: "Каденс это календарь решений, не набор встреч. Недельный разбор смотрит, что уехало в прод и какая цифра дрогнула. Планирование забирает готовые спеки в следующий кусок работы, а не собирает новые идеи из воздуха. Ретро называет одну поломку системы: доска, данные или запуск. Встреча без входа и без решения на выходе это статус для галочки. Product operating model как раз про то, что ритуал обслуживает ставку, а не календарь.",
      en: "Cadence is a calendar of decisions, not a stack of meetings. The weekly review looks at what reached production and which number moved. Planning takes ready specs into the next slice of work, it does not collect new ideas from the air. A retro names one broken piece of the system: the board, the data, or the launch. A meeting with no input and no decision on the way out is a status for the checkbox. The product operating model is about the ritual serving the bet, not the calendar.",
    },
    why: {
      ru: "Пять созвонов в неделю и ни одного записанного решения. Цель: cadence.md на месяц вперёд.",
      en: "Five calls a week and not one written decision. The goal: cadence.md for the month ahead.",
    },
    source: {
      label: { ru: "SVPG - Product operating model", en: "SVPG - Product operating model" },
      href: "https://www.svpg.com/the-product-operating-model/",
      note: {
        ru: "Как устроена операционка продукта, не биография компаний. Возьми, какие решения повторяются.",
        en: "How product operations is shaped, not company biographies. Take which decisions repeat.",
      },
    },
    practice: {
      label: { ru: "Atlassian - Retrospective", en: "Atlassian - Retrospective" },
      href: "https://www.atlassian.com/team-playbook/plays/retrospective",
      note: {
        ru: "Один формат ретро. В cadence.md оставь только решение и владельца, не полный протокол.",
        en: "One retro format. In cadence.md keep only the decision and the owner, not the full transcript.",
      },
    },
    topics: [
      {
        id: "cadence-week",
        title: { ru: "Недельный разбор", en: "Weekly review" },
        detail: {
          ru: "30-45 минут. Вход: что зашипили, три числа, один риск. Выход: одно действие с именем и датой. Не демо всех тикетов и не место, где придумывают новую стратегию.",
          en: "30-45 minutes. Input: what shipped, three numbers, one risk. Output: one action with a name and a date. Not a demo of every ticket and not the place where a new strategy appears.",
        },
        why: {
          ru: "Разбор расползается на час, цифры никто не открывает, действие не записывают.",
          en: "The review spreads to an hour, nobody opens the numbers, the action is not written down.",
        },
        where: {
          ru: "cadence.md, блок Week. День, длина, вход, выход.",
          en: "cadence.md, Week block. Day, length, input, output.",
        },
      },
      {
        id: "cadence-plan",
        title: { ru: "Планирование", en: "Planning" },
        detail: {
          ru: "На вход только спеки в статусе ready. Новая идея уходит в inbox, не в план этого цикла. План называет, что команда берёт, и что сознательно не берёт.",
          en: "Only specs in ready come in. A new idea goes to inbox, not into this cycle's plan. The plan names what the team takes and what it deliberately does not take.",
        },
        why: {
          ru: "Планирование превращается в брейншторм, и цикл начинается без спеки.",
          en: "Planning turns into a brainstorm, and the cycle starts without a spec.",
        },
        where: {
          ru: "cadence.md, блок Plan. Список «берём / не берём» на один цикл.",
          en: "cadence.md, Plan block. A take / do not take list for one cycle.",
        },
      },
      {
        id: "cadence-owner",
        title: { ru: "Один владелец", en: "One owner" },
        detail: {
          ru: "У ритуала есть человек, который приносит вход и записывает выход. Это может быть ops. Approver решения всё ещё тот, кто имеет право сказать нет. Ops не становится владельцем ставки только потому, что ведёт календарь.",
          en: "A ritual has a person who brings the input and writes the output. That can be ops. The approver of the decision is still the person allowed to say no. Ops does not become the owner of the bet just by running the calendar.",
        },
        why: {
          ru: "«Все ответственны» значит, что протокол никто не пишет.",
          en: "Everyone is responsible means nobody writes the note.",
        },
        where: {
          ru: "cadence.md, колонка Owner у трёх ритуалов.",
          en: "cadence.md, an Owner column on the three rituals.",
        },
      },
      {
        id: "cadence-kill",
        title: { ru: "Какую встречу убрать", en: "Which meeting to drop" },
        detail: {
          ru: "Если два созвона смотрят один и тот же статус, один лишний. Признак лишнего: нет решения, которое нельзя было написать в документе. Каденс сначала вычитают, потом добавляют.",
          en: "If two calls look at the same status, one is extra. The sign of an extra meeting: no decision that could not have been a document. Cadence is subtracted before it is added.",
        },
        why: {
          ru: "Опс приносит ещё одну встречу, и система становится тяжелее продукта.",
          en: "Ops adds another meeting, and the system gets heavier than the product.",
        },
        where: {
          ru: "cadence.md, блок Drop. Одна встреча, которую не ставишь, и чем она заменена.",
          en: "cadence.md, Drop block. One meeting you do not schedule, and what replaces it.",
        },
      },
    ],
  },
  {
    id: "board",
    index: "03",
    title: { ru: "Доска", en: "Board" },
    when: { ru: "Недели 5-6", en: "Weeks 5-6" },
    summary: {
      ru: "Статус на доске это обещание, не настроение. Inbox значит «ещё не разобрано». Ready значит «инженер может начать без созвона». Building значит «в работе прямо сейчас», и таких карточек мало. Shipped значит «в проде у пользователя», не «смержили в ветку». Killed значит «сознательно не делаем», чтобы идея не вернулась через неделю под новым названием. Лимит WIP защищает ready от свалки.",
      en: "A status on the board is a promise, not a mood. Inbox means not triaged yet. Ready means an engineer can start without a call. Building means in progress right now, and there are few of those cards. Shipped means in production for a user, not merged to a branch. Killed means we chose not to do it, so the idea does not return next week under a new name. A WIP limit protects ready from becoming a dump.",
    },
    why: {
      ru: "Сорок карточек в работе, и никто не знает, что реально едет. Цель: board.md и скрин доски.",
      en: "Forty cards in progress, and nobody knows what is actually moving. The goal: board.md and a board screenshot.",
    },
    source: {
      label: { ru: "Atlassian - Kanban", en: "Atlassian - Kanban" },
      href: "https://www.atlassian.com/agile/kanban",
      note: {
        ru: "WIP и смысл колонок. Свои имена статусов оставь как в board.md, не копируй их доску.",
        en: "WIP and what columns mean. Keep your state names as in board.md, do not copy their board.",
      },
    },
    practice: {
      label: { ru: "Linear - Conceptual model", en: "Linear - Conceptual model" },
      href: "https://linear.app/docs/conceptual-model",
      note: {
        ru: "Issue, project, initiative. В учебной доске не заводи десятый тип карточки.",
        en: "Issue, project, initiative. On the practice board do not invent a tenth card type.",
      },
    },
    topics: [
      {
        id: "board-states",
        title: { ru: "Пять статусов", en: "Five states" },
        detail: {
          ru: "Inbox, ready, building, shipped, killed. У каждого одно предложение, что должно быть правдой. Переход ready → building только если спека на месте. Переход в shipped только с ссылкой на прод или флаг.",
          en: "Inbox, ready, building, shipped, killed. Each has one sentence about what must be true. The move ready to building happens only if the spec is there. The move to shipped happens only with a link to production or a flag.",
        },
        why: {
          ru: "«Почти готово» живёт месяцами и не отличается от «не начинали».",
          en: "Almost done lives for months and looks the same as not started.",
        },
        where: {
          ru: "board.md, таблица статус / правда / нельзя.",
          en: "board.md, a table of state / what is true / not allowed.",
        },
      },
      {
        id: "board-wip",
        title: { ru: "Лимит WIP", en: "WIP limit" },
        detail: {
          ru: "В building одновременно не больше числа людей, которые реально пишут этот кусок, часто 1-3 карточки на команду. Новая карточка в building выталкивает вопрос, какую вынуть. Лимит написан на доске, не в голове ops.",
          en: "Building holds no more than the number of people actually writing that slice, often 1-3 cards for a team. A new card in building forces the question of which one comes out. The limit is written on the board, not in the ops person's head.",
        },
        why: {
          ru: "Без лимита доска снова становится списком желаний со статусом «в работе».",
          en: "Without a limit the board becomes a wish list wearing an in-progress status.",
        },
        where: {
          ru: "board.md, строка WIP, и то же число на скрине доски.",
          en: "board.md, the WIP line, and the same number on the board screenshot.",
        },
      },
      {
        id: "board-killed",
        title: { ru: "Killed не мусорка", en: "Killed is not trash" },
        detail: {
          ru: "Killed хранит причину в одном предложении: не бьёт в метрику, нет данных, не наш сегмент. Карточку не удаляют в тот же день. Через месяц по названию видно, почему отказались.",
          en: "Killed keeps the reason in one sentence: does not hit the metric, no data, not our segment. The card is not deleted the same day. A month later the title still shows why it was refused.",
        },
        why: {
          ru: "Идею приносят снова, и команда спорит с нуля.",
          en: "The idea comes back, and the team argues from zero.",
        },
        where: {
          ru: "board.md, три примера killed с причиной.",
          en: "board.md, three killed examples with a reason.",
        },
      },
      {
        id: "board-hygiene",
        title: { ru: "Гигиена раз в неделю", en: "Weekly hygiene" },
        detail: {
          ru: "Раз в неделю ops проходит building старше семи дней и inbox старше трёх. Вопрос один: статус всё ещё правда? Протухшую карточку возвращают в inbox или в killed, не оставляют «чтобы не обидеть».",
          en: "Once a week ops walks building older than seven days and inbox older than three. One question: is the status still true? A stale card goes back to inbox or to killed, it does not stay so nobody is offended.",
        },
        why: {
          ru: "Доска врёт, и недельный разбор смотрит в фантазию.",
          en: "The board lies, and the weekly review looks at a fantasy.",
        },
        where: {
          ru: "board.md, блок Hygiene. Два порога в днях.",
          en: "board.md, Hygiene block. Two thresholds in days.",
        },
      },
    ],
  },
];
