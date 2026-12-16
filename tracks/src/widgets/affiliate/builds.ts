import type { Text } from "./types";

export const builds: Record<string, Text> = {
  chain: {
    ru: "chain.md: схема денег и кликов (рекламодатель, сеть или прямой, веб, источник, трекер). Три роли и кто кому платит. Один пример цепочки на вертикаль из СНГ (финтех, нутра, гемблинг только если уже в нише). Без чужих NDA.",
    en: "chain.md: a money-and-click map (advertiser, network or direct, affiliate, source, tracker). Three roles and who pays whom. One chain example for a CIS vertical (fintech, nutra, gambling only if you are already in that niche). No third-party NDAs.",
  },
  metrics: {
    ru: "metrics.md: глоссарий на одну страницу (CR, EPC, CPA, ROI, approve rate, hold). Формулы словами, не Excel-магия. Три числа из учебного кейса или публичного вебинара, пересчитанные вручную.",
    en: "metrics.md: a one-page glossary (CR, EPC, CPA, ROI, approve rate, hold). Formulas in words, not Excel magic. Three numbers from a practice case or a public webinar, recalculated by hand.",
  },
  cis: {
    ru: "cis.md: таблица GEO (RU, KZ, UA, BY, UZ) - валюта выплат, типичные источники, что режут модераторы. Пять строк «что не льёт в RU без лицензии». Только публичные правила площадок, не советы обхода.",
    en: "cis.md: a GEO table (RU, KZ, UA, BY, UZ) - payout currency, typical sources, what moderators cut. Five lines on what you do not run in RU without a license. Public platform rules only, not bypass advice.",
  },
  sources: {
    ru: "sources.md: матрица источников (push, pop, native, тизеры, in-app, Telegram Ads, Яндекс/VK/MyTarget). По каждому: как платят (CPC/CPM), что нужно от креатива, один риск. Три источника помечены «тест первым» под твой оффер.",
    en: "sources.md: a source matrix (push, pop, native, teasers, in-app, Telegram Ads, Yandex/VK/MyTarget). Per source: how you pay (CPC/CPM), what creative needs, one risk. Three sources marked test first for your offer.",
  },
  funnel: {
    ru: "funnel.md: схема клик → преленд → ленд → конверсия. Два варианта преленда (угл и длина). Список событий для трекера на каждом шаге. Скрин учебной воронки или свой черновик в Figma.",
    en: "funnel.md: map click → pre-land → land → conversion. Two pre-land variants (angle and length). Tracker events per step. A screenshot of a practice funnel or your Figma draft.",
  },
  offer: {
    ru: "offer.md: карточка одного оффера (GEO, модель CPA/RevShare, cap, hold, запрещённый трафик, креативные ограничения). Сравнение с вторым оффером в той же вертикали: почему взял бы один, не другой.",
    en: "offer.md: one offer card (GEO, CPA/RevShare model, cap, hold, forbidden traffic, creative limits). Compare with a second offer in the same vertical: why you would take one, not the other.",
  },
  tracker: {
    ru: "tracker-setup.md: кампания в учебном трекере (Keitaro demo, Binom trial или свой стенд): источник, поток, оффер-заглушка. Скрин цепочки URL. Тестовый клик прошёл до лога клика.",
    en: "tracker-setup.md: a campaign in a practice tracker (Keitaro demo, Binom trial, or your own stand): source, flow, stub offer. Screenshot of the URL chain. A test click reached the click log.",
  },
  postback: {
    ru: "postback.md: таблица макросов (click id, sub1-sub5, status lead/sale/reject). Пример S2S URL в обе стороны: трекер → сеть и сеть → трекер. Один тестовый postback и что изменилось в отчёте.",
    en: "postback.md: a macro table (click id, sub1-sub5, status lead/sale/reject). Example S2S URLs both ways: tracker → network and network → tracker. One test postback and what changed in the report.",
  },
  subs: {
    ru: "naming.md: схема именования sub1-sub10 (источник, кампания, adset, креатив, GEO, устройство). Пример строки из отчёта, которую можно прочитать без вопросов. Антипример «sub1=test».",
    en: "naming.md: a sub1-sub10 naming scheme (source, campaign, adset, creative, GEO, device). A report row you can read without questions. A bad example sub1=test.",
  },
  slice: {
    ru: "slice.md: правила среза (креатив, GEO, время суток, OS). Три правила «режем» и три «масштабируем» с порогом кликов/лидов. Скрин отчёта с выделенным срезом (учебный или свой).",
    en: "slice.md: slice rules (creative, GEO, time of day, OS). Three cut rules and three scale rules with a click/lead threshold. A report screenshot with the slice highlighted (practice or yours).",
  },
  fraud: {
    ru: "fraud.md: чеклист ботов и фрода (CTR аномалия, 0 сек на ленде, дубль IP, пустой user-agent). Пять сигналов для СНГ push/pop. Действие на каждый: пауза, blacklist, тикет в сеть.",
    en: "fraud.md: a bot and fraud checklist (CTR anomaly, 0 sec on land, duplicate IP, empty user-agent). Five signals for CIS push/pop. An action per signal: pause, blacklist, ticket to the network.",
  },
  caps: {
    ru: "caps.md: дневной бюджет, cap лида оффера, pacing. Таблица «что делаем при 80% cap» и «при отклонении 30% лидов». Один сценарий перерасхода и стоп-правило.",
    en: "caps.md: daily budget, offer lead cap, pacing. A table for at 80% cap and at 30% lead rejects. One overspend scenario and a stop rule.",
  },
  finance: {
    ru: "finance.md: сверка за неделю (клики трекер vs сеть, лиды, холд, выплата). Валюта, комиссия сети, курс если USD→RUB. Одна строка расхождения и гипотеза.",
    en: "finance.md: a week reconciliation (tracker clicks vs network, leads, hold, payout). Currency, network fee, FX if USD→RUB. One mismatch row and a hypothesis.",
  },
  legal: {
    ru: "legal.md: чеклист для RU/СНГ ленда (политика, оферта, cookie, возраст 18+ если ниша требует). Три пункта «спросить у сети письменно». Без юридических советов от себя.",
    en: "legal.md: a RU/CIS land checklist (privacy, terms, cookies, 18+ if the niche requires). Three items to ask the network in writing. No legal advice from yourself.",
  },
  portfolio: {
    ru: "portfolio.md: три кейса по полстраницы (вертикаль, источник, что срезали, ROI диапазон). Цифры можно учебные, структура боевая. Без скринов чужих кабинетов.",
    en: "portfolio.md: three half-page cases (vertical, source, what you cut, ROI range). Numbers can be practice, structure is real. No screenshots of other people's dashboards.",
  },
};