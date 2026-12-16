import type { StageDef } from "./types";

export const stagesB1: StageDef[] = [
  {
    id: "launch",
    index: "07",
    title: { ru: "Запуск", en: "Launch" },
    when: { ru: "Недели 13-14", en: "Weeks 13-14" },
    summary: {
      ru: "Запуск это не день анонса. Это флаг, аудитория, текст для саппорта, метрика на первые 48 часов и способ выключить. Feature flag нужен, чтобы откат не был деплоем в панике. Аудитория сначала узкая: внутренние, потом доля, потом все. Саппорт получает одну фразу, что изменилось и что делать, если пользователь пишет. Успех первого дня назван заранее в спеке, а не придуман, когда график красивый.",
      en: "A launch is not the announcement day. It is a flag, an audience, a line for support, a metric for the first 48 hours, and a way to turn it off. A feature flag exists so rollback is not a deploy in a panic. The audience starts narrow: internal, then a slice, then everyone. Support gets one sentence on what changed and what to do if a user writes. Day-one success is named in the spec beforehand, not invented when the chart looks nice.",
    },
    why: {
      ru: "Включили на всех, саппорт не в курсе, выключить некому. Цель: launch.md на один запуск.",
      en: "Turned on for everyone, support does not know, nobody can turn it off. The goal: launch.md for one launch.",
    },
    source: {
      label: { ru: "LaunchDarkly - Home", en: "LaunchDarkly - Home" },
      href: "https://docs.launchdarkly.com/home",
      note: {
        ru: "Зачем флаг и чем он отличается от ветки. В чеклист перенеси только откат и аудиторию.",
        en: "Why a flag exists and how it differs from a branch. Move only rollback and audience into the checklist.",
      },
    },
    practice: {
      label: { ru: "Linear - Introduction", en: "Linear - Introduction" },
      href: "https://linear.app/method/introduction",
      note: {
        ru: "Чеклист живёт на карточке запуска, не в голове. Сверь пункты launch.md с тем, что видно на issue.",
        en: "The checklist lives on the launch card, not in someone's head. Check launch.md against what is visible on the issue.",
      },
    },
    topics: [
      {
        id: "launch-flag",
        title: { ru: "Флаг и откат", en: "Flag and rollback" },
        detail: {
          ru: "Флаг имеет имя, владельца и дату, когда его уберут, если запуск остаётся. Откат это выключить флаг, не «откатить релиз ночью». Кто имеет право выключить, написано до включения.",
          en: "The flag has a name, an owner, and a date when it goes away if the launch stays. Rollback means turn the flag off, not revert the release at night. Who is allowed to turn it off is written before it is turned on.",
        },
        why: {
          ru: "Ломается оплата, и ищут человека с правом на прод.",
          en: "Payments break, and people look for someone with production rights.",
        },
        where: {
          ru: "launch.md, блок Flag. Имя, владелец, кто выключает.",
          en: "launch.md, Flag block. Name, owner, who turns it off.",
        },
      },
      {
        id: "launch-audience",
        title: { ru: "Узкая аудитория", en: "A narrow audience" },
        detail: {
          ru: "Порядок: свои аккаунты, потом доля новых, потом все. Доля названа числом, не «немного пользователей». Следующий шаг только если метрика 48 часов не пробила guardrail.",
          en: "The order: your own accounts, then a slice of new users, then everyone. The slice is a number, not a few users. The next step happens only if the 48-hour metric did not break the guardrail.",
        },
        why: {
          ru: "Баг видят все сразу, и саппорт получает пачку, которую не разобрать.",
          en: "Everyone sees the bug at once, and support gets a pile they cannot read.",
        },
        where: {
          ru: "launch.md, три ступени Audience с процентом или списком.",
          en: "launch.md, three Audience steps with a percent or a list.",
        },
      },
      {
        id: "launch-support",
        title: { ru: "Текст для саппорта", en: "The support line" },
        detail: {
          ru: "Пять строк: что изменилось, кого это касается, что отвечать, когда звать ops, когда это не баг. Текст готов до включения флага. Саппорт не узнаёт о запуске из твита.",
          en: "Five lines: what changed, who it affects, what to reply, when to call ops, when it is not a bug. The text is ready before the flag is on. Support does not learn about the launch from a tweet.",
        },
        why: {
          ru: "Пользователь пишет «пропала кнопка», и саппорт отвечает наугад.",
          en: "A user writes the button is gone, and support answers by guess.",
        },
        where: {
          ru: "launch.md, блок Support. Текст, который можно вставить в макрос.",
          en: "launch.md, Support block. Text that can be pasted into a macro.",
        },
      },
      {
        id: "launch-48",
        title: { ru: "48 часов", en: "48 hours" },
        detail: {
          ru: "На первые двое суток одна метрика и один guardrail из спеки. Смотрят в названное время, не «когда вспомнят». Если guardrail пробит, флаг выключают, даже если основной график красивый.",
          en: "The first two days have one metric and one guardrail from the spec. Someone looks at a named time, not when they remember. If the guardrail breaks, the flag goes off, even if the main chart looks nice.",
        },
        why: {
          ru: "Запуск объявляют успешным в час ноль, а ошибка оплаты видна на второй день.",
          en: "The launch is called a success at hour zero, and the payment error shows up on day two.",
        },
        where: {
          ru: "launch.md, блок 48h. Метрика, порог, время проверки, имя.",
          en: "launch.md, 48h block. Metric, threshold, check time, name.",
        },
      },
    ],
  },
  {
    id: "review",
    index: "08",
    title: { ru: "Разбор недели", en: "Weekly review" },
    when: { ru: "Недели 15-16", en: "Weeks 15-16" },
    summary: {
      ru: "Разбор смотрит три числа и одно действие. Число без определения не берут в записку: откуда событие, за какой период, какой сегмент. Цикл в Shape Up полезен как рамка: есть окно, в котором ставку не переписывают каждый день, и есть пауза, чтобы посмотреть, что вышло. График из двадцати линий не читают вживую. Если число и статус на доске про разные вещи, сначала чинят сверку, потом обсуждают стратегию.",
      en: "The review looks at three numbers and one action. A number without a definition does not enter the note: which event, which period, which segment. A Shape Up cycle is useful as a frame: a window where the bet is not rewritten every day, and a pause to see what came out. A chart with twenty lines is not read live. If the number and the board status are about different things, fix the reconcile first, then talk strategy.",
    },
    why: {
      ru: "Встреча листает дашборд и расходится без действия. Цель: review.md на одну неделю.",
      en: "The meeting scrolls a dashboard and leaves without an action. The goal: review.md for one week.",
    },
    source: {
      label: { ru: "Shape Up", en: "Shape Up" },
      href: "https://basecamp.com/shapeup",
      note: {
        ru: "Цикл и пауза после него. В review.md возьми только окно, в котором число имеет смысл сравнивать.",
        en: "The cycle and the pause after it. In review.md take only the window where a number is worth comparing.",
      },
    },
    practice: {
      label: { ru: "GrowthBook - Results", en: "GrowthBook - Results" },
      href: "https://docs.growthbook.io/app/experiment-results",
      note: {
        ru: "Как читают один результат, а не стену графиков. Даже без теста записка review.md такой же длины.",
        en: "How to read one result, not a wall of charts. Even without a test, review.md is the same length.",
      },
    },
    topics: [
      {
        id: "review-three",
        title: { ru: "Три числа", en: "Three numbers" },
        detail: {
          ru: "Обычно: сколько дошли до ключевого шага, что с guardrail, сколько карточек реально shipped. Четвёртое число не добавляют, пока эти три не определены. Период написан: семь дней, не «в последнее время».",
          en: "Usually: how many reached the key step, what happened to the guardrail, how many cards actually shipped. A fourth number is not added until these three are defined. The period is written: seven days, not lately.",
        },
        why: {
          ru: "Каждый приносит свой график, и встреча не про одно и то же.",
          en: "Everyone brings their own chart, and the meeting is not about the same thing.",
        },
        where: {
          ru: "review.md, три строки с периодом и сегментом.",
          en: "review.md, three lines with a period and a segment.",
        },
      },
      {
        id: "review-def",
        title: { ru: "Определение рядом", en: "Definition next to it" },
        detail: {
          ru: "Под числом ссылка на строку tracking-plan или одно предложение, как считали. Если определение не сходится с планом событий, в разбор ставят дыру, не красивую цифру.",
          en: "Under the number, a link to a tracking-plan row or one sentence on how it was counted. If the definition does not match the event plan, the review records the hole, not a pretty figure.",
        },
        why: {
          ru: "На следующей неделе число посчитали иначе и радуются росту.",
          en: "Next week the number is counted differently and the growth looks real.",
        },
        where: {
          ru: "review.md, под каждым числом строка Definition.",
          en: "review.md, a Definition line under each number.",
        },
      },
      {
        id: "review-action",
        title: { ru: "Одно действие", en: "One action" },
        detail: {
          ru: "Действие это изменить флаг, починить событие, убить карточку или не трогать. У него имя и дата. «Понаблюдать» без даты не действие. Если действия нет, так и пишут: ничего не меняем до следующего разбора.",
          en: "An action is change a flag, fix an event, kill a card, or do not touch it. It has a name and a date. Watch it without a date is not an action. If there is no action, write that: we change nothing until the next review.",
        },
        why: {
          ru: "Разбор становится ритуалом чтения, и продукт не двигается.",
          en: "The review becomes a reading ritual, and the product does not move.",
        },
        where: {
          ru: "review.md, блок Action. Одна строка.",
          en: "review.md, Action block. One line.",
        },
      },
      {
        id: "review-board",
        title: { ru: "Сверка с доской", en: "Reconcile with the board" },
        detail: {
          ru: "Shipped за неделю на доске и «что выехало» в записке это один список. Расхождение чинят в ту же встречу: либо карточка врёт, либо записка. Не уходят обсуждать новую ставку поверх дыры.",
          en: "Shipped this week on the board and what went out in the note are one list. A mismatch is fixed in the same meeting: either the card is lying, or the note is. You do not discuss a new bet on top of the hole.",
        },
        why: {
          ru: "В записке три запуска, на доске ноль shipped, и все кивают.",
          en: "The note has three launches, the board has zero shipped, and everyone nods.",
        },
        where: {
          ru: "review.md, блок Board. Список id карточек.",
          en: "review.md, Board block. A list of card ids.",
        },
      },
    ],
  },
  {
    id: "experiment",
    index: "09",
    title: { ru: "Эксперимент", en: "Experiment" },
    when: { ru: "Недели 17-18", en: "Weeks 17-18" },
    summary: {
      ru: "Эксперимент это ставка с датой конца. Гипотеза говорит, что изменится метрика, если включить вариант. Guardrail говорит, что нельзя сломать. Размер и срок названы до старта, не когда «уже вроде видно». Дата убийства обязательна: в этот день флаг снимают или оставляют один вариант. Тест без даты становится вечной развилкой в коде. Если прод ещё закрыт, план всё равно пишут на учебном сценарии.",
      en: "An experiment is a bet with an end date. The hypothesis says which metric moves if the variant is on. The guardrail says what must not break. Sample and duration are named before the start, not when it kind of looks clear. A kill date is required: that day the flag comes down or one variant stays. A test without a date becomes a permanent fork in the code. If production is still closed, the plan is still written on a practice flow.",
    },
    why: {
      ru: "Флаги копятся, никто не помнит, какой вариант правда. Цель: experiment.md с датой конца.",
      en: "Flags pile up, and nobody remembers which variant is the truth. The goal: experiment.md with an end date.",
    },
    source: {
      label: { ru: "GrowthBook - Experiments", en: "GrowthBook - Experiments" },
      href: "https://docs.growthbook.io/app",
      note: {
        ru: "Из чего состоит тест в инструменте. В документ перенеси поля, даже если инструмент пока бумага.",
        en: "What a test is made of in the tool. Move the fields into the document even if the tool is still paper.",
      },
    },
    practice: {
      label: { ru: "Optimizely - A/B testing", en: "Optimizely - A/B testing" },
      href: "https://www.optimizely.com/optimization-glossary/ab-testing/",
      note: {
        ru: "Определение A/B. Не копируй обещания про рост. Свой план с guardrail и датой.",
        en: "The A/B definition. Do not copy growth promises. Your plan has a guardrail and a date.",
      },
    },
    topics: [
      {
        id: "experiment-hyp",
        title: { ru: "Гипотеза", en: "Hypothesis" },
        detail: {
          ru: "Одно предложение: если изменить X для сегмента Y, метрика Z сдвинется так-то, потому что. Без «потому что» это пожелание. Сегмент не «все пользователи», если боль у одного плана.",
          en: "One sentence: if we change X for segment Y, metric Z moves like this, because. Without the because, it is a wish. The segment is not all users if the pain is on one plan.",
        },
        why: {
          ru: "Вариант выигрывает по клику, а вопрос был про оплату.",
          en: "The variant wins on clicks, and the question was about payment.",
        },
        where: {
          ru: "experiment.md, блок Hypothesis. Одна фраза.",
          en: "experiment.md, Hypothesis block. One sentence.",
        },
      },
      {
        id: "experiment-guard",
        title: { ru: "Guardrail", en: "Guardrail" },
        detail: {
          ru: "Защитная метрика и порог, при котором тест останавливают раньше даты. Обычно ошибка, отмена, жалоба в саппорт, время ответа. Порог числом. «Если станет плохо» порогом не считается.",
          en: "A guardrail metric and the threshold that stops the test before the date. Usually errors, cancels, support complaints, response time. The threshold is a number. If it gets bad does not count as a threshold.",
        },
        why: {
          ru: "Основная метрика растёт, а оплата ломается у части сегмента.",
          en: "The primary metric rises, and payment breaks for part of the segment.",
        },
        where: {
          ru: "experiment.md, строка Guardrail с порогом.",
          en: "experiment.md, a Guardrail line with a threshold.",
        },
      },
      {
        id: "experiment-kill",
        title: { ru: "Дата убийства", en: "Kill date" },
        detail: {
          ru: "День, когда остаётся один вариант или флаг выключают оба. Дата стоит в календаре каденса, не только в документе. Продление пишут отдельной строкой с причиной, а не молча сдвигают.",
          en: "The day one variant stays, or both flags go off. The date is on the cadence calendar, not only in the document. An extension is a separate line with a reason, not a silent slide.",
        },
        why: {
          ru: "Тест живёт полгода, и код держит два пути «ещё на недельку».",
          en: "The test lives for half a year, and the code keeps two paths for one more week.",
        },
        where: {
          ru: "experiment.md, строка Kill date. Та же дата в cadence.md.",
          en: "experiment.md, Kill date line. The same date in cadence.md.",
        },
      },
      {
        id: "experiment-decision",
        title: { ru: "Решение в одну строку", en: "A one-line decision" },
        detail: {
          ru: "В конце: оставили вариант, вернули контроль, или теста не было и план бумажный. Причина в одном предложении, со ссылкой на число. Не эссе про то, как команда выросла.",
          en: "At the end: kept the variant, returned to control, or there was no test and the plan is paper. The reason is one sentence, with a link to the number. Not an essay about how the team grew.",
        },
        why: {
          ru: "Через месяц никто не может сказать, какой путь в проде настоящий.",
          en: "A month later nobody can say which path in production is the real one.",
        },
        where: {
          ru: "experiment.md, блок Decision. Даже для бумажного плана строка «не запускали».",
          en: "experiment.md, Decision block. Even a paper plan has a line that says not run.",
        },
      },
    ],
  },
];
