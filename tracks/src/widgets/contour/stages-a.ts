import type { StageDef } from "./types";

export const stagesA: StageDef[] = [
  {
    id: "path",
    index: "01",
    title: { ru: "Путь запроса", en: "Request path" },
    when: { ru: "Недели 1-3", en: "Weeks 1-3" },
    summary: {
      ru: "DNS переводит имя сайта в адрес. Порт это номер двери на этом адресе: 443 обычно HTTPS, 22 обычно SSH. HTTPS шифрует тело запроса (пароль, текст страницы), но снаружи всё равно видно адреса и имя сервера. Схема это одна страница: браузер, имя, порт, сервер, и на каждой стрелке что видно снаружи. Учебник один, путь один: комнаты сети Pre-Security. Чужие адреса не разбираешь.",
      en: "DNS turns a site name into an address. A port is the door number on that address: 443 is usually HTTPS, 22 is usually SSH. HTTPS encrypts the body (password, page text), but from outside you still see the addresses and the server name. The map is one page: browser, name, port, server, and on each arrow what is visible outside. One book, one path: the Pre-Security network rooms. You do not look up other people's addresses.",
    },
    why: {
      ru: "Пока нет схемы, непонятно, что закрывать дальше: «сервер» это не место. Цель этапа: map.md с тремя строками (имя, адрес, порт) и пометкой, что HTTPS прячет, а что нет. Только свой хост или хост, который выдала комната.",
      en: "Until the map exists, it is unclear what to close next: a server is not a place. The goal: map.md with three lines (name, address, port) and a note of what HTTPS hides and what it does not. Only your host, or the host a room gave you.",
    },
    source: {
      label: { ru: "Defensive Security Handbook", en: "Defensive Security Handbook" },
      href: "https://www.oreilly.com/library/view/defensive-security-handbook/9781098127237/",
      note: {
        ru: "Defensive Security Handbook, 2-е издание, 2024. Главы про сеть и границу. Ищешь слова DNS, port, TLS. Определение пересказываешь на схему, главу целиком не конспектируешь.",
        en: "Defensive Security Handbook, 2nd edition, 2024. The chapters on the network and the boundary. Look for DNS, port, TLS. You retell the definition onto the map. You do not outline the whole chapter.",
      },
    },
    practice: {
      label: { ru: "TryHackMe Pre-Security", en: "TryHackMe Pre-Security" },
      href: "https://tryhackme.com/path/outline/presecurity",
      note: {
        ru: "TryHackMe, путь Pre-Security, комнаты про сеть. Комната это учебная машина, которую дали тебе. В map.md помечаешь, из какой комнаты взял слово. Чужие машины пути не открываешь.",
        en: "TryHackMe, the Pre-Security path, the network rooms. A room is a practice machine given to you. In map.md you mark which room a word came from. You do not open machines off the path.",
      },
    },
    topics: [
      {
        id: "path-dns",
        title: { ru: "Имя и адрес", en: "Name and address" },
        detail: {
          ru: "DNS переводит имя (example.com) в адрес, например 203.0.113.10. Порт это номер двери на этом адресе: 443 обычно HTTPS, 22 обычно SSH. На схеме три строки: имя, адрес, порт. Берёшь свой домен или учебный хост, который тебе выдали в комнате. Чужое имя не разбираешь.",
          en: "DNS turns a name (example.com) into an address, for example 203.0.113.10. A port is the door number on that address: 443 is usually HTTPS, 22 is usually SSH. The map has three lines: name, address, port. You use your own domain or the practice host the room gave you. You do not look up someone else's name.",
        },
        why: {
          ru: "Без этих трёх строк непонятно, что вообще закрывать. «Сервер» это не место, пока нет имени, адреса и двери.",
          en: "Without these three lines it is unclear what to close. A server is not a place until it has a name, an address, and a door.",
        },
        where: {
          ru: "Свой хост: в терминале nslookup имя или dig имя. В браузере адресная строка и замок. Порт виден в адресе, если он не стандартный, или в комнате Pre-Security, раздел Network.",
          en: "Your host: nslookup the name, or dig the name, in a terminal. In the browser, the address bar and the lock. The port shows in the address when it is not the default, or in the Pre-Security room, the Network section.",
        },
      },
      {
        id: "path-tls",
        title: { ru: "Что видно при HTTPS", en: "What HTTPS still shows" },
        detail: {
          ru: "HTTPS шифрует тело запроса и ответа: пароль, текст страницы, куки. Снаружи всё равно видно адреса обеих сторон, имя сервера (SNI) и размер пакетов. Это не дыра, это устройство сети. Смотришь только свой визит на свой сайт. Запись чужого трафика не делаешь.",
          en: "HTTPS encrypts the body of the request and the response: the password, the page text, the cookies. From outside you still see both addresses, the server name (SNI), and the packet sizes. That is not a hole, it is how the network is built. You look only at your own visit to your own site. You do not record someone else's traffic.",
        },
        why: {
          ru: "Замок в браузере не прячет, куда ты ходил. Это надо знать, прежде чем обещать «у нас всё закрыто HTTPS».",
          en: "The lock in the browser does not hide where you went. You need that before you promise that HTTPS closed everything.",
        },
        where: {
          ru: "Wireshark на своём компьютере, захват своего интерфейса, фильтр по адресу своего сайта. Колонки Source, Destination, Info. Тело в Follow TCP Stream не читается, если это HTTPS. Свои слова на полях схемы.",
          en: "Wireshark on your computer, a capture of your own interface, a filter on your site's address. Columns Source, Destination, Info. Follow TCP Stream does not show the body when it is HTTPS. Your own words in the margin of the map.",
        },
      },
      {
        id: "path-map",
        title: { ru: "Первая схема", en: "A first map" },
        detail: {
          ru: "Схема это одна страница: браузер, имя, порт, сервер. На каждой стрелке написано, что видно снаружи и что закрыто. Контроль это то, что режет стрелку: замок HTTPS, закрытый порт, логин. Пока контроля на стрелке нет, стрелка открыта.",
          en: "The map is one page: browser, name, port, server. Each arrow says what is visible from outside and what is closed. A control is what cuts the arrow: the HTTPS lock, a closed port, a login. An arrow with no control is open.",
        },
        why: {
          ru: "Дальше все этапы дописывают эту страницу. Без неё роли и журнал не к чему привязать.",
          en: "Later stages add to this page. Without it, roles and the log have nothing to attach to.",
        },
        where: {
          ru: "Файл map.md рядом с заметками ВМ. Четыре блока и стрелки. Не слайд на десять страниц.",
          en: "A file map.md next to the VM notes. Four blocks and arrows. Not a ten-page slide.",
        },
      },
      {
        id: "path-rooms",
        title: { ru: "Комнаты сети пройдены", en: "Network rooms done" },
        detail: {
          ru: "Комната TryHackMe это учебная машина, которую дали тебе. В схему дописываешь только термин, который до комнаты не мог объяснить своими словами: пакет, порт, DNS. Вторую лабораторию и чужие адреса не открываешь.",
          en: "A TryHackMe room is a practice machine that was given to you. You add to the map only a term you could not explain in your own words before the room: packet, port, DNS. You do not open a second lab or someone else's addresses.",
        },
        why: {
          ru: "Комната без записи в схему забывается. Запись без комнаты остаётся чужими словами.",
          en: "A room with nothing written on the map is forgotten. A note with no room stays someone else's words.",
        },
        where: {
          ru: "TryHackMe, путь Pre-Security, комнаты про сеть, галочки пути. В map.md пометка «из комнаты такой-то».",
          en: "TryHackMe, the Pre-Security path, the network rooms, the path checks. In map.md, a note that says which room it came from.",
        },
      },
    ],
  },
  {
    id: "login",
    index: "02",
    title: { ru: "Вход и право", en: "Login and permission" },
    when: { ru: "Недели 4-6", en: "Weeks 4-6" },
    summary: {
      ru: "Аутентификация это «ты вошёл». Авторизация это «тебе можно это действие»: вход ещё не даёт права на файл. MFA (второй фактор) это код сверх пароля. Сессия это уже выданный вход, который браузер помнит, пока его не отозвали. Журнал это файл событий: время, кто, откуда, результат. ВМ с прошлого этапа здесь нужна, чтобы второй пользователь вошёл, а ты нашёл строку.",
      en: "Authentication is you are logged in. Authorization is you are allowed this action: a login does not yet grant a file. MFA, a second factor, is a code on top of the password. A session is a login already issued, which the browser remembers until you revoke it. A log is the event file: time, who, from where, result. The VM from the map stage is here so a second user can log in and you can find the line.",
    },
    why: {
      ru: "Клиенты путают вход и право и думают, что логин уже админ. Один пароль почты сбрасывает всё остальное. Цель этапа: MFA на почте, гите и облаке, одна сессия отозвана, в auth.log есть строка второго пользователя с четырьмя полями, и одна фраза своими словами, где система отказала уже вошедшему.",
      en: "Clients mix up login and permission and think a login is already an admin. One mail password resets everything else. The goal: MFA on mail, git, and the cloud, one session revoked, auth.log has the second user's line with four fields, and one sentence in your own words where the system denied someone who was already in.",
    },
    source: {
      label: { ru: "Та же книга, про вход", en: "The same book, on login" },
      href: "https://www.oreilly.com/library/view/defensive-security-handbook/9781098127237/",
      note: {
        ru: "Та же книга, главы про identity и access. Ищешь authentication, authorization, MFA. Второй книги нет.",
        en: "The same book, the chapters on identity and access. Look for authentication, authorization, MFA. There is no second book.",
      },
    },
    practice: {
      label: { ru: "Своя ВМ Ubuntu", en: "Your own Ubuntu VM" },
      href: "https://ubuntu.com/server/docs/how-to/security/user-management/",
      note: {
        ru: "Своя Ubuntu. Второй пользователь входит по ssh. Строку ищешь в /var/log/auth.log или через journalctl -u ssh. Четыре поля выписываешь, пробел помечаешь словом «нет».",
        en: "Your Ubuntu. A second user logs in over ssh. You look for the line in /var/log/auth.log or with journalctl -u ssh. You write the four fields down and mark a gap with the word missing.",
      },
    },
    topics: [
      {
        id: "login-mfa",
        title: { ru: "Второй фактор", en: "A second factor" },
        detail: {
          ru: "Второй фактор (MFA, 2FA) это код или ключ сверх пароля. Пароль можно украсть из утечки. Код с приложения или ключа при этом не подойдёт. Включаешь его на своей почте, на GitHub и в учебном облаке. Рядом записываешь, какая учётка там администратор: кто может выключить фактор и сменить пароль.",
          en: "A second factor (MFA, 2FA) is a code or a key on top of the password. A password can be stolen from a leak. The code from an app or a key still will not match. You turn it on for your mail, GitHub, and the practice cloud. Beside that you write which account is the administrator: who can turn the factor off and change the password.",
        },
        why: {
          ru: "Один пароль на почте открывает сброс всех остальных. Фактор режет этот путь. Без записи админа ты сам не вспомнишь, кто его выключит.",
          en: "One mail password opens a reset of everything else. The factor cuts that path. Without a note of the admin, you will not remember who can turn it off.",
        },
        where: {
          ru: "Почта: настройки, Security, 2-Step Verification. GitHub: Settings, Password and authentication, Two-factor authentication. Облако: страница корневой учётки, MFA. Заметка admins.md: сервис и имя админа.",
          en: "Mail: settings, Security, 2-Step Verification. GitHub: Settings, Password and authentication, Two-factor authentication. Cloud: the root account page, MFA. A note admins.md: the service and the admin name.",
        },
      },
      {
        id: "login-session",
        title: { ru: "Сессию можно отозвать", en: "A session can be revoked" },
        detail: {
          ru: "Сессия это уже выданный вход: браузер помнит тебя, пока её не закрыли. Смена пароля не всегда её убивает. Отзыв значит, ты нажимаешь «выйти везде» или удаляешь конкретную сессию, и старый браузер больше не действует.",
          en: "A session is a login that was already issued: the browser remembers you until it is closed. Changing the password does not always kill it. Revoke means you press sign out everywhere, or delete one session, and the old browser no longer works.",
        },
        why: {
          ru: "Чужой ноутбук с открытой почтой остаётся внутри, даже если пароль ты уже сменил.",
          en: "Someone else's laptop with the mail still open stays inside, even after you changed the password.",
        },
        where: {
          ru: "Один свой аккаунт: GitHub Settings, Sessions, или почта, Security, Your devices. Кнопка Sign out. После этого старая вкладка просит войти снова.",
          en: "One of your accounts: GitHub Settings, Sessions, or mail, Security, Your devices. The Sign out button. After that the old tab asks you to log in again.",
        },
      },
      {
        id: "login-log",
        title: { ru: "Запись входа", en: "Login record" },
        detail: {
          ru: "Журнал это файл, куда система пишет события. Для входа нужны четыре поля: время, кто (имя пользователя), откуда (адрес), результат (успех или отказ). На своей ВМ второй пользователь входит. Ты находишь строку и выписываешь, какого поля в этой строке нет: без него разбор потом не состоится.",
          en: "A log is the file where the system writes events. A login needs four fields: time, who (the user name), from where (the address), and the result (success or denial). On your VM a second user logs in. You find the line and write down which field is missing: without it a later review cannot happen.",
        },
        why: {
          ru: "«Кто-то входил» без времени и адреса нечего разбирать. Журнал без полей это пустая папка.",
          en: "Someone logged in, with no time and no address, is nothing you can review. A log without fields is an empty folder.",
        },
        where: {
          ru: "Ubuntu, файл /var/log/auth.log или команда journalctl -u ssh. Ищешь имя второго пользователя. Четыре поля выписываешь в заметку, пробел помечаешь словом «нет».",
          en: "Ubuntu, the file /var/log/auth.log, or the command journalctl -u ssh. Search for the second user's name. Write the four fields in a note, and mark a gap with the word missing.",
        },
      },
      {
        id: "login-right",
        title: { ru: "Право отдельно", en: "Permission stays separate" },
        detail: {
          ru: "Аутентификация это «ты вошёл». Авторизация это «тебе можно это действие». Пользователь может быть внутри системы и всё равно получить отказ на файл, роль или команду. Отказ записываешь, обходить его не нужно.",
          en: "Authentication is you are logged in. Authorization is you are allowed this action. A user can be inside the system and still be denied a file, a role, or a command. You record the denial. Getting past it is not the task.",
        },
        why: {
          ru: "Клиенты путают эти слова и думают, что логин уже даёт админа. Твоя работа как раз показать, где вход есть, а права нет.",
          en: "Clients mix these words up and think a login already makes an admin. Your job is to show where the login exists and the right does not.",
        },
        where: {
          ru: "На ВМ: второй пользователь вошёл по ssh и получает Permission denied на файл первого. Текст отказа в заметке, одна фраза своими словами.",
          en: "On the VM: the second user is in over ssh and gets Permission denied on the first user's file. The denial text goes in a note, plus one sentence in your own words.",
        },
      },
    ],
  },
  {
    id: "files",
    index: "03",
    title: { ru: "Файл и схема", en: "File and map" },
    when: { ru: "Недели 7-9", en: "Weeks 7-9" },
    summary: {
      ru: "Права файла в Linux это три тройки в ls -l: владелец, группа, остальные. Буква r это чтение. Владелец это пользователь в первой колонке, группа это набор людей во второй. chgrp меняет группу и не должен открыть файл человеку вне неё. Схема на одну страницу собирает прошлые этапы: вход, идентичность, данные, журнал. На стрелке контроль, если без него стрелка открыта.",
      en: "Linux file permissions are three triplets in ls -l: owner, group, others. The letter r is read. The owner is the user in the first column, the group is the set of people in the second. chgrp changes the group and must not open the file to a person outside it. The one-page map gathers the earlier stages: entry, identity, data, log. An arrow has a control, or the arrow is open.",
    },
    why: {
      ru: "Секрет рядом с человеком, которому он не нужен, уже утечка. Эта страница потом станет документом аккаунта. Цель этапа: второй пользователь получает Permission denied, отказ в denial.txt, смена группы его не пускает, map.md лежит рядом с заметками ВМ, путь Pre-Security закрыт. Вторую лабораторию не открываешь.",
      en: "A secret next to a person who does not need it is already a leak. This page later becomes the account write-up. The goal: the second user gets Permission denied, the denial is in denial.txt, a group change does not let them in, map.md sits next to the VM notes, and the Pre-Security path is finished. You do not open a second lab.",
    },
    source: {
      label: { ru: "Та же книга, про контроль", en: "The same book, on controls" },
      href: "https://www.oreilly.com/library/view/defensive-security-handbook/9781098127237/",
      note: {
        ru: "Последний заход в Defensive Security Handbook, главы про контроль доступа к файлам. Ищешь permissions и least privilege. Дальше облако, новую теорию сети не начинаешь.",
        en: "The last pass through the Defensive Security Handbook, the chapters on file access control. Look for permissions and least privilege. Next is the cloud. You do not start new network theory.",
      },
    },
    practice: {
      label: { ru: "Pre-Security до конца", en: "Pre-Security, finished" },
      href: "https://tryhackme.com/path/outline/presecurity",
      note: {
        ru: "TryHackMe, Pre-Security, прогресс пути 100%. В map.md нет слова, которое ты не можешь показать на комнате или на своей ВМ. Вторую лабораторию не открываешь, пока схема сходится.",
        en: "TryHackMe, Pre-Security, path progress at 100%. map.md has no word you cannot point at in a room or on your VM. You do not open a second lab until the map matches.",
      },
    },
    topics: [
      {
        id: "files-mode",
        title: { ru: "Чужой не читает", en: "The other user cannot read" },
        detail: {
          ru: "Права файла в Linux пишутся тремя тройками: владелец, группа, остальные. Буква r это чтение. Учебный секрет это обычный текст в файле, не боевой ключ. Второй пользователь на той же ВМ запускает чтение и получает отказ. Команду и текст отказа сохраняешь. Подбирать другой способ прочитать файл не нужно.",
          en: "Linux file permissions are three triplets: owner, group, others. The letter r is read. The practice secret is ordinary text in a file, not a live key. The second user on the same VM runs a read and is denied. You save the command and the denial text. Finding another way to read the file is not the task.",
        },
        why: {
          ru: "Секрет рядом с человеком, которому он не нужен, уже утечка. Отказ это доказательство, что граница есть.",
          en: "A secret next to a person who does not need it is already a leak. The denial is the proof that a boundary exists.",
        },
        where: {
          ru: "ВМ: файл /home/ты/secret.txt. Права смотришь командой ls -l. Чтение от второго: sudo -u имя cat файл, ответ Permission denied. Оба текста в denial.txt.",
          en: "The VM: the file /home/you/secret.txt. You read the mode with ls -l. The second user's read: sudo -u name cat file, the answer Permission denied. Both texts go in denial.txt.",
        },
      },
      {
        id: "files-owner",
        title: { ru: "Владелец и группа", en: "Owner and group" },
        detail: {
          ru: "Владелец это пользователь, чьё имя стоит первым в ls -l. Группа это набор пользователей, вторая колонка. chgrp меняет группу файла. Это не должно открыть чтение человеку вне этой группы и вне владельца. Если после смены группы второй пользователь вдруг читает файл, граница сломана, и ты её возвращаешь, а не оставляешь.",
          en: "The owner is the user whose name is first in ls -l. The group is a set of users, the second column. chgrp changes the file's group. That must not open reading for a person outside that group and outside the owner. If the second user can suddenly read the file after the group change, the boundary is broken and you put it back.",
        },
        why: {
          ru: "Частая ошибка: «добавлю в группу, так удобнее», и чтение расползается на людей, которым секрет не нужен.",
          en: "A common mistake: I will add them to the group, it is easier, and reading spreads to people who do not need the secret.",
        },
        where: {
          ru: "ls -l secret.txt, колонки владелец и группа. Команда chgrp на учебную группу, где второго пользователя нет. Повтор cat от его имени всё ещё Permission denied.",
          en: "ls -l secret.txt, the owner and group columns. chgrp onto a practice group the second user is not in. cat again as that user is still Permission denied.",
        },
      },
      {
        id: "files-map",
        title: { ru: "Схема на страницу", en: "A one-page map" },
        detail: {
          ru: "Четыре слова на одной странице. Вход: имя, адрес, порт. Идентичность: кто вошёл и есть ли второй фактор. Данные: файл секрета, владелец, кто получает отказ. Журнал: где строка входа. На каждой стрелке контроль своими словами, не название главы.",
          en: "Four words on one page. Entry: name, address, port. Identity: who logged in and whether a second factor exists. Data: the secret file, the owner, who is denied. Log: where the login line is. Each arrow has a control in your own words, not a chapter title.",
        },
        why: {
          ru: "Эта страница потом становится документом аккаунта. Если её нет, облачные роли некуда положить.",
          en: "This page later becomes the account write-up. If it does not exist, the cloud roles have nowhere to sit.",
        },
        where: {
          ru: "map.md, четыре заголовка. Файл лежит в той же папке, что заметки ВМ, не в чате.",
          en: "map.md, four headings. The file sits in the same folder as the VM notes, not in a chat.",
        },
      },
      {
        id: "files-done",
        title: { ru: "Путь закрыт", en: "The path is closed" },
        detail: {
          ru: "Pre-Security это путь TryHackMe про сеть, вход и базу, не про взлом. Закрыт значит, комнаты пути отмечены. Вторую лабораторию не открываешь, пока каждое новое слово со схемы можно показать на том, что ты видел в комнате. Чужие машины пути не входят в задачу.",
          en: "Pre-Security is the TryHackMe path about the network, login, and the basics, not about breaking in. Closed means the path's rooms are marked done. You do not open a second lab until each new word on the map can be shown on something you saw in a room. Other people's machines are not part of the task.",
        },
        why: {
          ru: "Вторая лаба до схемы превращает учёбу в коллекцию комнат. Схема без комнат остаётся пересказом книги.",
          en: "A second lab before the map turns study into a collection of rooms. A map with no rooms stays a retelling of the book.",
        },
        where: {
          ru: "TryHackMe, Pre-Security, прогресс пути 100%. В map.md нет терминов, которых ты не можешь ткнуть в комнате или на своей ВМ.",
          en: "TryHackMe, Pre-Security, path progress at 100%. map.md has no term you cannot point at in a room or on your VM.",
        },
      },
    ],
  },
];
