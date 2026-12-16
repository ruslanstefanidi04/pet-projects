import type { StageDef } from "./types";

export const stagesB2: StageDef[] = [
  {
    id: "slice",
    index: "10",
    title: { ru: "Срезы и оптимизация", en: "Slices and optimization" },
    when: { ru: "Недели 19-20", en: "Weeks 19-20" },
    summary: {
      ru: "Оптимизация идёт срезами: креатив, GEO, часы, OS, плейсмент. Правило: минимум N кликов или M spend до решения. Режем минус с approve в учёте, не по CTR одному. Масштабируем только срез с положительным profit после холда или консервативного approve.",
      en: "Optimization is by slices: creative, GEO, hours, OS, placement. Rule: minimum N clicks or M spend before a decision. Cut negatives with approve in mind, not CTR alone. Scale only slices with positive profit after hold or conservative approve.",
    },
    why: {
      ru: "Раннее масштабирование «зелёного» CTR сжигает бюджет. Цель: slice.md с порогами и тремя правилами.",
      en: "Early scaling on green CTR burns budget. The goal: slice.md with thresholds and three rules.",
    },
    source: {
      label: { ru: "Binom - Optimization", en: "Binom - Optimization" },
      href: "https://docs.binom.org/stats.php",
      note: {
        ru: "Отчёты Binom. Какие группировки использовать для среза.",
        en: "Binom reports. Which groupings to use for slices.",
      },
    },
    practice: {
      label: { ru: "Три правила", en: "Three rules" },
      href: "https://voluum.com/blog/",
      note: {
        ru: "Статьи про оптимизацию. Сформулируй свои пороги под push СНГ.",
        en: "Optimization articles. Write your thresholds for CIS push.",
      },
    },
    topics: [
      {
        id: "sl-threshold",
        title: { ru: "Порог данных", en: "Data threshold" },
        detail: {
          ru: "Пример push: 500 кликов или $20 spend на крео до паузы. Нутра: 20 лидов до оценки approve. Запиши числа в slice.md.",
          en: "Example push: 500 clicks or $20 spend per creative before pause. Nutra: 20 leads before approve review. Write numbers in slice.md.",
        },
        why: {
          ru: "Решение на 50 кликах = шум и вечная ротация.",
          en: "A decision at 50 clicks is noise and endless rotation.",
        },
        where: {
          ru: "slice.md, блок Thresholds.",
          en: "slice.md, Thresholds block.",
        },
      },
      {
        id: "sl-cut",
        title: { ru: "Что режем", en: "What to cut" },
        detail: {
          ru: "Минус profit, нулевой approve после порога, аномальный CTR с 0 лидов, GEO вне whitelist оффера.",
          en: "Negative profit, zero approve after threshold, abnormal CTR with 0 leads, GEO outside offer whitelist.",
        },
        why: {
          ru: "Держать «любимый» крео в минусе из-за эмоции.",
          en: "Keeping a favorite creative negative for emotion.",
        },
        where: {
          ru: "slice.md, три правила Cut с примером.",
          en: "slice.md, three Cut rules with an example.",
        },
      },
      {
        id: "sl-scale",
        title: { ru: "Что масштабируем", en: "What to scale" },
        detail: {
          ru: "Плюс после консервативного approve (например 50% от среднего сети). Поднятие bid 10-20%, не x3 сразу. Дубль кампании на соседний GEO.",
          en: "Positive after conservative approve (e.g. 50% of network average). Raise bid 10-20%, not x3 at once. Duplicate campaign to a neighbor GEO.",
        },
        why: {
          ru: "x3 bid сжигает cap и ломает аукцион.",
          en: "x3 bid burns cap and breaks the auction.",
        },
        where: {
          ru: "slice.md, три правила Scale.",
          en: "slice.md, three Scale rules.",
        },
      },
      {
        id: "sl-time",
        title: { ru: "Время суток", en: "Time of day" },
        detail: {
          ru: "СНГ: отдельно MSK и ALMT для KZ. Ночной трафик дешевле, approve на финтехе может падать. Срез по часам в трекере.",
          en: "CIS: MSK and ALMT for KZ separately. Night traffic is cheaper; fintech approve may drop. Hourly slice in the tracker.",
        },
        why: {
          ru: "Смешанный день/ночь скрывает плюсовые часы.",
          en: "Mixed day/night hides profitable hours.",
        },
        where: {
          ru: "slice.md, скрин heatmap или таблица hour → ROI.",
          en: "slice.md, heatmap or hour → ROI table screenshot.",
        },
      },
    ],
  },
  {
    id: "fraud",
    index: "11",
    title: { ru: "Фрод и боты", en: "Fraud and bots" },
    when: { ru: "Недели 21-22", en: "Weeks 21-22" },
    summary: {
      ru: "На push/pop в СНГ часты боты, click spam, мотивированный трафик, подмена GEO. Сигналы: CTR 5x от нормы, время на ленде 0 сек, один IP тысячи кликов, пустой UA, несовпадение GEO IP и оффера. Антифрод сети и трекера не заменяют глаза в отчёте.",
      en: "On CIS push/pop you see bots, click spam, incentivized traffic, GEO spoofing. Signals: CTR 5x normal, 0 sec on land, one IP with thousands of clicks, empty UA, GEO mismatch vs offer. Network and tracker antifraud do not replace reading the report.",
    },
    why: {
      ru: "Фродовые лиды съедают approve и банят в сети. Цель: fraud.md с сигналами и действиями.",
      en: "Fraud leads eat approve and get you banned in the network. The goal: fraud.md with signals and actions.",
    },
    source: {
      label: { ru: "Adsterra - Fraud", en: "Adsterra - Fraud" },
      href: "https://www.adsterra.com/blog/",
      note: {
        ru: "Поиск fraud / bot в блоге. Выпиши публичные рекомендации.",
        en: "Search fraud / bot on the blog. List public recommendations.",
      },
    },
    practice: {
      label: { ru: "Чеклист паузы", en: "Pause checklist" },
      href: "https://docs.keitaro.io/en/campaigns-and-streams/traffic-filtering.html",
      note: {
        ru: "Фильтры трафика Keitaro. Что включить на тесте RU push.",
        en: "Keitaro traffic filters. What to enable on RU push test.",
      },
    },
    topics: [
      {
        id: "fr-signals",
        title: { ru: "Пять сигналов", en: "Five signals" },
        detail: {
          ru: "CTR spike, 0 time on land, IP/click burst, conversion без клика в логе, mismatch device vs ленд.",
          en: "CTR spike, 0 time on land, IP/click burst, conversion without click in log, device vs land mismatch.",
        },
        why: {
          ru: "Игнор до бана кабинета источника.",
          en: "Ignore until the source account is banned.",
        },
        where: {
          ru: "fraud.md, таблица сигнал → порог → действие.",
          en: "fraud.md, table signal → threshold → action.",
        },
      },
      {
        id: "fr-motiv",
        title: { ru: "Мотив и брокер", en: "Incent and broker" },
        detail: {
          ru: "Мотивированный: пользователь платят за действие. Брокер: посредник льёт за тебя. Оба часто под запретом оффера.",
          en: "Incentivized: user paid for action. Broker: middleman runs traffic for you. Both are often forbidden by the offer.",
        },
        why: {
          ru: "Дешёвые лиды с 5% approve и стоп в сети.",
          en: "Cheap leads with 5% approve and a network stop.",
        },
        where: {
          ru: "fraud.md, как проверить в карточке оффера.",
          en: "fraud.md, how to check in the offer card.",
        },
      },
      {
        id: "fr-geo",
        title: { ru: "Подмена GEO", en: "GEO spoofing" },
        detail: {
          ru: "VPN трафик на RU оффер из дешёвого GEO. В логе: IP страна ≠ target. Режь плейсмент или фильтр трекера.",
          en: "VPN traffic to RU offer from cheap GEO. Log: IP country ≠ target. Cut placement or use tracker filter.",
        },
        why: {
          ru: "Рекламодатель режет approve по GEO mismatch.",
          en: "Advertiser cuts approve on GEO mismatch.",
        },
        where: {
          ru: "fraud.md, пример строки лога.",
          en: "fraud.md, sample log row.",
        },
      },
      {
        id: "fr-ticket",
        title: { ru: "Тикет в сеть", en: "Ticket to network" },
        detail: {
          ru: "Пакет: click id, IP, timestamp, скрин крео, почему trash. Без эмоций. Просьба: статус rejected с причиной.",
          en: "Package: click id, IP, timestamp, creative screenshot, why trash. No emotion. Ask: rejected status with reason.",
        },
        why: {
          ru: "«У меня фрод» без id саппорт не помогает.",
          en: "I have fraud without ids does not get support help.",
        },
        where: {
          ru: "fraud.md, шаблон тикета 5 строк.",
          en: "fraud.md, 5-line ticket template.",
        },
      },
    ],
  },
  {
    id: "caps",
    index: "12",
    title: { ru: "Капы и бюджет", en: "Caps and budget" },
    when: { ru: "Недели 23-24", en: "Weeks 23-24" },
    summary: {
      ru: "Дневной бюджет источника, cap оффера, личный cap веба, pacing (равномерный spend). При 80% cap готовь дубль оффера или снижай bid. Перерасход без стоп-правила = долг перед источником. В СНГ предоплата на карту/крипто: учитывай комиссию в ROI.",
      en: "Daily source budget, offer cap, personal affiliate cap, pacing. At 80% cap prepare a duplicate offer or lower bid. Overspend without a stop rule means debt to the source. CIS prepay by card/crypto: include fees in ROI.",
    },
    why: {
      ru: "Нет caps.md - залили ночью без саппорта, cap кончился, деньги ушли в пустоту. Цель: caps.md со сценариями.",
      en: "No caps.md means overnight spend after cap ended and money into void. The goal: caps.md with scenarios.",
    },
    source: {
      label: { ru: "RichAds - Budget", en: "RichAds - Budget" },
      href: "https://richads.com/blog/",
      note: {
        ru: "Материалы про бюджет кампании. Выпиши pacing если есть.",
        en: "Campaign budget posts. Note pacing if present.",
      },
    },
    practice: {
      label: { ru: "Стоп-правило", en: "Stop rule" },
      href: "https://doc.voluum.com/article/offer-cap",
      note: {
        ru: "Идея budget cap в Voluum. Перенеси логику в свой процесс.",
        en: "Voluum budget cap idea. Move logic into your process.",
      },
    },
    topics: [
      {
        id: "cap-daily",
        title: { ru: "Дневной лимит", en: "Daily limit" },
        detail: {
          ru: "Лимит в источнике + напоминание в календаре. Ночной автозалив без лимита опасен на малых cap.",
          en: "Limit in source + calendar reminder. Overnight auto-spend is risky on small caps.",
        },
        why: {
          ru: "Проснулся - минус двухдневный бюджет.",
          en: "You wake up to a two-day budget loss.",
        },
        where: {
          ru: "caps.md, число $/день и условие стоп.",
          en: "caps.md, $/day figure and stop condition.",
        },
      },
      {
        id: "cap-offer",
        title: { ru: "Cap оффера", en: "Offer cap" },
        detail: {
          ru: "Следи remaining cap в кабинете сети. При 80%: договорись о raise или переключи поток.",
          en: "Watch remaining cap in the network dashboard. At 80%: negotiate raise or switch flow.",
        },
        why: {
          ru: "Лиды после cap часто не платят.",
          en: "Leads after cap often go unpaid.",
        },
        where: {
          ru: "caps.md, таблица 80% / 100% действия.",
          en: "caps.md, 80% / 100% action table.",
        },
      },
      {
        id: "cap-reject",
        title: { ru: "Волна reject", en: "Reject wave" },
        detail: {
          ru: "Если reject >30% после порога лидов: пауза, смена крео/преленда, тикет с примерами click id.",
          en: "If reject >30% after lead threshold: pause, change creative/pre-land, ticket with sample click ids.",
        },
        why: {
          ru: "Долив в волну reject ухудшает отношения с сетью.",
          en: "Pouring spend into a reject wave hurts the network relationship.",
        },
        where: {
          ru: "caps.md, правило reject 30%.",
          en: "caps.md, 30% reject rule.",
        },
      },
      {
        id: "cap-fee",
        title: { ru: "Комиссия пополнения", en: "Top-up fee" },
        detail: {
          ru: "Карта, обмен, USDT: 3-10% комиссия. Внеси в spend при ROI. Для мелкого теста СНГ считай в рублях end-to-end.",
          en: "Card, exchange, USDT: 3-10% fee. Add to spend in ROI. For small CIS tests count rubles end-to-end.",
        },
        why: {
          ru: "ROI +15% на бумаге, +3% после комиссий.",
          en: "+15% ROI on paper, +3% after fees.",
        },
        where: {
          ru: "caps.md, строка Fee в примере ROI.",
          en: "caps.md, Fee row in ROI example.",
        },
      },
    ],
  },
];