import type { StageDef } from "./types";

export const stagesA: StageDef[] = [
  {
    id: "chain",
    index: "01",
    title: { ru: "Цепочка и роли", en: "Chain and roles" },
    when: { ru: "Недели 1-2", en: "Weeks 1-2" },
    summary: {
      ru: "Рекламодатель платит за целевое действие: лид, депозит, заказ. Сеть или прямой контракт держит офферы и правила. Веб (affiliate) покупает трафик и льёт на ленд. Источник это площадка: push-сеть, тизерка, VK Ads. Трекер стоит между кликом и оффером и хранит subid. В СНГ часто деньги идут USD или EUR в сети, расход в рублях или тенге на источнике, курс режет ROI.",
      en: "The advertiser pays for a target action: lead, deposit, order. A network or a direct deal holds offers and rules. The affiliate buys traffic and sends it to a lander. The source is the platform: push network, teaser feed, VK Ads. The tracker sits between the click and the offer and stores subids. In the CIS, network money is often USD or EUR while spend is RUB or KZT on the source, and FX cuts ROI.",
    },
    why: {
      ru: "Пока цепочка не нарисована, ты споришь с саппортом сети о «не тем лендом», хотя проблема в postback. Цель: chain.md с деньгами, стрелками и одним живым примером.",
      en: "Until the chain is drawn, you argue with network support about the wrong land while the issue is the postback. The goal: chain.md with money, arrows, and one real example.",
    },
    source: {
      label: { ru: "Affise - Affiliate marketing basics", en: "Affise - Affiliate marketing basics" },
      href: "https://affise.com/blog/affiliate-marketing/",
      note: {
        ru: "Базовые роли advertiser / publisher / network. Перенеси на схему, не копируй глоссарий.",
        en: "Core roles advertiser / publisher / network. Move them onto your map, do not copy the glossary.",
      },
    },
    practice: {
      label: { ru: "Свой chain.md", en: "Your chain.md" },
      href: "https://docs.keitaro.io/en/",
      note: {
        ru: "Документация Keitaro как пример, где в цепочке живёт трекер. Схема твоя, продукт любой.",
        en: "Keitaro docs as an example of where the tracker sits. The diagram is yours, any product.",
      },
    },
    topics: [
      {
        id: "chain-money",
        title: { ru: "Кто кому платит", en: "Who pays whom" },
        detail: {
          ru: "Рекламодатель платит сети или вебу по CPA/RevShare. Веб платит источнику за CPC/CPM/CPA. Трекер обычно платит веб, не рекламодатель. Комиссия сети сидит между gross и net payout.",
          en: "The advertiser pays the network or affiliate on CPA/RevShare. The affiliate pays the source on CPC/CPM/CPA. The tracker is usually paid by the affiliate, not the advertiser. The network fee sits between gross and net payout.",
        },
        why: {
          ru: "Иначе ты сравниваешь «доход с оффера» с «расходом в кабинете» в разных валютах и думаешь, что в плюсе.",
          en: "Otherwise you compare offer revenue with dashboard spend in different currencies and think you are profitable.",
        },
        where: {
          ru: "chain.md, блок Money flow. Стрелки с подписью валюты.",
          en: "chain.md, Money flow block. Arrows labeled with currency.",
        },
      },
      {
        id: "chain-click",
        title: { ru: "Путь клика", en: "Click path" },
        detail: {
          ru: "Клик: источник → URL кампании трекера → фильтр/клоак (если есть) → преленд → ленд оффера → пиксель или S2S конверсия. Каждый hop может потерять 5-30% аудитории.",
          en: "Click: source → tracker campaign URL → filter/cloak (if any) → pre-land → offer lander → pixel or S2S conversion. Each hop can lose 5-30% of the audience.",
        },
        why: {
          ru: "Оптимизируешь ленд, а 40% не доходят из-за медленного преленда или битой ссылки трекера.",
          en: "You optimize the lander while 40% never arrive because of a slow pre-land or a broken tracker link.",
        },
        where: {
          ru: "Второй блок chain.md. Нумеруй шаги 1-6.",
          en: "Second block in chain.md. Number steps 1-6.",
        },
      },
      {
        id: "chain-direct",
        title: { ru: "Сеть vs прямой", en: "Network vs direct" },
        detail: {
          ru: "Сеть даёт каталог офферов, холд, саппорт, единый postback. Прямой рекламодатель даёт ставку выше, но капы, KYC и риск неплатежа на тебе. В СНГ прямой чаще после оборота и знакомства.",
          en: "A network gives a catalog, hold, support, one postback. A direct advertiser pays more but caps, KYC, and non-payment risk are on you. In the CIS, direct is more common after volume and a relationship.",
        },
        why: {
          ru: "Новичок лезет в прямой без юрлица и теряет месяц на «перевод пришёл не туда».",
          en: "A beginner chases direct with no legal entity and loses a month on the wire went to the wrong place.",
        },
        where: {
          ru: "chain.md, таблица два столбца: сеть / прямой, плюс и минус по строкам.",
          en: "chain.md, two columns: network / direct, pros and cons per row.",
        },
      },
      {
        id: "chain-cis-pay",
        title: { ru: "Выплаты в СНГ", en: "Payouts in the CIS" },
        detail: {
          ru: "Типично: WebMoney, USDT, wire на ИП/ООО, карта через обменники (риск). Холд 7-30 дней на финансы и гемблинг. Курс фиксируется датой конверсии в отчёте сети, не датой траты.",
          en: "Typical: WebMoney, USDT, wire to a sole prop or LLC, card via exchangers (risk). Hold 7-30 days on finance and gambling. FX is fixed on the conversion date in the network report, not on spend date.",
        },
        why: {
          ru: "Ты считаешь ROI по курсу ЦБ в день клика, сеть платит по другому курсу.",
          en: "You count ROI at the central bank rate on click day; the network pays at a different rate.",
        },
        where: {
          ru: "chain.md, блок Payout CIS. Без реквизитов и имён.",
          en: "chain.md, Payout CIS block. No account numbers or names.",
        },
      },
    ],
  },
  {
    id: "metrics",
    index: "02",
    title: { ru: "Метрики", en: "Metrics" },
    when: { ru: "Недели 3-4", en: "Weeks 3-4" },
    summary: {
      ru: "CR (conversion rate) это доля кликов, ставших лидами. EPC (earnings per click) это доход на клик. CPA (cost per action) это расход на лид. ROI это (доход − расход) / расход. Approve rate это доля одобренных лидов после модерации рекламодателя. В СНГ на нутре и финтехе approve 30-70% норма, глядя только на «лид в трекере» врёшь себе.",
      en: "CR is the share of clicks that became leads. EPC is revenue per click. CPA is spend per lead. ROI is (revenue − spend) / spend. Approve rate is the share of leads approved after advertiser moderation. In the CIS on nutra and fintech, 30-70% approve is normal; looking only at leads in the tracker lies to you.",
    },
    why: {
      ru: "Баер без метрик режет креатив по CTR, а минус сидит в approve и холде. Цель: metrics.md с формулами и одним ручным расчётом.",
      en: "A buyer without metrics cuts creatives by CTR while the loss is in approve and hold. The goal: metrics.md with formulas and one hand calculation.",
    },
    source: {
      label: { ru: "Voluum - Metrics glossary", en: "Voluum - Metrics glossary" },
      href: "https://voluum.com/blog/",
      note: {
        ru: "Блог Voluum, поиск по CPC, CPA, ROI, EPC. Бери определения, примеры свои.",
        en: "Voluum blog, search CPC, CPA, ROI, EPC. Take definitions, examples are yours.",
      },
    },
    practice: {
      label: { ru: "Ручной расчёт", en: "Hand calculation" },
      href: "https://www.omnicalculator.com/finance/roi",
      note: {
        ru: "Калькулятор ROI для проверки арифметики. Числа подставь из учебного кейса в metrics.md.",
        en: "ROI calculator to check arithmetic. Plug practice case numbers into metrics.md.",
      },
    },
    topics: [
      {
        id: "met-cr",
        title: { ru: "CR и воронка", en: "CR and funnel" },
        detail: {
          ru: "CR клик→лид и CR лид→sale разные. Первый режут ленд и форма. Второй режут биллинг, гео и качество трафика. Считай оба, не один «CR 5%».",
          en: "Click→lead CR and lead→sale CR differ. The first is cut by lander and form. The second by billing, GEO, and traffic quality. Count both, not one CR 5%.",
        },
        why: {
          ru: "Высокий CR на мусорном трафике даёт 90% rejected в сети.",
          en: "High CR on junk traffic gives 90% rejected in the network.",
        },
        where: {
          ru: "metrics.md, две формулы с пояснением числителя.",
          en: "metrics.md, two formulas with numerator explained.",
        },
      },
      {
        id: "met-epc",
        title: { ru: "EPC и ставка", en: "EPC and bid" },
        detail: {
          ru: "EPC = доход / клики. Если EPC ниже CPC, ты в минусе до approve. На push в СНГ смотри EPC после 500+ кликов, не после 20.",
          en: "EPC = revenue / clicks. If EPC is below CPC, you are negative before approve. On CIS push, watch EPC after 500+ clicks, not 20.",
        },
        why: {
          ru: "Ранний EPC на случайном лиде масштабирует убыток.",
          en: "Early EPC on a random lead scales the loss.",
        },
        where: {
          ru: "metrics.md, пример строки: клики, доход, EPC, CPC.",
          en: "metrics.md, example row: clicks, revenue, EPC, CPC.",
        },
      },
      {
        id: "met-approve",
        title: { ru: "Approve и холд", en: "Approve and hold" },
        detail: {
          ru: "Approve rate = approved / всего лидов. Hold это дни до финального статуса. В отчёте сети «pending» не считай в выплату до approve.",
          en: "Approve rate = approved / all leads. Hold is days until a final status. In the network report, do not count pending toward payout until approve.",
        },
        why: {
          ru: "ROI «вчера» с pending лидом - иллюзия, рекламодатель отрежет 40%.",
          en: "Yesterday ROI with pending leads is an illusion; the advertiser will cut 40%.",
        },
        where: {
          ru: "metrics.md, блок Hold. Типичные 7/14/30 для вертикалей СНГ.",
          en: "metrics.md, Hold block. Typical 7/14/30 for CIS verticals.",
        },
      },
      {
        id: "met-roi",
        title: { ru: "ROI с расходом", en: "ROI with spend" },
        detail: {
          ru: "ROI = (net payout − spend) / spend. Net это после комиссии сети и до налогов. Spend включает источник, трекер, креатив, перевод валют.",
          en: "ROI = (net payout − spend) / spend. Net is after network fee and before tax. Spend includes source, tracker, creative, FX.",
        },
        why: {
          ru: "Gross payout из оффера без комиссии показывает +50%, по факту +5%.",
          en: "Gross offer payout without fee shows +50%, reality is +5%.",
        },
        where: {
          ru: "metrics.md, один полный пример в рублях и в USD.",
          en: "metrics.md, one full example in RUB and USD.",
        },
      },
    ],
  },
  {
    id: "cis",
    index: "03",
    title: { ru: "СНГ: гео и площадки", en: "CIS: GEO and platforms" },
    when: { ru: "Недели 5-6", en: "Weeks 5-6" },
    summary: {
      ru: "RU, KZ, UA, BY, UZ разные по языку ленда, платежам и модерации. Яндекс Директ, VK Реклама, myTarget, Telegram Ads, тизерки (Adsterra, Galaksion и др.), push-сети - разные правила на финансы, ставки и adult. В РФ реклама казино и части финпродуктов режется законом и правилами площадки: работаешь с белым списком вертикалей сети, не с серым обходом.",
      en: "RU, KZ, UA, BY, UZ differ by lander language, payments, and moderation. Yandex Direct, VK Ads, myTarget, Telegram Ads, teaser nets (Adsterra, Galaksion, etc.), push nets - different rules on finance, betting, and adult. In Russia, casino and some finance ads are cut by law and platform policy: you work from the network whitelist, not grey bypass.",
    },
    why: {
      ru: "Залив RU гемблинг с крео «как в EU» сжигает аккаунты и холдит выплаты. Цель: cis.md с GEO и публичными ограничениями.",
      en: "Running RU gambling with EU-style creatives burns accounts and holds payouts. The goal: cis.md with GEO and public limits.",
    },
    source: {
      label: { ru: "Яндекс - Реклама финуслуг", en: "Yandex - Financial ads" },
      href: "https://yandex.ru/support/direct/",
      note: {
        ru: "Справка Директа: финансы, маркировка, документы. Выпиши три требования, применимые к ленду.",
        en: "Direct help: finance, labeling, documents. List three requirements that apply to your lander.",
      },
    },
    practice: {
      label: { ru: "GEO-таблица", en: "GEO table" },
      href: "https://ads.vk.com/help",
      note: {
        ru: "Справка VK Рекламы: запрещённые тематики. Сверь с строкой RU в cis.md.",
        en: "VK Ads help: forbidden topics. Match the RU row in cis.md.",
      },
    },
    topics: [
      {
        id: "cis-geo",
        title: { ru: "Пять GEO", en: "Five GEOs" },
        detail: {
          ru: "RU: рубль, русский, жёсткая модерация финансов. KZ: тенге, RU+KZ. UA: гривна/USD, отдельные офферы. BY/UZ: меньше объёма, проще модерация, ниже payout.",
          en: "RU: ruble, Russian, strict finance moderation. KZ: tenge, RU+KZ. UA: hryvnia/USD, separate offers. BY/UZ: smaller volume, easier moderation, lower payout.",
        },
        why: {
          ru: "Один ленд на все GEO режет CR в KZ из-за валюты и текста.",
          en: "One lander for all GEOs cuts CR in KZ on currency and copy.",
        },
        where: {
          ru: "cis.md, таблица GEO / язык / валюта / заметка.",
          en: "cis.md, table GEO / language / currency / note.",
        },
      },
      {
        id: "cis-sources",
        title: { ru: "Источники СНГ", en: "CIS sources" },
        detail: {
          ru: "Контекст: Яндекс, VK. Соц: VK клипы, Telegram. Тизер/push: глобальные сети с таргетом RU/KZ. In-app: SDK сети. У каждого свой кабинет, налог и минимальный депозит.",
          en: "Search: Yandex, VK. Social: VK clips, Telegram. Teaser/push: global nets with RU/KZ targeting. In-app: SDK nets. Each has its own account, tax, and minimum deposit.",
        },
        why: {
          ru: "Пуш с депозитом $100 не спасёт, если оффер только RU Директ white.",
          en: "A $100 push deposit does not help if the offer is Yandex white RU only.",
        },
        where: {
          ru: "cis.md, список источников с минимальным бюджетом теста.",
          en: "cis.md, source list with minimum test budget.",
        },
      },
      {
        id: "cis-networks",
        title: { ru: "Сети и локальные CPA", en: "Networks and local CPAs" },
        detail: {
          ru: "Есть глобальные сети с RU офферами и локальные (Leadgid, Admitad, M1 и др.). Локальные чаще нутра/финтех СНГ, глобальные - микс. Смотри hold, cap, allowed traffic в карточке.",
          en: "Global nets with RU offers and local ones (Leadgid, Admitad, M1, etc.). Locals skew CIS nutra/fintech; globals are mixed. Read hold, cap, allowed traffic in the offer card.",
        },
        why: {
          ru: "Оффер «RU все источники» в карточке, в правилах только SEO.",
          en: "Offer card says RU all sources; rules allow SEO only.",
        },
        where: {
          ru: "cis.md, столбец «где искать оффер» по вертикали.",
          en: "cis.md, column where to find offers per vertical.",
        },
      },
      {
        id: "cis-white",
        title: { ru: "Белый список", en: "Whitelist" },
        detail: {
          ru: "Вертикаль + гео + источник должны совпасть с whitelist сети и рекламодателя. Серые схемы вне контура этого роудмапа. При сомнении - письмо саппорту с скрином крео.",
          en: "Vertical + geo + source must match network and advertiser whitelist. Grey schemes are outside this track. When unsure, email support with a creative screenshot.",
        },
        why: {
          ru: "Отклонённые лиды без whitelist не аргументируются постфактум.",
          en: "Rejected leads without whitelist cannot be argued after the fact.",
        },
        where: {
          ru: "cis.md, пять строк «не льём в RU» без обходов.",
          en: "cis.md, five lines we do not run in RU, no bypass tricks.",
        },
      },
    ],
  },
];