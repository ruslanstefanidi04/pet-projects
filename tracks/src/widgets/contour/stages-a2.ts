import type { StageDef } from "./types";

export const stagesA2: StageDef[] = [
  {
    id: "host",
    index: "04",
    title: { ru: "Своя ВМ закрыта", en: "Your VM stays closed" },
    when: { ru: "Недели 10-12", en: "Weeks 10-12" },
    summary: {
      ru: "ВМ (виртуальная машина) это отдельная Ubuntu на твоём компьютере: свой Linux, не сервер клиента. SSH это вход в неё из терминала. Ключ это пара файлов вместо пароля: закрытый остаётся у тебя, открытый лежит на ВМ в authorized_keys. Порт это номер двери на адресе, 22 обычно SSH. Файрвол (ufw) решает, какие двери отвечают снаружи. Обновление безопасности ставит уже известный патч пакета само, через unattended-upgrades. Новой книги нет: те же слова, что на прошлом этапе, теперь как настройки.",
      en: "A VM, a virtual machine, is a separate Ubuntu on your computer: your own Linux, not a client's server. SSH is the login into it from a terminal. A key is a pair of files instead of a password: the private one stays with you, the public one sits on the VM in authorized_keys. A port is the door number on an address, 22 is usually SSH. A firewall (ufw) decides which doors answer from outside. A security update applies a known package patch by itself, through unattended-upgrades. There is no new book: the same words as the last stage, now as settings.",
    },
    why: {
      ru: "Пароль SSH с интернета перебирают постоянно. Лишний открытый порт это дверь, про которую ты забыл. Цель этапа: в твою Ubuntu нельзя войти без ключа, лишняя дверь с твоего ноутбука молчит, обновления ставятся сами, и пять пунктов CIS сверены с выводом команд. Без этого облако на следующем этапе не к чему привязать: там те же двери, только в консоли.",
      en: "An SSH password is guessed from the internet all the time. An extra open port is a door you forgot. The goal: your Ubuntu cannot be entered without the key, an extra door is quiet from your laptop, updates apply themselves, and five CIS items match command output. Without that, the cloud stage has nothing to attach to: the same doors, only in a console.",
    },
    source: {
      label: { ru: "Ubuntu Server Guide", en: "Ubuntu Server Guide" },
      href: "https://ubuntu.com/server/docs",
      note: {
        ru: "Сайт Ubuntu Server Guide. Открываешь только OpenSSH server и Automatic updates. Ищешь PasswordAuthentication, authorized_keys и unattended-upgrades. Это куда нажимать на своей ВМ, не весь справочник.",
        en: "The Ubuntu Server Guide site. Open only OpenSSH server and Automatic updates. Look for PasswordAuthentication, authorized_keys, and unattended-upgrades. That is where to click on your VM, not the whole manual.",
      },
    },
    practice: {
      label: { ru: "CIS benchmark Ubuntu", en: "CIS Ubuntu benchmark" },
      href: "https://www.cisecurity.org/benchmark/ubuntu_linux",
      note: {
        ru: "CIS benchmark это PDF «как должна быть настроена Ubuntu», там сотни пунктов. Берёшь пять рядом с ssh, пользователями и обновлениями. В cis.md по каждому: уже так, сделал сейчас, или такого сервиса на ВМ нет. Сверяешь с командой, не с плакатом.",
        en: "A CIS benchmark is a PDF of how Ubuntu should be set, hundreds of items. You take five near ssh, users, and updates. In cis.md, each one is already true, done now, or that service is not on the VM. You check it against a command, not against a poster.",
      },
    },
    topics: [
      {
        id: "host-key",
        title: { ru: "Вход по ключу", en: "Login by key" },
        detail: {
          ru: "SSH это вход в свою ВМ из терминала. Ключ это пара файлов: закрытый у тебя, открытый в ~/.ssh/authorized_keys на ВМ. Парольный вход (PasswordAuthentication) выключен в конфиге sshd. Проверка: зайти вторым способом, без ключа, и сохранить отказ. Подбирать пароль не нужно.",
          en: "SSH is a login to your own VM from a terminal. A key is a pair of files: the private one stays with you, the public one is in ~/.ssh/authorized_keys on the VM. Password login (PasswordAuthentication) is off in the sshd config. The check: try a second way, without the key, and save the denial. Guessing a password is not the task.",
        },
        why: {
          ru: "Пароль ssh перебирают с интернета каждую минуту. Ключ снаружи не угадать, если закрытая половина не утекла.",
          en: "An SSH password is guessed from the internet every minute. A key cannot be guessed from outside if the private half did not leak.",
        },
        where: {
          ru: "ВМ: файл /etc/ssh/sshd_config, строка PasswordAuthentication no, затем systemctl reload ssh. С ноутбука без ключа: ssh пользователь@своя-вм, ответ Permission denied. Текст в denial-ssh.txt.",
          en: "The VM: /etc/ssh/sshd_config, the line PasswordAuthentication no, then systemctl reload ssh. From the laptop without the key: ssh user@your-vm, the answer Permission denied. The text goes in denial-ssh.txt.",
        },
      },
      {
        id: "host-fw",
        title: { ru: "Лишний порт закрыт", en: "An extra port is closed" },
        detail: {
          ru: "Файрвол (ufw или security group) решает, какой порт отвечает снаружи. Лишний порт это тот, без которого ты сам не входишь: не 22, если 22 твой единственный вход, а всё остальное. Закрытый порт на твоём адресе не отвечает. Чужие адреса не проверяешь.",
          en: "A firewall (ufw or a security group) decides which port answers from outside. An extra port is one you do not need in order to get in yourself: not 22, if 22 is your only door, but everything else. A closed port on your address does not answer. You do not check other people's addresses.",
        },
        why: {
          ru: "Открытый порт без нужды это дверь, про которую ты забыл. Её ищут раньше, чем сложный баг.",
          en: "An open port you do not need is a door you forgot. It gets looked for before a complicated bug.",
        },
        where: {
          ru: "На ВМ: sudo ufw status. С своего ноутбука только на адрес своей ВМ: закрытый порт не соединяется. Открыт только ssh. Результат в заметке ports.md.",
          en: "On the VM: sudo ufw status. From your laptop, only against your VM's address: the closed port does not connect. Only ssh stays open. The result goes in a note ports.md.",
        },
      },
      {
        id: "host-patch",
        title: { ru: "Обновления сами", en: "Updates apply themselves" },
        detail: {
          ru: "Обновление безопасности закрывает уже известную ошибку в пакете. unattended-upgrades на Ubuntu ставит их без ручного apt каждый день. Ты записываешь, в какой час они ставятся и как откатить один пакет, если ВМ после обновления не пускает по ssh.",
          en: "A security update closes a known flaw in a package. unattended-upgrades on Ubuntu applies them without a manual apt every day. You write down the hour they run and how to roll one package back if the VM stops accepting ssh after an update.",
        },
        why: {
          ru: "Ручное «потом обновлю» забывается. Автомат без плана отката может закрыть тебе же вход.",
          en: "A manual I will update later gets forgotten. An automatic update with no rollback plan can close your own door.",
        },
        where: {
          ru: "Ubuntu Server Guide, раздел Automatic updates. Файл /etc/apt/apt.conf.d/20auto-upgrades. Заметка: час, и команда отката одного пакета из журнала /var/log/unattended-upgrades.",
          en: "Ubuntu Server Guide, the Automatic updates section. The file /etc/apt/apt.conf.d/20auto-upgrades. A note: the hour, and the command to roll back one package from /var/log/unattended-upgrades.",
        },
      },
      {
        id: "host-five",
        title: { ru: "Пять пунктов CIS", en: "Five CIS items" },
        detail: {
          ru: "CIS benchmark это длинный список настроек «как должно быть» для Ubuntu. Тебе нужны пять пунктов, не весь PDF. По каждому одна пометка: уже так, сделал сейчас, или на этой ВМ не применимо (нет этого сервиса).",
          en: "A CIS benchmark is a long list of settings for how Ubuntu should be. You need five items, not the whole PDF. Each one gets a mark: already true, done now, or not applicable on this VM (that service is not here).",
        },
        why: {
          ru: "Плакат из двухсот пунктов никто не сверяет. Пять сверенных пунктов можно показать.",
          en: "Nobody checks a poster of two hundred items. Five checked items can be shown.",
        },
        where: {
          ru: "PDF CIS Ubuntu на cisecurity.org, раздел, который совпал с ssh, пользователями или обновлениями. Таблица в cis.md: номер пункта и одна из трёх пометок.",
          en: "The CIS Ubuntu PDF on cisecurity.org, a section that matches ssh, users, or updates. A table in cis.md: the item number and one of the three marks.",
        },
      },
    ],
  },
  {
    id: "root",
    index: "05",
    title: { ru: "Граница облака", en: "The cloud boundary" },
    when: { ru: "Недели 13-15", en: "Weeks 13-15" },
    summary: {
      ru: "Облако здесь это учебный аккаунт AWS, не чужой. Корень (root) это первая учётка, она может всё, включая закрытие аккаунта. MFA это второй фактор сверх пароля. Ключ доступа (access key) это пароль для программ: ключ корня в файле равен полному доступу без браузера. Общая ответственность: провайдер закрывает здание и железо, ты закрываешь входы, роли и свои данные. Книга одна, путь один: TryHackMe Defending AWS.",
      en: "The cloud here is a practice AWS account, not someone else's. The root is the first user. It can do everything, including closing the account. MFA is a second factor on top of the password. An access key is a password for programs: a root key in a file is full access without a browser. Shared responsibility: the provider closes the building and the hardware, you close logins, roles, and your data. One book, one path: TryHackMe Defending AWS.",
    },
    why: {
      ru: "Фраза «это Amazon, там безопасно» оставляет открытыми именно твои роли. Цель этапа: на корне включён MFA, ключей корня нет, дневная работа идёт с отдельного пользователя, есть письмо о росте счёта, и страница split.md говорит, что закрываешь ты, а что провайдер. Второе облако не открываешь.",
      en: "The line it is Amazon, so it is safe, leaves exactly your roles open. The goal: MFA is on for the root, there are no root keys, daily work happens from a separate user, a mail exists for when the bill grows, and split.md says what you close and what the provider closes. You do not open a second cloud.",
    },
    source: {
      label: { ru: "Practical Cloud Security", en: "Practical Cloud Security" },
      href: "https://www.oreilly.com/library/view/practical-cloud-security/9781098148164/",
      note: {
        ru: "Chris Dotson, 2-е издание, 2023. Глава про shared responsibility. Из неё два столбца в split.md: провайдер и я. Остальные главы пока не читаешь.",
        en: "Chris Dotson, 2nd edition, 2023. The chapter on shared responsibility. From it, two columns in split.md: the provider and you. You do not read the other chapters yet.",
      },
    },
    practice: {
      label: { ru: "TryHackMe Defending AWS", en: "TryHackMe Defending AWS" },
      href: "https://tryhackme.com/path/outline/defendingaws",
      note: {
        ru: "TryHackMe, путь Defending AWS, первые комнаты про root и IAM-пользователя. Комната это их учебный аккаунт, не клиентский. Вторую комнату вне пути не открываешь.",
        en: "TryHackMe, the Defending AWS path, the first rooms on root and the IAM user. A room is their practice account, not a client's. You do not open a second room off the path.",
      },
    },
    topics: [
      {
        id: "root-split",
        title: { ru: "Кто что закрывает", en: "Who closes what" },
        detail: {
          ru: "В облаке часть закрывает провайдер: здание, железо, сеть датацентра. Часть закрываешь ты: кто входит, какие роли, какие порты твоей машины, твои данные. Это называют общей ответственностью. Страница своими словами нужна до ролей. Чужой аккаунт не открываешь.",
          en: "In the cloud the provider closes part of it: the building, the hardware, the data center network. You close the rest: who logs in, which roles, which ports on your machine, your data. This is called shared responsibility. The page in your own words comes before roles. You do not open someone else's account.",
        },
        why: {
          ru: "Фраза «это же Amazon, там безопасно» оставляет открытыми именно твои роли и порты.",
          en: "The line it is Amazon, so it is safe, leaves exactly your roles and ports open.",
        },
        where: {
          ru: "Книга Dotson, глава про ответственность. Файл split.md: два столбца, провайдер и я. Пока файла нет, IAM не трогаешь.",
          en: "Dotson's book, the chapter on responsibility. A file split.md: two columns, provider and me. Until the file exists, you do not touch IAM.",
        },
      },
      {
        id: "root-mfa",
        title: { ru: "MFA на корне", en: "MFA on the root" },
        detail: {
          ru: "Корень (root) это первая учётка аккаунта AWS, она может всё, включая закрытие аккаунта. Ежедневная работа идёт с отдельного пользователя IAM. На корне включён второй фактор. Ключи доступа корня (access key) не создаёшь: ключ корня в конфиге равен полному доступу без браузера.",
          en: "The root is the first account in AWS. It can do everything, including closing the account. Daily work happens from a separate IAM user. The root has a second factor on. You do not create root access keys: a root key in a config file is full access without a browser.",
        },
        why: {
          ru: "Утечка ключа корня это не «один сервис сломался», это весь учебный счёт и возможность удалить остальное.",
          en: "A leaked root key is not one service breaking. It is the whole practice bill and the ability to delete the rest.",
        },
        where: {
          ru: "Консоль AWS, войти как root, Security credentials: MFA включён, Access keys пусто. Дальше входишь только пользователем IAM. Скрин или текст в root.md.",
          en: "The AWS console, sign in as root, Security credentials: MFA is on, Access keys is empty. After that you sign in only as the IAM user. A screenshot or text in root.md.",
        },
      },
      {
        id: "root-bill",
        title: { ru: "След денег", en: "A money trail" },
        detail: {
          ru: "Учебный аккаунт тоже выставляет счёт. Бюджет (budget) или сигнал биллинга шлёт письмо, когда сумма выросла выше порога, который ты задал. Ты записываешь адрес почты, куда придёт письмо, и порог.",
          en: "A practice account still sends a bill. A budget or a billing alarm sends mail when the amount grows past a threshold you set. You write down the mail address that receives it, and the threshold.",
        },
        why: {
          ru: "Забытая машина без сигнала находится в счёте в конце месяца, не в день, когда она появилась.",
          en: "A forgotten machine with no alarm shows up in the bill at the end of the month, not on the day it appeared.",
        },
        where: {
          ru: "Консоль AWS, Billing, Budgets, Create budget. Порог и почта. Строка в root.md: сумма и ящик.",
          en: "The AWS console, Billing, Budgets, Create budget. The threshold and the mail. A line in root.md: the amount and the inbox.",
        },
      },
      {
        id: "root-path",
        title: { ru: "Путь начат", en: "The path is started" },
        detail: {
          ru: "Defending AWS это путь TryHackMe про защиту своего аккаунта, не про поиск дыр в чужом. Первые комнаты про корень и учётки закрыты. Второе облако (другой провайдер или второй аккаунт «для сравнения») не открываешь.",
          en: "Defending AWS is the TryHackMe path about protecting your own account, not about finding holes in someone else's. The first rooms on root and users are done. You do not open a second cloud, another provider or a second account for comparison.",
        },
        why: {
          ru: "Второй аккаунт до ролей размазывает одни и те же дыры на два места.",
          en: "A second account before roles smears the same gaps across two places.",
        },
        where: {
          ru: "TryHackMe, путь Defending AWS, первые комнаты с галочкой. В заметке одна строка: какое облако единственное.",
          en: "TryHackMe, the Defending AWS path, the first rooms checked. One line in a note: which cloud is the only one.",
        },
      },
    ],
  },
  {
    id: "roles",
    index: "06",
    title: { ru: "Роли и секрет", en: "Roles and a secret" },
    when: { ru: "Недели 16-18", en: "Weeks 16-18" },
    summary: {
      ru: "Роль IAM это набор разрешённых действий, не человек. Человек или программа её надевает. Политика это JSON, где написано, какие действия можно. Секрет это значение (пароль или ключ API). Менеджер секретов хранит значение вне гита, в коде остаётся только имя. На учебном аккаунте три роли: админ для твоей учёбы, чтение журнала, приложение.",
      en: "An IAM role is a set of allowed actions, not a person. A person or a program puts it on. A policy is the JSON that lists which actions are allowed. A secret is a value, a password or an API key. A secrets manager keeps the value outside git, and the code keeps only the name. The practice account has three roles: an admin for your study, log reading, and an app.",
    },
    why: {
      ru: "Одна роль «админ на всё» у программы значит, утечка её ключа переписывает доступ. Цель этапа: у приложения в политике нет iam:*, узкая роль получает AccessDenied и текст сохранён, секрет читает одна роль, вторая нет, git grep по значению пустой. Отказ не обходишь.",
      en: "One admin-for-everything role on a program means a leaked key rewrites access. The goal: the app policy has no iam:*, the narrow role gets AccessDenied and the text is saved, one role can read the secret and the second cannot, git grep for the value is empty. You do not get around the denial.",
    },
    source: {
      label: { ru: "Практики IAM", en: "IAM best practices" },
      href: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
      note: {
        ru: "Документация AWS, IAM best practices. Ищешь слова least privilege и root user. Каждую фразу сверяешь с JSON своей роли в консоли, не вешаешь страницу на стену.",
        en: "The AWS docs, IAM best practices. Look for least privilege and root user. You check each sentence against the JSON of your own role in the console. You do not hang the page on a wall.",
      },
    },
    practice: {
      label: { ru: "Defending AWS, роли", en: "Defending AWS, roles" },
      href: "https://tryhackme.com/path/outline/defendingaws",
      note: {
        ru: "Те же комнаты Defending AWS про роли и секреты. После комнаты у тебя свой отказ в denial-role.txt: имя роли и AccessDenied. Чужой аккаунт комнаты не копируешь к себе ключами.",
        en: "The same Defending AWS rooms on roles and secrets. After a room you have your own denial in denial-role.txt: the role name and AccessDenied. You do not copy the room's account home with keys.",
      },
    },
    topics: [
      {
        id: "roles-three",
        title: { ru: "Три роли", en: "Three roles" },
        detail: {
          ru: "Роль IAM это набор разрешённых действий, не человек. Человек или программа её надевает. Три роли на учебном аккаунте: админ для твоей учёбы, роль только на чтение журнала, роль приложения. У приложения в политике нет iam:* и нет права менять роли. Это видно в JSON политики, не в устном «мы так договорились».",
          en: "An IAM role is a set of allowed actions, not a person. A person or a program puts it on. Three roles on the practice account: an admin for your study, a log-read role, and an app role. The app policy has no iam:* and no right to change roles. That is visible in the policy JSON, not in a spoken we agreed.",
        },
        why: {
          ru: "Одна роль «админ на всё» у приложения значит, утечка её ключа переписывает доступ. Три роли держат это отдельно.",
          en: "One admin-for-everything role on the app means a leaked key rewrites access. Three roles keep that separate.",
        },
        where: {
          ru: "Консоль AWS, IAM, Roles. У роли приложения вкладка Permissions, JSON. Поиск по тексту политики: iam:Create, iam:Attach, iam:*. Пусто. Имена трёх ролей в roles.md.",
          en: "The AWS console, IAM, Roles. The app role, the Permissions tab, JSON. Search the policy text for iam:Create, iam:Attach, iam:*. Empty. The three role names in roles.md.",
        },
      },
      {
        id: "roles-deny",
        title: { ru: "Отказ сохранён", en: "The denial is saved" },
        detail: {
          ru: "Узкая роль пытается сделать запрещённое действие, например прочитать чужой секрет или изменить IAM. Ответ AccessDenied. Текст отказа сохраняешь рядом с политикой. Искать обход отказа не нужно: отказ и есть проверка.",
          en: "The narrow role tries a forbidden action, for example reading someone else's secret or changing IAM. The answer is AccessDenied. You save the denial text next to the policy. Looking for a way around the denial is not the task: the denial is the check.",
        },
        why: {
          ru: "Политика на экране ещё не доказательство. Доказательство это отказ, который система вернула этой роли.",
          en: "A policy on the screen is not proof yet. The proof is the denial the system returned to that role.",
        },
        where: {
          ru: "Консоль от имени узкой роли или CLI с её ключом. Сообщение AccessDenied целиком в denial-role.txt. Рядом имя политики.",
          en: "The console as the narrow role, or the CLI with its key. The full AccessDenied message in denial-role.txt. The policy name beside it.",
        },
      },
      {
        id: "roles-secret",
        title: { ru: "Секрет в менеджере", en: "Secret in the manager" },
        detail: {
          ru: "Секрет это значение: пароль, ключ API. Менеджер секретов (Secrets Manager или Parameter Store) хранит значение вне гита. В коде и в README только имя секрета. Одна роль может его прочитать. Вторая на то же имя получает отказ. Команда git grep по значению ничего не находит.",
          en: "A secret is a value: a password, an API key. A secrets manager (Secrets Manager or Parameter Store) keeps the value outside git. The code and the README have only the secret's name. One role can read it. The second role, on the same name, is denied. git grep for the value finds nothing.",
        },
        why: {
          ru: "Значение в репозитории остаётся в истории навсегда, даже после удаления файла. Имя в коде можно показывать, значение нельзя.",
          en: "A value in the repo stays in history forever, even after the file is deleted. A name in code can be shown. A value cannot.",
        },
        where: {
          ru: "Консоль, Secrets Manager, имя секрета. Get secret value от первой роли проходит, от второй AccessDenied. В папке репозитория поиск строки значения пустой.",
          en: "The console, Secrets Manager, the secret's name. Get secret value works for the first role and is AccessDenied for the second. A search for the value string in the repo folder is empty.",
        },
      },
      {
        id: "roles-less",
        title: { ru: "Лишнее снято", en: "An extra right is gone" },
        detail: {
          ru: "Лишнее действие это то, без чего сценарий роли и так проходит: приложению не нужно создавать пользователей, читателю журнала не нужно удалять бакет. Снимаешь одно такое действие из политики. Сценарий после этого ещё зелёный: приложение стартует или чтение журнала находится. Если сценарий упал, действие было нужным, возвращаешь и снимаешь другое.",
          en: "An extra action is one the role's scenario still passes without: the app does not need to create users, the log reader does not need to delete a bucket. You remove one such action from the policy. The scenario is still green after that: the app starts, or the log read still finds the event. If the scenario failed, the action was needed, you put it back and remove a different one.",
        },
        why: {
          ru: "Роль со временем обрастает «на всякий случай». Снять одно лишнее и проверить сценарий важнее, чем добавить десятое разрешение.",
          en: "A role grows just-in-case rights over time. Removing one extra and checking the scenario matters more than adding a tenth permission.",
        },
        where: {
          ru: "IAM, роль, политика, удалённая строка Action. Сценарий записан в roles.md одной фразой: что запускал и что ответ всё ещё успешный.",
          en: "IAM, the role, the policy, the Action line you removed. The scenario is one sentence in roles.md: what you ran, and that the answer is still a success.",
        },
      },
    ],
  },
];
