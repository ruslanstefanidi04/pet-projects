import type { StageDef } from "./types";

export const stagesC: StageDef[] = [
  {
    id: "profile",
    index: "13",
    title: { ru: "Git и LinkedIn", en: "Git and LinkedIn" },
    when: { ru: "Недели 38-39", en: "Weeks 38-39" },
    summary: {
      ru: "Профиль это то, что человек видит до созвона: публичный репозиторий, шапка LinkedIn и шапка Upwork. Шапка это первая строка, её режет поиск. Профессия пишется одинаково: Cybersecurity, defensive. Обзор это пять строк, что закрываешь, и две границы: пентест и сборка платформы не берутся.",
      en: "The profile is what a person sees before a call: the public repo, the LinkedIn headline, and the Upwork headline. The headline is the first line, and search cuts on it. The profession is written the same way: Cybersecurity, defensive. The overview is five lines on what you close, and two limits: a pentest and a platform build are not taken.",
    },
    why: {
      ru: "Слово pentest приносит заказы, которые ты не берёшь. Пустой аккаунт без имени доступ не получает. Цель этапа: репозиторий открывается без логина, секрета в истории нет, три шапки совпадают, на фото лицо и пояс.",
      en: "The word pentest brings jobs you do not take. An empty account with no name is not given access. The goal: the repo opens without a login, the history has no secret, the three headlines match, and the photo is a face plus a timezone.",
    },
    build: {
      ru: "Публичный репозиторий без секретов: страница из пяти строк и текст отказа. LinkedIn и Upwork: шапка «Cybersecurity, defensive», пять строк что закрываешь и две строки чего не делаешь.",
      en: "A public repo with no secrets: the five-line page and the denial text. LinkedIn and Upwork: the headline Cybersecurity, defensive, five lines on what you close and two lines on what you do not do.",
    },
    source: {
      label: { ru: "README профиля GitHub", en: "GitHub profile README" },
      href: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme",
      note: {
        ru: "Документация GitHub, profile README. Как завести README на профиле. В тексте нет значений секретов и нет описания взлома.",
        en: "The GitHub docs, profile README. How to add a README on the profile. The text has no secret values and no break-in write-up.",
      },
    },
    practice: {
      label: { ru: "Профиль Upwork", en: "An Upwork profile" },
      href: "https://support.upwork.com/hc/en-us/articles/360017740733-Create-a-profile",
      note: {
        ru: "Справка Upwork, Create a profile. Поля Title и Overview. В навыках нет pentest и нет поиска дыр. Текст тот же, что блок «как называюсь» в offer.md.",
        en: "The Upwork help, Create a profile. The Title and Overview fields. Skills have no pentest and no hole-hunting. The text matches the how I name myself block in offer.md.",
      },
    },
    topics: [
      {
        id: "sec-repo",
        title: { ru: "В гите нет секрета", en: "Git has no secret" },
        detail: {
          ru: "Публичный репозиторий открывается без твоего логина. В нём offer.md (пять строк) и denial-role.txt (текст AccessDenied). Значений ключей и паролей нет ни в файлах, ни в истории коммитов.",
          en: "The public repo opens without your login. It has offer.md (five lines) and denial-role.txt (the AccessDenied text). Key and password values are neither in the files nor in the commit history.",
        },
        why: {
          ru: "Клиент смотрит гит до созвона. Секрет в истории закрывает профиль, даже если файл уже удалён.",
          en: "The client looks at git before a call. A secret in the history closes the profile, even if the file is already deleted.",
        },
        where: {
          ru: "GitHub, репозиторий, Code. Поиск по коду: AKIA, password, BEGIN PRIVATE. Пусто. git log -S по значению ничего не печатает.",
          en: "GitHub, the repo, Code. Code search: AKIA, password, BEGIN PRIVATE. Empty. git log -S on the value prints nothing.",
        },
      },
      {
        id: "sec-head",
        title: { ru: "Одна шапка", en: "One headline" },
        detail: {
          ru: "Шапка это первая строка, её видно в поиске. На LinkedIn и Upwork она одна: Cybersecurity, defensive. Слов pentester, ethical hacker и «найду дыру» там нет.",
          en: "The headline is the first line, and search shows it. On LinkedIn and Upwork it is the same: Cybersecurity, defensive. The words pentester, ethical hacker, and I will find a hole are not there.",
        },
        why: {
          ru: "Поиск режет по шапке. Слово pentest кладёт тебя в заказы, которые ты не берёшь.",
          en: "Search cuts on the headline. The word pentest puts you in jobs you do not take.",
        },
        where: {
          ru: "LinkedIn: я, View profile, карандаш у шапки. Upwork: Settings, Profile, Title. Рядом первая строка README.",
          en: "LinkedIn: Me, View profile, the pencil on the headline. Upwork: Settings, Profile, Title. The first line of the README is open beside it.",
        },
      },
      {
        id: "sec-about",
        title: { ru: "Пять строк и две границы", en: "Five lines and two limits" },
        detail: {
          ru: "Обзор под шапкой, пять строк: роли IAM, имена секретов, журнал на аккаунте, который вам принадлежит и который вы выдали. Две границы: пентест и сборка платформы не берутся.",
          en: "The overview under the headline, five lines: IAM roles, secret names, the log on an account that belongs to them and that they gave you. Two limits: a pentest and a platform build are not taken.",
        },
        why: {
          ru: "Без границы пишут «просканируйте конкурента» и «соберите нам панель». Граница отсекает это до переписки.",
          en: "Without the limit the messages say scan a competitor and build us a panel. The limit filters that out before the thread starts.",
        },
        where: {
          ru: "Upwork, Profile, Overview. LinkedIn, About. Текст тот же, что блок «как называюсь» в offer.md.",
          en: "Upwork, Profile, Overview. LinkedIn, About. The text matches the how I name myself block in offer.md.",
        },
      },
      {
        id: "sec-person",
        title: { ru: "Это человек", en: "A person" },
        detail: {
          ru: "Имя и фамилия, фото лица, город или пояс словами (UTC+4). Серая иконка и ник без имени в отклике не используются. Домашний адрес не пишешь.",
          en: "A first and last name, a face photo, a city or a timezone in words (UTC+4). A grey icon and a nick with no name are not used on a proposal. You do not write a home address.",
        },
        why: {
          ru: "Страницу по аккаунту отдают человеку, которого можно отличить. Пустому аккаунту доступ не выдают.",
          en: "A page on an account goes to a person you can tell apart. An empty account is not given access.",
        },
        where: {
          ru: "Upwork и LinkedIn, блок фото и Location.",
          en: "Upwork and LinkedIn, the photo block and Location.",
        },
      },
    ],
  },
  {
    id: "sec-talk",
    index: "14",
    title: { ru: "Как пишешь", en: "How you write" },
    when: { ru: "Недели 40-41", en: "Weeks 40-41" },
    summary: {
      ru: "Отклик это письмо на заказ. Первый текст предлагает страницу по аккаунту, который их и который они выдали ролью, не паролем корня. Второй текст это отказ в четыре строки, если просят пробить, просканировать чужое или повторить дыру. Созвон не заменяет доступ.",
      en: "A proposal is the letter on a job. The first text offers a page on an account that is theirs and that they gave you as a role, not as the root password. The second text is a four-line no if they ask you to break in, scan someone else, or repeat a flaw. A call does not replace access.",
    },
    why: {
      ru: "Вежливый разбор дыры это всё равно инструкция. Час разговора без роли ничего не сверяет с консолью. Цель этапа: два текста в заметке, в первом есть объём страницы и цена, во втором нет фразы «ну если только посмотреть».",
      en: "A polite write-up of a hole is still instructions. An hour of talk with no role checks nothing against the console. The goal: two texts in a note, the first has the page size and a price, the second has no line that says you could just take a look.",
    },
    build: {
      ru: "Два текста. Первый: страница по аккаунту, который вам принадлежит, что в ней будет, чего не будет. Второй: отказ, если просят взломать, просканировать чужое или найти дыру.",
      en: "Two texts. The first: a page on an account that belongs to them, what will be on it, what will not. The second: a no if they ask you to break in, scan someone else, or find a hole.",
    },
    source: {
      label: { ru: "Как устроен отклик", en: "How a proposal is shaped" },
      href: "https://www.upwork.com/resources/how-to-write-a-proposal",
      note: {
        ru: "Статья Upwork, how to write a proposal. Берёшь порядок абзацев: их симптом, твой объём, цена. Приёмы давления не копируешь.",
        en: "The Upwork article, how to write a proposal. You take the order of the paragraphs: their symptom, your size, the price. You do not copy pressure tricks.",
      },
    },
    practice: {
      label: { ru: "Свои два текста", en: "Your two texts" },
      href: "https://support.upwork.com/hc/en-us/articles/211062988-Proposal-tips",
      note: {
        ru: "Два текста рядом с offer.md. В черновике нет чужого адреса и нет просьбы открыть прод без роли. Кнопка Submit пока не нажата.",
        en: "Two texts next to offer.md. The draft has no one else's address and no request to open production with no role. Submit stays unpressed.",
      },
    },
    topics: [
      {
        id: "sec-talk-own",
        title: { ru: "Только их аккаунт", en: "Only their account" },
        detail: {
          ru: "В письме прямо: работа начинается, когда аккаунт ваш и доступ выдан письмом (роль, не пароль корня). До этого письма консоль, бакеты и журналы клиента не открываешь.",
          en: "The letter says it: work starts when the account is theirs and access was granted in writing (a role, not the root password). Before that letter you do not open the client's console, buckets, or logs.",
        },
        why: {
          ru: "«Посмотрите пока наш прод» без роли это чужой аккаунт. Его не открывают.",
          en: "Take a look at our production for now, with no role, is someone else's account. It stays unopened.",
        },
        where: {
          ru: "Черновик в заметке, первая строка. Кнопка Submit не нажата, пока фраза про выданный доступ на месте.",
          en: "The draft in a note, the first line. Submit stays unpressed until the line about granted access is there.",
        },
      },
      {
        id: "sec-talk-page",
        title: { ru: "Объём это страница", en: "The size is the page" },
        detail: {
          ru: "Объём первого куска назван: пять строк (админ, чего не может роль, имя секрета, тихий порт, где журнал) и текст отказа узкой роли. Обзор всей компании, все сервисы и все люди в этот кусок не входят.",
          en: "The size of the first slice is named: five lines (admin, what the role cannot do, the secret's name, the quiet port, where the log is) and the narrow role's denial text. A review of the whole company, every service, and every person is not in this slice.",
        },
        why: {
          ru: "Обзор компании нечем сдать за один заказ. Страницу можно сверить с консолью и закрыть.",
          en: "A company-wide review cannot be delivered in one job. The page can be checked against the console and closed.",
        },
        where: {
          ru: "Черновик, строки Scope и Price. Scope совпадает с offer.md. Цена за страницу, не за час поиска.",
          en: "The draft, the lines Scope and Price. Scope matches offer.md. The price is for the page, not for an hour of searching.",
        },
      },
      {
        id: "sec-talk-no",
        title: { ru: "Отказ на дыру", en: "A no to a hole" },
        detail: {
          ru: "Если просят пробить, просканировать чужое, найти дыру или повторить её, ответ четыре строки: ты закрываешь роли и журнал на аккаунте заказчика, это не делаешь, удачи. Абзац извинений и «ну если только посмотреть» не пишешь.",
          en: "If they ask you to break in, scan someone else, find a hole, or repeat it, the answer is four lines: you close roles and the log on the client's own account, you do not do that, good luck. A paragraph of apology and a line that says you could just take a look are not written.",
        },
        why: {
          ru: "Вежливый разбор дыры это всё равно инструкция. Короткий отказ её не содержит.",
          en: "A polite write-up of a hole is still instructions. A short no does not contain them.",
        },
        where: {
          ru: "Вторая заметка, заголовок No. Её не отправляешь на заказы про IAM и hardening.",
          en: "A second note, titled No. You do not send it on IAM and hardening jobs.",
        },
      },
      {
        id: "sec-talk-call",
        title: { ru: "Созвон после доступа", en: "A call after access" },
        detail: {
          ru: "Созвон не заменяет доступ. До календаря в письме два факта: кто владелец аккаунта и какая роль тебе выдана, что ей можно смотреть. Час разговора без роли ничего не сверяет с консолью.",
          en: "A call does not replace access. Before a calendar link, the letter has two facts: who owns the account, and which role you were given, what it is allowed to see. An hour of talk with no role checks nothing against the console.",
        },
        why: {
          ru: "Созвон «расскажите как у вас устроено» без роли превращается в советы вслепую.",
          en: "A call that says tell us how you are set up, with no role, turns into advice given blind.",
        },
        where: {
          ru: "Последние строки черновика: владелец и имя роли. Ссылка на календарь не стоит выше них.",
          en: "The last lines of the draft: the owner and the role name. A calendar link does not sit above them.",
        },
      },
    ],
  },
  {
    id: "sec-orders",
    index: "15",
    title: { ru: "Первые заказы", en: "First orders" },
    when: { ru: "Недели 42-43", en: "Weeks 42-43" },
    summary: {
      ru: "Поиск заказов идёт по четырём словам: cloud security, IAM, hardening, AWS security. Подходящий заказ просит навести порядок в своём облаке. Цена фиксированная за страницу, не час поиска дыр. Если в переписке просят систему, которой они не владеют, заказ останавливаешь.",
      en: "Job search uses four words: cloud security, IAM, hardening, AWS security. A job that fits asks to put their own cloud in order. The price is fixed for the page, not an hour of hole-hunting. If the thread asks for a system they do not own, you stop the job.",
    },
    why: {
      ru: "Слово pentest ведёт в работу, от которой ты отказываешься. Цель этапа: search.md с четырьмя ссылками и датой, три черновика с их симптомом и границей «только выданный аккаунт», в бюджете Fixed price, и заранее написан stop.md.",
      en: "The word pentest leads to work you refuse. The goal: search.md with four links and a date, three drafts with their symptom and the limit only an account you were given, Fixed price in the budget, and stop.md written in advance.",
    },
    build: {
      ru: "Десять объявлений со словами cloud security, IAM, hardening или AWS security. Три черновика только туда, где просят навести порядок в своём аккаунте. Пентест в список не входит и не отправляется.",
      en: "Ten posts with the words cloud security, IAM, hardening, or AWS security. Three drafts only where they ask to put their own account in order. A pentest stays off the list and is not sent.",
    },
    source: {
      label: { ru: "Поиск на Upwork", en: "Search on Upwork" },
      href: "https://www.upwork.com/nx/search/jobs/?q=aws%20iam",
      note: {
        ru: "Upwork, Find work. Четыре запроса: cloud security, IAM, hardening, AWS security. Сохранённых запросов pentest, exploit и scan нет.",
        en: "Upwork, Find work. Four queries: cloud security, IAM, hardening, AWS security. Saved queries have no pentest, exploit, or scan.",
      },
    },
    practice: {
      label: { ru: "Три черновика", en: "Three drafts" },
      href: "https://www.upwork.com/resources/how-to-write-a-proposal",
      note: {
        ru: "Три черновика в drafts.md. В каждом первая строка их симптом, вторая страница из пяти строк, и фраза «только аккаунт, который вы выдали». Текст «взломаю для отчёта» не пишется.",
        en: "Three drafts in drafts.md. In each, the first line is their symptom, the second is the five-line page, and the phrase only the account you gave me. A text that says you will break in for a report is not written.",
      },
    },
    topics: [
      {
        id: "sec-ord-words",
        title: { ru: "Слова поиска записаны", en: "The search words are written" },
        detail: {
          ru: "Четыре запроса: cloud security, IAM, hardening, AWS security. Рядом дата. Через неделю список собираешь заново. Слов pentest, exploit, scan в сохранённых запросах нет.",
          en: "Four queries: cloud security, IAM, hardening, AWS security. A date beside them. A week later you collect the list again. The words pentest, exploit, and scan are not in the saved queries.",
        },
        why: {
          ru: "Эти четыре слова ведут к наведению порядка в своём аккаунте. Pentest ведёт к заказам, от которых ты отказываешься.",
          en: "These four words lead to putting their own account in order. Pentest leads to jobs you refuse.",
        },
        where: {
          ru: "Upwork, Find work, строка поиска. Заметка search.md: четыре ссылки и дата.",
          en: "Upwork, Find work, the search box. A note search.md: four links and a date.",
        },
      },
      {
        id: "sec-ord-three",
        title: { ru: "Три своих черновика", en: "Three drafts of your own" },
        detail: {
          ru: "Три объявления, где просят навести порядок в своём облаке. В каждом черновике их симптом первой строкой и страница из пяти строк второй. Фразы «взломаю для отчёта» и «найду дыры» не пишутся.",
          en: "Three posts that ask to put their own cloud in order. In each draft their symptom is the first line and the five-line page is the second. The lines I will break in for a report and I will find holes are not written.",
        },
        why: {
          ru: "Общий текст про страсть к безопасности одинаков у всех. Черновик с их симптомом можно отличить.",
          en: "A generic text about a passion for security is the same for everyone. A draft with their symptom can be told apart.",
        },
        where: {
          ru: "Заметка drafts.md, три заголовка с номером заказа. Submit не нажат, пока в тексте нет границы «только выданный аккаунт».",
          en: "A note drafts.md, three headings with the job number. Submit stays unpressed until the text has the limit only an account you were given.",
        },
      },
      {
        id: "sec-ord-price",
        title: { ru: "Цена за страницу", en: "A price for the page" },
        detail: {
          ru: "В отклике одна сумма за страницу из пяти строк и сохранённый отказ. Режим Fixed price. Ставки за час «поиска уязвимостей» нет.",
          en: "The proposal has one sum for the five-line page and the saved denial. The mode is Fixed price. There is no hourly rate for hunting vulnerabilities.",
        },
        why: {
          ru: "Час поиска дыр это другая работа и другое слово в шапке. Страница сдаётся как кусок с концом.",
          en: "An hour of hole-hunting is a different job and a different word in the headline. The page is delivered as a slice with an end.",
        },
        where: {
          ru: "Поле бюджета Upwork, Fixed price. Сумма совпадает со строкой Price в черновике.",
          en: "The Upwork budget field, Fixed price. The sum matches the Price line in the draft.",
        },
      },
      {
        id: "sec-ord-stop",
        title: { ru: "Чужое не открываешь", en: "You do not open what is not theirs" },
        detail: {
          ru: "Если в переписке просят систему, которой они не владеют, чужой адрес, или «просто посмотреть прод без роли», заказ останавливаешь. Короткое сообщение: это не их аккаунт, продолжить нельзя. Доступ туда не запрашиваешь и не открываешь.",
          en: "If the thread asks for a system they do not own, someone else's address, or a look at production with no role, you stop the job. A short message: this is not their account, it cannot continue. You do not ask for access there and you do not open it.",
        },
        why: {
          ru: "Продолжение такого заказа это уже работа по чужой системе, даже если тон вежливый.",
          en: "Continuing that job is already work on someone else's system, even if the tone is polite.",
        },
        where: {
          ru: "Upwork, контракт, Messages. Текст заранее в заметке stop.md. Консоль после этого сообщения не открыта.",
          en: "Upwork, the contract, Messages. The text is prepared in a note stop.md. The console stays unopened after that message.",
        },
      },
    ],
  },
];
