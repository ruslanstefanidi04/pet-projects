import type { StageDef } from "./types";

export const stagesB1: StageDef[] = [
  {
    id: "tracker",
    index: "07",
    title: { ru: "Трекер", en: "Tracker" },
    when: { ru: "Недели 13-14", en: "Weeks 13-14" },
    summary: {
      ru: "Трекер (Keitaro, Binom, RedTrack, PeerClick и др.) принимает клик, подставляет макросы, роутит на оффер, пишет лог. Кампания - входной URL для источника. Поток (flow) - правила: GEO, device, split, фильтр. В СНГ часто свой VPS в EU из-за задержки и блокировок; домен кампании отдельный от бренда.",
      en: "A tracker (Keitaro, Binom, RedTrack, PeerClick, etc.) takes the click, fills macros, routes to the offer, writes the log. A campaign is the entry URL for the source. A flow is rules: GEO, device, split, filter. In the CIS people often use an EU VPS for latency and blocks; the campaign domain is separate from the brand.",
    },
    why: {
      ru: "Лить без трекера на длинной ссылке сети = нет срезов и postback в источник. Цель: tracker-setup.md с тестовым кликом.",
      en: "Running without a tracker on the network's long link means no slices and no postback to the source. The goal: tracker-setup.md with a test click.",
    },
    source: {
      label: { ru: "Keitaro - Documentation", en: "Keitaro - Documentation" },
      href: "https://docs.keitaro.io/en/",
      note: {
        ru: "Разделы Campaigns, Flows, Offers. Пройди цепочку в demo или доке.",
        en: "Campaigns, Flows, Offers sections. Walk the chain in demo or docs.",
      },
    },
    practice: {
      label: { ru: "Тестовый клик", en: "Test click" },
      href: "https://binom.org/",
      note: {
        ru: "Binom trial или своя установка. Один клик из браузера, строка в логе.",
        en: "Binom trial or your install. One browser click, one log row.",
      },
    },
    topics: [
      {
        id: "trk-camp",
        title: { ru: "Кампания и URL", en: "Campaign and URL" },
        detail: {
          ru: "В источник ставишь только URL кампании трекера с плейсхолдерами источника ({campaign_id}, {click_id} и т.д.). Трекер генерирует click id.",
          en: "In the source you use only the tracker campaign URL with source placeholders ({campaign_id}, {click_id}, etc.). The tracker generates click id.",
        },
        why: {
          ru: "Прямая ссылка оффера ломает атрибуцию и S2S в Facebook/VK невозможен.",
          en: "A direct offer link breaks attribution and S2S to Facebook/VK.",
        },
        where: {
          ru: "tracker-setup.md, скрин URL с макросами.",
          en: "tracker-setup.md, screenshot of URL with macros.",
        },
      },
      {
        id: "trk-flow",
        title: { ru: "Поток и фильтры", en: "Flow and filters" },
        detail: {
          ru: "Фильтр: только RU mobile, остальное white page или другой оффер. Порядок правил сверху вниз: боты, GEO, OS, split.",
          en: "Filter: RU mobile only, rest to white page or another offer. Rule order top to bottom: bots, GEO, OS, split.",
        },
        why: {
          ru: "Неверный порядок режет живой трафик раньше ботов.",
          en: "Wrong order cuts live traffic before bots.",
        },
        where: {
          ru: "tracker-setup.md, список правил в порядке.",
          en: "tracker-setup.md, ordered rule list.",
        },
      },
      {
        id: "trk-offer",
        title: { ru: "Оффер в трекере", en: "Offer in tracker" },
        detail: {
          ru: "Offer URL с макросами трекера {clickid}, {sub1}. Параметры сети и трекера должны совпасть с postback.",
          en: "Offer URL with tracker macros {clickid}, {sub1}. Network and tracker params must match the postback.",
        },
        why: {
          ru: "Разные имена click id в URL и postback = 0 конверсий в отчёте.",
          en: "Different click id names in URL and postback = 0 conversions in the report.",
        },
        where: {
          ru: "tracker-setup.md, строка offer URL.",
          en: "tracker-setup.md, offer URL line.",
        },
      },
      {
        id: "trk-log",
        title: { ru: "Лог клика", en: "Click log" },
        detail: {
          ru: "В логе: время, IP, UA, GEO, sub1-sub5, landing, статус. Тестовый клик с VPN RU и с desktop - два разных поведения потока.",
          en: "Log: time, IP, UA, GEO, sub1-sub5, landing, status. Test click with RU VPN and desktop - two flow behaviors.",
        },
        why: {
          ru: "Не смотрел лог - не знаешь, дошёл ли до ленда.",
          en: "No log review means you do not know if the land was hit.",
        },
        where: {
          ru: "tracker-setup.md, скрин одной строки лога с подписью полей.",
          en: "tracker-setup.md, one log row screenshot with field labels.",
        },
      },
    ],
  },
  {
    id: "postback",
    index: "08",
    title: { ru: "Postback и S2S", en: "Postback and S2S" },
    when: { ru: "Недели 15-16", en: "Weeks 15-16" },
    summary: {
      ru: "S2S (server-to-server) postback: сеть бьёт URL трекера при lead/sale/reject с click id и суммой. Пиксель на ленде проще, но менее надёжен на мобиле СНГ. Двусторонняя связь: трекер шлёт конверсию в источник (Facebook CAPI, Voluum sync, ручной CSV). Статусы: lead, sale, rejected, trash.",
      en: "S2S postback: the network hits the tracker URL on lead/sale/reject with click id and payout. A land pixel is simpler but less reliable on CIS mobile. Two-way: tracker sends conversion to the source (Facebook CAPI, Voluum sync, manual CSV). Statuses: lead, sale, rejected, trash.",
    },
    why: {
      ru: "90% «трекер не считает» - неверный macro в postback URL. Цель: postback.md с тестом.",
      en: "90% of tracker does not count is a wrong macro in the postback URL. The goal: postback.md with a test.",
    },
    source: {
      label: { ru: "Keitaro - Postbacks", en: "Keitaro - Postbacks" },
      href: "https://docs.keitaro.io/en/conversions-and-postback/postback.html",
      note: {
        ru: "Синтаксис postback URL Keitaro. Подставь под свою сеть.",
        en: "Keitaro postback URL syntax. Adapt to your network.",
      },
    },
    practice: {
      label: { ru: "Тест postback", en: "Postback test" },
      href: "https://docs.binom.org/postback-url.php",
      note: {
        ru: "Binom postback пример. Кнопка test в кабинете сети или curl на учебный URL.",
        en: "Binom postback example. Network test button or curl to a practice URL.",
      },
    },
    topics: [
      {
        id: "pb-url",
        title: { ru: "URL postback", en: "Postback URL" },
        detail: {
          ru: "Шаблон: https://tracker/pb?subid={click_id}&status={status}&payout={payout}. Имена параметров сети читаешь в их wiki.",
          en: "Template: https://tracker/pb?subid={click_id}&status={status}&payout={payout}. Read network parameter names in their wiki.",
        },
        why: {
          ru: "Опечатка в subid = конверсии в сети есть, в трекере нет.",
          en: "A typo in subid = conversions in the network, none in the tracker.",
        },
        where: {
          ru: "postback.md, два URL: сеть→трекер и трекер→источник.",
          en: "postback.md, two URLs: network→tracker and tracker→source.",
        },
      },
      {
        id: "pb-status",
        title: { ru: "Статусы", en: "Statuses" },
        detail: {
          ru: "Lead: форма отправлена. Sale: оплачен/депозит. Rejected: фрод или нецелевой. Trash: дубль. Трекер должен мапить статусы сети на свои.",
          en: "Lead: form submitted. Sale: paid/deposit. Rejected: fraud or off-target. Trash: duplicate. Tracker must map network statuses to its own.",
        },
        why: {
          ru: "Считаешь rejected как lead - режешь плюсовой креатив.",
          en: "You count rejected as lead and kill a winning creative.",
        },
        where: {
          ru: "postback.md, таблица статус сети → статус трекера.",
          en: "postback.md, table network status → tracker status.",
        },
      },
      {
        id: "pb-pixel",
        title: { ru: "Пиксель vs S2S", en: "Pixel vs S2S" },
        detail: {
          ru: "Пиксель: JS/img на thank-you page. Ломается при adblock, WebView, редиректах. S2S: надёжнее, нужен click id на ленде.",
          en: "Pixel: JS/img on thank-you page. Breaks on adblock, WebView, redirects. S2S: more reliable, needs click id on the land.",
        },
        why: {
          ru: "На Android WebView пиксель не срабатывает, источник не учится.",
          en: "On Android WebView the pixel does not fire; the source does not learn.",
        },
        where: {
          ru: "postback.md, решение для своего оффера одной строкой.",
          en: "postback.md, one-line decision for your offer.",
        },
      },
      {
        id: "pb-test",
        title: { ru: "Тестовая конверсия", en: "Test conversion" },
        detail: {
          ru: "Сделай тест-лид по инструкции сети. Проверь: лог трекера, отчёт кампании, кабинет источника (если подключен).",
          en: "Send a test lead per network instructions. Check: tracker log, campaign report, source dashboard if connected.",
        },
        why: {
          ru: "Залив до теста = слепой spend.",
          en: "Spend before test is blind spend.",
        },
        where: {
          ru: "postback.md, скрин до/после теста с временем.",
          en: "postback.md, before/after screenshot with timestamp.",
        },
      },
    ],
  },
  {
    id: "subs",
    index: "09",
    title: { ru: "Subid и нейминг", en: "Subid and naming" },
    when: { ru: "Недели 17-18", en: "Weeks 17-18" },
    summary: {
      ru: "sub1-sub20 несут срезы: источник, кампания, ad set, креатив, GEO, плейсмент. Источник отдаёт свои макросы, трекер пробрасывает в оффер и обратно в postback. Единая схема имен в команде важнее, чем «идеальный» трекер. В СНГ часто смешивают латиницу и цифры, без пробелов и кириллицы в URL.",
      en: "sub1-sub20 carry slices: source, campaign, ad set, creative, GEO, placement. The source exposes macros; the tracker passes them to the offer and back in postback. One naming scheme in the team beats a perfect tracker. In the CIS people mix Latin and digits, no spaces or Cyrillic in URLs.",
    },
    why: {
      ru: "sub1=test через месяц не вспомнишь, что резать. Цель: naming.md со схемой и примером строки отчёта.",
      en: "sub1=test is unrememberable in a month when you need cuts. The goal: naming.md with a scheme and a sample report row.",
    },
    source: {
      label: { ru: "Keitaro - параметры", en: "Keitaro - parameters" },
      href: "https://docs.keitaro.io/en/traffic-sources/passing-parameters.html",
      note: {
        ru: "Как sub и макросы едут из источника в оффер. Адаптируй под Binom.",
        en: "How subs and macros flow from source to offer. Adapt for Binom.",
      },
    },
    practice: {
      label: { ru: "Строка отчёта", en: "Report row" },
      href: "https://docs.keitaro.io/en/reports/report-by-custom-columns.html",
      note: {
        ru: "Кастомные колонки отчёта Keitaro. Собери строку, которую понимаешь без легенды.",
        en: "Keitaro custom report columns. Build a row you read without a legend.",
      },
    },
    topics: [
      {
        id: "sub-schema",
        title: { ru: "Схема sub1-sub5", en: "sub1-sub5 scheme" },
        detail: {
          ru: "Пример: sub1 источник, sub2 campaign id, sub3 creative id, sub4 geo, sub5 device. Один документ для всей команды.",
          en: "Example: sub1 source, sub2 campaign id, sub3 creative id, sub4 geo, sub5 device. One doc for the whole team.",
        },
        why: {
          ru: "Каждый баер именует по-своему - сводный отчёт мёртв.",
          en: "Each buyer names differently and the rollup report is dead.",
        },
        where: {
          ru: "naming.md, таблица sub → смысл → пример значения.",
          en: "naming.md, table sub → meaning → example value.",
        },
      },
      {
        id: "sub-macros",
        title: { ru: "Макросы источника", en: "Source macros" },
        detail: {
          ru: "В URL кампании: sub1={campaign_name} или токены push-сети. Сверь доку источника и трекера, символы URL-encode.",
          en: "In campaign URL: sub1={campaign_name} or push network tokens. Match source and tracker docs; URL-encode symbols.",
        },
        why: {
          ru: "Пробел или # в sub ломает цепочку на ленде.",
          en: "A space or # in sub breaks the chain on the land.",
        },
        where: {
          ru: "naming.md, пример полного campaign URL.",
          en: "naming.md, full campaign URL example.",
        },
      },
      {
        id: "sub-pass",
        title: { ru: "Проброс в оффер", en: "Pass-through to offer" },
        detail: {
          ru: "Offer URL: &sub1={sub1}&click={clickid}. Сеть должна вернуть те же sub в postback для среза approve по крео.",
          en: "Offer URL: &sub1={sub1}&click={clickid}. The network must return the same subs in postback for approve slices by creative.",
        },
        why: {
          ru: "Без проброса сеть видит лиды, ты не знаешь какой креатив.",
          en: "Without pass-through the network sees leads; you do not know which creative.",
        },
        where: {
          ru: "naming.md, цепочка sub от источника до postback.",
          en: "naming.md, sub chain from source to postback.",
        },
      },
      {
        id: "sub-read",
        title: { ru: "Читаемый отчёт", en: "Readable report" },
        detail: {
          ru: "Группировка отчёта по sub3 (крео): клики, лиды, approve, cost, profit. Одна строка = один креатив, не мешок id.",
          en: "Report group by sub3 (creative): clicks, leads, approve, cost, profit. One row = one creative, not a bag of ids.",
        },
        why: {
          ru: "ID без легенды заставляет лезть в кабинет источника на каждый срез.",
          en: "IDs without a legend force you into the source dashboard for every slice.",
        },
        where: {
          ru: "naming.md, скрин отчёта с подписью колонок.",
          en: "naming.md, report screenshot with column labels.",
        },
      },
    ],
  },
];