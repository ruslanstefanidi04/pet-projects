import type { StageDef } from "./types";

export const stagesB1: StageDef[] = [
  {
    id: "trail",
    index: "07",
    title: { ru: "Сеть и журнал", en: "Network and the log" },
    when: { ru: "Недели 19-21", en: "Weeks 19-21" },
    summary: {
      ru: "Частная подсеть не имеет прямого адреса из интернета. Security group это правило, какой порт откуда открыт. 0.0.0.0/0 значит «весь интернет». CloudTrail это журнал действий в аккаунте AWS: кто вызвал какой API. Событие это одна запись, например CreateUser. Документ аккаунта это 2-3 страницы, каждая фраза с экрана консоли.",
      en: "A private subnet has no direct address from the internet. A security group is the rule for which port is open from where. 0.0.0.0/0 means the whole internet. CloudTrail is the log of actions in an AWS account: who called which API. An event is one record, for example CreateUser. The account write-up is 2-3 pages, and every sentence comes from a console screen.",
    },
    why: {
      ru: "Админская дверь в интернете находится раньше, чем ошибка в коде. Журнал, который может стереть само приложение, не журнал. Цель этапа: на твоём адресе админский порт молчит, CreateUser находится в Event history, роль приложения получает отказ на удаление журнала, account.md сходится с консолью. Чужие адреса не проверяешь.",
      en: "An admin door on the internet is found before a bug in the code. A log the app itself can erase is not a log. The goal: the admin port on your address is quiet, CreateUser shows in Event history, the app role is denied when it tries to delete the log, and account.md matches the console. You do not check other people's addresses.",
    },
    source: {
      label: { ru: "CloudTrail", en: "CloudTrail" },
      href: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
      note: {
        ru: "Документация CloudTrail. Ищешь, как включить trail и открыть Event history. Фильтр по имени события CreateUser. Главу про чужие аккаунты не читаешь.",
        en: "The CloudTrail docs. Look up how to turn a trail on and open Event history. Filter on the event name CreateUser. You do not read the chapter about other people's accounts.",
      },
    },
    practice: {
      label: { ru: "Defending AWS до конца", en: "Defending AWS, finished" },
      href: "https://tryhackme.com/path/outline/defendingaws",
      note: {
        ru: "TryHackMe, Defending AWS, путь до конца. В account.md попадает только экран, который ты открыл в своём учебном аккаунте. Комнату чужого сценария в документ не переписываешь.",
        en: "TryHackMe, Defending AWS, the path through to the end. account.md gets only a screen you opened in your practice account. You do not copy a room's scenario into the write-up.",
      },
    },
    topics: [
      {
        id: "trail-port",
        title: { ru: "Порт снаружи молчит", en: "The port is quiet outside" },
        detail: {
          ru: "Частная подсеть (private subnet) не имеет прямого адреса из интернета. Security group это правило «какой порт откуда». Правила «0.0.0.0/0 на порт админки» нет: весь интернет на ssh или на панель. Проверяешь только свой учебный адрес: закрытый порт не отвечает. Чужие адреса не трогаешь.",
          en: "A private subnet has no direct address from the internet. A security group is the rule for which port, from where. There is no rule for 0.0.0.0/0 on the admin port: the whole internet onto ssh or a panel. You check only your practice address: the closed port does not answer. You do not touch other people's addresses.",
        },
        why: {
          ru: "Админка в интернете находится раньше, чем ошибка в коде. Закрытый порт это первая строка любого разбора.",
          en: "An admin door on the internet is found before a bug in the code. A closed port is the first line of any write-up.",
        },
        where: {
          ru: "Консоль AWS, VPC, Subnets: частная без маршрута 0.0.0.0/0 в интернет-шлюз. EC2, Security groups, Inbound. С ноутбука на свой адрес админский порт молчит. Строка в ports.md.",
          en: "The AWS console, VPC, Subnets: private, no 0.0.0.0/0 route to an internet gateway. EC2, Security groups, Inbound. From the laptop, the admin port on your address is quiet. A line in ports.md.",
        },
      },
      {
        id: "trail-event",
        title: { ru: "Событие найдено", en: "The event is found" },
        detail: {
          ru: "CloudTrail пишет действия в аккаунте: кто вызвал какой API. Событие это одна запись. Ты создаёшь учебного пользователя IAM и находишь это событие: время, кто вызвал, имя действия (CreateUser), результат.",
          en: "CloudTrail writes actions in the account: who called which API. An event is one record. You create a practice IAM user and find that event: the time, who called it, the action name (CreateUser), and the result.",
        },
        why: {
          ru: "Без события «кто создал пользователя» откат и разбор начинаются с догадки.",
          en: "Without the event of who created the user, a rollback and a review start from a guess.",
        },
        where: {
          ru: "Консоль, CloudTrail, Event history. Фильтр по имени события CreateUser и по сегодняшней дате. Четыре поля в trail.md.",
          en: "The console, CloudTrail, Event history. A filter on the event name CreateUser and today's date. Four fields in trail.md.",
        },
      },
      {
        id: "trail-keep",
        title: { ru: "Журнал не стереть", en: "The log cannot be deleted" },
        detail: {
          ru: "Журнал лежит в бакете или в хранилище, которое роль приложения не должна удалять. Иначе программа, которую взломали, стирает след. Ты от роли приложения вызываешь удаление и сохраняешь отказ. Обходить отказ не нужно.",
          en: "The log sits in a bucket or a store the app role must not delete. Otherwise a program that was broken into erases the trail. From the app role you call a delete and save the denial. Getting past the denial is not the task.",
        },
        why: {
          ru: "Журнал, который может стереть тот, кого журнал должен поймать, не журнал.",
          en: "A log that can be erased by the party the log is supposed to catch is not a log.",
        },
        where: {
          ru: "IAM, политика роли приложения: нет s3:DeleteBucket и нет cloudtrail:DeleteTrail. Вызов от этой роли, текст AccessDenied в denial-trail.txt.",
          en: "IAM, the app role policy: no s3:DeleteBucket and no cloudtrail:DeleteTrail. A call from that role, the AccessDenied text in denial-trail.txt.",
        },
      },
      {
        id: "trail-doc",
        title: { ru: "Документ контура", en: "Account write-up" },
        detail: {
          ru: "Документ на 2-3 страницы по своему учебному аккаунту. Схема, три роли и что каждой нельзя, что видно из интернета, имя секрета, где журнал. Каждая фраза сходится с экраном консоли, который ты открыл, не с главой книги.",
          en: "A 2-3 page write-up of your practice account. The map, three roles and what each cannot do, what is visible from the internet, the secret's name, where the log is. Every sentence matches a console screen you opened, not a chapter of the book.",
        },
        why: {
          ru: "Это и есть кусок, который потом отдаёшь клиенту. Без сверки с консолью это пересказ.",
          en: "This is the slice you later hand to a client. Without a check against the console it is a retelling.",
        },
        where: {
          ru: "Файл account.md рядом с map.md. Внизу дата и имена экранов: IAM Roles, CloudTrail Event history, Security group.",
          en: "A file account.md next to map.md. At the bottom, the date and the screen names: IAM Roles, CloudTrail Event history, Security group.",
        },
      },
    ],
  },
  {
    id: "assets",
    index: "08",
    title: { ru: "Инвентарь", en: "Inventory" },
    when: { ru: "Недели 22-24", en: "Weeks 22-24" },
    summary: {
      ru: "Инвентарь это список того, что у тебя есть: аккаунт, ВМ, диск, домен, секрет, учётка, сервис, куда входишь. Владелец это живой человек, не слово «команда». CIS Controls v8, контроли 1-7, это короткая часть стандарта: что у тебя есть, кто входит, как устроен доступ и журналы. Не весь документ.",
      en: "An inventory is the list of what you have: account, VM, disk, domain, secret, user, a service you log into. The owner is a living person, not the word team. CIS Controls v8, controls 1-7, are the short part of the standard: what you have, who logs in, how access and logs are set. Not the whole document.",
    },
    why: {
      ru: "Нельзя закрыть то, чего нет в списке. Пустой владелец значит, некому отозвать доступ. Цель этапа: inventory.md без пустого владельца, по каждому контролю 1-7 пометка «уже так», «дыра» или «не применимо», и одно лишнее действие снято с роли, сценарий при этом ещё проходит.",
      en: "You cannot close what is not on the list. An empty owner means nobody can revoke access. The goal: inventory.md with no empty owner, each control 1-7 marked already true, a gap, or not applicable, and one extra action removed from a role while its scenario still passes.",
    },
    source: {
      label: { ru: "CIS Controls v8", en: "CIS Controls v8" },
      href: "https://www.cisecurity.org/controls/v8",
      note: {
        ru: "Страница cisecurity.org/controls/v8. Читаешь Controls 1-7 и напротив каждого пишешь строку своего inventory.md. Остальные контроли не конспектируешь.",
        en: "The page cisecurity.org/controls/v8. You read Controls 1-7 and write a line of your inventory.md against each. You do not outline the other controls.",
      },
    },
    practice: {
      label: { ru: "Свой список", en: "Your own list" },
      href: "https://www.cisecurity.org/controls/v8",
      note: {
        ru: "Тот же CIS как бланк, не второй текст. Строки: аккаунт, ВМ, диски, домены, секреты, учётки и сервисы, куда входишь. Сервис, зачем который не помнишь, тоже в таблице.",
        en: "The same CIS page as the form, not a second text. Rows: account, VM, disks, domains, secrets, users, and services you log into. A service you cannot say why you use is in the table too.",
      },
    },
    topics: [
      {
        id: "assets-rows",
        title: { ru: "Строка с владельцем", en: "A row with an owner" },
        detail: {
          ru: "Инвентарь это список того, что у тебя есть: аккаунт, ВМ, диск, домен, секрет, учётка, сервис, куда входишь. Владелец это живой человек, не слово «команда». Строка без человека не закрыта. Сервис, которым пользуешься и не помнишь зачем, тоже в списке.",
          en: "An inventory is the list of what you have: account, VM, disk, domain, secret, user, a service you log into. The owner is a living person, not the word team. A row without a person is not done. A service you use and cannot say why is on the list too.",
        },
        why: {
          ru: "Нельзя закрыть то, чего нет в списке. Пустой владелец значит, некому отозвать доступ, когда человек уйдёт.",
          en: "You cannot close what is not on the list. An empty owner means nobody can revoke access when a person leaves.",
        },
        where: {
          ru: "Файл inventory.md, колонки: что, где лежит, владелец, зачем. Пустая ячейка владельца подсвечена словом «нет».",
          en: "A file inventory.md, columns: what, where it lives, owner, why. An empty owner cell is marked with the word missing.",
        },
      },
      {
        id: "assets-one",
        title: { ru: "Контроли 1-7", en: "Controls 1-7" },
        detail: {
          ru: "CIS Controls v8, контроли 1-7, это инвентарь железа и софта, учётные записи, управление доступом, журналы и почта. Не весь документ. По каждому контролю одна строка про твой список: уже так, дыра (чего не хватает), или не применимо.",
          en: "CIS Controls v8, controls 1-7, cover the inventory of hardware and software, accounts, access, logs, and mail. Not the whole document. Each control gets one line about your list: already true, a gap (what is missing), or not applicable.",
        },
        why: {
          ru: "Контроль без строки про свой список это плакат. Строка показывает, что закрывать следующим.",
          en: "A control with no line about your list is a poster. The line shows what to close next.",
        },
        where: {
          ru: "Страница cisecurity.org/controls/v8, Controls 1 through 7. Таблица в inventory.md: номер, одна из трёх пометок, ссылка на строку инвентаря.",
          en: "The page cisecurity.org/controls/v8, Controls 1 through 7. A table in inventory.md: the number, one of the three marks, a link to an inventory row.",
        },
      },
      {
        id: "assets-extra",
        title: { ru: "Лишнее право снято", en: "One extra right removed" },
        detail: {
          ru: "Сверяешь роль со строкой инвентаря: действие, которого в сценарии нет, снимаешь. Учебный сценарий после этого работает. Это тот же приём, что «Лишнее снято» на ролях, теперь по списку, а не по памяти.",
          en: "You check a role against an inventory row: an action the scenario does not use comes off. The practice scenario still works after that. This is the same move as removing an extra right on the roles stage, now against the list, not from memory.",
        },
        why: {
          ru: "Инвентарь, который не меняет ни одной политики, ничего не закрыл.",
          en: "An inventory that changes no policy closed nothing.",
        },
        where: {
          ru: "IAM, политика, удалённый Action. В inventory.md строка: что снял и какой сценарий всё ещё проходит.",
          en: "IAM, the policy, the Action you removed. A line in inventory.md: what you removed and which scenario still passes.",
        },
      },
      {
        id: "assets-doc",
        title: { ru: "Список лежит рядом", en: "The list sits nearby" },
        detail: {
          ru: "Инвентарь и документ аккаунта в одной папке. На первой строке дата. Через месяц старый список без даты нельзя отличить от текущего.",
          en: "The inventory and the account write-up live in one folder. The first line has a date. A month later an old list with no date cannot be told from the current one.",
        },
        why: {
          ru: "Разбор через полгода начинается с вопроса «это ещё правда?». Дата отвечает на него.",
          en: "A review half a year later starts with is this still true. The date answers that.",
        },
        where: {
          ru: "Папка notes: account.md и inventory.md. Первая строка inventory.md: дата YYYY-MM-DD.",
          en: "The folder notes: account.md and inventory.md. The first line of inventory.md: a date YYYY-MM-DD.",
        },
      },
    ],
  },
  {
    id: "kev",
    index: "09",
    title: { ru: "Что чинить первым", en: "What to fix first" },
    when: { ru: "Недели 25-27", en: "Weeks 25-27" },
    summary: {
      ru: "KEV это каталог CISA: дыры, которые уже используют, с именем продукта и датой. Решение по строке одно из трёх: обновить пакет, закрыть доступ, или не применимо, этого софта нет. Поставщик это сервис, куда ты входишь: облако, почта, гит. Отзыв это выключить сессию или ключ сегодня, не «потом посмотрю справку». Как дыра устроена, не разбираешь.",
      en: "KEV is the CISA catalog: flaws already being used, with a product name and a date. A row gets one of three decisions: update the package, close the access, or not applicable, that software is not here. A provider is a service you log into: cloud, mail, git. Revoke means turning off a session or a key today, not looking up the help later. You do not study how the flaw is built.",
    },
    why: {
      ru: "Чинка всего подряд не кончается, а открытый порт важнее внутренней утилиты. В день утечки кнопку «выйти везде» уже поздно искать. Цель этапа: пять строк в kev.md с решением и порядком, страница vendors.md на пять своих сервисов, и первый пункт порядка реально сделан на твоей ВМ или в твоём аккаунте.",
      en: "Fixing everything in order never ends, and an open port matters more than an internal tool. On the day of a leak it is already late to hunt for sign out everywhere. The goal: five lines in kev.md with a decision and an order, vendors.md for five services of yours, and the first item in the order actually done on your VM or in your account.",
    },
    source: {
      label: { ru: "CISA KEV", en: "CISA KEV" },
      href: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      note: {
        ru: "Сайт cisa.gov, Known Exploited Vulnerabilities. Поиск по имени пакета своей ВМ. В таблицу берёшь продукт и дату. Колонку со способом повторить дыру не заводишь.",
        en: "The site cisa.gov, Known Exploited Vulnerabilities. Search for a package name on your VM. The table gets the product and the date. You do not add a column for how to repeat the flaw.",
      },
    },
    practice: {
      label: { ru: "Пять поставщиков", en: "Five providers" },
      href: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      note: {
        ru: "Пять своих сервисов: облако, почта, гит и ещё два. В справке каждого ищешь Security или Sessions. В vendors.md четыре поля: что у них лежит, как отозвать, где журнал входов, кого звать.",
        en: "Five services of yours: cloud, mail, git, and two more. In each help page look for Security or Sessions. vendors.md has four fields: what they hold, how to revoke, where the login log is, who to call.",
      },
    },
    topics: [
      {
        id: "kev-five",
        title: { ru: "Пять записей", en: "Five entries" },
        detail: {
          ru: "KEV это каталог CISA: дыры, которые уже используют, с именем продукта и датой. Ты берёшь пять строк, близких к софту своей ВМ (Ubuntu, ssh, браузер) или к сервису аккаунта. По каждой решение: обновить пакет, закрыть доступ, или не применимо, этого софта нет. Как дыра устроена, не разбираешь и не повторяешь.",
          en: "KEV is the CISA catalog: flaws that are already being used, with a product name and a date. You take five rows close to software on your VM (Ubuntu, ssh, a browser) or to a service in the account. Each one gets a decision: update the package, close the access, or not applicable, that software is not here. You do not study how the flaw is built and you do not repeat it.",
        },
        why: {
          ru: "Чинка всего подряд не кончается. Каталог уже использованных дыр говорит, что на твоём софте первое.",
          en: "Fixing everything in order never ends. The catalog of flaws already in use says what is first on your software.",
        },
        where: {
          ru: "Сайт cisa.gov, Known Exploited Vulnerabilities Catalog, поиск по имени своего пакета. Таблица kev.md: имя, дата каталога, одно из трёх решений. Колонки с шагами воспроизведения нет.",
          en: "The site cisa.gov, Known Exploited Vulnerabilities Catalog, a search on your package's name. A table kev.md: the name, the catalog date, one of the three decisions. There is no column for reproduction steps.",
        },
      },
      {
        id: "kev-vendors",
        title: { ru: "Отзыв за сегодня", en: "Revoke today" },
        detail: {
          ru: "Поставщик это сервис, куда ты входишь: облако, почта, гит и ещё два. По каждому записано, как сегодня отозвать доступ (сессии, ключи, пароль), где у них журнал входов и кого звать, если утекло у них, не у тебя. Чужой аккаунт поставщика не открываешь.",
          en: "A provider is a service you log into: cloud, mail, git, and two more. For each you write how to revoke access today (sessions, keys, password), where their login log is, and who to call if the leak is theirs, not yours. You do not open a provider account that is not yours.",
        },
        why: {
          ru: "В день утечки искать кнопку «выйти везде» по справке уже поздно. Страница должна лежать заранее.",
          en: "On the day of a leak, looking up the sign-out-everywhere button in the help is already late. The page has to exist beforehand.",
        },
        where: {
          ru: "Справка каждого сервиса, раздел Security или Sessions. Файл vendors.md, пять блоков: отзыв, журнал, контакт. Только свои учётки.",
          en: "Each service's help, the Security or Sessions section. A file vendors.md, five blocks: revoke, log, contact. Only your own accounts.",
        },
      },
      {
        id: "kev-order",
        title: { ru: "Порядок", en: "The order" },
        detail: {
          ru: "Порядок починки: сначала то, что видно снаружи, и то, что лежит рядом с секретом. Внутреннее без данных потом. Список из пяти записей отсортирован и лежит рядом с инвентарём.",
          en: "The fix order: first what is visible from outside, and what sits next to a secret. Internal items with no data come later. The list of five entries is sorted and sits next to the inventory.",
        },
        why: {
          ru: "Обновление внутренней утилиты, пока снаружи открыт порт, тратит неделю не туда.",
          en: "Updating an internal tool while a port is open outside spends the week in the wrong place.",
        },
        where: {
          ru: "kev.md, колонка «порядок» числами 1-5. Файл в той же папке, что inventory.md.",
          en: "kev.md, an order column with the numbers 1-5. The file is in the same folder as inventory.md.",
        },
      },
      {
        id: "kev-one",
        title: { ru: "Одно сделано", en: "One is done" },
        detail: {
          ru: "Первый пункт порядка закрыт на самом деле: пакет обновлён или доступ закрыт на твоей ВМ или в твоём аккаунте. В заметке команда или экран и дата. План «сделаю в следующем месяце» пункт не закрывает.",
          en: "The first item in the order is actually done: the package is updated, or the access is closed, on your VM or in your account. The note has the command or the screen, and a date. A plan to do it next month does not close the item.",
        },
        why: {
          ru: "Список без одного сделанного пункта не отличается от чтения каталога.",
          en: "A list with no item actually done is the same as reading the catalog.",
        },
        where: {
          ru: "На ВМ: apt list --upgradable пусто по этому пакету, или security group без лишнего порта. Строка в kev.md: сделано, дата.",
          en: "On the VM: apt list --upgradable is empty for that package, or the security group has no extra port. A line in kev.md: done, and the date.",
        },
      },
    ],
  },
];
