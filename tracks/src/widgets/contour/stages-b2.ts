import type { StageDef } from "./types";

export const stagesB2: StageDef[] = [
  {
    id: "watch",
    index: "10",
    title: { ru: "Сигнал и копия", en: "A signal and a copy" },
    when: { ru: "Недели 28-31", en: "Weeks 28-31" },
    summary: {
      ru: "Сигнал (alarm) следит за одним событием и шлёт письмо, когда оно случилось. Здесь событие: в учебном аккаунте создали пользователя. Копия (backup) это отдельное место, не тот же диск. Лист первого часа это одна страница: какой ключ отозвать, какой доступ закрыть, кого звать, где журнал. Новых инструментов на листе нет.",
      en: "An alarm watches one event and sends mail when it happens. The event here: a user was created in the practice account. A backup is a separate place, not the same disk. The first-hour sheet is one page: which key to revoke, which access to close, who to call, where the log is. The sheet adds no new tools.",
    },
    why: {
      ru: "Журнал без письма читают после беды. Единственная копия рядом с тем, кто её сотрёт, пропадает вместе с журналом. Цель этапа: письмо в ящике после CreateUser, восстановление копии в учебное место прошло, роль приложения копию не удаляет, hour.md пройден на учебном ключе, который ничего боевого не открывает.",
      en: "A log with no mail gets read after the trouble. The only copy next to the party who can erase it disappears with the log. The goal: mail arrives after CreateUser, a restore into a practice place worked, the app role cannot delete the copy, and hour.md was walked on a practice key that opens nothing live.",
    },
    source: {
      label: { ru: "Сигналы CloudWatch", en: "CloudWatch alarms" },
      href: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html",
      note: {
        ru: "Документация CloudWatch, страница Alarm that sends email. Делаешь один alarm на CreateUser. Пачку дашбордов не собираешь.",
        en: "The CloudWatch docs, the page Alarm that sends email. You make one alarm on CreateUser. You do not build a stack of dashboards.",
      },
    },
    practice: {
      label: { ru: "AWS Backup", en: "AWS Backup" },
      href: "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html",
      note: {
        ru: "Документация AWS Backup, What is backup. Копия журнала или диска, Restore в отдельное учебное место, статус Completed. Отказ роли приложения на удаление vault сохраняешь.",
        en: "The AWS Backup docs, What is backup. A copy of the log or the disk, Restore into a separate practice place, status Completed. You save the app role's denial on deleting the vault.",
      },
    },
    topics: [
      {
        id: "watch-mail",
        title: { ru: "Письмо пришло", en: "The mail arrived" },
        detail: {
          ru: "Сигнал (alarm) следит за одним событием и шлёт письмо, когда оно случилось. Событие здесь: в учебном аккаунте создали пользователя. Письмо есть во входящих. Тишина, пока ты сам не откроешь консоль, защитой не считается.",
          en: "An alarm watches one event and sends mail when it happens. The event here: a user was created in the practice account. The mail is in the inbox. Silence until you open the console yourself does not count as a control.",
        },
        why: {
          ru: "Журнал без письма читают после беды. Письмо в тот же час даёт отозвать доступ, пока след свежий.",
          en: "A log with no mail gets read after the trouble. Mail in the same hour lets you revoke access while the trail is fresh.",
        },
        where: {
          ru: "Документация CloudWatch, Alarm that sends email. Консоль, CloudWatch, Alarms, состояние Alarm после CreateUser. Письмо в ящике, тема в watch.md.",
          en: "The CloudWatch docs, Alarm that sends email. The console, CloudWatch, Alarms, the state Alarm after CreateUser. The mail in the inbox, the subject in watch.md.",
        },
      },
      {
        id: "watch-copy",
        title: { ru: "Копия жива", en: "The copy is alive" },
        detail: {
          ru: "Копия (backup) это отдельное место, не тот же диск. Восстановление в учебное место прошло: файл или событие журнала оттуда читается. Роль приложения удалить копию не может, отказ сохранён.",
          en: "A backup is a separate place, not the same disk. A restore into a practice place worked: a file or a log event can be read from there. The app role cannot delete the copy, and the denial is saved.",
        },
        why: {
          ru: "Единственная копия рядом с тем, кто её сотрёт, пропадает вместе с журналом.",
          en: "The only copy next to the party who can erase it disappears together with the log.",
        },
        where: {
          ru: "Консоль, AWS Backup, Backup vaults и Restore jobs, статус Completed. Политика роли приложения без delete на этот vault. Текст отказа в denial-backup.txt.",
          en: "The console, AWS Backup, Backup vaults and Restore jobs, status Completed. The app role policy has no delete on that vault. The denial text in denial-backup.txt.",
        },
      },
      {
        id: "watch-hour",
        title: { ru: "Первый час", en: "The first hour" },
        detail: {
          ru: "Лист на одну страницу, что делать в первый час: какой ключ отозвать, какой доступ закрыть, кого звать, где журнал. Новых инструментов на листе нет, только то, что уже включено.",
          en: "A one-page sheet for the first hour: which key to revoke, which access to close, who to call, where the log is. The sheet has no new tools, only what is already on.",
        },
        why: {
          ru: "В тот час некогда искать меню. Страница с четырьмя строками быстрее справки.",
          en: "In that hour there is no time to hunt through menus. A page with four lines is faster than the help.",
        },
        where: {
          ru: "Файл hour.md. Четыре заголовка: ключ, доступ, кого звать, журнал. Ссылки ведут в vendors.md и trail.md.",
          en: "A file hour.md. Four headings: key, access, who to call, log. The links point at vendors.md and trail.md.",
        },
      },
      {
        id: "watch-drill",
        title: { ru: "Один прогон", en: "One drill" },
        detail: {
          ru: "Прогон это учебный отзыв ключа, который ничего боевого не открывает: учебный access key роли, не ключ клиента и не корень. Идёшь по hour.md и записываешь, сколько минут заняло. Чужие ключи не трогаешь.",
          en: "The drill is a practice revoke of a key that opens nothing live: a practice access key of a role, not a client's key and not the root. You follow hour.md and write down how many minutes it took. You do not touch other people's keys.",
        },
        why: {
          ru: "Страница, по которой ни разу не прошли, в день события окажется с битой ссылкой.",
          en: "A page you never walked will have a broken link on the day of the event.",
        },
        where: {
          ru: "IAM, пользователь или роль, Security credentials, Deactivate на учебном ключе. В hour.md строка: дата и минуты.",
          en: "IAM, the user or the role, Security credentials, Deactivate on the practice key. A line in hour.md: the date and the minutes.",
        },
      },
    ],
  },
  {
    id: "llm",
    index: "11",
    title: { ru: "Свой прототип", en: "Your own prototype" },
    when: { ru: "Недели 32-35", en: "Weeks 32-35" },
    summary: {
      ru: "Прототип это твоя маленькая программа, которая зовёт модель. На схеме пять блоков: пользователь, твой код, провайдер, данные, инструменты. Инструмент это функция в твоём коде, не модель сама. OWASP Top 10 for LLM это список типовых провалов: что уходит наружу, что модель просят сделать, куда девается ключ. Пункт «закрыто» ставишь только если в коде есть проверка. Как ломают, не воспроизводишь.",
      en: "The prototype is your small program that calls a model. The map has five blocks: user, your code, the provider, data, tools. A tool is a function in your code, not the model by itself. The OWASP Top 10 for LLM is a list of typical failures: what leaves, what the model is asked to do, where the key goes. You mark an item closed only when the code has the check. You do not reproduce how people break it.",
    },
    why: {
      ru: "Обещание в промпте «ничего не читай» не граница: следующее сообщение его перебивает. Цель этапа: чтение файла только из allowed/, путь снаружи даёт отказ, подтверждение это кнопка, ключа в гите нет, llm.md отмечает каждый пункт списком «файл» или «не применимо».",
      en: "A promise in the prompt that says read nothing is not a boundary: the next message overrides it. The goal: file reads stay inside allowed/, a path outside is denied, confirmation is a button, the key is not in git, and llm.md marks each list item with a file name or not applicable.",
    },
    source: {
      label: { ru: "OWASP Top 10 for LLM", en: "OWASP Top 10 for LLM" },
      href: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      note: {
        ru: "Страница OWASP Top 10 for LLM. Читаешь определения и последствия. Раздел с примерами атак пропускаешь. Потом ставишь отметку напротив своего файла.",
        en: "The OWASP Top 10 for LLM page. You read the definitions and the impact. You skip the section with attack examples. Then you mark the item against your own file.",
      },
    },
    practice: {
      label: { ru: "Список как чеклист", en: "The list as a checklist" },
      href: "https://genai.owasp.org/llm-top-10/",
      note: {
        ru: "Тот же список на genai.owasp.org/llm-top-10 как бланк. Напротив пункта имя функции в коде или слова «не применимо». Галочка без файла не ставится.",
        en: "The same list on genai.owasp.org/llm-top-10, as the form. Against an item, a function name in the code, or the words not applicable. A check with no file is not allowed.",
      },
    },
    topics: [
      {
        id: "llm-map",
        title: { ru: "Схема прототипа", en: "Prototype map" },
        detail: {
          ru: "Прототип это твоя маленькая программа, которая зовёт модель. На схеме пять блоков: пользователь, твой код, провайдер модели, данные, инструменты. Действие (прочитать файл, отправить письмо) делает твой код. Текст инструкции модели защитой не считается: его можно перебить следующим сообщением.",
          en: "The prototype is your small program that calls a model. The map has five blocks: the user, your code, the model provider, data, tools. An action (read a file, send mail) is performed by your code. Instruction text to the model does not count as a control: the next message can override it.",
        },
        why: {
          ru: "Обещание в промпте «ничего не читай» не граница. Граница это код, который не вызывает чтение.",
          en: "A promise in the prompt that says read nothing is not a boundary. The boundary is code that does not call the read.",
        },
        where: {
          ru: "Файл llm-map.md. OWASP LLM Top 10, определения, не раздел с примерами атак. На стрелке к инструменту имя функции в твоём коде.",
          en: "A file llm-map.md. The OWASP LLM Top 10, the definitions, not the section with attack examples. On the arrow to a tool, the function name in your code.",
        },
      },
      {
        id: "llm-data",
        title: { ru: "Что можно отправить", en: "What may be sent" },
        detail: {
          ru: "Провайдеру модели уходит только учебный текст, который ты сам написал. Чужие персональные данные и боевые ключи в запрос не кладёшь. Секрет не попадает ни в текст запроса, ни в журнал ответов. Если поле нельзя показать в документе, его там нет.",
          en: "Only practice text you wrote yourself goes to the model provider. Other people's personal data and live keys do not go in the request. A secret lands neither in the request text nor in the response log. If a field cannot be shown in the write-up, it is not there.",
        },
        why: {
          ru: "Журнал отладки с ключом внутри это та же утечка, что ключ в гите.",
          en: "A debug log with a key inside is the same leak as a key in git.",
        },
        where: {
          ru: "Код прототипа, место сборки запроса, и файл лога. Поиск по значению секрета пустой. В llm.md одна строка: что разрешено отправлять.",
          en: "The prototype code, the place that builds the request, and the log file. A search for the secret's value is empty. One line in llm.md: what you are allowed to send.",
        },
      },
      {
        id: "llm-tools",
        title: { ru: "Два инструмента", en: "Two tools" },
        detail: {
          ru: "Инструмент это функция, которую вызывает твой код, не модель сама. Первый читает один файл только из разрешённого каталога и отказывает на путь вне его. Второй, если он что-то меняет, ждёт подтверждения кнопкой в интерфейсе. Подтверждение из текста ответа модели не считается. Отказ на путь вне каталога сохраняешь.",
          en: "A tool is a function your code calls, not the model by itself. The first reads one file only from an allowed folder and refuses a path outside it. The second, if it changes something, waits for a button in the UI. A confirmation inside the model's reply does not count. You save the denial for a path outside the folder.",
        },
        why: {
          ru: "Модель можно попросить прочитать соседний файл. Каталог в коде этого не даст, даже если текст ответа уверенный.",
          en: "The model can be asked to read a neighboring file. The folder check in code will not allow it, even if the reply sounds sure.",
        },
        where: {
          ru: "Функция readFile в прототипе: проверка, что путь внутри allowed/. Вызов ../secret возвращает отказ, текст в denial-tool.txt. Кнопка Confirm в интерфейсе, не строка в ответе модели.",
          en: "The readFile function in the prototype: a check that the path stays inside allowed/. A call to ../secret returns a denial, the text in denial-tool.txt. A Confirm button in the UI, not a line in the model reply.",
        },
      },
      {
        id: "llm-pin",
        title: { ru: "Версия и ключ", en: "Version and key" },
        detail: {
          ru: "Идентификатор модели (имя и версия) записан в конфиге, не «последняя, какая есть». Ключа провайдера в репозитории нет, только имя секрета из менеджера. Роль, которой разрешено читать этот секрет, можно отозвать отдельно от остального аккаунта.",
          en: "The model id (name and version) is written in config, not whatever is latest. The provider key is not in the repo, only the secret's name from the manager. The role allowed to read that secret can be revoked on its own, apart from the rest of the account.",
        },
        why: {
          ru: "Смена модели без записи ломает проверки. Ключ в коде нельзя отозвать, не переписав историю гита.",
          en: "A model change with no record breaks the checks. A key in the code cannot be revoked without rewriting git history.",
        },
        where: {
          ru: "Файл config, поле model. README: имя секрета и имя роли. git grep по значению ключа пустой. IAM: деактивация этой роли не трогает админа.",
          en: "The config file, the model field. The README: the secret's name and the role's name. git grep for the key value is empty. IAM: deactivating that role does not touch the admin.",
        },
      },
      {
        id: "llm-doc",
        title: { ru: "Документ против списка", en: "Write-up against the list" },
        detail: {
          ru: "3-4 страницы: владелец прототипа, какие данные уходят, версия модели, два инструмента, где журнал, как отозвать ключ. Напротив пункта OWASP строка «закрыто» только если в коде есть соответствующая проверка. Пункт без кода вычеркнут как не применимо, не как сделано.",
          en: "3-4 pages: the prototype's owner, which data leaves, the model version, two tools, where the log is, how to revoke the key. An OWASP item is marked closed only when the code has the matching check. An item with no code is crossed out as not applicable, not as done.",
        },
        why: {
          ru: "Галочка «закрыто» без функции в репозитории не выдержит вопрос клиента «покажи где».",
          en: "A closed mark with no function in the repo does not survive a client asking where.",
        },
        where: {
          ru: "genai.owasp.org/llm-top-10, список пунктов. Файл llm.md, у каждого пункта имя файла в коде или слово «не применимо».",
          en: "genai.owasp.org/llm-top-10, the list of items. A file llm.md, each item has a file name in the code or the words not applicable.",
        },
      },
    ],
  },
  {
    id: "offer",
    index: "12",
    title: { ru: "Как называешься в заказе", en: "What you call yourself" },
    when: { ru: "Недели 36-37", en: "Weeks 36-37" },
    summary: {
      ru: "Это отдельная профессия: Cybersecurity, defensive. Продаёшь не поиск дыр и не автотесты. Страница заказа это пять строк по аккаунту, который явно дали: кто админ, чего не может роль приложения, имя секрета, какой порт снаружи молчит, где журнал. ASVS здесь список «что должно отказывать», не способ прохода. Пентест в тексте не появляется.",
      en: "This is a separate profession: Cybersecurity, defensive. You do not sell hole-hunting and you do not sell automated tests. The job page is five lines on an account you were explicitly given: who is admin, what the app role cannot do, the secret's name, which port is quiet outside, where the log is. ASVS here is a list of what should deny, not a way through. The word pentest does not appear.",
    },
    why: {
      ru: "Клиент покупает страницу, которую можно сверить с консолью. Обещание «разберу всю компанию» нечем сдать. Цель этапа: offer.md из пяти строк, denial-role.txt рядом, в README только имя секрета, шапка совпадает с LinkedIn. Пока аккаунт не выдан письмом, консоль клиента не открываешь.",
      en: "The client buys a page that can be checked against the console. A promise to review the whole company has nothing you can deliver. The goal: offer.md in five lines, denial-role.txt beside it, the README has only the secret's name, and the headline matches LinkedIn. Until the account is given in writing, you do not open the client's console.",
    },
    source: {
      label: { ru: "OWASP ASVS", en: "OWASP ASVS" },
      href: "https://owasp.org/www-project-application-security-verification-standard/",
      note: {
        ru: "OWASP ASVS, главы про вход, права и секреты. Берёшь пункты как список «здесь должен быть отказ». Способ прохода не выписываешь.",
        en: "OWASP ASVS, the chapters on login, permissions, and secrets. You take the items as a list of where a denial should be. You do not write down a way through.",
      },
    },
    practice: {
      label: { ru: "Страница учебного аккаунта", en: "The practice account page" },
      href: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
      note: {
        ru: "Свой учебный аккаунт, не клиентский. Пять строк в offer.md, каждая кончается именем экрана: IAM, Secrets Manager, Security group, CloudTrail. Строка без экрана не считается.",
        en: "Your practice account, not a client's. Five lines in offer.md, each ending with a screen name: IAM, Secrets Manager, Security group, CloudTrail. A line with no screen does not count.",
      },
    },
    topics: [
      {
        id: "offer-page",
        title: { ru: "Пять строк", en: "Five lines" },
        detail: {
          ru: "Страница заказа это пять строк по аккаунту, который тебе явно дали (сначала это твой учебный): кто админ, чего не может роль приложения, как назван секрет, какой порт снаружи молчит, где журнал. Новых инструментов в этих строках нет.",
          en: "The job page is five lines on an account you were explicitly given (at first that is your practice one): who is admin, what the app role cannot do, the secret's name, which port is quiet outside, where the log is. Those lines add no new tools.",
        },
        why: {
          ru: "Клиент покупает страницу, которую можно сверить с консолью, а не рассказ «я разбираюсь в безопасности».",
          en: "The client buys a page that can be checked against the console, not a story that you know security.",
        },
        where: {
          ru: "Файл offer.md, пять строк. Каждая кончается именем экрана: IAM, Secrets Manager, Security group, CloudTrail.",
          en: "A file offer.md, five lines. Each one ends with a screen name: IAM, Secrets Manager, Security group, CloudTrail.",
        },
      },
      {
        id: "offer-denial",
        title: { ru: "Отказ из консоли", en: "The denial from the console" },
        detail: {
          ru: "Проверка права это отказ узкой роли на чужое: AccessDenied в консоли или CLI. Текст лежит рядом со страницей. Обходить отказ, сканировать и искать обход не нужно. Отказ и есть результат.",
          en: "The permission check is the narrow role's denial on what is not its own: AccessDenied in the console or the CLI. The text sits next to the page. Getting around the denial, scanning, and looking for a bypass are not the task. The denial is the result.",
        },
        why: {
          ru: "Заказчик видит доказательство границы. Взлом ради доказательства ломает сам заказ и закон.",
          en: "The client sees proof of a boundary. Breaking in to prove it breaks the job and the law.",
        },
        where: {
          ru: "denial-role.txt рядом с offer.md. В тексте имя роли и фраза AccessDenied. ASVS, главы про доступ, как список «что должно отказывать», не как инструкция прохода.",
          en: "denial-role.txt next to offer.md. The text has the role name and the phrase AccessDenied. ASVS, the access chapters, as a list of what should deny, not as instructions for getting through.",
        },
      },
      {
        id: "offer-secret",
        title: { ru: "В репозитории только имя", en: "The repo has the name only" },
        detail: {
          ru: "В README имя секрета и кто может отозвать роль, которая его читает. Значения нет ни в файлах, ни в истории коммитов.",
          en: "The README has the secret's name and who can revoke the role that reads it. The value is neither in the files nor in the commit history.",
        },
        why: {
          ru: "Публичный репозиторий с ключом внутри закрывает тебе профиль раньше, чем придёт первый заказ.",
          en: "A public repo with a key inside closes your profile before the first job arrives.",
        },
        where: {
          ru: "GitHub, поиск по коду репозитория: значение пусто, имя секрета находится в README. Команда git log -S значение ничего не печатает.",
          en: "GitHub, code search in the repo: the value is empty, the secret's name is in the README. The command git log -S value prints nothing.",
        },
      },
      {
        id: "offer-nosell",
        title: { ru: "Как пишешь профессию", en: "How you name the profession" },
        detail: {
          ru: "В шапке и в письме одна фраза: Cybersecurity, defensive. Дальше: закрываю роли, секреты и журнал на аккаунте, который ваш. Пентест, поиск дыр, сканирование чужого и сборка платформы в тексте не появляются.",
          en: "The headline and the letter use one line: Cybersecurity, defensive. Then: I close down roles, secrets, and the log on an account that is yours. A pentest, hole-hunting, scanning someone else, and a platform build do not appear in the text.",
        },
        why: {
          ru: "Слово pentest приносит заказы, которые ты не берёшь, и сравнивает тебя с людьми, которые ищут дыры.",
          en: "The word pentest brings jobs you do not take, and compares you to people who hunt for holes.",
        },
        where: {
          ru: "offer.md, блок «как называюсь». Рядом LinkedIn headline и Upwork title, те же слова.",
          en: "offer.md, the block how I name myself. Beside it, the LinkedIn headline and the Upwork title, the same words.",
        },
      },
      {
        id: "offer-first",
        title: { ru: "Первый заказ по кибербезу", en: "The first security job" },
        detail: {
          ru: "Первый оплачиваемый кусок это эта страница на аккаунте, который клиент явно выдал. Не ремонт автотестов (это другая профессия) и не пентест. Больший разбор компании только после сданной страницы.",
          en: "The first paid slice is this page, on an account the client explicitly gave you. Not an automated-test repair (that is the other profession) and not a pentest. A larger review of the company comes only after the page is delivered.",
        },
        why: {
          ru: "Обещание «разберу всю компанию» до первого отзыва нечем закрыть. Страница закрывается за один кусок.",
          en: "A promise to review the whole company before the first review has nothing to close it with. The page closes in one slice.",
        },
        where: {
          ru: "offer.md, последняя строка: объём первого заказа и фраза «аккаунт выдан письмом». Пока письма нет, консоль клиента не открываешь.",
          en: "offer.md, the last line: the size of the first job, and the phrase the account was given in writing. Until that letter exists, you do not open the client's console.",
        },
      },
    ],
  },
];
