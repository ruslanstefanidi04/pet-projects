import type { StageDef } from "./types";

export const stagesA: StageDef[] = [
  {
    id: "qa",
    index: "01",
    title: { ru: "Основа QA", en: "QA base" },
    when: { ru: "Недели 1-2", en: "Weeks 1-2" },
    summary: {
      ru: "QA значит quality assurance: ты заранее решаешь, что считать поломкой, и только потом автоматизируешь. На этом этапе кода нет. Есть учебный магазин и список проверок своими словами.",
      en: "QA means quality assurance: you decide what counts as a break before you automate it. This stage has no code. There is a practice shop and a list of checks in your own words.",
    },
    why: {
      ru: "Автотест без списка случаев проверяет «страница открылась» и пропускает оплату. Цель этапа: заметка с кейсами на вход и корзину Sauce Demo, своими словами, без кода. Этот список на следующих этапах станет тестами.",
      en: "An automated test with no list of cases checks that the page opened and misses payment. The goal: a note of login and cart cases for Sauce Demo, in your own words, with no code. Later stages turn that list into tests.",
    },
    source: {
      label: { ru: "Словарь ISTQB", en: "ISTQB glossary" },
      href: "https://glossary.istqb.org/en/search",
      note: {
        ru: "ISTQB это общий словарь тестировщиков. В поиске на сайте набери термин по-английски и перескажи определение, не копируй.",
        en: "ISTQB is the shared tester dictionary. Search the English term on the site and retell the definition, do not copy it.",
      },
    },
    practice: {
      label: { ru: "Sauce Demo", en: "Sauce Demo" },
      href: "https://www.saucedemo.com/",
      note: {
        ru: "Учебный магазин. Логин standard_user, пароль secret_sauce. Смотри вход, каталог, корзину и Checkout.",
        en: "A practice shop. Login standard_user, password secret_sauce. Look at login, the catalog, the cart, and Checkout.",
      },
    },
    topics: [
      {
        id: "qa-kinds",
        title: { ru: "Пять видов проверки", en: "Five kinds of check" },
        detail: {
          ru: "Smoke: магазин вообще открывается и вход проходит. Regression: после правки старое не сломалось. Integration: две части вместе, корзина и оплата. E2e (end to end): весь путь покупателя. Acceptance: заказчик сказал «оплата прошла», и это видно.",
          en: "Smoke: the shop opens and login works. Regression: an old path still works after a change. Integration: two parts together, cart and payment. E2e means end to end, the whole buyer path. Acceptance: the client said payment works, and you can see that.",
        },
        why: {
          ru: "Слово «тест» ничего не значит в заказе. Клиент просит smoke перед выкладкой или регресс на ночь. Если не различать, ты гоняешь всё подряд и не можешь назвать цену куска.",
          en: "The word test means nothing on a job. A client asks for a smoke run before release or a nightly regression. If you cannot tell them apart, you run everything and cannot price a slice.",
        },
        where: {
          ru: "Словарь ISTQB: smoke testing, regression testing, integration testing, end-to-end testing, acceptance testing. На Sauce Demo smoke это вход и одна карточка товара.",
          en: "ISTQB glossary: smoke testing, regression testing, integration testing, end-to-end testing, acceptance testing. On Sauce Demo, smoke is login plus one product card.",
        },
      },
      {
        id: "qa-bounds",
        title: { ru: "Классы и границы", en: "Classes and boundaries" },
        detail: {
          ru: "Класс эквивалентности: пачка значений, которые ведут себя одинаково. Граница: число на краю правила. Возраст 18-65. Классы: младше, внутри, старше. Границы, которые надо потрогать: 17, 18, 19, 64, 65, 66.",
          en: "An equivalence class is a pile of values that behave the same. A boundary is the number on the edge of a rule. Age 18-65. Classes: under, inside, over. Boundaries to touch: 17, 18, 19, 64, 65, 66.",
        },
        why: {
          ru: "Баг почти всегда сидит на краю, не в середине. 18 пускает, 17 нет. Середина 40 ничего не доказывает.",
          en: "A bug usually sits on the edge, not in the middle. 18 is allowed, 17 is not. The middle value 40 proves nothing.",
        },
        where: {
          ru: "ISTQB: equivalence partitioning, boundary value analysis. В заметке таблица: значение, пускаем или нет, почему.",
          en: "ISTQB: equivalence partitioning, boundary value analysis. In a note, a table: value, allowed or not, why.",
        },
      },
      {
        id: "qa-states",
        title: { ru: "Состояния заказа", en: "Order states" },
        detail: {
          ru: "Состояние это этап жизни заказа: Created, Paid, Shipped, Delivered. Переход это разрешённый шаг между ними. Прыжок из Created сразу в Delivered запрещён: товар не оплачен и не отправлен, а уже «доставлен».",
          en: "A state is a stage in the life of an order: Created, Paid, Shipped, Delivered. A transition is an allowed step between them. A jump from Created straight to Delivered is forbidden: the item was not paid or shipped, yet it says delivered.",
        },
        why: {
          ru: "Такой прыжок в чужом магазине значит, что API принимает любой статус. Это отдельный кейс, не «проверил кнопку».",
          en: "That jump on someone else's shop means the API accepts any status. That is its own case, not a button check.",
        },
        where: {
          ru: "Нарисуй четыре квадрата и стрелки только вперёд. ISTQB: state transition testing. У Sauce Demo статусов заказа нет, рисуешь учебную схему сам.",
          en: "Draw four boxes and arrows that only go forward. ISTQB: state transition testing. Sauce Demo has no order status, so you draw the practice map yourself.",
        },
      },
      {
        id: "qa-cart",
        title: { ru: "Корзина руками", en: "Cart, by hand" },
        detail: {
          ru: "Руками значит без автотеста: кликаешь сам и пишешь, что увидел. Кейсы: добавить, добавить тот же товар ещё раз, удалить, сменить количество, товара нет, обновить страницу и корзина на месте.",
          en: "By hand means no automated test: you click yourself and write what you saw. Cases: add, add the same item again, remove, change quantity, out of stock, reload and the cart is still there.",
        },
        why: {
          ru: "Пока ты не видел корзину глазами, автотест будет проверять не то. Повторное добавление часто ломает счётчик.",
          en: "Until you have seen the cart with your eyes, an automated test checks the wrong thing. Adding twice often breaks the counter.",
        },
        where: {
          ru: "Sauce Demo: Add to cart, корзина справа сверху, поле количества если есть, Remove. Заметка: действие, что стало с числом, что стало с ценой.",
          en: "Sauce Demo: Add to cart, the cart at the top right, the quantity field if it exists, Remove. Note: action, what happened to the count, what happened to the price.",
        },
      },
      {
        id: "qa-done",
        title: { ru: "Пакет кейсов", en: "A case pack" },
        detail: {
          ru: "Пакет это один документ на вход, каталог, корзину, фильтр, оформление. Счастливый путь: всё верно и цель достигнута. Негатив: плохие данные, ждёшь отказ. Граница: край правила. В каждом блоке пакета есть все три, не только счастливый путь.",
          en: "A pack is one document for login, catalog, cart, filter, checkout. The happy path: everything is valid and the goal happens. A negative: bad data, you expect a refusal. A boundary: the edge of a rule. Every block in the pack has all three, not only the happy path.",
        },
        why: {
          ru: "Заказчику ты потом покажешь этот пакет как доказательство, что понимаешь продукт до кода.",
          en: "Later you show this pack to a client as proof you understood the product before the code.",
        },
        where: {
          ru: "Файл в заметке или Markdown. Sauce Demo: Login, Products, сортировка, Cart, Checkout. У входа негатив: пустой пароль и неверный пароль.",
          en: "A note or a Markdown file. Sauce Demo: Login, Products, the sort, Cart, Checkout. On login the negatives are an empty password and a wrong password.",
        },
      },
    ],
  },
  {
    id: "lang",
    index: "02",
    title: { ru: "TypeScript", en: "TypeScript" },
    when: { ru: "Недели 3-6", en: "Weeks 3-6" },
    summary: {
      ru: "TypeScript это JavaScript с типами: ты заранее говоришь, какое поле число, а какое строка. Весь трек на нём. Фронтенд с нуля не учишь. any запрещён: это выключенная проверка.",
      en: "TypeScript is JavaScript with types: you say in advance which field is a number and which is a string. The whole track uses it. You do not learn frontend from scratch. any is forbidden: it turns the check off.",
    },
    why: {
      ru: "Весь трек на этом языке. Фронтенд с нуля не нужен: ты не собираешь магазин, ты проверяешь чужой. Цель этапа: файл .ts, функция по коду ответа возвращает ok или fail, слова any нет, команда npx tsx file.ts его запускает.",
      en: "The whole track uses this language. Frontend from scratch is not needed: you do not build the shop, you check someone else's. The goal: a .ts file, a function that returns ok or fail from a status code, no any, and npx tsx file.ts runs it.",
    },
    source: {
      label: { ru: "Handbook TypeScript", en: "TypeScript handbook" },
      href: "https://www.typescriptlang.org/docs/handbook/intro.html",
      note: {
        ru: "Разделы Everyday Types, Narrowing, More on Functions, Object Types. Generics ищи отдельно: дженерик это тип с параметром, как коробка<T>.",
        en: "Sections Everyday Types, Narrowing, More on Functions, Object Types. Look up Generics separately: a generic is a type with a parameter, a box of T.",
      },
    },
    practice: {
      label: { ru: "Node.js", en: "Node.js" },
      href: "https://nodejs.org/docs/latest/api/synopsis.html",
      note: {
        ru: "Node запускает твой файл без браузера. Команда npx tsx file.ts. Модули в package.json, секреты в .env, не в коде.",
        en: "Node runs your file without a browser. The command is npx tsx file.ts. Modules live in package.json, secrets in .env, not in code.",
      },
    },
    topics: [
      {
        id: "lang-async",
        title: { ru: "Асинхронность", en: "Async" },
        detail: {
          ru: "Запрос к серверу не заканчивается в ту же миллисекунду. Promise это обещание ответа потом. async/await значит «подожди ответ». Если проверить тело до ответа, тест врёт. Отклонённый Promise (rejected) это ошибка сети или код 500: его ловят try/catch, не глотают пустым catch.",
          en: "A request to a server does not finish in the same millisecond. A Promise is a reply that arrives later. async/await means wait for that reply. A check before the reply lies. A rejected Promise is a network error or a 500: you catch it, you do not swallow it with an empty catch.",
        },
        why: {
          ru: "Почти каждый автотест ждёт сеть. Кто не понимает Promise, лечит это паузой в три секунды, и набор мигает.",
          en: "Almost every automated test waits on the network. If you do not understand a Promise, you fix it with a three second pause, and the suite flickers.",
        },
        where: {
          ru: "Handbook: TypeScript handbook, раздел More on Functions и отдельно MDN «Promise». В файле: fetch, await, и ветка catch, которая печатает ошибку, а не молчит.",
          en: "Handbook section More on Functions, and MDN under Promise. In the file: fetch, await, and a catch branch that prints the error instead of staying quiet.",
        },
      },
      {
        id: "lang-types",
        title: { ru: "Ответ типизирован", en: "A typed response" },
        detail: {
          ru: "Тип User описывает поля человека: id, email, role. role это только USER или ADMIN, не любая строка. ApiResponse<T> значит конверт: внутри данные типа T плюс статус. any говорит компилятору «не проверяй». unknown говорит «тут что-то неизвестное, сначала сузь тип».",
          en: "The type User describes a person's fields: id, email, role. role is only USER or ADMIN, not any string. ApiResponse of T means an envelope: data of type T plus a status. any tells the compiler not to check. unknown means something is here, narrow it before use.",
        },
        why: {
          ru: "Если цена пришла строкой, а ты ждал число, тест без типа это проглотит. Тип роняет сборку сразу.",
          en: "If price arrives as a string and you expected a number, a test without a type swallows it. A type fails the build immediately.",
        },
        where: {
          ru: "Handbook: Everyday Types, Unions, Generics. В учебном проекте поиск по слову any должен быть пустым.",
          en: "Handbook: Everyday Types, Unions, Generics. In the practice project a search for the word any should be empty.",
        },
      },
      {
        id: "lang-modules",
        title: { ru: "Модули", en: "Modules" },
        detail: {
          ru: "Модуль это отдельный файл с одной работой. Запрос в одном, проверка ответа в другом, текст ошибки в третьем. package.json список зависимостей. .env файл с адресом API, его не коммитят. Импорт это строка, которой файл берёт функцию из другого.",
          en: "A module is a separate file with one job. The request is in one, the response check in another, the error text in a third. package.json is the list of dependencies. .env holds the API address and is not committed. An import is the line by which a file takes a function from another.",
        },
        why: {
          ru: "Один файл на триста строк нельзя отдать другому человеку. Заказ на каркас как раз про раскладку по файлам.",
          en: "One file of three hundred lines cannot be handed to another person. A frame job is exactly this split.",
        },
        where: {
          ru: "Node docs: Modules. В папке src: client.ts, assert.ts, errors.ts. Рядом package.json и .gitignore со строкой .env.",
          en: "Node docs: Modules. In src: client.ts, assert.ts, errors.ts. Beside them package.json and a .gitignore line for .env.",
        },
      },
      {
        id: "lang-done",
        title: { ru: "Проект без костыля", en: "A project without a crutch" },
        detail: {
          ru: "Костыль здесь: файл, который ты не можешь объяснить вслух, или функция, которую чат написал целиком и ты не правил. Маленький проект: один запрос к публичному учебному API, проверка двух полей, ошибка не проглатывается.",
          en: "A crutch here is a file you cannot explain out loud, or a function the chat wrote whole and you never edited. The small project: one request to a public practice API, a check of two fields, an error that is not swallowed.",
        },
        why: {
          ru: "На созвоне спросят, почему тип такой. Если отвечаешь «так чат сказал», заказа не будет.",
          en: "On a call they ask why the type looks like that. If you answer that the chat said so, there is no job.",
        },
        where: {
          ru: "Запусти npx tsx src/main.ts сам. В README три строки: как поставить, как запустить, какой адрес API.",
          en: "Run npx tsx src/main.ts yourself. The README has three lines: how to install, how to run, which API address.",
        },
      },
    ],
  },
  {
    id: "web",
    index: "03",
    title: { ru: "Браузер и HTTP", en: "Browser and HTTP" },
    when: { ru: "Недели 7-8", en: "Weeks 7-8" },
    summary: {
      ru: "HTTP это разговор браузера с сервером: запрос и ответ. Пока ты не видишь этот разговор в DevTools, Playwright рано: будешь кликать вслепую.",
      en: "HTTP is the conversation between the browser and the server: a request and a response. Until you can see that conversation in DevTools, Playwright is early: you would be clicking blind.",
    },
    why: {
      ru: "Тест на «просто 200» зелёный, когда сервер вернул чужой заказ. Цель этапа: один клик в Sauce Demo разобран в Network на метод, адрес и код, а во вкладке Application, Cookies видно, где лежит вход.",
      en: "A test for a bare 200 is green when the server returned someone else's order. The goal: one click in Sauce Demo is split in Network into method, address, and status, and Application, Cookies shows where the login lives.",
    },
    source: {
      label: { ru: "HTTP на MDN", en: "HTTP on MDN" },
      href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      note: {
        ru: "MDN это справочник веба. Разделы: Methods, Status, Headers, Cookies. CORS ищи отдельно: это правило, с какого сайта браузеру можно читать ответ.",
        en: "MDN is the web reference. Sections: Methods, Status, Headers, Cookies. Look up CORS separately: it is the rule about which site the browser may read a response from.",
      },
    },
    practice: {
      label: { ru: "DevTools", en: "DevTools" },
      href: "https://developer.chrome.com/docs/devtools/overview",
      note: {
        ru: "Chrome: F12 или правый клик, Inspect. Вкладка Network показывает запросы. Вкладка Application, Cookies показывает, где лежит вход.",
        en: "Chrome: F12 or right click, Inspect. The Network tab shows requests. Application, then Cookies, shows where the login lives.",
      },
    },
    topics: [
      {
        id: "web-codes",
        title: { ru: "Коды для теста", en: "Codes a test needs" },
        detail: {
          ru: "Код ответа это трёхзначное число в первой строке ответа. 200 ок, 201 создано, 204 пустое ок. 400 кривой запрос, 401 ты не вошёл, 403 вошёл, но нельзя, 404 нет такого адреса, 409 конфликт (уже занято), 422 поля не прошли проверку, 429 слишком часто, 500 сломался сервер.",
          en: "A status code is the three digit number on the first line of the response. 200 ok, 201 created, 204 empty ok. 400 bad request, 401 you are not signed in, 403 you are signed in but not allowed, 404 no such address, 409 conflict (already taken), 422 the fields failed validation, 429 too often, 500 the server broke.",
        },
        why: {
          ru: "Тест на «просто 200» зелёный, когда сервер вернул чужой заказ или пустое тело. Код говорит, какую ошибку ты ловишь.",
          en: "A test for a plain 200 stays green when the server returned someone else's order or an empty body. The code says which failure you catch.",
        },
        where: {
          ru: "MDN: HTTP response status codes. В DevTools, Network, колонка Status. В заметке напротив каждого кода одна фраза, что должен сделать тест.",
          en: "MDN: HTTP response status codes. In DevTools, Network, the Status column. In a note, one sentence next to each code about what the test should do.",
        },
      },
      {
        id: "web-session",
        title: { ru: "Где сессия", en: "Where the session is" },
        detail: {
          ru: "Сессия это доказательство, что ты уже вошёл. Её кладут в куку (cookie, маленькая запись браузера), в localStorage (хранилище страницы) или в заголовок Authorization. Пока не знаешь, куда именно, автотест не сможет войти второй раз без формы.",
          en: "A session is the proof you already signed in. It sits in a cookie (a small browser record), in localStorage (the page's storage), or in an Authorization header. Until you know which, an automated test cannot sign in a second time without the form.",
        },
        why: {
          ru: "Дорогие тесты каждый раз кликают логин. Дешёвые подставляют сохранённую сессию. Для этого надо увидеть, где она лежит.",
          en: "Expensive tests click login every time. Cheap ones reuse a saved session. For that you have to see where it lives.",
        },
        where: {
          ru: "Sauce Demo после входа: DevTools, Application, Cookies и Local Storage. И Network, запрос login, заголовки ответа Set-Cookie.",
          en: "Sauce Demo after login: DevTools, Application, Cookies and Local Storage. And Network, the login request, response headers Set-Cookie.",
        },
      },
      {
        id: "web-dom",
        title: { ru: "Элемент в DOM", en: "An element in the DOM" },
        detail: {
          ru: "DOM это дерево страницы: кнопки, поля, текст. Роль это кем элемент является для читалки и для Playwright: button, textbox, link. Имя роли это подпись, которую видит человек. XPath это путь вроде /div[3]/button: ломается от любой вёрстки.",
          en: "The DOM is the page tree: buttons, fields, text. A role is what the element is for a screen reader and for Playwright: button, textbox, link. The accessible name is the label a person sees. XPath is a path like /div[3]/button: it breaks when the layout moves.",
        },
        why: {
          ru: "Заказ на мигающие тесты почти всегда из-за xpath и css по номеру. Роль переживает перестановку блоков.",
          en: "A flaky-test job is almost always xpath and css by number. A role survives blocks moving around.",
        },
        where: {
          ru: "DevTools, Elements, выбери кнопку Add to cart. В Console набери Playwright-мысль: роль button, имя Add to cart. Запиши getByRole('button', { name: 'Add to cart' }).",
          en: "DevTools, Elements, select the Add to cart button. The Playwright idea is role button, name Add to cart. Write getByRole('button', { name: 'Add to cart' }).",
        },
      },
      {
        id: "web-done",
        title: { ru: "Разбор магазина", en: "A shop teardown" },
        detail: {
          ru: "Разбор это одна страница: как проходит вход, какой запрос добавляет товар (метод, адрес, код), где сессия, и один красный запрос из Network с твоей догадкой, почему он красный.",
          en: "A teardown is one page: how login works, which request adds an item (method, address, code), where the session is, and one red request from Network with your guess about why it is red.",
        },
        why: {
          ru: "Это чертёж перед Playwright. Без чертежа тесты кликают наугад и не знают, какой API вообще существует.",
          en: "This is the drawing before Playwright. Without it, tests click at random and do not know which API exists.",
        },
        where: {
          ru: "Sauce Demo, DevTools, Network, фильтр Fetch/XHR. Клик Login и Add to cart. Красную строку открой и посмотри Status и Response.",
          en: "Sauce Demo, DevTools, Network, filter Fetch/XHR. Click Login and Add to cart. Open the red row and read Status and Response.",
        },
      },
    ],
  },
];
