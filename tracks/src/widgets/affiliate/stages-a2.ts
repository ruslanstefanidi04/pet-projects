import type { StageDef } from "./types";

export const stagesA2: StageDef[] = [
  {
    id: "sources",
    index: "04",
    title: { ru: "Источники трафика", en: "Traffic sources" },
    when: { ru: "Недели 7-8", en: "Weeks 7-8" },
    summary: {
      ru: "Push и pop: быстрый объём, низкий CPC, выгорание базы, жёсткий фрод. Native и тизеры: креатив и заголовок решают, модерация дольше. In-app: дороже, чище на мобиле. Telegram Ads: растущий канал в СНГ, нужен свой канал/бот под политику. Контекст Яндекс/VK: white офферы, документы, маркировка.",
      en: "Push and pop: fast volume, low CPC, list fatigue, heavy fraud. Native and teasers: creative and headline decide, slower moderation. In-app: pricier, cleaner on mobile. Telegram Ads: growing CIS channel, you need a compliant channel/bot. Yandex/VK search: white offers, docs, labeling.",
    },
    why: {
      ru: "Один источник на все офферы - классический слив депозита. Цель: sources.md с матрицей и тремя приоритетами теста.",
      en: "One source for all offers is the classic deposit burn. The goal: sources.md with a matrix and three test priorities.",
    },
    source: {
      label: { ru: "RichAds - Blog", en: "RichAds - Blog" },
      href: "https://richads.com/blog/",
      note: {
        ru: "Материалы про push/pop. Вытащи форматы и типичные метрики, не копируй кейсы целиком.",
        en: "Push/pop articles. Pull formats and typical metrics, do not copy full case studies.",
      },
    },
    practice: {
      label: { ru: "Кабинет источника", en: "Source dashboard" },
      href: "https://www.adsterra.com/blog/",
      note: {
        ru: "Блог Adsterra как пример тизерного мира. Заведи учебный кабинет или скрин демо из статьи.",
        en: "Adsterra blog as a teaser example. Open a practice account or a demo screenshot from an article.",
      },
    },
    topics: [
      {
        id: "src-push",
        title: { ru: "Push и pop", en: "Push and pop" },
        detail: {
          ru: "Push: подписка, иконка, заголовок, частота. Pop: tab-under или click-under, агрессивный CTR. Оба любят мобилу СНГ. Крео без обещания «гарантированного дохода» на финтехе.",
          en: "Push: subscription, icon, title, frequency. Pop: tab-under or click-under, aggressive CTR. Both like CIS mobile. No guaranteed income promises on fintech creatives.",
        },
        why: {
          ru: "Финтех крео в стиле крипто-пуша банится и режет approve.",
          en: "Fintech creatives in crypto-push style get banned and cut approve.",
        },
        where: {
          ru: "sources.md, строки push/pop: CPC диапазон, GEO RU/KZ.",
          en: "sources.md, push/pop rows: CPC range, GEO RU/KZ.",
        },
      },
      {
        id: "src-native",
        title: { ru: "Native и тизеры", en: "Native and teasers" },
        detail: {
          ru: "Тизер: картинка + заголовок + ссылка в ленте. Native: «похоже на статью». Тест 5-10 крео, не один. Превью как у новости, не как баннер 2010.",
          en: "Teaser: image + headline + link in feed. Native: looks like an article. Test 5-10 creatives, not one. Preview like news, not a 2010 banner.",
        },
        why: {
          ru: "Один заголовок даёт ложный вывод по GEO.",
          en: "One headline gives a false GEO conclusion.",
        },
        where: {
          ru: "sources.md, чеклист крео для модерации RU.",
          en: "sources.md, creative checklist for RU moderation.",
        },
      },
      {
        id: "src-social",
        title: { ru: "VK и Telegram", en: "VK and Telegram" },
        detail: {
          ru: "VK: таргет по интересам, клипы, лид-формы на white. Telegram Ads: CPM, канал-прокладка, deeplink в бот. Оба требуют маркировку рекламы в РФ где применимо.",
          en: "VK: interest targeting, clips, lead forms on white offers. Telegram Ads: CPM, bridge channel, bot deeplink. Both need ad labeling in Russia where applicable.",
        },
        why: {
          ru: "Ленд без юрлица и маркировки сносит кабинет, не креатив.",
          en: "A lander without entity and labeling kills the account, not the creative.",
        },
        where: {
          ru: "sources.md, блок Social CIS + ссылка на справку маркировки.",
          en: "sources.md, Social CIS block + labeling help link.",
        },
      },
      {
        id: "src-pick",
        title: { ru: "Выбор под оффер", en: "Pick for the offer" },
        detail: {
          ru: "Смотри allowed traffic в оффере, vertical, payout, скорость cap. Нутра СНГ: push/teaser. Финтех white: контекст/VK. Низкий payout: только дешёвый источник.",
          en: "Read allowed traffic, vertical, payout, cap speed. CIS nutra: push/teaser. White fintech: search/VK. Low payout: cheap source only.",
        },
        why: {
          ru: "Дорогой in-app на $2 CPA оффер математически не сойдётся.",
          en: "Expensive in-app on a $2 CPA offer cannot math out.",
        },
        where: {
          ru: "sources.md, три метки «тест первым» с обоснованием в одну строку.",
          en: "sources.md, three test first tags with a one-line why.",
        },
      },
    ],
  },
  {
    id: "funnel",
    index: "05",
    title: { ru: "Воронка", en: "Funnel" },
    when: { ru: "Недели 9-10", en: "Weeks 9-10" },
    summary: {
      ru: "Преленд греет и фильтрует: статья, квиз, «новость». Ленд оффера конвертит в лид. Промежуточный hop на мобиле СНГ добавляет секунды - CR падает. Сплит-тест: два URL в трекере, 50/50 трафика, решение после статистики, не после «нравится дизайн».",
      en: "The pre-land warms and filters: article, quiz, fake news. The offer lander converts to a lead. An extra hop on CIS mobile adds seconds and drops CR. Split test: two URLs in the tracker, 50/50 traffic, decide on stats, not on I like the design.",
    },
    why: {
      ru: "Без карты воронки не видно, где отваливается 60% на преленде. Цель: funnel.md со схемой и событиями.",
      en: "Without a funnel map you miss where 60% drops on the pre-land. The goal: funnel.md with events.",
    },
    source: {
      label: { ru: "Binom - Landing pages", en: "Binom - Landing pages" },
      href: "https://docs.binom.org/",
      note: {
        ru: "Документация Binom: landers, paths. Как привязать несколько лендов к потоку.",
        en: "Binom docs: landers, paths. How multiple landers attach to a flow.",
      },
    },
    practice: {
      label: { ru: "Два преленда", en: "Two pre-lands" },
      href: "https://html5up.net/",
      note: {
        ru: "Возьми бесплатный HTML-шаблон и собери черновик преленда. Два угла: страх vs выгода.",
        en: "Take a free HTML template and draft a pre-land. Two angles: fear vs benefit.",
      },
    },
    topics: [
      {
        id: "fun-pre",
        title: { ru: "Роль преленда", en: "Pre-land role" },
        detail: {
          ru: "Преленд снимает баннерную слепоту и подгоняет ожидание под ленд. На агрессивных источниках без преленда CR выше, approve ниже.",
          en: "Pre-land beats banner blindness and aligns expectation with the lander. On aggressive sources, no pre-land raises CR and lowers approve.",
        },
        why: {
          ru: "Лид «не понял, что подписывается» отменяет рекламодатель.",
          en: "I did not understand what I signed leads get canceled by the advertiser.",
        },
        where: {
          ru: "funnel.md, схема с двумя вариантами преленда.",
          en: "funnel.md, diagram with two pre-land variants.",
        },
      },
      {
        id: "fun-speed",
        title: { ru: "Скорость на мобиле", en: "Mobile speed" },
        detail: {
          ru: "Цель: первый экран ленда до 3 сек на 4G. Тяжёлые картинки, десять пикселей, шрифты с CDN - минус CR в регионах с дешёвым трафиком.",
          en: "Target: first screen within 3 sec on 4G. Heavy images, ten pixels, CDN fonts hurt CR in cheap-traffic regions.",
        },
        why: {
          ru: "Push юзер закрывает вкладку на 5-й секунде, в трекере «клик без ленда».",
          en: "Push users close at 5 seconds; the tracker shows click with no land.",
        },
        where: {
          ru: "funnel.md, чеклист веса страницы (PageSpeed или DevTools).",
          en: "funnel.md, page weight checklist (PageSpeed or DevTools).",
        },
      },
      {
        id: "fun-split",
        title: { ru: "Сплит в трекере", en: "Split in the tracker" },
        detail: {
          ru: "A/B: один поток, два ленда, вес 50/50, одинаковый источник. Не меняй крео одновременно, иначе не знаешь, что сработало.",
          en: "A/B: one flow, two landers, 50/50 weight, same source. Do not change the creative at the same time or you will not know what worked.",
        },
        why: {
          ru: "Параллельный тест крео+ленда = шум.",
          en: "Parallel creative+land test is noise.",
        },
        where: {
          ru: "funnel.md, правило «одна переменная» и минимум кликов.",
          en: "funnel.md, one variable rule and minimum clicks.",
        },
      },
      {
        id: "fun-events",
        title: { ru: "События", en: "Events" },
        detail: {
          ru: "Минимум: visit preland, click CTA, visit land, lead. Опционально: scroll 50%, time on page. События помогают резать плохой преленд до spend.",
          en: "Minimum: visit preland, click CTA, visit land, lead. Optional: scroll 50%, time on page. Events help kill a bad pre-land before spend.",
        },
        why: {
          ru: "Только «лид» не показывает, где дыра.",
          en: "Lead alone does not show where the hole is.",
        },
        where: {
          ru: "funnel.md, таблица событие → что режем.",
          en: "funnel.md, table event → what we cut.",
        },
      },
    ],
  },
  {
    id: "offer",
    index: "06",
    title: { ru: "Оффер", en: "Offer" },
    when: { ru: "Недели 11-12", en: "Weeks 11-12" },
    summary: {
      ru: "Карточка оффера: GEO, payout, модель (CPA, CPL, RevShare, hybrid), cap (лимит лидов в день), hold, forbidden traffic, креативные ограничения, landing URL. В СНГ читай мелкий шрифт: «только собственные базы», «без мотивированного», «без бренд-биддинга в Яндексе».",
      en: "Offer card: GEO, payout, model (CPA, CPL, RevShare, hybrid), cap, hold, forbidden traffic, creative limits, landing URL. In the CIS read the fine print: own lists only, no incentivized, no brand bidding in Yandex.",
    },
    why: {
      ru: "Красивый payout без cap и approve - ловушка. Цель: offer.md с двумя офферами и решением.",
      en: "Pretty payout without cap and approve is a trap. The goal: offer.md with two offers and a choice.",
    },
    source: {
      label: { ru: "Affise - Offer card", en: "Affise - Offer card" },
      href: "https://affise.com/blog/",
      note: {
        ru: "Статьи про выбор оффера. Список полей карточки перенеси в свой шаблон.",
        en: "Offer selection posts. Move the card fields into your template.",
      },
    },
    practice: {
      label: { ru: "Две карточки", en: "Two cards" },
      href: "https://www.admitad.com/en/",
      note: {
        ru: "Публичный каталог или блог Admitad как пример полей. Сравни два оффера в одной вертикали.",
        en: "Public catalog or Admitad blog as field examples. Compare two offers in one vertical.",
      },
    },
    topics: [
      {
        id: "off-cap",
        title: { ru: "Cap и скорость", en: "Cap and pace" },
        detail: {
          ru: "Daily cap: после N лидов оффер стоп или редирект. Personal cap на веба. Спроси саппорт, что при превышении.",
          en: "Daily cap: after N leads the offer stops or redirects. Personal cap per affiliate. Ask support what happens when exceeded.",
        },
        why: {
          ru: "Залили 200 лидов, cap 50 - 150 в trash, spend сгорел.",
          en: "You sent 200 leads, cap 50 - 150 trashed, spend burned.",
        },
        where: {
          ru: "offer.md, строка cap + план масштабирования.",
          en: "offer.md, cap row + scale plan.",
        },
      },
      {
        id: "off-hold",
        title: { ru: "Hold и модель", en: "Hold and model" },
        detail: {
          ru: "RevShare: долго платит, но масштаб на гембле. CPA: быстрее, но approve. Hybrid: CPL + % депозита. Под push СНГ чаще CPA/CPL с коротким hold.",
          en: "RevShare: pays long, scales on gambling. CPA: faster, but approve. Hybrid: CPL + % deposit. For CIS push, CPA/CPL with short hold is common.",
        },
        why: {
          ru: "RevShare без объёма депозитов = кэшфлоу в минус месяцами.",
          en: "RevShare without deposit volume means negative cashflow for months.",
        },
        where: {
          ru: "offer.md, блок Model + cashflow неделя 1-4.",
          en: "offer.md, Model block + week 1-4 cashflow.",
        },
      },
      {
        id: "off-rules",
        title: { ru: "Allowed traffic", en: "Allowed traffic" },
        detail: {
          ru: "Список: push, pop, SEO, brand, broker, incentive. Пересечение с тем, что реально есть у тебя. Несовпадение = rejected без выплаты.",
          en: "List: push, pop, SEO, brand, broker, incentive. Intersect with what you actually run. Mismatch = rejected with no pay.",
        },
        why: {
          ru: "«Все источники» в заголовке, в PDF только email.",
          en: "All sources in the title, email only in the PDF.",
        },
        where: {
          ru: "offer.md, чекбоксы источников да/нет.",
          en: "offer.md, source yes/no checkboxes.",
        },
      },
      {
        id: "off-compare",
        title: { ru: "Сравнение двух", en: "Compare two" },
        detail: {
          ru: "Таблица: payout, approve средний по сети (спроси), cap, hold, минимальный депозит на тест. Выбор одного на первый залив.",
          en: "Table: payout, average approve (ask), cap, hold, minimum test deposit. Pick one for the first run.",
        },
        why: {
          ru: "Два оффера сразу = неясный срез.",
          en: "Two offers at once = unclear slices.",
        },
        where: {
          ru: "offer.md, итог «берём X, потому что…» одним абзацем.",
          en: "offer.md, closing we take X because… in one paragraph.",
        },
      },
    ],
  },
];