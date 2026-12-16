import type { Text } from "./types";

export const builds: Record<string, Text> = {
  aim: {
    ru: "aim.md: одно предложение, зачем ты открыл контур. Что будет лежать на диске, когда контур кончится (файлы, не «я разобрался»). Дата, к которой хочешь закрыть текущий этап, и что будет, если дата сорвётся: этап сужаешь, контур не бросаешь.",
    en: "aim.md: one sentence on why you opened the track. What will sit on disk when the track is done (files, not I get it). The date you want the current stage closed, and what happens if you miss it: you shrink the stage, you do not drop the track.",
  },
  pick: {
    ru: "pick.md: имя одного контура и номер одного этапа на эту неделю. Список вкладок, которые не открываешь, пока этап не закрыт. Одна строка, в какой день садишься.",
    en: "pick.md: the name of one track and the number of one stage for this week. The list of tabs you do not open until that stage is closed. One line for which day you sit down.",
  },
  focus: {
    ru: "focus.md: правило длинного фокуса. Минимум 60 минут на одну тему, без паузы и без чата. Телефон не на столе. Сколько таких блоков в день реально сделаешь (один, редко два). Что делаешь, когда час кончился: встаёшь, а не дробишь его на 25.",
    en: "focus.md: the long-focus rule. At least 60 minutes on one topic, no break and no chat. The phone is not on the desk. How many such blocks you will actually do in a day (one, rarely two). What you do when the hour ends: you stand up, you do not slice it into 25.",
  },
  practice: {
    ru: "practice.md: правило галочки. Галочку ставишь, когда файл этапа существует и в нём есть то, что просит тема. Прочитанная глава без файла галочкой не считается. Один антипример: «я посмотрел видео» и пустая папка.",
    en: "practice.md: the check rule. You check a topic when the stage file exists and it contains what the topic asks. A chapter you read with no file does not count. One bad example: I watched a video, and an empty folder.",
  },
  stuck: {
    ru: "stuck.md: что делаешь, когда этап стоит больше трёх дней. Сузить артефакт вдвое, не открывать другой контур. Одна строка, какой кусок файла сдаёшь сегодня. Кому можно задать один вопрос, если застрял на определении, не на всём этапе.",
    en: "stuck.md: what you do when a stage sits for more than three days. Cut the artifact in half, do not open another track. One line for which piece of the file you hand in today. Who you can ask one question, if you are stuck on a definition, not on the whole stage.",
  },
  week: {
    ru: "week.md: разбор одной недели. Какой файл появился, какая галочка закрыта, что не открывал. Что выкидываешь на следующей неделе (лишний контур, час, который развалился на мелочь, перечитывание). Одна дата следующего сеанса.",
    en: "week.md: a review of one week. Which file appeared, which check closed, what you did not open. What you drop next week (an extra track, an hour that fell apart into scraps, rereading). One date for the next session.",
  },
};
