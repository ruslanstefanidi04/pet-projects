import type { Text } from "./types";

export const builds: Record<string, Text> = {
  path: {
    ru: "Файл map.md: браузер, имя, адрес, порт. На стрелке написано, что HTTPS прячет (тело) и что оставляет (адреса, имя, размер). Хост свой или из комнаты Pre-Security. Чужой адрес в файле не появляется.",
    en: "A file map.md: browser, name, address, port. An arrow says what HTTPS hides (the body) and what it leaves (addresses, name, size). The host is yours or from a Pre-Security room. Someone else's address does not appear in the file.",
  },
  login: {
    ru: "Заметка admins.md: почта, GitHub и облако, у каждого MFA и имя админа. Одна сессия отозвана, старая вкладка просит войти снова. В auth.log строка второго пользователя: время, кто, откуда, результат. Пробел помечен словом «нет».",
    en: "A note admins.md: mail, GitHub, and the cloud, each with MFA and the admin's name. One session is revoked, and the old tab asks you to log in again. auth.log has the second user's line: time, who, from where, result. A gap is marked with the word missing.",
  },
  files: {
    ru: "Файл secret.txt на своей ВМ. ls -l показывает владельца и группу. Второй пользователь получает Permission denied, текст в denial.txt. После chgrp отказ тот же. map.md на одну страницу: вход, идентичность, данные, журнал. Pre-Security на 100%.",
    en: "A file secret.txt on your VM. ls -l shows the owner and the group. The second user gets Permission denied, the text in denial.txt. After chgrp the denial is the same. map.md is one page: entry, identity, data, log. Pre-Security is at 100%.",
  },
  host: {
    ru: "К концу этапа на твоей Ubuntu: вход по ключу, в /etc/ssh/sshd_config строка PasswordAuthentication no, попытка без ключа сохранена как Permission denied. sudo ufw status показывает открытым только ssh. С твоего ноутбука на адрес этой ВМ закрытый порт не соединяется. unattended-upgrades включён, в заметке час и как откатить один пакет. Пять строк в cis.md. Чужую машину не проверяешь.",
    en: "By the end, on your Ubuntu: login by key, PasswordAuthentication no in /etc/ssh/sshd_config, a try without the key saved as Permission denied. sudo ufw status shows only ssh open. From your laptop, a closed port on this VM's address does not connect. unattended-upgrades is on, a note has the hour and how to roll one package back. Five lines in cis.md. You do not check someone else's machine.",
  },
  root: {
    ru: "split.md: два столбца, провайдер и ты. Консоль AWS, root, Security credentials: MFA включён, Access keys пусто. Дальше вход только пользователем IAM. Бюджет с порогом и почтой. Второе облако не открыто.",
    en: "split.md: two columns, the provider and you. The AWS console, root, Security credentials: MFA is on, Access keys is empty. After that you sign in only as the IAM user. A budget with a threshold and a mail address. A second cloud is not open.",
  },
  roles: {
    ru: "Три роли в roles.md. В JSON роли приложения нет iam:*. Узкая роль ловит AccessDenied, текст в denial-role.txt. Секрет в Secrets Manager: первая роль читает, вторая нет. git grep по значению пустой. Одно лишнее действие снято, сценарий ещё проходит.",
    en: "Three roles in roles.md. The app role JSON has no iam:*. The narrow role gets AccessDenied, the text in denial-role.txt. The secret is in Secrets Manager: the first role reads it, the second does not. git grep for the value is empty. One extra action is removed, and the scenario still passes.",
  },
  trail: {
    ru: "Security group без правила 0.0.0.0/0 на админский порт. С твоего ноутбука этот порт на своём адресе молчит. CloudTrail, Event history: CreateUser с временем и именем. Роль приложения не удаляет журнал, отказ сохранён. account.md на 2-3 страницы, внизу имена экранов.",
    en: "The security group has no 0.0.0.0/0 rule on the admin port. From your laptop that port on your address is quiet. CloudTrail, Event history: CreateUser with a time and a name. The app role cannot delete the log, and the denial is saved. account.md is 2-3 pages, with screen names at the bottom.",
  },
  assets: {
    ru: "inventory.md: что, где, владелец, зачем, дата на первой строке. Пустой владелец помечен «нет». Контроли CIS 1-7: уже так, дыра или не применимо. Одно лишнее действие снято с роли, сценарий ещё проходит. Файл лежит рядом с account.md.",
    en: "inventory.md: what, where, owner, why, and a date on the first line. An empty owner is marked missing. CIS controls 1-7: already true, a gap, or not applicable. One extra action is off a role, and the scenario still passes. The file sits next to account.md.",
  },
  kev: {
    ru: "kev.md: пять строк по софту своей ВМ, у каждой решение (обновить, закрыть, не применимо) и порядок 1-5. Колонки «как повторить» нет. vendors.md: пять своих сервисов, отзыв, журнал, контакт. Первый пункт порядка сделан, дата стоит. Чужой аккаунт не открыт.",
    en: "kev.md: five lines on software on your VM, each with a decision (update, close, not applicable) and an order 1-5. There is no column for how to repeat it. vendors.md: five services of yours, revoke, log, contact. The first item in the order is done, with a date. Someone else's account is not open.",
  },
  watch: {
    ru: "Один alarm CloudWatch на CreateUser, письмо в ящике, тема в watch.md. AWS Backup: Restore в учебное место, статус Completed, отказ роли приложения в denial-backup.txt. hour.md на четыре строки. Учебный ключ отозван по этому листу, минуты записаны. Боевой ключ не трогаешь.",
    en: "One CloudWatch alarm on CreateUser, mail in the inbox, the subject in watch.md. AWS Backup: Restore into a practice place, status Completed, the app role's denial in denial-backup.txt. hour.md in four lines. A practice key was revoked from that sheet, and the minutes are written down. You do not touch a live key.",
  },
  llm: {
    ru: "Свой прототип: readFile читает только allowed/, путь вне каталога даёт отказ в denial-tool.txt. Подтверждение это кнопка, не фраза в ответе модели. В конфиге имя модели. В README имя секрета, значения в гите нет. llm.md: у пункта OWASP имя файла или «не применимо».",
    en: "Your prototype: readFile reads only inside allowed/, a path outside is denied in denial-tool.txt. Confirmation is a button, not a line in the model reply. The config has the model name. The README has the secret's name, and the value is not in git. llm.md: an OWASP item has a file name or not applicable.",
  },
  offer: {
    ru: "offer.md: пять строк, каждая кончается экраном консоли. Рядом denial-role.txt. В README только имя секрета и кто отзывает роль. Шапка Cybersecurity, defensive, без слова pentest. Последняя строка: первый заказ это эта страница, и только после письма, что аккаунт выдан.",
    en: "offer.md: five lines, each ending with a console screen. denial-role.txt sits beside it. The README has only the secret's name and who revokes the role. The headline is Cybersecurity, defensive, with no word pentest. The last line: the first job is this page, and only after a letter that the account was given.",
  },
};
