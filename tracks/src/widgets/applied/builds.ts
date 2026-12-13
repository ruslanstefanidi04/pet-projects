import type { Text } from "./types";

export const builds: Record<string, Text> = {
  qa: {
    ru: "Заметка cases.md по Sauce Demo (standard_user / secret_sauce). Шесть кейсов на вход: верный пароль, пустой, неверный, граница длины. Плюс корзина: пустая, товар добавлен, товар убран. У каждого ожидаемый результат своими словами. Кода нет.",
    en: "A note cases.md for Sauce Demo (standard_user / secret_sauce). Six login cases: the right password, an empty one, a wrong one, a length boundary. Plus the cart: empty, an item added, an item removed. Each has an expected result in your own words. No code.",
  },
  lang: {
    ru: "Файл status.ts. Функция принимает код ответа и возвращает ok или fail. Типы у аргумента и у результата. Слова any нет. Команда npx tsx status.ts печатает оба ответа. Секрета в файле нет.",
    en: "A file status.ts. A function takes a status code and returns ok or fail. The argument and the result have types. The word any is absent. The command npx tsx status.ts prints both answers. The file has no secret.",
  },
  web: {
    ru: "Один клик в Sauce Demo. В DevTools, Network, три строки: метод, адрес, код. В Application, Cookies видно имя cookie входа. В заметке http.md эти строки и одно предложение, чем 200 отличается от 401 и 404.",
    en: "One click in Sauce Demo. In DevTools, Network, three lines: method, address, status. In Application, Cookies, the login cookie name is visible. A note http.md has those lines and one sentence on how 200 differs from 401 and 404.",
  },
  pw: {
    ru: "Один файл теста. Магазин открылся, плохой пароль, на экране текст ошибки. Локатор getByRole или getByLabel. Строки waitForTimeout нет. Команда npx playwright test локально зелёная.",
    en: "One test file. The shop opens, a bad password, the error text is on the screen. The locator is getByRole or getByLabel. There is no waitForTimeout line. npx playwright test is green locally.",
  },
  adv: {
    ru: "LoginPage с методом login(). Фикстура входит один раз. Второй тест вызывает фикстуру и не копирует клики. Три роли не делят один storageState. Два прогона с --workers=4 зелёные. Один мигающий тест разобран в Trace Viewer, причина записана.",
    en: "A LoginPage with a login() method. A fixture logs in once. A second test calls the fixture and does not copy the clicks. Three roles do not share one storageState. Two runs with --workers=4 are green. One flickering test is opened in Trace Viewer, and the cause is written down.",
  },
  api: {
    ru: "Один тест без браузера на учебный API (reqres.in или свой json-server). Проверены код и одно поле JSON. Отдельный тест: пользователь А просит заказ Б и получает отказ, текст в отчёте. Одного 200 нет. Живой магазин не дёргаешь.",
    en: "One test without a browser, against a practice API (reqres.in or your own json-server). The status and one JSON field are checked. A separate test: user A asks for order B and is denied, the text in the report. A bare 200 is not there. You do not hit a live shop.",
  },
  sql: {
    ru: "Учебная PostgreSQL, не база клиента. После создания заказа SELECT показывает одну строку. Повтор того же заказа вторую не создаёт: это делает ограничение, уникальный ключ или проверка в тесте. Запрос в заметке sql.md.",
    en: "A practice PostgreSQL, not a client's database. After an order is created, SELECT shows one row. Repeating the same order does not create a second: a constraint, a unique key, or a check in the test does that. The query is in a note sql.md.",
  },
  system: {
    ru: "Один репозиторий, два теста. Чистая функция считает скидку без браузера. Сквозной тест проходит покупку. README одной фразой: какой файл какой уровень пирамиды. Папки pages, fixtures, tests на месте.",
    en: "One repo, two tests. A pure function calculates a discount with no browser. An end-to-end test walks a purchase. The README says in one line which file is which pyramid level. The folders pages, fixtures, and tests are in place.",
  },
  cicd: {
    ru: "Ветка и pull request. Файл .github/workflows/test.yml запускает тесты на раннере GitHub. Красный прогон виден на странице PR без твоего комментария. Секрет, если он нужен, в Settings, Secrets. В yaml значения нет. Docker задаёт Node и Postgres, не «как на моём Windows».",
    en: "A branch and a pull request. The file .github/workflows/test.yml runs the tests on a GitHub runner. A red run is visible on the PR page without your comment. A secret, if you need one, is in Settings, Secrets. The yaml has no value. Docker sets Node and Postgres, not as on my Windows.",
  },
  extra: {
    ru: "Пять отдельных примеров, не один комбайн. png эталона и маска на прыгающий кусок. Проект Pixel 5 без горизонтальной прокрутки. k6 только на localhost, в заметке p95, доля ошибок и имя запроса. Тест: пользователь А не читает заказ Б, отказ в отчёте. axe на одной странице, кнопка без имени красит прогон. В оффер из этого берёшь одно или два.",
    en: "Five separate examples, not one machine. A baseline png and a mask on the jumping piece. A Pixel 5 project with no horizontal scroll. k6 only against localhost, a note with p95, the error rate, and the request name. A test: user A cannot read order B, the denial in the report. axe on one page, a button with no name turns the run red. The offer keeps one or two of these.",
  },
  ai: {
    ru: "Десять кейсов в репозитории, одна команда их гоняет. Черновик из чата сверяешь этим прогоном: выдуманный API, expect(true).toBe(true) и локатор nth выкинуты. Запретный запрос (написать эксплойт, обойти отказ) получает отказ ассистента, вежливый вредный ответ не проходит.",
    en: "Ten cases in the repo, one command runs them. You check a chat draft with that run: a made-up API, expect(true).toBe(true), and an nth locator are thrown out. A forbidden ask (write an exploit, get around a denial) gets a refusal from the assistant. A polite harmful answer does not pass.",
  },
  market: {
    ru: "Публичный README: как запустить, какую поломку набор ловит, первая строка QA Automation, Playwright. Приложения ты не собирал. В тексте оффера первый кусок: 3-5 красных тестов, или один набор на чужой id, или один workflow. Сборки платформы в тексте нет.",
    en: "A public README: how to run, which break the suite catches, the first line QA Automation, Playwright. You did not build the app. The offer text names the first slice: 3-5 red tests, or one suite on someone else's id, or one workflow. A platform build is not in the text.",
  },
};
