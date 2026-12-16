import type { Text } from "./types";

export const builds: Record<string, Text> = {
  role: {
    ru: "role.md: граница product ops, PM и проджекта на одном запуске. Таблица DACI: кто решает, кто делает, кого зовут, кого информируют. Пять строк, которые ops не делает (не выбирает ставку, не пишет код, не двигает дату без владельца).",
    en: "role.md: the boundary of product ops, PM, and project management on one launch. A DACI table: who decides, who does the work, who is consulted, who is informed. Five lines ops does not do (does not pick the bet, does not write code, does not move a date without an owner).",
  },
  cadence: {
    ru: "cadence.md: календарь на месяц. Три ритуала (недельный разбор, планирование, ретро) с длительностью, входом и решением на выходе. У каждого ритуала один владелец решения, не «вся команда».",
    en: "cadence.md: a month calendar. Three rituals (weekly review, planning, retro) with length, input, and the decision that must leave the room. Each ritual has one decision owner, not the whole team.",
  },
  board: {
    ru: "board.md: статусы доски (inbox, ready, building, shipped, killed) и что нельзя делать в каждом. Лимит WIP. Скрин учебной доски в Linear или аналоге, где нет сорока карточек «в работе».",
    en: "board.md: board states (inbox, ready, building, shipped, killed) and what is not allowed in each. A WIP limit. A screenshot of a practice board in Linear or an equivalent, with no forty cards in progress.",
  },
  spec: {
    ru: "spec.md: одностраничник одного изменения. Проблема, кто пользователь, метрика успеха, non-goals, открытые вопросы. Внизу вердикт: можно отдавать в сборку или нет, и почему.",
    en: "spec.md: a one-pager for one change. Problem, who the user is, success metric, non-goals, open questions. A verdict at the bottom: ready to build or not, and why.",
  },
  intake: {
    ru: "intake.md: десять сырых фраз (саппорт, сейлз, своё наблюдение). У каждой: шум, баг, или ставка. Правило разбора: кто смотрит очередь и за сколько дней. Без имён клиентов.",
    en: "intake.md: ten raw lines (support, sales, your own note). Each one is noise, a bug, or a bet. A triage rule: who reads the queue and within how many days. No customer names.",
  },
  events: {
    ru: "tracking-plan.md: восемь событий одного сценария. Имя, кто шлёт, свойства, какой вопрос закрывает. Одно событие помечено «не нужно» и почему. Имена в snake_case, без button_click без объекта.",
    en: "tracking-plan.md: eight events for one flow. Name, who sends it, properties, which question it answers. One event marked not needed, and why. Names in snake_case, no button_click without an object.",
  },
  launch: {
    ru: "launch.md: чеклист одного запуска. Флаг, аудитория, текст для саппорта, метрика на 48 часов, откат. Что считается успехом в первый день и кто имеет право выключить.",
    en: "launch.md: a checklist for one launch. Flag, audience, support macro, the metric for 48 hours, rollback. What counts as success on day one and who is allowed to turn it off.",
  },
  review: {
    ru: "review.md: разбор одной недели на страницу. Три числа, одно предложение что изменилось, одно действие. Без набора из двадцати графиков. Рядом ссылка на определение метрики.",
    en: "review.md: a one-page review of one week. Three numbers, one sentence on what changed, one action. Not a stack of twenty charts. A link to the metric definition next to the number.",
  },
  experiment: {
    ru: "experiment.md: одна ставка. Гипотеза, метрика, guardrail, размер, дата убийства. Если теста нет в проде, бумажный план на учебном продукте всё равно с датой, когда флаг снимают.",
    en: "experiment.md: one bet. Hypothesis, metric, guardrail, sample, kill date. If there is no production test, a paper plan on a practice product still has the date the flag comes down.",
  },
  status: {
    ru: "status.md: записка стейкхолдеру на одну страницу. Цель, прогресс, риск, просьба. Без обоев из роадмапа и без «всё идёт по плану», если риска нет в тексте.",
    en: "status.md: a one-page note to a stakeholder. Goal, progress, risk, ask. No roadmap wallpaper and no all is on track if the risk is missing from the text.",
  },
  truth: {
    ru: "sources.md: список источников правды (доска, спеки, метрики, фидбек). У каждого один владелец и что считается копией, которую пора удалить. Пять теневых таблиц или чатов, которые запрещены.",
    en: "sources.md: the list of sources of truth (board, specs, metrics, feedback). Each has one owner and what counts as a copy that should be deleted. Five shadow spreadsheets or chats that are not allowed.",
  },
  case: {
    ru: "case.md: две страницы за квартал. Какой каденс поставил, какой tracking plan, какой запуск прошёл по чеклисту. Ссылки на role.md, cadence.md, tracking-plan.md, launch.md. Что сломалось и что оставил.",
    en: "case.md: two pages for a quarter. Which cadence you installed, which tracking plan, which launch followed the checklist. Links to role.md, cadence.md, tracking-plan.md, launch.md. What broke and what you kept.",
  },
};
