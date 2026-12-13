import type { Text } from "./types";

export const builds: Record<string, Text> = {
  role: {
    ru: "role.md на одну страницу: зона TL/EM/CTO, что твоё, что нет, кому эскалируешь. Три примера решений за месяц. Без чужих имён, если нельзя.",
    en: "role.md on one page: TL/EM/CTO zone, what is yours, what is not, who you escalate to. Three decision examples from the month. No private names you cannot share.",
  },
  ones: {
    ru: "ones.md: шаблон 1:1 (повестка, блокеры, рост, договорённости). Три короткие записи реальных или учебных сессий. Один конкретный фидбек по факту.",
    en: "ones.md: a 1:1 template (agenda, blockers, growth, agreements). Three short notes from real or practice sessions. One concrete feedback on a fact.",
  },
  hire: {
    ru: "hire.md: scorecard вакансии (must / nice / red flags) и 30-60-90 для новичка. Один пробный экран или разбор чужого резюме по scorecard.",
    en: "hire.md: a role scorecard (must / nice / red flags) and a 30-60-90 for a new hire. One practice screen or resume scored against the card.",
  },
  cadence: {
    ru: "cadence.md: недельный каденс команды (план, демо, ретро, кто фасилитит). Одно ретро с тремя пунктами и владельцами. Расписание на две недели вперёд.",
    en: "cadence.md: the team weekly cadence (plan, demo, retro, who facilitates). One retro with three actions and owners. A schedule for the next two weeks.",
  },
  roadmap: {
    ru: "roadmap.md: доска приоритетов на квартал (сейчас / дальше / потом / нет). Критерий «нет». Три пункта с expected outcome, не с названием задачи.",
    en: "roadmap.md: a quarter priority board (now / next / later / no). The rule for no. Three items with an expected outcome, not a task title.",
  },
  product: {
    ru: "product.md: одна метрика успеха фичи, одна метрика здоровья, discovery-заметки из 5 разговоров или сессий. Гипотеза и как её убьёшь.",
    en: "product.md: one success metric for a feature, one health metric, discovery notes from 5 talks or sessions. A hypothesis and how you would kill it.",
  },
  feature: {
    ru: "feature.md: brief фичи - проблема, пользователь, slice на неделю, DoD, что вне scope. Ссылка на макет или тикет не заменяет brief.",
    en: "feature.md: a feature brief - problem, user, a one-week slice, DoD, out of scope. A mock or ticket link does not replace the brief.",
  },
  tech: {
    ru: "tech.md: один ADR (контекст, решение, последствия) и список долга из пяти пунктов с ценой (риск / часы / блокер). Один пункт закрыт или запланирован.",
    en: "tech.md: one ADR (context, decision, consequences) and a five-item debt list with cost (risk / hours / blocker). One item closed or scheduled.",
  },
  quality: {
    ru: "quality.md: bar ревью в пяти строках и один учебный postmortem (timeline, impact, root cause, actions). Без обвинений по именам.",
    en: "quality.md: a five-line review bar and one practice postmortem (timeline, impact, root cause, actions). No blame by name.",
  },
  stake: {
    ru: "status.md: статус одной страницей (цель, прогресс, риск, просьба). Один шаблон эскалации. Письмо или сообщение стейкхолдеру без воды.",
    en: "status.md: a one-page status (goal, progress, risk, ask). One escalation template. A stakeholder note with no fluff.",
  },
  growth: {
    ru: "growth.md: кусок ladder (3 уровня рядом с ролью) и план роста одного человека на 90 дней (навык, практика, сигнал готовности).",
    en: "growth.md: a ladder slice (3 levels around the role) and a 90-day growth plan for one person (skill, practice, readiness signal).",
  },
  org: {
    ru: "org.md: текущая схема команды и триггер сплита (нагрузка, домен, bus factor). Решение: сплит / platform / пока нет - с датой пересмотра.",
    en: "org.md: the current team map and a split trigger (load, domain, bus factor). A decision: split / platform / not yet - with a review date.",
  },
  ops: {
    ru: "ops.md: 3 OKR или цели квартала, грубый бюджет времени/денег, одно решение build vs buy с критериями. Дата проверки.",
    en: "ops.md: 3 OKRs or quarter goals, a rough time/money budget, one build vs buy decision with criteria. A check date.",
  },
  personal: {
    ru: "os.md: недельный личный каденс лида (фокус, 1:1, письмо, глубокая работа) и журнал из пяти письменных решений.",
    en: "os.md: a weekly personal lead cadence (focus, 1:1s, writing, deep work) and a journal of five written decisions.",
  },
  cases: {
    ru: "cases.md: три кейса по полстраницы - команда, продукт, инцидент. В каждом: ситуация, действие, результат, чему научился.",
    en: "cases.md: three half-page cases - team, product, incident. Each: situation, action, result, what you learned.",
  },
};
