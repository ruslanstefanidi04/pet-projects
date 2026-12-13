import type { StageDef } from "./types";

export const stagesA2: StageDef[] = [
  {
    id: "pw",
    index: "04",
    title: { ru: "Playwright", en: "Playwright" },
    when: { ru: "Недели 9-11", en: "Weeks 9-11" },
    summary: {
      ru: "Playwright это программа, которая открывает настоящий браузер и выполняет сценарий: клик, ввод, проверка. Один инструмент на UI. Cypress рядом не открывай, иначе выучишь два диалекта и ни один каркас.",
      en: "Playwright is a program that opens a real browser and runs a scenario: click, type, check. One UI tool. Do not open Cypress beside it, or you learn two dialects and no frame.",
    },
    why: {
      ru: "Это основной инструмент профессии в шапке: QA Automation, Playwright. Цель этапа: один зелёный тест, магазин открылся, плохой пароль даёт ошибку на экране, локатор getByRole, паузы waitForTimeout нет.",
      en: "This is the main tool in the headline: QA Automation, Playwright. The goal: one green test, the shop opens, a bad password shows an error, the locator is getByRole, and there is no waitForTimeout.",
    },
    source: {
      label: { ru: "Документация Playwright", en: "Playwright docs" },
      href: "https://playwright.dev/docs/intro",
      note: {
        ru: "Страницы Installation, Writing tests, Locators, Assertions. Команда старта: npm init playwright@latest.",
        en: "Pages Installation, Writing tests, Locators, Assertions. The start command is npm init playwright@latest.",
      },
    },
    practice: {
      label: { ru: "Написание тестов", en: "Writing tests" },
      href: "https://playwright.dev/docs/writing-tests",
      note: {
        ru: "Локаторы getByRole и getByLabel. Пауза page.waitForTimeout не считается ожиданием.",
        en: "Locators are getByRole and getByLabel. page.waitForTimeout does not count as a wait.",
      },
    },
    topics: [
      {
        id: "pw-loc",
        title: { ru: "Локатор по роли", en: "A role locator" },
        detail: {
          ru: "Локатор это способ найти элемент. getByRole('button', { name: 'Login' }) ищет кнопку, у которой доступное имя Login. getByLabel ищет поле по подписи рядом. CSS .btn-3 и XPath ломаются, когда дизайнер передвинул блок.",
          en: "A locator is how you find an element. getByRole('button', { name: 'Login' }) finds the button whose accessible name is Login. getByLabel finds a field by the text beside it. CSS .btn-3 and XPath break when a designer moves a block.",
        },
        why: {
          ru: "Чужой продукт меняет вёрстку каждый спринт. Роль привязана к тому, что видит человек, поэтому тест живёт дольше.",
          en: "Someone else's product changes layout every sprint. A role is tied to what a person sees, so the test lives longer.",
        },
        where: {
          ru: "Документация Playwright, страница Locators. В тесте Sauce Demo кнопка входа и поле Password. В отчёте npx playwright test --ui видно, какой локатор нашёл элемент.",
          en: "Playwright docs, the Locators page. In the Sauce Demo test, the login button and the Password field. The report from npx playwright test --ui shows which locator found the element.",
        },
      },
      {
        id: "pw-act",
        title: { ru: "Действия", en: "Actions" },
        detail: {
          ru: "Действие это шаг пользователя. click клик, fill ввод текста, selectOption выбор в списке, setInputFiles файл, диалог это window.confirm, новая вкладка это popup. Каждое слово из этого списка должно встретиться хотя бы в одном тесте, даже учебном.",
          en: "An action is a user step. click is a click, fill types text, selectOption picks a list item, setInputFiles sends a file, a dialog is window.confirm, a new tab is a popup. Each word in that list should appear in at least one test, even a practice one.",
        },
        why: {
          ru: "На заказе форма почти никогда не одна кнопка. Если ты умеешь только click и fill, чекбокс и файл ты будешь гуглить в панике.",
          en: "On a job a form is almost never one button. If you only know click and fill, you will search in a panic for a checkbox and a file.",
        },
        where: {
          ru: "Playwright docs: Actions, Downloads, Dialogs. Учебная страница может быть своя html-заготовка, не обязательно Sauce Demo: там нет загрузки файла.",
          en: "Playwright docs: Actions, Downloads, Dialogs. The practice page can be your own html stub. Sauce Demo has no file upload.",
        },
      },
      {
        id: "pw-assert",
        title: { ru: "Проверки Playwright", en: "Playwright assertions" },
        detail: {
          ru: "expect это проверка. toBeVisible ждёт, пока элемент виден. toHaveText ждёт нужный текст. toHaveURL ждёт адрес. Это web-first: Playwright сам повторяет проверку доли секунды, пока страница дорисовывается. Голый if (await locator.isVisible()) проверяет один раз и врёт, если элемент ещё не появился.",
          en: "expect is the check. toBeVisible waits until the element is visible. toHaveText waits for the text. toHaveURL waits for the address. These are web-first: Playwright retries for a fraction of a second while the page finishes drawing. A bare if (await locator.isVisible()) checks once and lies if the element is not there yet.",
        },
        why: {
          ru: "Мигание часто из-за if вместо expect. expect подождёт отрисовку, if нет.",
          en: "Flicker often comes from if instead of expect. expect waits for the paint, if does not.",
        },
        where: {
          ru: "Playwright docs: Assertions, раздел Auto-retrying. В тесте плохого пароля: await expect(page.getByText('Epic sadface')).toBeVisible().",
          en: "Playwright docs: Assertions, the Auto-retrying section. In the bad-password test: await expect(page.getByText('Epic sadface')).toBeVisible().",
        },
      },
      {
        id: "pw-wait",
        title: { ru: "Без слепой паузы", en: "No blind pause" },
        detail: {
          ru: "Слепая пауза это waitForTimeout(3000): тест спит три секунды и надеется, что страница успела. На быстром компьютере зря тратит время, на медленном не дожидается. Ждать надо элемент (expect) или ответ сети: page.waitForResponse с адресом запроса.",
          en: "A blind pause is waitForTimeout(3000): the test sleeps three seconds and hopes the page made it. On a fast machine it wastes time, on a slow one it gives up too soon. Wait for an element (expect) or a network response: page.waitForResponse with the request address.",
        },
        why: {
          ru: "Заказ «почини мигающие тесты» в половине случаев это выкинуть waitForTimeout.",
          en: "Half of a flaky-test job is throwing out waitForTimeout.",
        },
        where: {
          ru: "Поиск по репозиторию: waitForTimeout. Должно быть пусто. Сеть: Playwright docs, страница Network, waitForResponse.",
          en: "Search the repo for waitForTimeout. It should be empty. Network: Playwright docs, the Network page, waitForResponse.",
        },
      },
      {
        id: "pw-shop",
        title: { ru: "20-30 сценариев", en: "20-30 scenarios" },
        detail: {
          ru: "Сценарий это один тест с именем, что проверяешь. Нужны вход, каталог, корзина, оформление. Обязательно неверный пароль, пустая корзина и ошибка оплаты, если на учебном сайте она есть. npx playwright test локально зелёный.",
          en: "A scenario is one test named for what you check. You need login, catalog, cart, checkout. A wrong password, an empty cart, and a payment error are required when the practice site has them. npx playwright test is green locally.",
        },
        why: {
          ru: "Два теста не портфолио. Двадцать показывают, что ты видел негатив, не только счастливый вход.",
          en: "Two tests are not a portfolio. Twenty show you saw the negatives, not only the happy login.",
        },
        where: {
          ru: "Папка tests, файлы login.spec.ts, cart.spec.ts, checkout.spec.ts. Sauce Demo, пользователь standard_user. Отчёт: npx playwright show-report.",
          en: "The tests folder, files login.spec.ts, cart.spec.ts, checkout.spec.ts. Sauce Demo, user standard_user. The report is npx playwright show-report.",
        },
      },
    ],
  },
  {
    id: "adv",
    index: "05",
    title: { ru: "Каркас тестов", en: "Test frame" },
    when: { ru: "Недели 12-15", en: "Weeks 12-15" },
    summary: {
      ru: "Каркас это раскладка, при которой сотый тест пишется так же, как десятый: страницы, фикстуры, роли, свои данные. Двадцать тестов в одном файле это ещё не каркас.",
      en: "A frame is a layout where the hundredth test is written like the tenth: pages, fixtures, roles, their own data. Twenty tests in one file are not a frame yet.",
    },
    why: {
      ru: "Пачка тестов в одном файле разваливается на втором заказе: селектор меняется, и править приходится везде. Цель этапа: вход живёт в LoginPage и фикстуре, второй тест шаги не копирует, три роли не делят один логин.",
      en: "A pile of tests in one file falls apart on the second job: a selector changes and you edit it everywhere. The goal: login lives in LoginPage and a fixture, a second test does not copy the steps, and three roles do not share one login.",
    },
    source: {
      label: { ru: "Best practices", en: "Best practices" },
      href: "https://playwright.dev/docs/best-practices",
      note: {
        ru: "Читай, что тест не должен знать селектор. Селектор живёт в page object.",
        en: "Read that a test should not know a selector. The selector lives in a page object.",
      },
    },
    practice: {
      label: { ru: "Page objects", en: "Page objects" },
      href: "https://playwright.dev/docs/pom",
      note: {
        ru: "POM значит page object model: класс LoginPage с методом login(). Спека только вызывает метод и проверяет результат.",
        en: "POM means page object model: a LoginPage class with a login() method. The spec only calls the method and checks the result.",
      },
    },
    topics: [
      {
        id: "adv-pom",
        title: { ru: "Страница отдельно", en: "Page stays apart" },
        detail: {
          ru: "Page object это класс про одну страницу. Внутри локаторы и действия: login(user, password). Спека (файл *.spec.ts) не содержит getByRole. Она пишет: await loginPage.login(...), потом expect.",
          en: "A page object is a class for one page. Inside it: locators and actions, login(user, password). A spec (a *.spec.ts file) contains no getByRole. It says await loginPage.login(...), then expect.",
        },
        why: {
          ru: "Кнопку переименовали один раз в LoginPage, а не в двадцати спеках. Это и есть работа, которую покупают вместо «напиши ещё тестов».",
          en: "The button is renamed once in LoginPage, not in twenty specs. That is the work people buy instead of \"write more tests\".",
        },
        where: {
          ru: "Playwright docs, страница Page object models. Папки pages/login-page.ts и tests/login.spec.ts. В спеке поиск getByRole пустой.",
          en: "Playwright docs, Page object models. Folders pages/login-page.ts and tests/login.spec.ts. A search for getByRole in the spec is empty.",
        },
      },
      {
        id: "adv-fix",
        title: { ru: "Фикстура входа", en: "A login fixture" },
        detail: {
          ru: "Фикстура это подготовка, которая приходит в тест аргументом. test.extend даёт тебе уже вошедшего пользователя. До теста фикстура логинится, после может закрыть контекст. Шаги входа не копируются в каждый тест.",
          en: "A fixture is setup that arrives in the test as an argument. test.extend gives you a user who is already signed in. Before the test the fixture logs in, after it can close the context. Login steps are not copied into every test.",
        },
        why: {
          ru: "Без фикстуры каждый тест начинает с формы входа, набор медленный, и правка пароля трогает все файлы.",
          en: "Without a fixture every test starts at the login form, the suite is slow, and a password change touches every file.",
        },
        where: {
          ru: "Playwright docs: Fixtures и Authentication. Файл fixtures.ts. В тесте сигнатура ({ page, loggedIn }), не ручной goto на логин.",
          en: "Playwright docs: Fixtures and Authentication. File fixtures.ts. The test signature is ({ page, loggedIn }), not a manual goto to login.",
        },
      },
      {
        id: "adv-roles",
        title: { ru: "Три роли", en: "Three roles" },
        detail: {
          ru: "Роль здесь не актёр, а вид пользователя: гость (не вошёл), обычный пользователь, админ. storageState это сохранённые куки после входа, файл json. У каждой роли в тестах есть одно разрешённое действие и один отказ.",
          en: "A role here is not an actor, it is a kind of user: a guest (not signed in), a normal user, an admin. storageState is the cookies saved after login, a json file. Each role has one allowed action and one denial in the tests.",
        },
        why: {
          ru: "Чужой доступ проверяется разными сессиями, не одним вечным админом. Иначе тест ходит везде и ничего не доказывает.",
          en: "Someone else's access is checked with different sessions, not one eternal admin. Otherwise the test can go everywhere and proves nothing.",
        },
        where: {
          ru: "Playwright docs: Authentication, storageState. Файлы storage/guest.json, user.json, admin.json. Проект с ролями может быть учебный API, у Sauce Demo админа нет.",
          en: "Playwright docs: Authentication, storageState. Files storage/guest.json, user.json, admin.json. A project with roles can be a practice API. Sauce Demo has no admin.",
        },
      },
      {
        id: "adv-iso",
        title: { ru: "Тесты не цепляются", en: "Tests do not chain" },
        detail: {
          ru: "Изоляция: второй тест не нуждается в заказе, который создал первый. Данные уникальные (email с датой или uuid). После прогона их удаляют. Если тесты идут только в порядке файла, это цепочка, и параллельный запуск её рвёт.",
          en: "Isolation: the second test does not need the order the first test created. Data is unique (an email with a time, or a uuid). After the run it is deleted. If tests only pass in file order, that is a chain, and a parallel run snaps it.",
        },
        why: {
          ru: "На CI тесты часто идут пачкой параллельно. Цепочка там красная случайно, и ты чинишь не баг продукта.",
          en: "On CI, tests often run in parallel. A chain goes red at random, and you fix something that is not a product bug.",
        },
        where: {
          ru: "Playwright docs: Parallelism. Запусти npx playwright test --workers=4. Оба прогона зелёные без зависимости от порядка.",
          en: "Playwright docs: Parallelism. Run npx playwright test --workers=4. Both runs are green with no dependence on order.",
        },
      },
      {
        id: "adv-flake",
        title: { ru: "Причина мигания", en: "The flicker cause" },
        detail: {
          ru: "Мигающий тест (flaky) то зелёный, то красный без правки кода. Trace Viewer это плеер: скриншоты, сеть и DOM на каждом шаге. Причина обычно гонка: проверили до ответа сети, или данные от соседа. Ретрай (повтор при падении) прячет причину, это не лечение.",
          en: "A flaky test is green, then red, with no code change. Trace Viewer is a player: screenshots, network, and DOM at each step. The cause is usually a race: you checked before the network reply, or you used a neighbor's data. A retry hides the cause. It is not the fix.",
        },
        why: {
          ru: "Это самый частый первый заказ: набор есть, ему не верят, потому что он красный через раз.",
          en: "This is the most common first job: a suite exists, and nobody trusts it, because it is red every other time.",
        },
        where: {
          ru: "Playwright docs: Trace viewer. В конфиге trace: 'on-first-retry'. Открыть: npx playwright show-trace trace.zip. В заметке одна фраза: какая команда или какой шаг опоздал.",
          en: "Playwright docs: Trace viewer. In the config, trace: 'on-first-retry'. Open with npx playwright show-trace trace.zip. One sentence in a note: which request or which step was late.",
        },
      },
    ],
  },
  {
    id: "api",
    index: "06",
    title: { ru: "API", en: "API" },
    when: { ru: "Недели 16-18", en: "Weeks 16-18" },
    summary: {
      ru: "API это адрес, куда программа шлёт данные без кликов. Проверка API быстрее браузера и ловит то, что кнопка прячет. Статуса 200 мало: смотри тело и права.",
      en: "An API is an address a program sends data to, without clicks. An API check is faster than the browser and catches what a button hides. A 200 is not enough: look at the body and the permissions.",
    },
    why: {
      ru: "Кнопка на экране не доказывает, что сервер закрыл чужой заказ. Цель этапа: один тест без браузера проверяет код и поле тела, а запрос заказа Б от пользователя А сохранён как отказ. Учебный API, не живой магазин.",
      en: "A button on the screen does not prove the server closed someone else's order. The goal: one test without a browser checks the status and a body field, and user A's request for order B is saved as a denial. A practice API, not a live shop.",
    },
    source: {
      label: { ru: "API testing в Playwright", en: "Playwright API testing" },
      href: "https://playwright.dev/docs/api-testing",
      note: {
        ru: "request.newContext, потом get/post, потом expect(response).status и expect(await response.json()).",
        en: "request.newContext, then get or post, then expect(response).status and expect(await response.json()).",
      },
    },
    practice: {
      label: { ru: "Postman", en: "Postman" },
      href: "https://learning.postman.com/docs/getting-started/overview/",
      note: {
        ru: "Postman это окно, где запрос собираешь мышкой: метод, адрес, тело. Сначала так, потом те же кейсы в коде Playwright.",
        en: "Postman is a window where you build a request with the mouse: method, address, body. Do that first, then the same cases in Playwright code.",
      },
    },
    topics: [
      {
        id: "api-reg",
        title: { ru: "Регистрация по кейсам", en: "Sign-up by cases" },
        detail: {
          ru: "Четыре запроса POST на регистрацию или логин учебного API. Верные данные ждут 200 или 201 и поле id. Плохой email ждёт 400 или 422. Занятый email ждёт 409. Пустой пароль ждёт 400. Общий «просто 200» на все четыре не считается.",
          en: "Four POST requests to sign-up or login on a practice API. Valid data expects 200 or 201 and an id field. A bad email expects 400 or 422. A taken email expects 409. An empty password expects 400. A shared plain 200 on all four does not count.",
        },
        why: {
          ru: "Форма на сайте может сказать «ок», а сервер создал пустого пользователя. API-тест видит тело, не надпись.",
          en: "The form on the site can say ok while the server created an empty user. An API test sees the body, not the label.",
        },
        where: {
          ru: "Сначала Postman: метод POST, адрес, JSON тело. Потом файл tests/api/signup.spec.ts. Учебный API любой публичный вроде reqres.in или свой json-server. Чужой боевой магазин не трогай.",
          en: "First Postman: method POST, address, JSON body. Then tests/api/signup.spec.ts. Any public practice API such as reqres.in, or your own json-server. Do not touch a live shop that is not yours.",
        },
      },
      {
        id: "api-shape",
        title: { ru: "Форма ответа", en: "Response shape" },
        detail: {
          ru: "Форма ответа это список обязательных полей и их типов: id число, email строка, price число. Если поля нет или тип другой, тест красный. Повтор того же POST с тем же email не создаёт второго пользователя.",
          en: "The response shape is the list of required fields and their types: id is a number, email is a string, price is a number. If a field is missing or the type differs, the test is red. Repeating the same POST with the same email does not create a second user.",
        },
        why: {
          ru: "Фронт часто терпит лишнее поле. Ломается мобильное приложение или чужой интегратор, который читает price как число.",
          en: "The frontend often tolerates an extra field. A mobile app or another integrator breaks when it reads price as a number.",
        },
        where: {
          ru: "В тесте после response.json() проверь typeof полей. Идемпотентность: два одинаковых POST, в списке пользователей одна запись. Postman, вкладка Tests, или Playwright expect.",
          en: "In the test, after response.json(), check typeof on the fields. Idempotency: two identical POSTs, one user in the list. Postman Tests tab, or Playwright expect.",
        },
      },
      {
        id: "api-authz",
        title: { ru: "Чужой заказ закрыт", en: "Someone else's order stays closed" },
        detail: {
          ru: "Авторизация (authorization) это можно ли уже вошедшему делать действие. Пользователь А берёт id заказа пользователя Б и шлёт GET или DELETE. Ждёшь 403 или 404, не 200 и не тело чужого заказа. Спрятанная кнопка на сайте ничего не доказывает: запрос можно послать мимо интерфейса.",
          en: "Authorization means whether someone who is already signed in may do the action. User A takes user B's order id and sends GET or DELETE. You expect 403 or 404, not 200 and not the other order's body. A hidden button on the site proves nothing: the request can be sent past the UI.",
        },
        why: {
          ru: "Это проверка, за которую платят. Утечка чужого заказа не видна, если ты только кликаешь свои кнопки.",
          en: "This is a check people pay for. A leak of someone else's order is invisible if you only click your own buttons.",
        },
        where: {
          ru: "Два пользователя в учебном API. DevTools или Postman: заголовок Authorization пользователя А, адрес /orders/{id Б}. В тесте Playwright request, не page.click.",
          en: "Two users on a practice API. DevTools or Postman: user A's Authorization header, address /orders/{B's id}. In the Playwright test use request, not page.click.",
        },
      },
      {
        id: "api-contract",
        title: { ru: "Контракт", en: "Contract" },
        detail: {
          ru: "Контракт это договор о форме JSON: какие поля есть и какого они типа. Схема (JSON Schema) это файл с этим договором. Если цена пришла строкой \"10\", а схема говорит number, набор красный. Pact это отдельный инструмент контрактов между двумя командами. На этом этапе хватает одной схемы на один ответ, без поднятия брокера Pact.",
          en: "A contract is the agreement about the JSON shape: which fields exist and what type they are. A JSON Schema is the file with that agreement. If price arrives as the string \"10\" and the schema says number, the suite is red. Pact is a separate tool for contracts between two teams. At this stage one schema for one response is enough. You do not need to run a Pact broker.",
        },
        why: {
          ru: "Бэкенд меняет поле тихо. UI ещё жив, интеграция уже мертва. Схема ловит это в ту же минуту.",
          en: "The backend renames a field quietly. The UI still works, the integration is already dead. A schema catches that in the same minute.",
        },
        where: {
          ru: "Файл schemas/order.json. В тесте библиотека ajv или ручная проверка типов. Документация, которую можно открыть: JSON Schema, страница Understanding JSON Schema. Ссылка Pact ниже для слова, не для установки брокера.",
          en: "File schemas/order.json. In the test, the ajv library or a hand check of types. A doc you can open: JSON Schema, Understanding JSON Schema. The Pact link below is for the word, not for installing a broker.",
        },
        href: "https://docs.pact.io/",
      },
      {
        id: "api-suite",
        title: { ru: "Отдельный набор", en: "A separate suite" },
        detail: {
          ru: "Набор API лежит в своей папке и запускается без браузера: регистрация, вход, каталог, фильтр, корзина, оплата, права. UI-тесты его не импортируют. Команда отдельная, чтобы на PR гонять API чаще, чем тяжёлый браузер.",
          en: "The API suite lives in its own folder and runs without a browser: sign-up, login, catalog, filter, cart, payment, permissions. UI tests do not import it. The command is separate, so a PR can run the API more often than the heavy browser.",
        },
        why: {
          ru: "Браузерный прогон минуты, API секунды. Если они в одной куче, люди перестают запускать оба.",
          en: "A browser run is minutes, the API is seconds. If they sit in one pile, people stop running both.",
        },
        where: {
          ru: "Папка tests/api. В playwright.config.ts два project: api и ui. Команда npx playwright test --project=api.",
          en: "Folder tests/api. In playwright.config.ts two projects: api and ui. The command is npx playwright test --project=api.",
        },
      },
    ],
  },
];
