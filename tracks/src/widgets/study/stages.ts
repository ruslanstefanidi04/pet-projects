import type { StageDef } from "./types";

export const stages: StageDef[] = [
  {
    id: "aim",
    index: "01",
    title: { ru: "Цель", en: "The aim" },
    when: { ru: "День 1", en: "Day 1" },
    summary: {
      ru: "Цель учёбы здесь это файл, который можно открыть без тебя. Не «прокачаться» и не сертификат. Контур кончается, когда на диске лежат артефакты этапов, а не когда ты дочитал все ссылки. Одна фраза в начале спасает от коллекции вкладок: зачем этот контур именно тебе и что ты перестанешь делать руками, когда он закрыт. Дата на текущий этап короткая. Если она срывается, кусок режешь, цель не меняешь на новую профессию в тот же день.",
      en: "The aim of study here is a file someone can open without you. Not leveling up and not a certificate. A track ends when the stage artifacts are on disk, not when you have read every link. One sentence at the start saves you from a pile of tabs: why this track is yours and what you will stop doing by hand when it is closed. The date on the current stage is short. If you miss it, you cut the slice, you do not switch professions the same day.",
    },
    why: {
      ru: "Без фразы ты открываешь четыре контура и не закрываешь ни один. Цель: aim.md.",
      en: "Without the sentence you open four tracks and close none. The goal: aim.md.",
    },
    source: {
      label: { ru: "Learning How to Learn", en: "Learning How to Learn" },
      href: "https://www.coursera.org/learn/learning-how-to-learn",
      note: {
        ru: "Курс целиком не проходишь. Возьми мысль: учишься, чтобы вспомнить и сделать, не чтобы ещё раз прочитать.",
        en: "Do not take the whole course. Take this: you study to recall and make, not to read it again.",
      },
    },
    practice: {
      label: { ru: "Scott H. Young", en: "Scott H. Young" },
      href: "https://www.scotthyoung.com/blog/",
      note: {
        ru: "Блог про то, как учить навык до результата, не до знакомого слова. Свою фразу пишешь сам.",
        en: "A blog about learning a skill to a result, not to a familiar word. You write your own sentence.",
      },
    },
    topics: [
      {
        id: "aim-line",
        title: { ru: "Одна фраза", en: "One sentence" },
        detail: {
          ru: "Зачем контур: какую работу ты хочешь уметь показать. Не «стать сильнее в теме». Фраза помещается в одно предложение и называет файл или навык, не чувство.",
          en: "Why this track: which piece of work you want to be able to show. Not get stronger at the topic. The sentence fits in one line and names a file or a skill, not a feeling.",
        },
        why: {
          ru: "Расплывчатая цель не режет лишние вкладки, и неделя уходит на чтение.",
          en: "A vague aim does not cut extra tabs, and the week goes to reading.",
        },
        where: {
          ru: "aim.md, первая строка.",
          en: "aim.md, the first line.",
        },
      },
      {
        id: "aim-done",
        title: { ru: "Что лежит на диске", en: "What sits on disk" },
        detail: {
          ru: "Список файлов, которые контур просит на выходе. Для короткого прохода хватает трёх имён. «Понял тему» в список не входит.",
          en: "The list of files the track asks for at the end. Three names are enough for a short pass. I understood the topic does not go on the list.",
        },
        why: {
          ru: "Иначе конец контура отодвигается каждый раз, когда находишь ещё одну статью.",
          en: "Otherwise the end of the track moves every time you find one more article.",
        },
        where: {
          ru: "aim.md, блок Disk. Имена файлов.",
          en: "aim.md, Disk block. File names.",
        },
      },
      {
        id: "aim-date",
        title: { ru: "Короткая дата", en: "A short date" },
        detail: {
          ru: "Дата закрытия текущего этапа, не всего контура на год. Если дата прошла, а файла нет, следующий шаг записан: какой кусок сдаёшь, а не какой новый контур открываешь.",
          en: "The date you close the current stage, not the whole track for a year. If the date passed and there is no file, the next step is written: which slice you hand in, not which new track you open.",
        },
        why: {
          ru: "Год без даты превращается в «когда-нибудь дочитаю».",
          en: "A year with no date becomes I will finish reading sometime.",
        },
        where: {
          ru: "aim.md, строка Date и строка If missed.",
          en: "aim.md, a Date line and an If missed line.",
        },
      },
    ],
  },
  {
    id: "pick",
    index: "02",
    title: { ru: "Один контур", en: "One track" },
    when: { ru: "День 2", en: "Day 2" },
    summary: {
      ru: "В один день открыт один контур и один этап. Остальные вкладки это не учёба, это меню. Этап не бросают на середине, чтобы «посмотреть, что в соседнем». Соседний контур записывают в список «не сегодня». День посадки назван: не «когда будет время», а конкретный день. Если день сорвался, этап тот же, переносится дата, не набор контуров.",
      en: "One day has one track and one stage open. The other tabs are not study, they are a menu. You do not leave a stage in the middle to see what is next door. The other track goes on a not today list. The day you sit down is named: not when I have time, a real day. If the day slips, the stage stays, the date moves, the set of tracks does not.",
    },
    why: {
      ru: "Четыре начатых этапа и ноль файлов. Цель: pick.md на эту неделю.",
      en: "Four stages started and zero files. The goal: pick.md for this week.",
    },
    source: {
      label: { ru: "Cal Newport", en: "Cal Newport" },
      href: "https://www.calnewport.com/blog/",
      note: {
        ru: "Блог про глубокую работу: одна задача на стол. Не читай архив, возьми правило одного контура.",
        en: "A blog about deep work: one task on the desk. Do not read the archive, take the one-track rule.",
      },
    },
    practice: {
      label: { ru: "Scott H. Young", en: "Scott H. Young" },
      href: "https://www.scotthyoung.com/blog/",
      note: {
        ru: "Как учат один навык до упора. В pick.md имя контура своё, не его список курсов.",
        en: "How to learn one skill all the way. The track name in pick.md is yours, not his course list.",
      },
    },
    topics: [
      {
        id: "pick-one",
        title: { ru: "Имя и номер", en: "Name and number" },
        detail: {
          ru: "Один slug контура и один номер этапа, например 03. Не «продвинусь по всем». Пока файл этого этапа не лежит на диске, следующий номер не открывают.",
          en: "One track slug and one stage number, for example 03. Not I will move on all of them. Until that stage's file is on disk, you do not open the next number.",
        },
        why: {
          ru: "Меню контуров приятнее черновика, и черновик не появляется.",
          en: "The track menu feels better than a draft, and the draft never appears.",
        },
        where: {
          ru: "pick.md, первая строка: контур и этап.",
          en: "pick.md, the first line: track and stage.",
        },
      },
      {
        id: "pick-not",
        title: { ru: "Не сегодня", en: "Not today" },
        detail: {
          ru: "Остальные контуры списком. Это не отказ навсегда, это запрет на эту неделю. Открыть их «на пять минут» считается сменой контура.",
          en: "The other tracks as a list. This is not a forever no, it is a ban for this week. Opening them for five minutes counts as switching tracks.",
        },
        why: {
          ru: "Пять минут превращаются в новый этап без файла по старому.",
          en: "Five minutes become a new stage with no file for the old one.",
        },
        where: {
          ru: "pick.md, блок Not this week.",
          en: "pick.md, Not this week block.",
        },
      },
      {
        id: "pick-day",
        title: { ru: "День посадки", en: "The day you sit" },
        detail: {
          ru: "День и примерное время, когда садишься. Один раз в неделю минимум, лучше два. «Каждый день по часу» не пиши, если на прошлой неделе сел ноль раз.",
          en: "The day and a rough time when you sit down. Once a week at minimum, twice is better. Do not write an hour every day if last week you sat down zero times.",
        },
        why: {
          ru: "План без дня не отличается от желания.",
          en: "A plan with no day is the same as a wish.",
        },
        where: {
          ru: "pick.md, строка When.",
          en: "pick.md, a When line.",
        },
      },
    ],
  },
  {
    id: "focus",
    index: "03",
    title: { ru: "Фокус", en: "Focus" },
    when: { ru: "Дни 3-4", en: "Days 3-4" },
    summary: {
      ru: "На контурах вроде тестов, кибербеза, аффилейта и продакт-опса короткий таймер ломает работу. Спека, цепочка клика, тест или план событий не собираются за 25 минут: на пятой минуте паузы нить уже потеряна. Блок здесь минимум час на одну тему, без почты, без второго контура и без «ещё одной статьи», пока в файле пусто. Таких блоков в день один, редко два. Час кончился, абзац дописали и встали. Дробить час на 25 и 5 для этой учёбы не надо.",
      en: "On tracks like testing, security, affiliate, and product ops a short timer breaks the work. A spec, a click chain, a test, or an event plan does not come together in 25 minutes: by the fifth minute of a break the thread is already gone. A block here is at least an hour on one topic, no mail, no second track, and no one more article while the file is empty. One such block a day, rarely two. The hour ends, you finish the paragraph, and you stand up. Do not slice the hour into 25 and 5 for this kind of study.",
    },
    why: {
      ru: "Два часа «за учёбой» с чатом, и файла нет. Цель: focus.md.",
      en: "Two hours of study with a chat open, and there is no file. The goal: focus.md.",
    },
    source: {
      label: { ru: "Cal Newport - Deep Work", en: "Cal Newport - Deep Work" },
      href: "https://www.calnewport.com/books/deep-work/",
      note: {
        ru: "Длинный кусок без переключения. В focus.md бери час подряд, не короткие заходы.",
        en: "A long stretch without switching. In focus.md take an hour straight, not short visits.",
      },
    },
    practice: {
      label: { ru: "Cal Newport - блог", en: "Cal Newport - blog" },
      href: "https://www.calnewport.com/blog/",
      note: {
        ru: "Зачем не дробить сложную работу. Правило часа и запреты внутри блока пишешь сам.",
        en: "Why you do not chop hard work into bits. You write the hour rule and the bans inside the block yourself.",
      },
    },
    topics: [
      {
        id: "focus-hour",
        title: { ru: "Час на одну тему", en: "An hour on one topic" },
        detail: {
          ru: "Таймер на 60 минут и одно id темы. Внутри нет паузы на ленту и нет второго контура. Ссылку открывают, только если без неё нельзя дописать абзац. 25 минут для этой учёбы слишком мало: контекст спеки, трекера или теста не успевает собраться.",
          en: "A 60-minute timer and one topic id. Inside it there is no feed break and no second track. You open a link only if you cannot finish a paragraph without it. 25 minutes is too short for this study: the context of a spec, a tracker, or a test never assembles.",
        },
        why: {
          ru: "Короткие заходы оставляют черновик из обрывков, и каждый раз начинаешь сначала.",
          en: "Short visits leave a draft of scraps, and you start from zero every time.",
        },
        where: {
          ru: "focus.md, блок Hour. Длина и единственная задача.",
          en: "focus.md, Hour block. Length and the only task.",
        },
      },
      {
        id: "focus-phone",
        title: { ru: "Телефон не на столе", en: "Phone off the desk" },
        detail: {
          ru: "Телефон в другой комнате или экраном вниз в ящике, не «на беззвучном рядом». Мессенджер на компьютере закрыт на весь час. Пауза только после часа: встал, вода, окно. Пять минут посередине не устраивают.",
          en: "The phone is in another room or face down in a drawer, not on silent next to you. The messenger on the computer is closed for the whole hour. The break is only after the hour: stand up, water, a window. You do not take five minutes in the middle.",
        },
        why: {
          ru: "Один взгляд в чат выкидывает из задачи, и час превращается в набор обрывков.",
          en: "One look at chat throws you out of the task, and the hour becomes a pile of scraps.",
        },
        where: {
          ru: "focus.md, блок Away. Куда девается телефон и когда можно встать.",
          en: "focus.md, Away block. Where the phone goes and when you may stand up.",
        },
      },
      {
        id: "focus-stop",
        title: { ru: "Сколько блоков", en: "How many blocks" },
        detail: {
          ru: "Честное число на день: один час. Второй час в тот же день только если первый уже лёг в файл. Три часа в плане на каждый день не пиши, если на прошлой неделе не сел ни разу.",
          en: "An honest number for the day: one hour. A second hour the same day only if the first one already landed in the file. Do not write three hours every day if last week you did not sit down once.",
        },
        why: {
          ru: "Героический вечер сменяется тремя пустыми днями.",
          en: "A heroic evening is followed by three empty days.",
        },
        where: {
          ru: "focus.md, строка Cap.",
          en: "focus.md, a Cap line.",
        },
      },
    ],
  },
  {
    id: "practice",
    index: "04",
    title: { ru: "Практика", en: "Practice" },
    when: { ru: "Дни 5-6", en: "Days 5-6" },
    summary: {
      ru: "Тема закрывается файлом, не прочтением. Ссылка в этапе нужна, чтобы взять определение или приём и сразу положить его в свой md своими словами и своим примером. Галочка до файла врёт следующему тебе: этап зелёный, папка пустая. Перечитывать вчерашний абзац полезно только если потом дописываешь новый кусок. Retrieval practice как раз про это: вспомнил и записал, а не узнал текст глазами. Видео без файла в зачёт не идёт.",
      en: "A topic closes with a file, not with reading. A link on the stage is there so you take a definition or a move and put it into your md in your words and your example. A check before the file lies to the next you: the stage is green, the folder is empty. Rereading yesterday's paragraph helps only if you then write a new piece. Retrieval practice is that: you recalled and wrote, you did not recognize the text with your eyes. A video with no file does not count.",
    },
    why: {
      ru: "Контур «пройден» глазами, показать нечего. Цель: practice.md, правило галочки.",
      en: "The track is done with the eyes, and there is nothing to show. The goal: practice.md, the check rule.",
    },
    source: {
      label: { ru: "Retrieval Practice", en: "Retrieval Practice" },
      href: "https://www.retrievalpractice.org/why-it-works",
      note: {
        ru: "Почему вспомнить и записать сильнее, чем перечитать. В правиле галочки оставь только это.",
        en: "Why recalling and writing beats rereading. Keep only that in the check rule.",
      },
    },
    practice: {
      label: { ru: "Retrieval Practice - сайт", en: "Retrieval Practice - site" },
      href: "https://www.retrievalpractice.org/",
      note: {
        ru: "Примеры заданий. Тебе нужно не их упражнение, а дыра: нет файла, нет галочки.",
        en: "Examples of tasks. You do not need their exercise, you need the hole: no file, no check.",
      },
    },
    topics: [
      {
        id: "practice-file",
        title: { ru: "Сначала файл", en: "File first" },
        detail: {
          ru: "Пустой md создают до чтения длинной ссылки. В него сразу пишут заголовки блоков, которые просит этап. Ссылка заполняет блок, а не заменяет его.",
          en: "You create the empty md before reading a long link. You write the block headings the stage asks for right away. The link fills a block, it does not replace it.",
        },
        why: {
          ru: "Чтение без файла негде остановить, и вкладки копятся.",
          en: "Reading with no file has nowhere to stop, and the tabs pile up.",
        },
        where: {
          ru: "practice.md, блок Order. Два шага: файл, потом ссылка.",
          en: "practice.md, Order block. Two steps: file, then link.",
        },
      },
      {
        id: "practice-check",
        title: { ru: "Галочка после файла", en: "Check after the file" },
        detail: {
          ru: "Галочка стоит, только если в файле есть кусок этой темы: определение своими словами и место, куда смотреть. «Прочитал» галочкой не ставят. Снятая зря галочка хуже пустой.",
          en: "A check is on only if the file has that topic's piece: a definition in your words and the place to look. I read it is not a check. A check you did not earn is worse than an empty one.",
        },
        why: {
          ru: "Зелёный этап при пустой папке, и через неделю нечего продолжать.",
          en: "A green stage and an empty folder, and a week later there is nothing to continue.",
        },
        where: {
          ru: "practice.md, блок Check. Одна фраза правила.",
          en: "practice.md, Check block. One sentence of the rule.",
        },
      },
      {
        id: "practice-more",
        title: { ru: "Больше практики", en: "More practice" },
        detail: {
          ru: "Если в часе осталось время, дописывают пример в файл, а не открывают вторую статью. Второй пример своими данными сильнее второй главы. Видео ставят на паузу на каждом шаге, который надо сделать руками.",
          en: "If the hour still has time, you add an example to the file, you do not open a second article. A second example with your data beats a second chapter. A video is paused on every step you have to do by hand.",
        },
        why: {
          ru: "Ощущение «я в теме» приходит от узнавания текста, не от умения сделать.",
          en: "The feeling of being on the topic comes from recognizing text, not from being able to do it.",
        },
        where: {
          ru: "practice.md, блок Extra. Что делаешь с остатком часа.",
          en: "practice.md, Extra block. What you do with the rest of the hour.",
        },
      },
    ],
  },
  {
    id: "stuck",
    index: "05",
    title: { ru: "Если застрял", en: "If you are stuck" },
    when: { ru: "День 7", en: "Day 7" },
    summary: {
      ru: "Этап, который стоит больше трёх дней, не лечат новым контуром. Его режут пополам: сегодня за час сдаёшь один блок файла, не весь этап. Определение, которое не идёт, спрашивают одним вопросом, а не бросают тему. Стыд «я тупой для этого контура» не пишут в файл. Пишут, какой кусок слишком широкий. После узкого куска галочку ставят только на него, остальные темы этапа ждут следующего часа.",
      en: "A stage that sits for more than three days is not treated with a new track. You cut it in half: today, in an hour, you hand in one block of the file, not the whole stage. A definition that will not land gets one question, you do not drop the topic. I am too stupid for this track does not go in the file. You write which piece is too wide. After the narrow piece you check only that topic, the other topics of the stage wait for the next hour.",
    },
    why: {
      ru: "Застревание маскируют новым стартом, и папка снова пустая. Цель: stuck.md.",
      en: "Being stuck is disguised as a fresh start, and the folder is empty again. The goal: stuck.md.",
    },
    source: {
      label: { ru: "Learning How to Learn", en: "Learning How to Learn" },
      href: "https://www.coursera.org/learn/learning-how-to-learn",
      note: {
        ru: "Про застревание и паузу. Тебе нужен приём «сузить кусок», не конспект курса.",
        en: "On getting stuck and taking a pause. You need the move cut the slice, not course notes.",
      },
    },
    practice: {
      label: { ru: "Cal Newport", en: "Cal Newport" },
      href: "https://www.calnewport.com/blog/",
      note: {
        ru: "Не прыгать в соседнюю задачу, когда текущая твёрдая. В stuck.md запрет на новый контур одной строкой.",
        en: "Do not jump to the next task when the current one is hard. In stuck.md, a one-line ban on a new track.",
      },
    },
    topics: [
      {
        id: "stuck-half",
        title: { ru: "Половина файла", en: "Half the file" },
        detail: {
          ru: "Из артефакта этапа выбирают один блок, который можно дописать за час. Остальные блоки помечают «следующий раз», не удаляют этап. Сдача сегодня это этот блок в файле, не ощущение прогресса.",
          en: "From the stage artifact you pick one block you can finish in an hour. The other blocks are marked next time, you do not delete the stage. Today's delivery is that block in the file, not a feeling of progress.",
        },
        why: {
          ru: "Целый этап не влезает даже в час, и ты не садишься вовсе.",
          en: "The whole stage does not fit even in an hour, and you do not sit down at all.",
        },
        where: {
          ru: "stuck.md, строка Today. Имя блока.",
          en: "stuck.md, a Today line. The block name.",
        },
      },
      {
        id: "stuck-ask",
        title: { ru: "Один вопрос", en: "One question" },
        detail: {
          ru: "Если не идёт определение, вопрос один: что должно быть правдой в файле, чтобы тема считалась сделанной. Не «объясни мне весь этап». Ответ записывают в файл своими словами в том же часе.",
          en: "If a definition will not land, the question is one: what must be true in the file for the topic to count as done. Not explain the whole stage. You write the answer into the file in your words in the same hour.",
        },
        why: {
          ru: "Вопрос на весь этап превращается в ещё одно видео вместо абзаца.",
          en: "A question about the whole stage becomes one more video instead of a paragraph.",
        },
        where: {
          ru: "stuck.md, блок Ask. Формулировка вопроса и куда пишешь ответ.",
          en: "stuck.md, Ask block. The question, and where you write the answer.",
        },
      },
      {
        id: "stuck-nobounce",
        title: { ru: "Не прыгать", en: "Do not bounce" },
        detail: {
          ru: "Новый контур в день застревания запрещён. Соседняя вкладка не лечит пустой файл. Если очень тянет переключиться, это пишут в stuck.md как симптом и остаются на том же этапе.",
          en: "A new track on a stuck day is banned. The tab next door does not fix an empty file. If you badly want to switch, you write that in stuck.md as a symptom and stay on the same stage.",
        },
        why: {
          ru: "Коллекция начатых контуров выглядит как учёба и не оставляет ни одного файла.",
          en: "A collection of started tracks looks like study and leaves not a single file.",
        },
        where: {
          ru: "stuck.md, строка Ban.",
          en: "stuck.md, a Ban line.",
        },
      },
    ],
  },
  {
    id: "week",
    index: "06",
    title: { ru: "Неделя", en: "The week" },
    when: { ru: "День 8", en: "Day 8" },
    summary: {
      ru: "Раз в неделю одна страница: какой файл появился, какая тема закрыта по правилу галочки, какой контур ты не открывал. Дальше что выкидываешь: час, который развалился на мелочь, лишнюю вкладку, перечитывание без новой строки. Дата следующего сеанса ставится сразу, иначе разбор становится дневником. Этот контур после первого прохода не «проходят снова». Его открывают, только если неделя пустая и надо вспомнить правило.",
      en: "Once a week, one page: which file appeared, which topic closed under the check rule, which track you did not open. Then what you drop: an hour that fell apart into scraps, an extra tab, rereading with no new line. The date of the next session is set immediately, otherwise the review becomes a diary. After the first pass you do not take this track again. You open it only when a week is empty and you need the rule back.",
    },
    why: {
      ru: "Без разбора план на семь дней никто не сверяет с папкой. Цель: week.md.",
      en: "Without a review nobody checks the seven-day plan against the folder. The goal: week.md.",
    },
    source: {
      label: { ru: "Retrieval Practice", en: "Retrieval Practice" },
      href: "https://www.retrievalpractice.org/why-it-works",
      note: {
        ru: "Вспомни неделю без подглядывания в контур, потом сверь с папкой. Не пересказывай статьи.",
        en: "Recall the week without peeking at the track, then check the folder. Do not retell the articles.",
      },
    },
    practice: {
      label: { ru: "Cal Newport - Deep Work", en: "Cal Newport - Deep Work" },
      href: "https://www.calnewport.com/books/deep-work/",
      note: {
        ru: "Сверь, сколько полных часов было по факту, не по плану focus.md. Обещание «по 25 минут» вычеркни.",
        en: "Check how many full hours actually happened, not the focus.md plan. Cross out a promise of 25 minutes.",
      },
    },
    topics: [
      {
        id: "week-made",
        title: { ru: "Что появилось", en: "What appeared" },
        detail: {
          ru: "Имена файлов, которые появились или выросли на этой неделе. Рядом номер этапа. Если файла нет, так и написано: ноль. Не «почти дописал».",
          en: "The names of files that appeared or grew this week. The stage number next to them. If there is no file, write zero. Not almost finished.",
        },
        why: {
          ru: "Память завышает неделю, папка нет.",
          en: "Memory inflates the week, the folder does not.",
        },
        where: {
          ru: "week.md, блок Made.",
          en: "week.md, Made block.",
        },
      },
      {
        id: "week-drop",
        title: { ru: "Что выкинуть", en: "What to drop" },
        detail: {
          ru: "Одна вещь, которой не будет на следующей неделе: второй контур, час кусками по 25 минут, статья вместо абзаца. Выкидывают поведение, не цель из aim.md.",
          en: "One thing that will not be there next week: a second track, an hour chopped into 25 minutes, an article instead of a paragraph. You drop a behavior, not the aim from aim.md.",
        },
        why: {
          ru: "Разбор без вычитания только добавляет ритуалы.",
          en: "A review that does not subtract only adds rituals.",
        },
        where: {
          ru: "week.md, строка Drop.",
          en: "week.md, a Drop line.",
        },
      },
      {
        id: "week-next",
        title: { ru: "Следующий сеанс", en: "The next session" },
        detail: {
          ru: "Дата, контур и этап, те же правила, что в pick.md, если неделя не пустая. Если неделя пустая, следующий сеанс это один час на тот же этап, не новый контур. Дата стоит в календаре, не только в файле.",
          en: "Date, track, and stage, the same rules as pick.md, if the week was not empty. If the week was empty, the next session is one hour on the same stage, not a new track. The date is on the calendar, not only in the file.",
        },
        why: {
          ru: "Красивый разбор без даты, и следующая неделя снова пустая.",
          en: "A tidy review with no date, and the next week is empty again.",
        },
        where: {
          ru: "week.md, строка Next.",
          en: "week.md, a Next line.",
        },
      },
    ],
  },
];
