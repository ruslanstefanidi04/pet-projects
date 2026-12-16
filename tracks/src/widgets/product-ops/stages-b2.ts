import type { StageDef } from "./types";

export const stagesB2: StageDef[] = [
  {
    id: "status",
    index: "10",
    title: { ru: "Статус", en: "Status" },
    when: { ru: "Недели 19-20", en: "Weeks 19-20" },
    summary: {
      ru: "Статус для стейкхолдера это одна страница: цель, прогресс, риск, просьба. Прогресс ссылается на shipped и на число из разбора, не на процент воображаемого роадмапа. Риск назван, даже если просят «без негатива». Просьба конкретная: решение, доступ, человек. Роадмап как обои из квартальных тем не заменяет эту страницу. Если риска в тексте нет, фраза «идём по плану» запрещена.",
      en: "A stakeholder status is one page: goal, progress, risk, ask. Progress points at shipped work and at a number from the review, not at a percent of an imaginary roadmap. The risk is named, even if someone asks for no negativity. The ask is concrete: a decision, access, a person. A roadmap wallpaper of quarterly themes does not replace this page. If the text has no risk, the sentence we are on track is not allowed.",
    },
    why: {
      ru: "Стейкхолдер читает слайд из двенадцати стрелок и не знает, чего от него ждут. Цель: status.md.",
      en: "The stakeholder reads a slide of twelve arrows and does not know what is asked of them. The goal: status.md.",
    },
    source: {
      label: { ru: "ProductPlan - Roadmap", en: "ProductPlan - Roadmap" },
      href: "https://www.productplan.com/learn/product-roadmap/",
      note: {
        ru: "Чем роадмап отличается от списка задач. В status.md оставь одну цель, не карту на год.",
        en: "How a roadmap differs from a task list. In status.md keep one goal, not a year map.",
      },
    },
    practice: {
      label: { ru: "Linear - Introduction", en: "Linear - Introduction" },
      href: "https://linear.app/method/introduction",
      note: {
        ru: "Прогресс в записке совпадает с тем, что видно на доске. Не рисуй отдельный процент.",
        en: "Progress in the note matches what is visible on the board. Do not draw a separate percent.",
      },
    },
    topics: [
      {
        id: "status-goal",
        title: { ru: "Одна цель", en: "One goal" },
        detail: {
          ru: "Цель на этот отрезок в одном предложении, та же, что в спеке или в цикле. Не список из пяти тем квартала. Если целей две, это две записки или честное «вторую не берём».",
          en: "The goal for this stretch is one sentence, the same one as in the spec or the cycle. Not a list of five quarterly themes. If there are two goals, that is two notes, or an honest we are not taking the second.",
        },
        why: {
          ru: "Каждый читатель выбирает свою цель и спорит с разным текстом.",
          en: "Each reader picks their own goal and argues with a different text.",
        },
        where: {
          ru: "status.md, первая строка Goal.",
          en: "status.md, the first line, Goal.",
        },
      },
      {
        id: "status-progress",
        title: { ru: "Прогресс без процента", en: "Progress without a percent" },
        detail: {
          ru: "Что уже в проде, какое число из review.md, что в building. Процент «готово на 70» не пишут, если знаменатель не определён. Ссылка на карточки shipped.",
          en: "What is already in production, which number from review.md, what is in building. Do not write 70 percent done if the denominator is not defined. A link to the shipped cards.",
        },
        why: {
          ru: "Процент живёт в слайде, доска живёт отдельно, и оба врут по-своему.",
          en: "The percent lives on a slide, the board lives apart, and both lie in their own way.",
        },
        where: {
          ru: "status.md, блок Progress. Три факта, ноль процентов.",
          en: "status.md, Progress block. Three facts, zero percents.",
        },
      },
      {
        id: "status-risk",
        title: { ru: "Риск вслух", en: "The risk out loud" },
        detail: {
          ru: "Один риск: данные не сходятся, запуск без флага, очередь фидбека старше срока, зависимость от другого человека. Что будет, если его не трогать. Не «рисков нет».",
          en: "One risk: the data does not match, a launch with no flag, a feedback queue older than the SLA, a dependency on another person. What happens if nobody touches it. Not there are no risks.",
        },
        why: {
          ru: "Плохая новость приходит в день срыва, хотя была видна две недели.",
          en: "The bad news arrives on the day it breaks, though it was visible for two weeks.",
        },
        where: {
          ru: "status.md, блок Risk. Одно предложение и последствие.",
          en: "status.md, Risk block. One sentence and the consequence.",
        },
      },
      {
        id: "status-ask",
        title: { ru: "Просьба", en: "The ask" },
        detail: {
          ru: "Одна просьба: решить, дать доступ, снять ставку, ничего не делать до даты. Если просьбы нет, так и написано. Просьба не прячется в конце абзаца про «синергию».",
          en: "One ask: decide, grant access, drop the bet, do nothing until a date. If there is no ask, that is written too. The ask is not hidden at the end of a paragraph about synergy.",
        },
        why: {
          ru: "Стейкхолдер кивает и уходит, потому что от него ничего не просили.",
          en: "The stakeholder nods and leaves, because nothing was asked of them.",
        },
        where: {
          ru: "status.md, последняя строка Ask.",
          en: "status.md, the last line, Ask.",
        },
      },
    ],
  },
  {
    id: "truth",
    index: "11",
    title: { ru: "Источник правды", en: "Source of truth" },
    when: { ru: "Недели 21-22", en: "Weeks 21-22" },
    summary: {
      ru: "Источник правды один на каждый тип факта. Доска отвечает, что в работе. Спека отвечает, что собираем. План событий отвечает, как считаем. Очередь фидбека отвечает, что пришло снаружи. Копия в чате, в личной таблице и в слайде это баг, даже если её удобно листать. У каждого источника один владелец, который имеет право сказать «это устарело». Новый инструмент не заводят, пока старый не назван копией и не закрыт.",
      en: "There is one source of truth for each kind of fact. The board answers what is in progress. The spec answers what we are building. The tracking plan answers how we count. The feedback queue answers what came from outside. A copy in chat, in a private spreadsheet, and on a slide is a bug, even if it is easy to scroll. Each source has one owner who is allowed to say this is stale. A new tool is not opened until the old one is named as a copy and closed.",
    },
    why: {
      ru: "Три таблицы, и недельный разбор спорит, какая цифра настоящая. Цель: sources.md.",
      en: "Three spreadsheets, and the weekly review argues which number is real. The goal: sources.md.",
    },
    source: {
      label: { ru: "Linear - Conceptual model", en: "Linear - Conceptual model" },
      href: "https://linear.app/docs/conceptual-model",
      note: {
        ru: "Какой объект для какого факта. В sources.md не заводи второй трекер «для руководства».",
        en: "Which object holds which fact. In sources.md do not open a second tracker for leadership.",
      },
    },
    practice: {
      label: { ru: "Productboard - Product operations", en: "Productboard - Product operations" },
      href: "https://www.productboard.com/glossary/product-operations/",
      note: {
        ru: "Сверь, что ops держит систему, а не ещё одну презентацию. Лишние копии выпиши в запрет.",
        en: "Check that ops holds the system, not one more presentation. Write the extra copies into the ban list.",
      },
    },
    topics: [
      {
        id: "truth-map",
        title: { ru: "Карта фактов", en: "A map of facts" },
        detail: {
          ru: "Четыре строки: работа, спека, метрика, фидбек. У каждой URL или путь к файлу и одно имя владельца. Если факта два URL, один помечают копией.",
          en: "Four rows: work, spec, metric, feedback. Each has a URL or a file path and one owner name. If a fact has two URLs, one is marked as a copy.",
        },
        why: {
          ru: "Новый человек спрашивает «где правда» и получает четыре ссылки.",
          en: "A new person asks where the truth is and gets four links.",
        },
        where: {
          ru: "sources.md, таблица Fact / Where / Owner.",
          en: "sources.md, a Fact / Where / Owner table.",
        },
      },
      {
        id: "truth-copy",
        title: { ru: "Копия это баг", en: "A copy is a bug" },
        detail: {
          ru: "Выгрузка в слайд на одну встречу допустима, если на слайде дата и ссылка на источник. Таблица, которую правят руками каждую неделю, уже второй источник. Её либо удаляют, либо она становится правдой, а старая закрывается.",
          en: "An export onto a slide for one meeting is allowed if the slide has a date and a link to the source. A spreadsheet edited by hand every week is already a second source. Either delete it, or it becomes the truth and the old one closes.",
        },
        why: {
          ru: "Руководство читает слайд, команда читает доску, решения расходятся.",
          en: "Leadership reads the slide, the team reads the board, and the decisions diverge.",
        },
        where: {
          ru: "sources.md, блок Copies. Что удалить или перестать править.",
          en: "sources.md, Copies block. What to delete or stop editing.",
        },
      },
      {
        id: "truth-ban",
        title: { ru: "Пять запретов", en: "Five bans" },
        detail: {
          ru: "Например: не вести приоритеты в личке, не считать метрику успеха в заметке, не держать второй backlog «для сейлзов», не обещать дату в чате мимо доски, не хранить спеку только в голове. Запрет короткий и проверяемый.",
          en: "For example: do not keep priorities in direct messages, do not count the success metric in a note, do not keep a second backlog for sales, do not promise a date in chat past the board, do not keep the spec only in someone's head. A ban is short and checkable.",
        },
        why: {
          ru: "Правило «давайте в одном месте» никто не может поймать за руку.",
          en: "The rule let's keep it in one place cannot be caught in the act.",
        },
        where: {
          ru: "sources.md, список Ban из пяти строк.",
          en: "sources.md, a Ban list of five lines.",
        },
      },
      {
        id: "truth-new",
        title: { ru: "Новый инструмент", en: "A new tool" },
        detail: {
          ru: "Новый трекер или вики заводят только вместе со строкой, какой старый источник закрывают и в какой день. Без даты закрытия инструмент не подключают. Ops не коллекционирует системы.",
          en: "A new tracker or wiki is opened only together with a line about which old source closes and on which day. Without a close date, the tool is not connected. Ops does not collect systems.",
        },
        why: {
          ru: "Каждый квартал появляется «ещё одна доска», и правда размазана.",
          en: "Every quarter there is one more board, and the truth is smeared.",
        },
        where: {
          ru: "sources.md, блок New tool. Пусто, если ничего не внедряешь, так и напиши.",
          en: "sources.md, New tool block. Empty if you are not adopting anything, and write that.",
        },
      },
    ],
  },
  {
    id: "case",
    index: "12",
    title: { ru: "Кейс квартала", en: "A quarter case" },
    when: { ru: "Недели 23-24", en: "Weeks 23-24" },
    summary: {
      ru: "Кейс собирает систему, а не пересказывает этапы. За квартал на одном продукте, рабочем или учебном, видны каденс, план событий и один запуск по чеклисту. Две страницы: что поставил, что сломалось, что оставил. Ссылки на файлы, не скрины ради скринов. Это и есть доказательство Product Operations: петля крутится без тебя на одном разборе. Shape Up здесь только как форма цикла, не как бренд на обложке.",
      en: "The case assembles the system, it does not retell the stages. Over a quarter, on one product, work or practice, you can see the cadence, the tracking plan, and one launch that followed the checklist. Two pages: what you installed, what broke, what you kept. Links to the files, not screenshots for their own sake. That is the proof of Product Operations: the loop turns without you on one review. Shape Up here is only the shape of a cycle, not a brand on the cover.",
    },
    why: {
      ru: "В профиле список инструментов, а показать нечего. Цель: case.md на две страницы со ссылками.",
      en: "The profile is a tool list, and there is nothing to show. The goal: case.md, two pages, with links.",
    },
    source: {
      label: { ru: "Shape Up", en: "Shape Up" },
      href: "https://basecamp.com/shapeup",
      note: {
        ru: "Возьми длину цикла как рамку кейса. Не пересказывай книгу.",
        en: "Take the cycle length as the frame of the case. Do not retell the book.",
      },
    },
    practice: {
      label: { ru: "Productboard - Product operations", en: "Productboard - Product operations" },
      href: "https://www.productboard.com/glossary/product-operations/",
      note: {
        ru: "Сверь кейс с определением роли. Если в тексте ты выбираешь ставки, перепиши границу.",
        en: "Check the case against the role definition. If the text has you picking bets, rewrite the boundary.",
      },
    },
    topics: [
      {
        id: "case-product",
        title: { ru: "Один продукт", en: "One product" },
        detail: {
          ru: "Рабочий кусок, пет-проект или учебный стенд. Один, не портфолио из трёх идей. Написано, кто PM, если это не ты, и что тебе было можно менять: доска, события, чеклист, не сам продукт.",
          en: "A work slice, a pet project, or a practice stand. One, not a portfolio of three ideas. It says who the PM is, if that is not you, and what you were allowed to change: the board, the events, the checklist, not the product itself.",
        },
        why: {
          ru: "Кейс расползается на «я помогал всему», и границы роли не видно.",
          en: "The case spreads into I helped with everything, and the role boundary disappears.",
        },
        where: {
          ru: "case.md, первый абзац. Продукт, твоя граница, срок.",
          en: "case.md, the first paragraph. Product, your boundary, the time span.",
        },
      },
      {
        id: "case-loop",
        title: { ru: "Петля", en: "The loop" },
        detail: {
          ru: "Три следа: cadence.md реально использовали, tracking-plan.md покрывает метрику из спеки, launch.md кто-то открыл в день включения. Ссылки на файлы. Если следа нет, пишут «не ставил», не выдумывают.",
          en: "Three traces: cadence.md was actually used, tracking-plan.md covers the metric from the spec, someone opened launch.md on the day the flag went on. Links to the files. If a trace is missing, write did not install, do not invent it.",
        },
        why: {
          ru: "Кейс описывает намерения, а система так и осталась в черновике.",
          en: "The case describes intentions, and the system stayed a draft.",
        },
        where: {
          ru: "case.md, блок Loop. Три ссылки или честное «нет».",
          en: "case.md, Loop block. Three links or an honest no.",
        },
      },
      {
        id: "case-break",
        title: { ru: "Что сломалось", en: "What broke" },
        detail: {
          ru: "Одна поломка: доска соврала, событие не доехало, запуск включили на всех, очередь фидбека протухла. Что ты изменил в правиле после этого. Без поломки кейс неверный: квартал без сбоя бывает только на слайде.",
          en: "One break: the board lied, an event did not arrive, the launch was turned on for everyone, the feedback queue went stale. What you changed in the rule after that. A case with no break is wrong: a quarter with no failure exists only on a slide.",
        },
        why: {
          ru: "Ровный рассказ не отличает ops от человека, который вёл протокол.",
          en: "A smooth story does not separate ops from a person who took minutes.",
        },
        where: {
          ru: "case.md, блок Break. Поломка и новое правило.",
          en: "case.md, Break block. The break and the new rule.",
        },
      },
      {
        id: "case-left",
        title: { ru: "Что оставил", en: "What you kept" },
        detail: {
          ru: "Что из системы живёт без тебя на одном цикле: ритуал, лимит WIP, чеклист запуска. Что выкинул как лишнее. Последняя строка: какую работу ты больше не делаешь руками, потому что она в правиле.",
          en: "What in the system lives without you for one cycle: the ritual, the WIP limit, the launch checklist. What you threw out as extra. The last line: which work you no longer do by hand, because it is in a rule.",
        },
        why: {
          ru: "Опс незаменим только пока всё в его голове, и это провал роли.",
          en: "Ops is irreplaceable only while everything is in their head, and that is the role failing.",
        },
        where: {
          ru: "case.md, блок Kept. Три строки и одна, которую перестал делать руками.",
          en: "case.md, Kept block. Three lines and one you stopped doing by hand.",
        },
      },
    ],
  },
];
