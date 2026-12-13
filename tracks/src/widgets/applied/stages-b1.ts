import type { StageDef } from "./types";

export const stagesB1: StageDef[] = [
  {
    id: "sql",
    index: "07",
    title: { ru: "База", en: "Database" },
    when: { ru: "Недели 19-21", en: "Weeks 19-21" },
    summary: {
      ru: "PostgreSQL это база, где заказы лежат строками в таблицах. ORM (слой вроде Prisma) прячет SQL. Для проверки его мало: ты сам открываешь таблицу и смотришь, создалась ли строка и не задвоилась ли. Только учебная база, не данные клиента.",
      en: "PostgreSQL is a database where orders sit as rows in tables. An ORM (a layer such as Prisma) hides the SQL. It is not enough for a check: you open the table yourself and see whether the row was created and not duplicated. A practice database only, not a client's data.",
    },
    why: {
      ru: "Баг «заказ пропал» часто сидит в строке, а не на экране. Цель этапа: после создания заказа один SELECT в учебной PostgreSQL показывает строку, повтор того же заказа вторую не создаёт. К клиентской базе не подключаешься.",
      en: "The bug the order vanished often sits in a row, not on the screen. The goal: after an order is created, one SELECT on the practice PostgreSQL shows the row, and repeating the same order does not create a second. You do not connect to a client's database.",
    },
    source: {
      label: { ru: "Учебник SQL PostgreSQL", en: "PostgreSQL SQL tutorial" },
      href: "https://www.postgresql.org/docs/current/tutorial-sql.html",
      note: {
        ru: "Главы: Concepts, The SQL Language, далее SELECT, JOIN, GROUP BY, Constraints. psql это консоль, куда пишешь запрос.",
        en: "Chapters: Concepts, The SQL Language, then SELECT, JOIN, GROUP BY, Constraints. psql is the console where you type the query.",
      },
    },
    practice: {
      label: { ru: "node-postgres", en: "node-postgres" },
      href: "https://node-postgres.com/",
      note: {
        ru: "Библиотека pg: из теста один client.query('select ...'). Хост только localhost или docker-сервис tests.",
        en: "The pg library: from a test, one client.query('select ...'). The host is only localhost or a docker service named tests.",
      },
    },
    topics: [
      {
        id: "sql-join",
        title: { ru: "Заказы пользователя", en: "A user's orders" },
        detail: {
          ru: "Таблица users и таблица orders. Связь: orders.user_id равен users.id. JOIN склеивает их в одну выборку: почта человека и его заказы. Без JOIN ты видишь номера и не понимаешь, чьи они.",
          en: "A users table and an orders table. The link: orders.user_id equals users.id. A JOIN glues them into one result: the person's email and their orders. Without a JOIN you see numbers and do not know whose they are.",
        },
        why: {
          ru: "Баг «в кабинете чужие заказы» в базе выглядит как строки с неправильным user_id. Тест это ловит запросом, не глазами в админке.",
          en: "The bug \"the account shows someone else's orders\" looks in the database like rows with the wrong user_id. A test catches that with a query, not with eyes in an admin screen.",
        },
        where: {
          ru: "psql к учебной базе. Запрос: select users.email, orders.id from orders join users on users.id = orders.user_id where users.email = '...'. Документация PostgreSQL, страница tutorial-join.",
          en: "psql against the practice database. Query: select users.email, orders.id from orders join users on users.id = orders.user_id where users.email = '...'. PostgreSQL docs, the tutorial-join page.",
        },
      },
      {
        id: "sql-keys",
        title: { ru: "Ограничения", en: "Constraints" },
        detail: {
          ru: "Ограничение это правило таблицы. PRIMARY KEY уникальный номер строки. FOREIGN KEY: user_id обязан существовать в users. UNIQUE не даёт два одинаковых email. NOT NULL запрещает пустое поле. CHECK не даёт отрицательную цену.",
          en: "A constraint is a table rule. PRIMARY KEY is the unique row number. FOREIGN KEY: user_id must exist in users. UNIQUE blocks two identical emails. NOT NULL forbids an empty field. CHECK forbids a negative price.",
        },
        why: {
          ru: "Если ограничения нет, приложение само должно не пускать мусор и часто не пускает. Тест, который вставляет второй email, показывает, ловит ли это база.",
          en: "If the constraint is missing, the app itself must reject junk, and it often does not. A test that inserts a second email shows whether the database catches it.",
        },
        where: {
          ru: "psql: \\d orders показывает ключи. Документация: DDL Constraints. В тесте второй insert с тем же email ждёт ошибку unique_violation.",
          en: "psql: \\d orders shows the keys. Docs: DDL Constraints. In the test a second insert with the same email expects the unique_violation error.",
        },
      },
      {
        id: "sql-bug",
        title: { ru: "Товар пропал", en: "The item vanished" },
        detail: {
          ru: "Учебный баг: заказ создан, а строки в order_items нет, или количество 0. Ты воспроизводишь это на учебной базе одним сценарием и фиксируешь запрос, который показывает пропажу. Чужую продовую базу не открываешь.",
          en: "A practice bug: the order exists, but there is no row in order_items, or the quantity is 0. You reproduce that on the practice database with one scenario and keep the query that shows the gap. You do not open someone else's production database.",
        },
        why: {
          ru: "Экран может показать «заказ оформлен», а склад пуст. Проверка строки ловит это раньше письма клиента.",
          en: "The screen can say the order is placed while the warehouse is empty. A row check catches that before the client's email.",
        },
        where: {
          ru: "Учебный docker Postgres. После API создания заказа: select count(*) from order_items where order_id = $1. Ноль это красный тест.",
          en: "A practice docker Postgres. After the create-order API: select count(*) from order_items where order_id = $1. Zero is a red test.",
        },
      },
      {
        id: "sql-safe",
        title: { ru: "Только учебная база", en: "Practice database only" },
        detail: {
          ru: "Строка подключения DATABASE_URL указывает на localhost или на сервис в docker-compose с именем tests. В коде есть явная проверка: если хост не из списка учебных, тест падает сразу и ничего не читает.",
          en: "The connection string DATABASE_URL points at localhost or at a docker-compose service named tests. The code checks: if the host is not on the practice list, the test fails immediately and reads nothing.",
        },
        why: {
          ru: "Один скопированный .env клиента стирает или читает боевые заказы. Это не «маленькая ошибка», это конец заказа.",
          en: "One copied client .env wipes or reads live orders. That is not a small mistake. That is the end of the job.",
        },
        where: {
          ru: "Файл .env.example с хостом localhost. В тесте перед connect: assert на hostname. Боевой пароль в репозиторий не клади.",
          en: "File .env.example with host localhost. In the test, before connect, an assert on the hostname. Do not put a live password in the repo.",
        },
      },
      {
        id: "sql-flow",
        title: { ru: "Путь до строки", en: "Path down to the row" },
        detail: {
          ru: "Путь записываешь в пять шагов: клик или API, какой запрос ушёл, какая таблица, какой SQL ты выполнил, какая строка должна появиться. Это карта от кнопки до базы.",
          en: "You write the path in five steps: the click or the API, which request left, which table, which SQL you ran, which row should appear. That is the map from the button to the database.",
        },
        why: {
          ru: "Когда тест красный, ты идёшь по этой карте, а не перезапускаешь его десять раз.",
          en: "When the test is red, you walk this map instead of rerunning it ten times.",
        },
        where: {
          ru: "Заметка рядом с тестом. DevTools Network для запроса, psql для строки. В README теста ссылка на эту заметку.",
          en: "A note next to the test. DevTools Network for the request, psql for the row. The test README links to that note.",
        },
      },
    ],
  },
  {
    id: "system",
    index: "08",
    title: { ru: "Система тестов", en: "Test system" },
    when: { ru: "Недели 22-25", en: "Weeks 22-25" },
    summary: {
      ru: "Пирамида: много быстрых проверок чистых функций, меньше API, мало браузера. Каркас такой, что другой человек добавляет тест без экскурсии по чату.",
      en: "The pyramid: many fast checks of pure functions, fewer API checks, little browser. The frame lets another person add a test without a tour of the chat.",
    },
    why: {
      ru: "Сплошной браузерный набор медленный и мигает. Цель этапа: в одном репозитории чистая функция считает скидку, сквозной тест проходит покупку, README одной фразой говорит, какой тест какой. Другой человек добавляет тест без экскурсии.",
      en: "A suite that is all browser is slow and flickers. The goal: in one repo a pure function calculates a discount, an end-to-end test walks a purchase, and the README says in one line which test is which. Another person adds a test without a tour.",
    },
    source: {
      label: { ru: "Practical test pyramid", en: "Practical test pyramid" },
      href: "https://martinfowler.com/articles/practical-test-pyramid.html",
      note: {
        ru: "Статья Фаулера. Низ пирамиды быстрый и дешёвый, верх медленный. Не переворачивай: не делай всё браузером.",
        en: "Fowler's article. The bottom of the pyramid is fast and cheap, the top is slow. Do not flip it: do not do everything in the browser.",
      },
    },
    practice: {
      label: { ru: "Vitest", en: "Vitest" },
      href: "https://vitest.dev/guide/",
      note: {
        ru: "Vitest гоняет функции без браузера. Команда npx vitest. Им нужен один файл скидки, не весь магазин.",
        en: "Vitest runs functions without a browser. The command is npx vitest. It needs one discount file, not the whole shop.",
      },
    },
    topics: [
      {
        id: "sys-pyramid",
        title: { ru: "Два уровня", en: "Two levels" },
        detail: {
          ru: "Unit-тест проверяет одну функцию в памяти: скидка 10 процентов от 200 это 20. E2e открывает браузер и проходит покупку. Unit не знает про кнопку. E2e не считает формулу скидки заново в десяти местах.",
          en: "A unit test checks one function in memory: a 10 percent discount on 200 is 20. An e2e opens the browser and walks a purchase. The unit test does not know about a button. The e2e does not recompute the discount formula in ten places.",
        },
        why: {
          ru: "Если скидка сломана, unit красный за миллисекунду. E2e скажет только «итог не тот» и ты будешь искать час.",
          en: "If the discount is broken, the unit test is red in a millisecond. The e2e only says the total is wrong, and you search for an hour.",
        },
        where: {
          ru: "Файл src/discount.ts и discount.test.ts на Vitest. Рядом tests/checkout.spec.ts на Playwright. Статья Practical Test Pyramid, рисунок пирамиды.",
          en: "File src/discount.ts and discount.test.ts on Vitest. Beside them tests/checkout.spec.ts on Playwright. The Practical Test Pyramid article, the pyramid picture.",
        },
      },
      {
        id: "sys-layout",
        title: { ru: "Папки каркаса", en: "Frame folders" },
        detail: {
          ru: "Одинаковые места в каждом проекте: tests/e2e, tests/api, src для функций, pages для page object, fixtures для входа. Имя файла говорит, что внутри. Новый тест кладут в ту папку, не в корень.",
          en: "The same places in every project: tests/e2e, tests/api, src for functions, pages for page objects, fixtures for login. The file name says what is inside. A new test goes in that folder, not in the root.",
        },
        why: {
          ru: "Чужой разработчик открывает репозиторий и за пять минут видит, куда добавить кейс. Иначе каркас только у тебя в голове.",
          en: "Another developer opens the repo and in five minutes sees where to add a case. Otherwise the frame exists only in your head.",
        },
        where: {
          ru: "Корень репозитория, README со списком папок в четыре строки. Сверяйся с примером в Playwright docs, страница Best practices.",
          en: "The repo root, a README with the folder list in four lines. Check the example on the Playwright docs page Best practices.",
        },
      },
      {
        id: "sys-data",
        title: { ru: "Свои данные", en: "Its own data" },
        detail: {
          ru: "У прогона своя база или свой префикс email, например qa+дата@example.com. Он не пишет в таблицу, которой пользуется человек. После теста строки с этим префиксом удаляются.",
          en: "A run has its own database or its own email prefix, such as qa+date@example.com. It does not write into a table a person is using. After the test, rows with that prefix are deleted.",
        },
        why: {
          ru: "Общая база с разработчиком даёт случайные красные тесты: он удалил товар, твой тест упал.",
          en: "A database shared with a developer makes random red tests: they deleted a product, your test fell over.",
        },
        where: {
          ru: "docker-compose сервис db-test, порт не тот, что у приложения разработчика. В фикстуре afterEach удаление по префиксу.",
          en: "A docker-compose service db-test, a port that is not the developer's app port. In the fixture, afterEach deletes by the prefix.",
        },
      },
      {
        id: "sys-report",
        title: { ru: "Отчёт без рассказа", en: "A report without a talk" },
        detail: {
          ru: "HTML-отчёт Playwright открывается двойным кликом. В нём имя теста, шаг, скрин при падении. Человек, который тебя не слышал, понимает, что сломалось.",
          en: "The Playwright HTML report opens with a double click. It has the test name, the step, a screenshot on failure. A person who has not heard you understands what broke.",
        },
        why: {
          ru: "На заказе тебя нет в чате ночью. Отчёт это и есть сдача работы.",
          en: "On a job you are not in the chat at night. The report is the delivery.",
        },
        where: {
          ru: "npx playwright test, потом npx playwright show-report. В конфиге reporter: 'html'. Папку playwright-report можно приложить к сдаче.",
          en: "npx playwright test, then npx playwright show-report. In the config, reporter: 'html'. The playwright-report folder can go with the delivery.",
        },
      },
    ],
  },
  {
    id: "cicd",
    index: "09",
    title: { ru: "Docker и CI", en: "Docker and CI" },
    when: { ru: "Недели 26-28", en: "Weeks 26-28" },
    summary: {
      ru: "CI (continuous integration) значит: каждый pull request сам запускает тесты на чужой машине GitHub, не на твоём ноутбуке. Docker собирает одинаковую среду: приложение и PostgreSQL.",
      en: "CI, continuous integration, means every pull request runs the tests on a GitHub machine, not on your laptop. Docker builds the same environment: the app and PostgreSQL.",
    },
    why: {
      ru: "«У меня локально зелёное» клиенту не видно. Цель этапа: pull request сам запускает тесты на раннере GitHub, красный прогон виден на странице PR без твоего рассказа, секреты лежат в Settings, Secrets, не в yaml.",
      en: "Green on my laptop is invisible to the client. The goal: a pull request runs the tests itself on a GitHub runner, a red run is visible on the PR page without you narrating it, and secrets live in Settings, Secrets, not in the yaml.",
    },
    source: {
      label: { ru: "GitHub Actions", en: "GitHub Actions" },
      href: "https://docs.github.com/en/actions/get-started/quickstart",
      note: {
        ru: "Workflow это файл .github/workflows/test.yml. Событие pull_request. Шаг npm test. Красный крест на PR виден без тебя.",
        en: "A workflow is the file .github/workflows/test.yml. The event is pull_request. The step is npm test. A red cross on the PR is visible without you.",
      },
    },
    practice: {
      label: { ru: "Docker", en: "Docker" },
      href: "https://docs.docker.com/get-started/",
      note: {
        ru: "Dockerfile описывает образ. docker compose up поднимает приложение и базу одной командой. Учебный проект, не сервер клиента.",
        en: "A Dockerfile describes an image. docker compose up starts the app and the database with one command. A practice project, not a client's server.",
      },
    },
    topics: [
      {
        id: "ci-git",
        title: { ru: "Ветка и PR", en: "Branch and PR" },
        detail: {
          ru: "Ветка это отдельная линия коммитов, не main. Pull request (PR) это просьба влить ветку. На PR висит проверка. Пока она красная, вливать нельзя. Коммит в main напрямую на учебном репозитории тоже запрети в настройках.",
          en: "A branch is a separate line of commits, not main. A pull request, a PR, asks to merge the branch. A check hangs on the PR. While it is red, merging is not allowed. Also block a direct commit to main on the practice repo.",
        },
        why: {
          ru: "Заказ «повесь тесты на PR» выглядит именно так: красный PR не вливается. Без ветки некуда вешать проверку.",
          en: "The job \"put tests on the PR\" looks exactly like this: a red PR does not merge. Without a branch there is nowhere to hang the check.",
        },
        where: {
          ru: "GitHub: Settings, Branches, rule на main, галка Require status checks. Локально: git checkout -b lesson-ci, git push, кнопка Compare & pull request.",
          en: "GitHub: Settings, Branches, a rule on main, the box Require status checks. Locally: git checkout -b lesson-ci, git push, the button Compare and pull request.",
        },
      },
      {
        id: "ci-linux",
        title: { ru: "Среда прогона", en: "The run environment" },
        detail: {
          ru: "GitHub-раннер это чужой Linux, не твой Windows. Команда, которая зелёная у тебя, падает там из-за другого пути или отсутствия браузера. Образ Docker фиксирует версии Node и Postgres, чтобы «у меня работает» кончилось.",
          en: "A GitHub runner is someone else's Linux, not your Windows. A command that is green for you fails there because of a different path or a missing browser. A Docker image pins Node and Postgres versions, so \"it works on my machine\" ends.",
        },
        why: {
          ru: "Клиент смотрит крест на PR, не твой ноутбук. Среда должна собираться по файлу.",
          en: "The client looks at the cross on the PR, not at your laptop. The environment has to build from a file.",
        },
        where: {
          ru: "Dockerfile и docker-compose.yml в корне. Actions: runs-on: ubuntu-latest и шаг npx playwright install --with-deps.",
          en: "Dockerfile and docker-compose.yml in the root. Actions: runs-on: ubuntu-latest and a step npx playwright install --with-deps.",
        },
      },
      {
        id: "ci-workflow",
        title: { ru: "Прогон на PR", en: "A run on the PR" },
        detail: {
          ru: "Файл workflow запускается на pull_request. Шаги: checkout, setup-node, npm ci, playwright install, npm test. Зелёная галка или красный крест на странице PR. Ты не запускаешь это руками перед сдачей.",
          en: "The workflow file runs on pull_request. Steps: checkout, setup-node, npm ci, playwright install, npm test. A green check or a red cross on the PR page. You do not run this by hand before delivery.",
        },
        why: {
          ru: "Пока тесты живы только у тебя локально, их нет в процессе команды. Первый платный кусок часто ровно этот файл.",
          en: "While the tests live only on your machine, they are not in the team's process. The first paid slice is often exactly this file.",
        },
        where: {
          ru: "Путь .github/workflows/test.yml. Документация GitHub Actions, Quickstart. На PR вкладка Checks.",
          en: "Path .github/workflows/test.yml. GitHub Actions docs, Quickstart. On the PR, the Checks tab.",
        },
      },
      {
        id: "ci-env",
        title: { ru: "Три адреса", en: "Three addresses" },
        detail: {
          ru: "Три среды: local твой ноутбук, CI машина GitHub, и отдельно прод клиента, куда тесты не ходят. Адрес базы и адрес сайта приходят из переменных, не зашиты в тест. Секреты CI лежат в GitHub Settings, Secrets, не в yml.",
          en: "Three environments: local is your laptop, CI is the GitHub machine, and the client's production is separate and tests do not go there. The database address and the site address come from variables, they are not hardcoded. CI secrets live in GitHub Settings, Secrets, not in the yml.",
        },
        why: {
          ru: "Зашитый localhost на раннере ничего не находит. Зашитый прод читает боевых пользователей.",
          en: "A hardcoded localhost finds nothing on the runner. A hardcoded production reads live users.",
        },
        where: {
          ru: "В тесте process.env.BASE_URL. Локально файл .env. В GitHub: Settings, Secrets and variables, Actions. В workflow строка env: BASE_URL.",
          en: "In the test, process.env.BASE_URL. Locally a .env file. On GitHub: Settings, Secrets and variables, Actions. In the workflow, the line env: BASE_URL.",
        },
      },
    ],
  },
];
