import type { StageDef } from "./types";

export const stagesC: StageDef[] = [
  {
    id: "finance",
    index: "13",
    title: { ru: "Сверка и кэшфлоу", en: "Reconciliation and cashflow" },
    when: { ru: "Недели 25-26", en: "Weeks 25-26" },
    summary: {
      ru: "Раз в неделю: клики трекер vs источник, лиды трекер vs сеть, статусы approve/pending, сумма к выплате. Расхождение 3-5% бывает из-за timezone и delayed postback. Кэшфлоу СНГ: тратишь рубли сегодня, получаешь USD через hold. Планируй оборотные, не только ROI на бумаге.",
      en: "Weekly: tracker vs source clicks, tracker vs network leads, approve/pending statuses, amount due. 3-5% mismatch happens from timezone and delayed postback. CIS cashflow: spend rubles today, receive USD after hold. Plan working capital, not paper ROI only.",
    },
    why: {
      ru: "Без сверки не видишь «утечку» кликов и недополученные выплаты. Цель: finance.md за одну неделю.",
      en: "Without reconciliation you miss click leak and missing payouts. The goal: finance.md for one week.",
    },
    source: {
      label: { ru: "Affise - Billing", en: "Affise - Billing" },
      href: "https://help-center.affise.com/en/articles/6636446-billings-for-affiliates",
      note: {
        ru: "Справка Affise про статистику и биллинг. Какие поля в отчёте выплат.",
        en: "Affise help on stats and billing. Payout report fields.",
      },
    },
    practice: {
      label: { ru: "Таблица сверки", en: "Reconciliation table" },
      href: "https://docs.binom.org/stats.php",
      note: {
        ru: "Экспорт статистики Binom. Сведи с CSV сети за те же даты.",
        en: "Binom stats export. Match network CSV for same dates.",
      },
    },
    topics: [
      {
        id: "fin-clicks",
        title: { ru: "Клики", en: "Clicks" },
        detail: {
          ru: "Сравни unique clicks трекера и источника за сутки UTC или MSK, один timezone. Разница >5% - ищи потерянные макросы или фильтр.",
          en: "Compare tracker and source unique clicks per day in one timezone UTC or MSK. Gap >5%: lost macros or filters.",
        },
        why: {
          ru: "Оптимизируешь CR при 20% кликов не в трекере.",
          en: "You optimize CR while 20% of clicks never hit the tracker.",
        },
        where: {
          ru: "finance.md, две строки кликов и delta %.",
          en: "finance.md, two click rows and delta %.",
        },
      },
      {
        id: "fin-leads",
        title: { ru: "Лиды и статусы", en: "Leads and statuses" },
        detail: {
          ru: "Сопоставь по click id: lead в трекере = lead в сети. Pending не в выплату. Rejected с причиной в комментарии.",
          en: "Match by click id: tracker lead = network lead. Pending not in payout. Rejected with reason in notes.",
        },
        why: {
          ru: "Дубль postback завышает profit в трекере.",
          en: "Duplicate postback inflates tracker profit.",
        },
        where: {
          ru: "finance.md, таблица id → трекер → сеть.",
          en: "finance.md, table id → tracker → network.",
        },
      },
      {
        id: "fin-fx",
        title: { ru: "Валюта", en: "Currency" },
        detail: {
          ru: "Spend RUB, payout USD: зафиксируй курс сети на дату конверсии. Не смешивай курсы в одной неделе.",
          en: "Spend RUB, payout USD: lock network FX on conversion date. Do not mix rates in one week.",
        },
        why: {
          ru: "Курс «на глаз» красит убыточную кампанию.",
          en: "A guessed rate paints a losing campaign pretty.",
        },
        where: {
          ru: "finance.md, блок FX с формулой net RUB.",
          en: "finance.md, FX block with net RUB formula.",
        },
      },
      {
        id: "fin-gap",
        title: { ru: "Одно расхождение", en: "One mismatch" },
        detail: {
          ru: "Выбери одну строку где не сошлось. Гипотеза: timezone, поздний postback, отфильтрованный бот, комиссия.",
          en: "Pick one row that does not match. Hypothesis: timezone, late postback, filtered bot, fee.",
        },
        why: {
          ru: "Привыкание к «всегда ±10%» скрывает системный баг.",
          en: "Accepting always ±10% hides a systematic bug.",
        },
        where: {
          ru: "finance.md, абзац Gap analysis.",
          en: "finance.md, Gap analysis paragraph.",
        },
      },
    ],
  },
  {
    id: "legal",
    index: "14",
    title: { ru: "Комплаенс СНГ", en: "CIS compliance" },
    when: { ru: "Недели 27-28", en: "Weeks 27-28" },
    summary: {
      ru: "Ленд и крео должны совпадать с законом и правилами площадки: политика конфиденциальности, оферта, cookie, возраст 18+ где нужно, маркировка интернет-рекламы в РФ (ОРД, erid) для соответствующих размещений. Юрлицо и договор с сетью - вопрос к бухгалтеру, не к роудмапу. Здесь чеклист вопросов саппорту и сети.",
      en: "Lander and creative must match law and platform rules: privacy policy, terms, cookies, 18+ where required, Russian ad labeling (ORD, erid) for applicable placements. Entity and network contract are for your accountant, not this track. Here is a checklist of questions for support and the network.",
    },
    why: {
      ru: "Без legal.md режут кабинет и холдят выплаты без объяснения. Цель: чеклист, не юридическое заключение.",
      en: "Without legal.md accounts get cut and payouts held with no explanation. The goal: a checklist, not legal advice.",
    },
    source: {
      label: { ru: "Яндекс - Маркировка", en: "Yandex - Ad labeling" },
      href: "https://yandex.ru/support/adv/",
      note: {
        ru: "Справка рекламной платформы Яндекса. Три пункта про маркировку перенеси в legal.md.",
        en: "Yandex ads help. Move three labeling points into legal.md.",
      },
    },
    practice: {
      label: { ru: "Чеклист ленда", en: "Lander checklist" },
      href: "https://ads.vk.com/en/help/articles/moderation",
      note: {
        ru: "Требования VK к рекламе. Сверь футер ленда.",
        en: "VK ad requirements. Check lander footer.",
      },
    },
    topics: [
      {
        id: "leg-land",
        title: { ru: "Страница и футер", en: "Page and footer" },
        detail: {
          ru: "Политика, контакты, оферта, отказ от ответственности по нише. Язык = GEO. Фейковый адрес режут модераторы.",
          en: "Privacy, contacts, terms, niche disclaimer. Language = GEO. Fake address fails moderation.",
        },
        why: {
          ru: "Красивый ленд без футера = стоп в Директе/VK.",
          en: "Pretty land with no footer = stop in Direct/VK.",
        },
        where: {
          ru: "legal.md, чеклист 8 пунктов футера.",
          en: "legal.md, 8-point footer checklist.",
        },
      },
      {
        id: "leg-ord",
        title: { ru: "Маркировка РФ", en: "Russia labeling" },
        detail: {
          ru: "Для ряда размещений нужен токен erid и данные рекламодателя в ОРД. Уточни у площадки и сети, нужно ли тебе как вебу.",
          en: "Some placements need an erid token and advertiser data in ORD. Ask platform and network if you need it as an affiliate.",
        },
        why: {
          ru: "Штраф и бан кабинета на стороне площадки.",
          en: "Fines and platform account bans.",
        },
        where: {
          ru: "legal.md, три вопроса саппорту письменно.",
          en: "legal.md, three questions to support in writing.",
        },
      },
      {
        id: "leg-data",
        title: { ru: "Данные лидов", en: "Lead data" },
        detail: {
          ru: "152-ФЗ: цель обработки, согласие в форме, хранение. Не тянешь лиды в личный Telegram без договора.",
          en: "Russian personal data law: purpose, form consent, storage. Do not pipe leads to personal Telegram without a contract.",
        },
        why: {
          ru: "Рекламодатель и сеть отказываются работать без compliance формы.",
          en: "Advertiser and network refuse non-compliant forms.",
        },
        where: {
          ru: "legal.md, пункты формы лида.",
          en: "legal.md, lead form bullets.",
        },
      },
      {
        id: "leg-niche",
        title: { ru: "Ниша", en: "Niche" },
        detail: {
          ru: "Финтех, мед, гемблинг: отдельные лицензии и whitelist. Если не в whitelist - не льёшь, не ищешь обход в этом контуре.",
          en: "Fintech, med, gambling: separate licenses and whitelists. Not on whitelist means do not run; no bypass in this track.",
        },
        why: {
          ru: "Краткосрочный профит, долгий бан и chargeback.",
          en: "Short profit, long ban and chargeback.",
        },
        where: {
          ru: "legal.md, строка niche → спросить сеть.",
          en: "legal.md, niche → ask network row.",
        },
      },
    ],
  },
  {
    id: "portfolio",
    index: "15",
    title: { ru: "Портфолио и процесс", en: "Portfolio and process" },
    when: { ru: "Недели 29-30", en: "Weeks 29-30" },
    summary: {
      ru: "Портфолио баера: 3 кейса с цифрами (вертикаль, GEO, источник, что резали, ROI/approve диапазон, урок). Процесс: еженедельная сверка, лимиты, naming, тикеты в сеть. В СНГ на собеседовании часто просят рассказать срез и postback, не «сколько лил».",
      en: "A buyer portfolio: 3 cases with numbers (vertical, GEO, source, what you cut, ROI/approve range, lesson). Process: weekly reconcile, limits, naming, network tickets. CIS interviews often ask you to explain slices and postback, not how much you ran.",
    },
    why: {
      ru: "Без portfolio.md не упакуешь опыт для сети или команды. Цель: три кейса, цифры могут быть учебные, логика боевая.",
      en: "Without portfolio.md you cannot package experience for a network or team. The goal: three cases; numbers can be practice, logic must be real.",
    },
    source: {
      label: { ru: "Affiliate Valley", en: "Affiliate Valley" },
      href: "https://affiliatevalley.com/",
      note: {
        ru: "Новости индустрии. Формат кейсов в статьях как образец структуры, цифры свои.",
        en: "Industry news. Case structure in articles as a template; your own numbers.",
      },
    },
    practice: {
      label: { ru: "Три кейса", en: "Three cases" },
      href: "https://stmforum.com/forum/",
      note: {
        ru: "Сообщество STM как эталон языка. Напиши кейсы локально, не публикуй NDA.",
        en: "STM community for tone. Write cases locally, do not publish NDAs.",
      },
    },
    topics: [
      {
        id: "pf-structure",
        title: { ru: "Структура кейса", en: "Case structure" },
        detail: {
          ru: "Блоки: оффер и GEO, источник и бюджет теста, что сработало, что резали, итог ROI/approve, один урок.",
          en: "Blocks: offer and GEO, source and test budget, what worked, what you cut, ROI/approve outcome, one lesson.",
        },
        why: {
          ru: "«Лил нутру» без цифр не продаёт навык.",
          en: "I ran nutra without numbers does not sell the skill.",
        },
        where: {
          ru: "portfolio.md, шаблон заголовков на кейс.",
          en: "portfolio.md, heading template per case.",
        },
      },
      {
        id: "pf-slice-story",
        title: { ru: "История среза", en: "Slice story" },
        detail: {
          ru: "В одном кейсе опиши решение по subid: какой крео резали, после какого порога, что стало с profit.",
          en: "In one case describe a subid decision: which creative you cut, after which threshold, what happened to profit.",
        },
        why: {
          ru: "Показывает, что ты баер, не «заливальщик».",
          en: "Shows you are a buyer, not just a runner.",
        },
        where: {
          ru: "portfolio.md, кейс 2, подзаголовок Slice.",
          en: "portfolio.md, case 2, Slice subheading.",
        },
      },
      {
        id: "pf-fail",
        title: { ru: "Один провал", en: "One failure" },
        detail: {
          ru: "Честный минус: фрод, неверный оффер, курс, postback. Что изменил в процессе после.",
          en: "Honest loss: fraud, wrong offer, FX, postback. What you changed in process after.",
        },
        why: {
          ru: "Только плюсовые кейсы звучат как враньё.",
          en: "All-positive cases sound like lies.",
        },
        where: {
          ru: "portfolio.md, кейс 3 с отрицательным ROI.",
          en: "portfolio.md, case 3 with negative ROI.",
        },
      },
      {
        id: "pf-ops",
        title: { ru: "Недельный ритм", en: "Weekly rhythm" },
        detail: {
          ru: "Пн: сверка. Вт: срезы и паузы. Ср: крео. Чт: саппорт сети. Пт: cap и план. Адаптируй под команду.",
          en: "Mon: reconcile. Tue: slices and pauses. Wed: creatives. Thu: network support. Fri: caps and plan. Adapt for your team.",
        },
        why: {
          ru: "Хаос без ритма сжигает малые команды СНГ.",
          en: "Chaos without rhythm burns small CIS teams.",
        },
        where: {
          ru: "portfolio.md, блок Weekly ops.",
          en: "portfolio.md, Weekly ops block.",
        },
      },
    ],
  },
];