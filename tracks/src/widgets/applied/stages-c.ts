import type { StageDef } from "./types";

export const stagesC: StageDef[] = [
  {
    id: "profile",
    index: "13",
    title: { ru: "Git и LinkedIn", en: "Git and LinkedIn" },
    when: { ru: "Недели 44-45", en: "Weeks 44-45" },
    summary: {
      ru: "Профиль называется профессией. Репозиторий, шапка LinkedIn и профиль Upwork говорят одно и то же: QA Automation, Playwright.",
      en: "The profile names the profession. The repo, the LinkedIn headline, and the Upwork profile say the same thing: QA Automation, Playwright.",
    },
    why: {
      ru: "Поиск Upwork режет по шапке. Закрытый репозиторий клиент не откроет до созвона. Цель этапа: ссылка живая, секрета в истории нет, три шапки совпадают с README, в обзоре две границы: не собираешь платформу и не продаёшь тесты пачкой.",
      en: "Upwork search cuts on the headline. A client will not open a private repo before a call. The goal: the link works, the history has no secret, the three headlines match the README, and the overview has two limits: you do not build a platform and you do not sell tests by the pile.",
    },
    build: {
      ru: "Публичный GitHub: репозиторий с зелёным прогоном и README. LinkedIn и Upwork: шапка «QA Automation, Playwright», пять строк что делаешь и две строки чего не делаешь.",
      en: "A public GitHub: a repo with a green run and a README. LinkedIn and Upwork: the headline QA Automation, Playwright, five lines on what you do and two lines on what you do not.",
    },
    source: {
      label: { ru: "README профиля GitHub", en: "GitHub profile README" },
      href: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme",
      note: {
        ru: "Документация GitHub, profile README. Как завести README на профиле: как запустить тесты и какая поломка ловится. Секретов и слова «соберу платформу» там нет.",
        en: "The GitHub docs, profile README. How to add a profile README: how to run the tests and which break is caught. No secrets, and no line that says you will build a platform.",
      },
    },
    practice: {
      label: { ru: "Профиль Upwork", en: "An Upwork profile" },
      href: "https://support.upwork.com/hc/en-us/articles/360017740733-Create-a-profile",
      note: {
        ru: "Заголовок, обзор, навыки. Те же слова, что в README. Платформу в навыках не пишешь.",
        en: "Title, overview, skills. The same words as the README. You do not list building a platform as a skill.",
      },
    },
    topics: [
      {
        id: "prf-repo",
        title: { ru: "Репозиторий открыт", en: "The repo is public" },
        detail: {
          ru: "Публичный репозиторий значит, ссылку открывает человек без твоего логина. В истории git нет паролей и ключей. Последний коммит на GitHub либо с зелёной галкой Actions, либо красный, и в логе написано почему.",
          en: "A public repo means a person opens the link without your login. The git history has no passwords or keys. The latest commit on GitHub is either a green Actions check, or red with a log that says why.",
        },
        why: {
          ru: "Закрытый репозиторий клиент не откроет до созвона. Созвон до кода тебе не нужен.",
          en: "A client will not open a private repo before a call. You do not want a call before the code.",
        },
        where: {
          ru: "GitHub, страница репозитория, кнопка Code, бейдж workflow сверху. Поиск по коду: password, api_key, secret. Пусто.",
          en: "GitHub, the repo page, the Code button, the workflow badge at the top. Search the code for password, api_key, secret. Empty.",
        },
      },
      {
        id: "prf-head",
        title: { ru: "Одна шапка", en: "One headline" },
        detail: {
          ru: "Шапка это первая строка профиля, её видно в поиске. Она дословно как первая строка README: QA Automation, Playwright. Слов manual tester и full stack developer там нет.",
          en: "The headline is the first line of the profile, and search shows it. It matches the first line of the README, letter for letter: QA Automation, Playwright. The words manual tester and full stack developer are not there.",
        },
        why: {
          ru: "Поиск Upwork режет по заголовку. Размытая шапка кладёт тебя в стопку курсов.",
          en: "Upwork search cuts on the headline. A vague headline puts you in the course pile.",
        },
        where: {
          ru: "LinkedIn: я иконка, View profile, карандаш у шапки. Upwork: Settings, Profile, Title. Рядом открыт README на GitHub.",
          en: "LinkedIn: Me icon, View profile, the pencil on the headline. Upwork: Settings, Profile, Title. The GitHub README is open beside it.",
        },
      },
      {
        id: "prf-about",
        title: { ru: "Пять строк и две границы", en: "Five lines and two limits" },
        detail: {
          ru: "Обзор профиля это несколько строк под шапкой. Пять строк: чинишь мигающий Playwright, ставишь API-проверки, вешаешь GitHub Actions. Две границы: не собираешь платформу и не продаёшь тесты пачкой без каркаса.",
          en: "The profile overview is the lines under the headline. Five lines: you fix flaky Playwright, you add API checks, you hang GitHub Actions. Two limits: you do not build a platform and you do not sell tests by the pile with no frame.",
        },
        why: {
          ru: "Граница отсекает заказы «сделайте сайт». Без неё тебе пишут именно их.",
          en: "The limit filters out \"build the site\" jobs. Without it, those are exactly the messages you get.",
        },
        where: {
          ru: "Upwork, Profile, Overview. LinkedIn, раздел About. Текст один и тот же, не два разных рассказа.",
          en: "Upwork, Profile, Overview. LinkedIn, the About section. The text is the same, not two different stories.",
        },
      },
      {
        id: "prf-person",
        title: { ru: "Это человек", en: "A person" },
        detail: {
          ru: "В профиле имя и фамилия, фото лица, город или часовой пояс. Ник вроде tester_228 и серая иконка выглядят как курс, который зарегистрировался вчера.",
          en: "The profile has a first and last name, a face photo, a city or a timezone. A nick like tester_228 and a grey icon look like a course that signed up yesterday.",
        },
        why: {
          ru: "Мелкий ремонт репозитория отдают человеку, которого можно отличить. Пустому аккаунту не пишут.",
          en: "A small repo repair goes to a person you can tell apart. Nobody writes to an empty account.",
        },
        where: {
          ru: "Upwork и LinkedIn, блок фото и Location. Пояс можно словами: UTC+4, без точного адреса дома.",
          en: "Upwork and LinkedIn, the photo block and Location. The timezone can be words: UTC+4, without a home address.",
        },
      },
    ],
  },
  {
    id: "talk",
    index: "14",
    title: { ru: "Как пишешь", en: "How you write" },
    when: { ru: "Недели 46-47", en: "Weeks 46-47" },
    summary: {
      ru: "Один шаблон отклика и один отказ. Созвон до репозитория не назначаешь. Текст короткий и про их поломку, не про тебя.",
      en: "One proposal template and one refusal. You do not book a call before the repo. The text is short and about their break, not about you.",
    },
    why: {
      ru: "Общий текст «я трудолюбивый» одинаков у выпуска курса. Созвон до кода обещает вслепую. Цель этапа: два текста в заметке, первый на 8-12 строк про их поломку и кусок, второй отказ от «соберите платформу» в четыре строки.",
      en: "A generic text that says you are hardworking is the same for every course graduate. A call before the code promises blind. The goal: two texts in a note, the first 8-12 lines about their break and the slice, the second a four-line no to build the platform.",
    },
    build: {
      ru: "Два текста в заметке. Первый на 8-12 строк: что у них сломано, какой кусок берёшь, чего не берёшь, просьба прислать репозиторий. Второй: короткий отказ от «соберите платформу».",
      en: "Two texts in a note. The first is 8-12 lines: what is broken for them, which slice you take, what you do not take, a request for the repo. The second is a short no to \"build us a platform\".",
    },
    source: {
      label: { ru: "Как устроен отклик", en: "How a proposal is shaped" },
      href: "https://www.upwork.com/resources/how-to-write-a-proposal",
      note: {
        ru: "Единственный текст. Берёшь форму, не чужие обещания.",
        en: "The only text. You take the shape, not other people's promises.",
      },
    },
    practice: {
      label: { ru: "Свои два текста", en: "Your two texts" },
      href: "https://support.upwork.com/hc/en-us/articles/211062988-Proposal-tips",
      note: {
        ru: "Шаблоны лежат рядом с README. Отправлять их ещё не нужно.",
        en: "The templates sit next to the README. You do not have to send them yet.",
      },
    },
    topics: [
      {
        id: "talk-them",
        title: { ru: "Сначала их стек", en: "Their stack first" },
        detail: {
          ru: "Стек это языки и инструменты проекта: Playwright, GitHub Actions, их репозиторий. Первые две строки отклика называют их симптом («три теста красные на логине»), не твою биографию.",
          en: "The stack is the project's languages and tools: Playwright, GitHub Actions, their repo. The first two lines of the proposal name their symptom (\"three tests are red on login\"), not your biography.",
        },
        why: {
          ru: "Клиент читает десять откликов. Тот, где сразу их баг, выглядит как человек, который открыл описание.",
          en: "The client reads ten proposals. The one that names their bug looks like a person who opened the post.",
        },
        where: {
          ru: "Текст объявления Upwork, первое предложение. Черновик в заметке, не в поле отправки, пока не сверил с шаблоном.",
          en: "The Upwork post, the first sentence. The draft stays in a note, not in the send box, until you checked it against the template.",
        },
      },
      {
        id: "talk-slice",
        title: { ru: "Кусок, не продукт", en: "A slice, not a product" },
        detail: {
          ru: "Кусок это один результат с концом: починить 3-5 красных тестов, или покрыть вход, или один файл workflow. Цена фиксированная за этот результат. Ставка «пять долларов в час, сделаю всё» не пишется.",
          en: "A slice is one result with an end: fix 3-5 red tests, or cover login, or one workflow file. The price is fixed for that result. A rate of five dollars an hour to do everything is not written.",
        },
        why: {
          ru: "Час без границы превращает тебя в дешёвую руку. Кусок можно сдать и получить отзыв.",
          en: "An hour with no edge turns you into a cheap pair of hands. A slice can be delivered and can earn a review.",
        },
        where: {
          ru: "В черновике отдельная строка Scope и отдельная строка Price. Шаблон лежит в OFFER.md репозитория.",
          en: "In the draft, a separate line Scope and a separate line Price. The template lives in the repo's OFFER.md.",
        },
      },
      {
        id: "talk-repo",
        title: { ru: "Сначала репозиторий", en: "The repo first" },
        detail: {
          ru: "Просишь ссылку на репозиторий и один пример падения: лог или trace. Созвон предлагаешь после того, как открыл код. До кода созвон на час ничего не оценивает.",
          en: "You ask for the repo link and one sample failure: a log or a trace. You offer a call after you opened the code. An hour-long call before the code estimates nothing.",
        },
        why: {
          ru: "Без кода ты обещаешь вслепую и попадаешь в оценку «всей платформы».",
          en: "Without the code you promise blind and land in an estimate for the whole platform.",
        },
        where: {
          ru: "Последняя строка черновика: «Пришлите репозиторий и один красный прогон». Календарь не прикладываешь.",
          en: "The last line of the draft: \"Send the repo and one red run.\" You do not attach a calendar.",
        },
      },
      {
        id: "talk-no",
        title: { ru: "Отказ короткий", en: "The no is short" },
        detail: {
          ru: "Отказ это четыре строки: ты делаешь автотесты на существующий продукт, сборку платформы и пачку тестов без каркаса не берёшь, желаешь удачи. Абзац извинений не нужен.",
          en: "A no is four lines: you do automated tests on an existing product, you do not take a platform build or a pile of tests with no frame, good luck. A paragraph of apology is not needed.",
        },
        why: {
          ru: "Длинный отказ приглашает торговаться. Короткий оставляет тебя в своей нише.",
          en: "A long no invites bargaining. A short one leaves you in your niche.",
        },
        where: {
          ru: "Второй текст в той же заметке, заголовок No. Не отправляешь его на заказы про Playwright.",
          en: "The second text in the same note, titled No. You do not send it on Playwright jobs.",
        },
      },
    ],
  },
  {
    id: "orders",
    index: "15",
    title: { ru: "Первые заказы", en: "First orders" },
    when: { ru: "Недели 48-49", en: "Weeks 48-49" },
    summary: {
      ru: "Ищешь ремонт набора на чужом продукте. Десять объявлений читаешь, три черновика пишешь, на сборку продукта не откликаешься.",
      en: "You look for a suite repair on someone else's product. You read ten posts, write three drafts, and do not apply to build a product.",
    },
    why: {
      ru: "Слова website и MVP ведут в стопку «соберите платформу». Цель этапа: десять живых заказов по словам Playwright, flaky, GitHub Actions, API test, три черновика с их симптомом и фиксированной ценой за кусок, и одна строка просьбы об отзыве после сдачи.",
      en: "The words website and MVP lead to the build-the-platform pile. The goal: ten live jobs on the words Playwright, flaky, GitHub Actions, API test, three drafts with their symptom and a fixed price for the slice, and one review request after delivery.",
    },
    build: {
      ru: "Список из десяти живых заказов со словами Playwright, flaky, GitHub Actions или API test. На три подходящих черновик по шаблону. Заказы «соберите платформу» в список не входят.",
      en: "A list of ten live jobs with the words Playwright, flaky, GitHub Actions, or API test. A template draft for three that fit. Jobs that say \"build the platform\" stay off the list.",
    },
    source: {
      label: { ru: "Поиск на Upwork", en: "Search on Upwork" },
      href: "https://www.upwork.com/nx/search/jobs/?q=playwright",
      note: {
        ru: "Слова поиска: Playwright, flaky test, GitHub Actions, API test. Не «website» и не «MVP».",
        en: "Search words: Playwright, flaky test, GitHub Actions, API test. Not website and not MVP.",
      },
    },
    practice: {
      label: { ru: "Три черновика", en: "Three drafts" },
      href: "https://www.upwork.com/resources/how-to-write-a-proposal",
      note: {
        ru: "Черновики в заметке. Отправка только тех, где просят починить или добавить проверки, не продукт.",
        en: "Drafts live in a note. Send only the ones that ask to fix or add checks, not a product.",
      },
    },
    topics: [
      {
        id: "ord-words",
        title: { ru: "Слова поиска записаны", en: "The search words are written" },
        detail: {
          ru: "Четыре запроса в поиске заказов: Playwright, flaky test, GitHub Actions, API test. Рядом дата. Через неделю список собираешь заново: старые объявления уже закрыты.",
          en: "Four queries in job search: Playwright, flaky test, GitHub Actions, API test. A date beside them. A week later you collect the list again: the old posts are already closed.",
        },
        why: {
          ru: "Слова website и MVP ведут в стопку «соберите платформу». Эти четыре слова ведут к ремонту набора.",
          en: "The words website and MVP lead to the \"build the platform\" pile. These four words lead to a suite repair.",
        },
        where: {
          ru: "Upwork, Find work, строка поиска. Заметка search.md с четырьмя ссылками и датой.",
          en: "Upwork, Find work, the search box. A note search.md with four links and a date.",
        },
      },
      {
        id: "ord-three",
        title: { ru: "Три черновика", en: "Three drafts" },
        detail: {
          ru: "Три объявления, где просят починить тесты или добавить проверки. В каждом черновике их симптом первой строкой и твой кусок второй. Текст «я трудолюбивый и знаю много технологий» не отправляется.",
          en: "Three posts that ask to fix tests or add checks. In each draft their symptom is the first line and your slice is the second. A text that says you are hardworking and know many technologies is not sent.",
        },
        why: {
          ru: "Общий текст одинаков у выпускников курса. Именной черновик можно отличить.",
          en: "A generic text is the same for every course graduate. A named draft can be told apart.",
        },
        where: {
          ru: "Заметка drafts.md, три заголовка с номером заказа Upwork. Кнопка Submit не нажата, пока симптом не совпал с объявлением.",
          en: "A note drafts.md, three headings with the Upwork job number. Submit stays unpressed until the symptom matches the post.",
        },
      },
      {
        id: "ord-price",
        title: { ru: "Цена за кусок", en: "A price for the slice" },
        detail: {
          ru: "В отклике одна сумма за названный кусок, например починить указанные красные тесты. Нет ставки пять долларов в час и нет оценки «весь продукт под ключ».",
          en: "The proposal has one sum for the named slice, for example fixing the red tests they listed. There is no five-dollar hour and no estimate for the whole product turnkey.",
        },
        why: {
          ru: "Часовая ставка внизу рынка сравнивает тебя с курсом. Фиксированный кусок сравнивают по результату.",
          en: "An hourly rate at the bottom of the market compares you to a course. A fixed slice is compared by the result.",
        },
        where: {
          ru: "Поле бюджета в отклике Upwork, режим Fixed price, не Hourly. Сумма та же, что строка Price в черновике.",
          en: "The budget field on the Upwork proposal, mode Fixed price, not Hourly. The sum matches the Price line in the draft.",
        },
      },
      {
        id: "ord-review",
        title: { ru: "Отзыв одной строкой", en: "A review in one line" },
        detail: {
          ru: "После сдачи куска одно сообщение: работа по описанию закрыта, если всё так, буду благодарен за отзыв. Новых обещаний и скидок в этом письме нет.",
          en: "After the slice is delivered, one message: the work in the description is done, if that is right, a review would help. That note has no new promises and no discount.",
        },
        why: {
          ru: "Первые заказы нужны ради отзыва. Без просьбы его часто не ставят. Просьба с новыми обещаниями выглядит как допродажа.",
          en: "The first jobs exist for the review. Without a request it often never appears. A request with new promises looks like an upsell.",
        },
        where: {
          ru: "Upwork, контракт, Messages, после кнопки Submit work. Текст заранее в заметке review.md.",
          en: "Upwork, the contract, Messages, after the Submit work button. The text is prepared in a note review.md.",
        },
      },
    ],
  },
];
