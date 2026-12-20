import { jsx as e, jsxs as a, Fragment as pe } from "react/jsx-runtime";
import { useAppApi as Ee, useNotify as je, useNavigate as Oe, useAppInfo as Re, useNavBadge as ze, ChatEmbed as qe } from "@kirocrew/app-sdk";
import { Btn as N, EmptyState as De, MarkdownRenderer as Be } from "@kirocrew/app-sdk/ui";
import { createContext as Fe, useContext as Ke, useState as r, useCallback as ve, useEffect as H, useMemo as Ue } from "react";
const Me = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], Je = {
  uk: {
    "Spent: {credits} credits in {sessions} sessions": "Витрата: {credits} credits у {sessions} сесіях",
    "Earlier launches:": "Попередні запуски:",
    Tasks: "Завдання",
    "Needs attention": "Потребує уваги",
    "Recently finished": "Нещодавно завершені",
    "Mark all seen": "Позначити всі переглянутими",
    "no transcript yet": "записів сесії ще немає",
    Session: "Сесія",
    "Search tasks…": "Пошук завдань…",
    "Search projects…": "Пошук проєктів…",
    Open: "Відкрита",
    "In progress": "В роботі",
    Done: "Виконано",
    Blocked: "Заблокована",
    Cancelled: "Скасовано",
    "{done} of {total} done": "виконано {done} з {total}",
    "no tasks": "завдань немає",
    "Could not load data: {error}": "Не вдалося завантажити дані: {error}",
    "Opening folders…": "Відкриваю папки…",
    home: "домашня",
    "↑ up": "↑ вгору",
    "no folders inside": "всередині немає папок",
    "Choose this folder": "Обрати цю папку",
    "Standalone tasks": "Окремі завдання",
    "Project created": "Проєкт створено",
    "Task created": "Завдання створено",
    "New project": "Новий проєкт",
    "New task": "Нове завдання",
    Name: "Назва",
    "For example, Payments": "Наприклад, Payments",
    "Colour and icon": "Колір і іконка",
    "Project folder": "Папка проєкту",
    change: "змінити",
    "Create project": "Створити проєкт",
    "Title *": "Заголовок *",
    "What needs to be done": "Що потрібно зробити",
    Project: "Проєкт",
    "Short text (the description can be generated from it)": "Короткий текст (за ним можна згенерувати опис)",
    "IDA-1234 (optional)": "IDA-1234 (необов'язково)",
    "Create task": "Створити завдання",
    "No projects yet": "Проєктів ще немає",
    "Drag a project card onto another to change the order.": "Перетягніть картку проєкту на іншу, щоб змінити порядок.",
    "no folder, launched in the home folder": "без папки, запускаються в домашній",
    "Settings saved": "Налаштування збережено",
    "Delete project “{name}”?": "Видалити проєкт «{name}»?",
    "Project deleted": "Проєкт видалено",
    "Project settings": "Налаштування проєкту",
    "Close (Esc)": "Закрити (Esc)",
    "(will be changed)": "(буде змінено)",
    "Change folder": "Змінити папку",
    "Cancel choice": "Скасувати вибір",
    "Project tasks will move to the new folder. Sessions already running stay in the old one.": "Завдання проєкту переїдуть до нової папки. Вже запущені сесії лишаться в попередній.",
    Save: "Зберегти",
    Cancel: "Скасувати",
    "Delete project": "Видалити проєкт",
    "You can delete it once the project has no tasks ({count})": "Видалити можна, коли в проєкті немає завдань ({count})",
    "← All projects": "← Усі проєкти",
    All: "Усі",
    Close: "Закрити",
    "No tasks with this status": "Немає завдань з таким статусом",
    "No tasks match the search": "Немає завдань, що відповідають пошуку",
    "Isolate in a git worktree": "Ізолювати у git worktree",
    "Its own folder and branch, so tasks of one project run in parallel.": "Окрема папка і гілка, тож завдання одного проєкту можна вести паралельно.",
    "Start after:": "Почати після:",
    "nothing: start by hand or by schedule": "нічого: запуск вручну або за розкладом",
    "Reply sent": "Відповідь надіслано",
    "Answer the agent (Enter)": "Відповісти агенту (Enter)",
    "Reply to the agent →": "Відповісти агенту →",
    "Session missing": "Сесію видалено",
    Worktree: "Worktree",
    "{n} commits past the base": "комітів понад базу: {n}",
    "uncommitted changes": "є незакомічені зміни",
    clean: "чисто",
    "folder removed": "папку видалено",
    "Open merge request": "Відкрити merge request",
    "Remove worktree": "Видалити worktree",
    "Merge request opened": "Merge request створено",
    "Worktree removed": "Worktree видалено",
    "No tasks yet": "Завдань ще немає",
    "Status updated": "Статус оновлено",
    "Task moved": "Завдання перенесено",
    Saved: "Збережено",
    "Note added": "Нотатку додано",
    "Description approved": "Опис затверджено",
    Standalone: "Окремі",
    "Summary: {summary}": "Підсумок: {summary}",
    "Description not approved": "Опис не затверджено",
    "Open the session this task runs in": "Відкрити сесію, у якій працює це завдання",
    "Open session →": "Відкрити сесію →",
    collapse: "згорнути",
    details: "докладніше",
    Status: "Статус",
    "Reason for blocking (Enter to save)": "Причина блокування (Enter — зберегти)",
    Block: "Заблокувати",
    "Reason: {reason}": "Причина: {reason}",
    "move…": "перенести…",
    "Session summary": "Підсумок сесії",
    "Copy summary": "Копіювати підсумок",
    "Summary copied": "Підсумок скопійовано",
    Description: "Опис",
    "Not approved yet": "Ще не затверджено",
    edit: "редагувати",
    Draft: "Чернетка",
    "Write a description or generate a draft": "Напишіть опис або згенеруйте чернетку",
    Generate: "Згенерувати",
    "Approve description": "Затвердити опис",
    "New draft (overwrite description)": "Нова чернетка (перезаписати опис)",
    "Draft ready": "Чернетку готово",
    "Progress notes": "Нотатки про хід роботи",
    "no notes yet: the session writes them as it goes": "нотаток ще немає: сесія пише їх під час роботи",
    "Add a note (Enter)": "Додати нотатку (Enter)",
    Add: "Додати",
    Launch: "Запуск",
    "Without a project it launches in the home folder.": "Без проєкту запускається в домашній папці.",
    "Launch in a new session": "Запустити в новій сесії",
    "approve the description first": "спочатку затвердіть опис",
    "at time:": "за часом:",
    Schedule: "Запланувати",
    "Schedule saved": "Розклад збережено",
    clear: "зняти",
    "Schedule cleared": "Розклад знято",
    "Delete task": "Видалити завдання",
    "Task deleted": "Завдання видалено",
    "Name (edit)": "Назва",
    "Session launched": "Сесію запущено",
    "Session state:": "Стан сесії:",
    "Session:": "Сесія:",
    Thinking: "Думає",
    "Latest activity first": "Спочатку нещодавно активні",
    "Blocked: needs approval": "Заблоковано: чекає підтвердження",
    "Agent asked a question": "Агент запитав",
    "Waiting for you": "Чекає на вас",
    Usage: "Витрата",
    "{credits} credits · {turns} turns · {steps} steps · {minutes} min": "{credits} credits · {turns} ходів · {steps} кроків · {minutes} хв",
    "context ≈ {tokens} tokens (estimate)": "контекст ≈ {tokens} токенів (оцінка)",
    "Credits are KiroCrew units, not tokens.": "Credits — одиниці KiroCrew, а не токени.",
    "no usage data for this session": "даних про витрату для цієї сесії немає",
    "loading…": "завантажую…",
    Language: "Мова",
    "Task Dashboard": "Task Dashboard"
  },
  ru: {
    "Spent: {credits} credits in {sessions} sessions": "Расход: {credits} credits в {sessions} сессиях",
    "Earlier launches:": "Предыдущие запуски:",
    Tasks: "Задачи",
    "Needs attention": "Требует внимания",
    "Recently finished": "Недавно завершённые",
    "Mark all seen": "Отметить все просмотренными",
    "no transcript yet": "записей сессии пока нет",
    Session: "Сессия",
    "Search tasks…": "Поиск задач…",
    "Search projects…": "Поиск проектов…",
    Open: "Открыта",
    "In progress": "В работе",
    Done: "Выполнено",
    Blocked: "Заблокирована",
    Cancelled: "Отменено",
    "{done} of {total} done": "выполнено {done} из {total}",
    "no tasks": "задач нет",
    "Could not load data: {error}": "Не удалось загрузить данные: {error}",
    "Opening folders…": "Открываю папки…",
    home: "домашняя",
    "↑ up": "↑ наверх",
    "no folders inside": "внутри нет папок",
    "Choose this folder": "Выбрать эту папку",
    "Standalone tasks": "Точечные задачи",
    "Project created": "Проект создан",
    "Task created": "Задача создана",
    "New project": "Новый проект",
    "New task": "Новая задача",
    Name: "Название",
    "For example, Payments": "Например, Payments",
    "Colour and icon": "Цвет и иконка",
    "Project folder": "Папка проекта",
    change: "сменить",
    "Create project": "Создать проект",
    "Title *": "Заголовок *",
    "What needs to be done": "Что нужно сделать",
    Project: "Проект",
    "Short text (the description can be generated from it)": "Короткий текст (описание можно сгенерировать по нему)",
    "IDA-1234 (optional)": "IDA-1234 (необязательно)",
    "Create task": "Создать задачу",
    "No projects yet": "Проектов пока нет",
    "Drag a project card onto another to change the order.": "Перетащите карточку проекта на другую, чтобы поменять порядок.",
    "no folder, launched in the home folder": "без папки, запускаются в домашней",
    "Settings saved": "Настройки сохранены",
    "Delete project “{name}”?": "Удалить проект «{name}»?",
    "Project deleted": "Проект удалён",
    "Project settings": "Настройки проекта",
    "Close (Esc)": "Закрыть (Esc)",
    "(will be changed)": "(будет изменена)",
    "Change folder": "Сменить папку",
    "Cancel choice": "Отмена выбора",
    "Project tasks will move to the new folder. Sessions already running stay in the old one.": "Задачи проекта переедут в новую папку. Уже запущенные сессии останутся в прежней.",
    Save: "Сохранить",
    Cancel: "Отмена",
    "Delete project": "Удалить проект",
    "You can delete it once the project has no tasks ({count})": "Удалить можно, когда в проекте нет задач ({count})",
    "← All projects": "← Все проекты",
    All: "Все",
    Close: "Закрыть",
    "No tasks with this status": "Нет задач с таким статусом",
    "No tasks match the search": "Нет задач, подходящих под поиск",
    "Isolate in a git worktree": "Изолировать в git worktree",
    "Its own folder and branch, so tasks of one project run in parallel.": "Своя папка и ветка, чтобы задачи одного проекта можно было вести параллельно.",
    "Start after:": "Начать после:",
    "nothing: start by hand or by schedule": "ничего: запуск вручную или по расписанию",
    "Reply sent": "Ответ отправлен",
    "Answer the agent (Enter)": "Ответить агенту (Enter)",
    "Reply to the agent →": "Ответить агенту →",
    "Session missing": "Сессия удалена",
    Worktree: "Worktree",
    "{n} commits past the base": "коммитов сверх базы: {n}",
    "uncommitted changes": "есть незакоммиченные изменения",
    clean: "чисто",
    "folder removed": "папку удалили",
    "Open merge request": "Открыть merge request",
    "Remove worktree": "Удалить worktree",
    "Merge request opened": "Merge request создан",
    "Worktree removed": "Worktree удалён",
    "No tasks yet": "Задач пока нет",
    "Status updated": "Статус обновлён",
    "Task moved": "Задача перенесена",
    Saved: "Сохранено",
    "Note added": "Заметка добавлена",
    "Description approved": "Описание утверждено",
    Standalone: "Точечные",
    "Summary: {summary}": "Итог: {summary}",
    "Description not approved": "Описание не утверждено",
    "Open the session this task runs in": "Открыть сессию, в которой работает эта задача",
    "Open session →": "Открыть сессию →",
    collapse: "свернуть",
    details: "подробнее",
    Status: "Статус",
    "Reason for blocking (Enter to save)": "Причина блокировки (Enter — сохранить)",
    Block: "Заблокировать",
    "Reason: {reason}": "Причина: {reason}",
    "move…": "перенести…",
    "Session summary": "Итог сессии",
    "Copy summary": "Копировать итог",
    "Summary copied": "Итог скопирован",
    Description: "Описание",
    "Not approved yet": "Пока не утверждено",
    edit: "редактировать",
    Draft: "Черновик",
    "Write a description or generate a draft": "Напишите описание или сгенерируйте черновик",
    Generate: "Сгенерировать",
    "Approve description": "Утвердить описание",
    "New draft (overwrite description)": "Новый черновик (перезаписать описание)",
    "Draft ready": "Черновик готов",
    "Progress notes": "Заметки о ходе работы",
    "no notes yet: the session writes them as it goes": "заметок пока нет: сессия пишет их по ходу работы",
    "Add a note (Enter)": "Добавить заметку (Enter)",
    Add: "Добавить",
    Launch: "Запуск",
    "Without a project it launches in the home folder.": "Без проекта запускается в домашней папке.",
    "Launch in a new session": "Запустить в новой сессии",
    "approve the description first": "сначала утвердите описание",
    "at time:": "по времени:",
    Schedule: "Запланировать",
    "Schedule saved": "Расписание сохранено",
    clear: "снять",
    "Schedule cleared": "Расписание снято",
    "Delete task": "Удалить задачу",
    "Task deleted": "Задача удалена",
    "Session launched": "Сессия запущена",
    "Session state:": "Состояние сессии:",
    "Session:": "Сессия:",
    Thinking: "Думает",
    "Latest activity first": "Сначала самые свежие",
    "Blocked: needs approval": "Заблокировано: ждёт подтверждения",
    "Agent asked a question": "Агент спросил",
    "Waiting for you": "Ждёт вас",
    Usage: "Расход",
    "{credits} credits · {turns} turns · {steps} steps · {minutes} min": "{credits} credits · {turns} ходов · {steps} шагов · {minutes} мин",
    "context ≈ {tokens} tokens (estimate)": "контекст ≈ {tokens} токенов (оценка)",
    "Credits are KiroCrew units, not tokens.": "Credits — единицы KiroCrew, а не токены.",
    "no usage data for this session": "данных о расходе по этой сессии нет",
    "loading…": "загружаю…",
    Language: "Язык",
    "Task Dashboard": "Task Dashboard"
  }
};
function $e(i, t, n) {
  const d = i === "en" ? void 0 : Je[i];
  let u = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [f, c] of Object.entries(n)) u = u.split(`{${f}}`).join(String(c));
  return u;
}
const Ie = Fe({ lang: "en", t: (i, t) => $e("en", i, t) });
function se() {
  return Ke(Ie).t;
}
const v = "/api/apps/task-dashboard", E = "", Ne = ["open", "running", "done", "blocked", "cancelled"], he = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, ue = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ye = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, me = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, ke = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], xe = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], be = "tdb.lastProject", He = `
.tdb-credit { text-align: center; font-size: 11px; opacity: .4; padding-top: 8px; user-select: none; }
.tdb { color: #e8e8ea; font-size: 14px; max-width: 100%; overflow-wrap: anywhere; }
.tdb .fold > *, .tdb .section, .tdb .panel { min-width: 0; max-width: 100%; }
.tdb [style*="display: grid"] { grid-template-columns: minmax(0, 1fr); min-width: 0; }
.tdb input, .tdb textarea { max-width: 100%; box-sizing: border-box; }
.tdb textarea.resizable { resize: vertical; min-height: 60px; max-height: 60vh; font-family: inherit; }
.tdb input, .tdb textarea {
  background: #181b22; color: #e8e8ea; border: 1px solid #3a3f4b; border-radius: 8px;
  padding: 8px 10px; font: inherit; min-width: 0; width: 100%; box-sizing: border-box;
}
.tdb input::placeholder, .tdb textarea::placeholder { color: #6f7581; }
.tdb input:focus, .tdb textarea:focus { outline: none; border-color: #6fcf97; }
.tdb .chip {
  background: transparent; color: #aab0bb; border: 1px solid #3a3f4b; border-radius: 999px;
  padding: 3px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.tdb .chip:hover:not(:disabled) { border-color: #6f7581; color: #fff; }
.tdb .chip.on { color: #101217; border-color: transparent; font-weight: 600; }
.tdb .chip:disabled { opacity: 0.4; cursor: default; }
.tdb .muted { color: #7d8390; font-size: 12.5px; }
.tdb .label { color: #7d8390; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }
.tdb .panel { background: #161920; border: 1px solid #262a33; border-radius: 12px; padding: 16px; }
.tdb .card { background: #161920; border: 1px solid #262a33; border-radius: 12px; padding: 16px; cursor: pointer; display: grid; gap: 10px; }
.tdb .card:hover { border-color: #3d4350; background: #1a1d25; }
.tdb .card.dashed { border-style: dashed; }
.tdb .card.dragging { opacity: 0.4; }
.tdb .card.drop { border-color: #6fcf97; box-shadow: 0 0 0 2px rgba(111,207,151,0.35); }
.tdb .bar { height: 6px; background: #262a33; border-radius: 3px; overflow: hidden; }
.tdb .bar > span { display: block; height: 100%; background: #6fcf97; }
.tdb .link { background: none; border: none; color: #8a909c; cursor: pointer; font: inherit; font-size: 12.5px; padding: 0; }
.tdb .link:hover { color: #e8e8ea; }
.tdb .back-btn { background: #232834; color: #f2f4f8; border: 1px solid #4a5263; border-radius: 8px; padding: 6px 12px; font: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .back-btn:hover { background: #2c3342; border-color: #6c9fff; }
.tdb .pp-head { position: sticky; top: 0; z-index: 5; background: #16181e; padding: 10px 0; }
.tdb .danger { color: #ec6f6f; }
.tdb .row { display: grid; gap: 0; background: #161920; border: 1px solid #262a33; border-radius: 10px; }
.tdb .row:hover { border-color: #3d4350; }
.tdb .rowline { display: flex; align-items: center; gap: 12px; padding: 9px 14px; min-height: 42px; min-width: 0; }
.tdb .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; font-weight: 500; }
.tdb .pill { font-size: 11.5px; padding: 2px 9px; border-radius: 999px; white-space: nowrap; border: 1px solid; }
.tdb .section { display: grid; gap: 8px; }
.tdb .sessbtn { background: #6fcf97; color: #101217; border: none; border-radius: 8px; padding: 5px 12px; font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .sessbtn:hover { filter: brightness(1.08); }
.tdb .fold { border-top: 1px solid #262a33; padding: 14px; display: grid; gap: 18px; }
.tdb .search { width: 100%; box-sizing: border-box; }
.tdb .waiting { display: grid; gap: 8px; }
.tdb .taskline { display: flex; gap: 12px; align-items: center; text-align: left; background: none; border: none; color: inherit; font: inherit; padding: 6px 4px; border-radius: 8px; cursor: pointer; min-width: 0; }
.tdb .taskline:hover { background: #1a1d25; }
.tdb .tl-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tdb .pp-layout { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 20px; align-items: start; }
@media (max-width: 900px) { .tdb .pp-layout { grid-template-columns: minmax(0, 1fr); } }
.tdb .pp-side { display: grid; gap: 14px; min-width: 0; position: sticky; top: 72px; }
.tdb .pp-main { min-width: 0; }
.tdb .tlist { display: grid; gap: 8px; max-height: 60vh; overflow-y: auto; padding-right: 2px; }
.tdb .tcard { text-align: left; display: grid; gap: 6px; padding: 10px 12px; background: #161920; border: 1px solid #262a33; border-radius: 10px; color: inherit; cursor: pointer; font: inherit; min-width: 0; }
.tdb .tcard:hover { border-color: #3d4350; }
.tdb .tcard.sel { border-color: var(--accent); background: #1a1d25; box-shadow: inset 3px 0 0 var(--accent); }
.tdb .tc-top { display: flex; gap: 8px; align-items: center; min-width: 0; }
.tdb .tc-title { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; font-weight: 500; }
.tdb .detail-head { padding: 16px 16px 0; font-size: 18px; font-weight: 600; display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; overflow-wrap: anywhere; }
.tdb .turn { display: grid; gap: 4px; padding: 8px 10px; background: #11141a; border: 1px solid #242833; border-radius: 8px; min-width: 0; }
.tdb .tq { color: #c9ced8; white-space: pre-wrap; overflow-wrap: anywhere; }
.tdb .ta { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 9em; overflow: hidden; color: #aab0bb; }
.tdb .card.glow { background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, #14171f) 0%, #14171f 75%); border-color: color-mix(in srgb, var(--c) 45%, #262a33); box-shadow: 0 0 28px -10px color-mix(in srgb, var(--c) 60%, transparent); }
.tdb .card.glow:hover { border-color: var(--c); }
.tdb .card.glow .bar > span { background: linear-gradient(90deg, var(--c), color-mix(in srgb, var(--c) 55%, #ffffff)); }
`;
function _e(i) {
  return (i.status === "done" || i.status === "blocked") && (!i.seen_at || (i.updated_at ?? 0) > i.seen_at);
}
function Te(i) {
  return i.status === "blocked" || !!i.live && i.live !== "working" || _e(i) || !!i.description && !!i.draft_description;
}
function we(i) {
  return i instanceof Error ? i.message : String(i);
}
function ge(i, t) {
  return i ? t && i === t ? "~" : t && i.startsWith(t + "/") ? "~" + i.slice(t.length) : i : "";
}
function K(i) {
  const t = i.on ? { background: i.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${i.on ? " on" : ""}`, style: t, disabled: i.disabled, onClick: i.onClick, children: [
    i.label,
    i.count !== void 0 ? ` ${i.count}` : ""
  ] });
}
function Ce({ todo: i }) {
  const t = se(), n = me[i.live ?? "idle"];
  return /* @__PURE__ */ a("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: ue[i.status], borderColor: ue[i.status] }, children: t(he[i.status]) }),
    i.live && /* @__PURE__ */ a("span", { className: "pill", title: t("Session state:"), style: { color: n, borderColor: n }, children: [
      "● ",
      t(ye[i.live])
    ] })
  ] });
}
function Se(i) {
  if (i.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(i.sessions ?? []).map((n) => n.at));
  return Math.max(i.updated_at ?? 0, t);
}
function Pe({ todos: i }) {
  const t = se(), n = i.length, d = i.filter((f) => f.status === "done").length, u = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${u}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function Ye({ todos: i }) {
  const t = se(), n = Ne.map((d) => ({ s: d, n: i.filter((u) => u.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: u }) => /* @__PURE__ */ a("span", { style: { color: ue[d] }, children: [
    "● ",
    u,
    " ",
    t(he[d]).toLowerCase()
  ] }, d)) });
}
function at() {
  const [i, t] = r("en"), n = (m, P) => $e(i, m, P), d = Ee(), u = je(), f = Oe(), [c, h] = r([]), [p, I] = r([]), [b, D] = r(""), [k, y] = r(() => {
    try {
      return localStorage.getItem(be);
    } catch {
      return null;
    }
  }), [x, U] = r(!1), [j, M] = r(null), _ = ve((m) => {
    y(m);
    try {
      m === null ? localStorage.removeItem(be) : localStorage.setItem(be, m);
    } catch {
    }
  }, []);
  H(() => {
    x && k && k !== E && !p.some((m) => m.path === k) && _(null);
  }, [x, k, p, _]);
  const [T, $] = r(null), [O, g] = r(!1), S = ve(async () => {
    try {
      const m = await d.get(`${v}/todos`);
      h(m.todos), I(m.projects), D(m.home), $(null), U(!0), m.language && t(m.language);
    } catch (m) {
      $(we(m));
    }
  }, [d]), W = Re().active !== !1;
  H(() => {
    if (!W) return;
    S();
    const m = setInterval(() => void S(), 5e3);
    return () => clearInterval(m);
  }, [S, W]);
  const Y = ze(), q = c.filter(Te).length;
  H(() => {
    Y(q);
  }, [q, Y]);
  const B = async (m, P) => {
    g(!0);
    try {
      await m(), P && u(P, { type: "success" }), await S();
    } catch (Z) {
      u(we(Z), { type: "error" });
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ e(Ie.Provider, { value: { lang: i, t: n }, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: He }),
    /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: i, onChange: (m) => {
          const P = m.target.value;
          t(P), B(() => d.put(`${v}/settings`, { language: P }));
        }, children: Me.map((m) => /* @__PURE__ */ e("option", { value: m.code, children: m.label }, m.code)) })
      ] })
    ] }),
    T && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: T }) }),
    k === null ? /* @__PURE__ */ e(
      Ge,
      {
        todos: c,
        projects: p,
        home: b,
        busy: O,
        run: B,
        api: d,
        onOpen: _,
        onOpenTask: (m, P) => {
          M({ key: m, id: P }), _(m);
        }
      }
    ) : /* @__PURE__ */ e(
      Ve,
      {
        projectKey: k,
        todos: c.filter((m) => m.project === k),
        projects: p,
        home: b,
        busy: O,
        run: B,
        onPathChange: _,
        api: d,
        navigate: f,
        onBack: () => {
          M(null), _(null);
        },
        initialTaskId: j && j.key === k ? j.id : null
      },
      k
    )
  ] }) });
}
function We(i) {
  const t = se(), { api: n, onPick: d, initial: u } = i, [f, c] = r(null), [h, p] = r(""), I = ve(async (D) => {
    try {
      const k = await n.get(`${v}/dirs${D ? `?path=${encodeURIComponent(D)}` : ""}`);
      c(k), p("");
    } catch (k) {
      p(we(k));
    }
  }, [n]);
  if (H(() => {
    I(u || void 0);
  }, [I, u]), !f) return /* @__PURE__ */ e("div", { className: "muted", children: h || t("Opening folders…") });
  const b = f.path.replace(f.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void I(f.home), children: t("home") }),
      b.map((D, k) => {
        const y = f.home + "/" + b.slice(0, k + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void I(y), children: D })
        ] }, y);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      f.parent && /* @__PURE__ */ e(K, { label: t("↑ up"), onClick: () => void I(f.parent) }),
      f.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      f.dirs.map((D) => /* @__PURE__ */ e(K, { label: `📁 ${D}`, onClick: () => void I(f.path + "/" + D) }, D))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => d(f.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: ge(f.path, f.home) })
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h })
  ] });
}
function Ge(i) {
  const t = se(), { todos: n, projects: d, home: u, busy: f, run: c, api: h, onOpen: p, onOpenTask: I } = i, [b, D] = r(null), [k, y] = r(null), [x, U] = r(!1), [j, M] = r(""), _ = (o, L) => {
    const C = d.map((ce) => ce.path), te = C.indexOf(o), ne = C.indexOf(L);
    te < 0 || ne < 0 || te === ne || (C.splice(te, 1), C.splice(ne, 0, o), c(() => h.put(`${v}/projects/order`, { paths: C })));
  }, [T, $] = r("none"), [O, g] = r(""), [S, W] = r(""), [Y, q] = r(!1), [B, m] = r(ke[0]), [P, Z] = r(xe[0]), [G, Q] = r(""), [ae, J] = r(""), [oe, z] = r(""), [re, ee] = r(E), F = Ue(() => [
    { key: E, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((o) => o.project === E) },
    ...d.map((o) => ({ key: o.path, name: o.name, path: o.path, color: o.color, icon: o.icon, todos: n.filter((L) => L.project === o.path) }))
  ], [n, d, t]), le = (o) => {
    o.preventDefault(), !(!S || f) && c(async () => {
      await h.post(`${v}/projects`, { name: O, path: S, color: B, icon: P }), g(""), W(""), $("none");
    }, t("Project created"));
  }, l = (o) => {
    o.preventDefault(), !(!G.trim() || f) && c(async () => {
      await h.post(`${v}/todos`, { title: G, description: ae, project: re, jira_key: oe }), Q(""), J(""), z(""), $("none");
    }, t("Task created"));
  }, V = F.filter((o) => {
    const L = j.trim().toLowerCase();
    return !L || o.name.toLowerCase().includes(L) || o.path.toLowerCase().includes(L);
  });
  return /* @__PURE__ */ a(pe, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => {
        q(!1), $(T === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(N, { onClick: () => $(T === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: j,
          onChange: (o) => M(o.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const o = (w) => {
        var A;
        return w === E ? t("Standalone tasks") : ((A = d.find((fe) => fe.path === w)) == null ? void 0 : A.name) ?? w;
      }, L = _e, C = n.filter(Te), te = Date.now() / 1e3 - 7 * 24 * 3600, ne = n.filter((w) => (w.status === "done" || w.status === "cancelled") && (w.updated_at ?? 0) >= te).sort((w, A) => (A.updated_at ?? 0) - (w.updated_at ?? 0)).slice(0, 15), ce = n.filter(L).length, R = j.trim().toLowerCase(), de = R ? n.filter((w) => `${w.title} ${w.jira_key} ${w.description}`.toLowerCase().includes(R)) : [], ie = (w) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => h.post(`${v}/todos/${w.id}/seen`, {})), I(w.project, w.id);
          },
          children: [
            /* @__PURE__ */ e(Ce, { todo: w }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: w.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: o(w.project) })
          ]
        },
        w.id
      );
      return /* @__PURE__ */ a(pe, { children: [
        C.length > 0 && !R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              C.length
            ] }),
            ce > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void c(() => h.post(`${v}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          C.map(ie)
        ] }),
        ne.length > 0 && !R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": x,
              style: { textAlign: "left", padding: 0 },
              onClick: () => U((w) => !w),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                x ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                ne.length
              ] })
            }
          ),
          x && ne.map(ie)
        ] }),
        R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            de.length
          ] }),
          de.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : de.map(ie)
        ] })
      ] });
    })(),
    T === "project" && /* @__PURE__ */ a("form", { onSubmit: le, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: O, onChange: (o) => g(o.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          ke.map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => m(o),
              "aria-label": o,
              style: { width: 22, height: 22, borderRadius: 11, background: o, border: B === o ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            o
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          xe.map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => Z(o),
              style: { fontSize: 18, background: P === o ? "#262a33" : "transparent", border: "1px solid " + (P === o ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: o
            },
            o
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        S && !Y ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: ge(S, u) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => q(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(We, { api: h, initial: u, onPick: (o) => {
          W(o), q(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !S || f, children: t("Create project") }) })
    ] }),
    T === "task" && /* @__PURE__ */ a("form", { onSubmit: l, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: G, onChange: (o) => Q(o.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: re === E, onClick: () => ee(E) }),
          d.map((o) => /* @__PURE__ */ e(K, { label: o.name, on: re === o.path, onClick: () => ee(o.path) }, o.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ae, onChange: (o) => J(o.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: oe, onChange: (o) => z(o.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !G.trim() || f, children: t("Create task") }) })
    ] }),
    F.length === 0 && /* @__PURE__ */ e(De, { title: t("No projects yet") }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: V.map((o) => {
      const L = o.key !== E;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: L,
          className: `card glow${o.key === E ? " dashed" : ""}${b === o.key ? " dragging" : ""}${k === o.key && b && b !== o.key ? " drop" : ""}`,
          style: { "--c": o.color || "#6f7581" },
          onDragStart: L ? (C) => {
            D(o.key), C.dataTransfer.effectAllowed = "move", C.dataTransfer.setData("text/plain", o.key);
          } : void 0,
          onDragOver: L && b ? (C) => {
            C.preventDefault(), y(o.key);
          } : void 0,
          onDragLeave: () => y((C) => C === o.key ? null : C),
          onDrop: L && b ? (C) => {
            C.preventDefault();
            const te = b;
            D(null), y(null), _(te, o.key);
          } : void 0,
          onDragEnd: () => {
            D(null), y(null);
          },
          onClick: () => p(o.key),
          onKeyDown: (C) => {
            C.key === "Enter" && p(o.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: o.color || void 0 }, children: [
                o.icon ? `${o.icon} ` : "",
                o.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: o.path ? ge(o.path, u) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Pe, { todos: o.todos }),
            /* @__PURE__ */ e(Ye, { todos: o.todos })
          ]
        },
        o.key || "standalone"
      );
    }) })
  ] });
}
function Qe(i) {
  const t = se(), { api: n, run: d, project: u, home: f, taskCount: c, onClose: h, onMoved: p, onDeleted: I } = i, [b, D] = r(u.name), [k, y] = r(u.color), [x, U] = r(u.icon), [j, M] = r(u.path), [_, T] = r(!1);
  H(() => {
    const g = (S) => {
      S.key === "Escape" && h();
    };
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, [h]);
  const $ = (g) => {
    if (g.preventDefault(), !b.trim()) return;
    const S = { name: b.trim(), color: k, icon: x }, W = j !== u.path;
    W && (S.path = j), d(async () => {
      await n.patch(`${v}/projects?path=${encodeURIComponent(u.path)}`, S), h(), W && p(j);
    }, t("Settings saved"));
  }, O = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: u.name })) || d(async () => {
      await n.del(`${v}/projects?path=${encodeURIComponent(u.path)}`), h(), I();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: h, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (g) => g.stopPropagation(),
      onSubmit: $,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: b, onChange: (g) => D(g.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            ke.map((g) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => y(g),
                "aria-label": g,
                style: { width: 22, height: 22, borderRadius: 11, background: g, border: k === g ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              g
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            xe.map((g) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => U(g),
                style: { fontSize: 18, background: x === g ? "#262a33" : "transparent", border: "1px solid " + (x === g ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: g
              },
              g
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: j !== u.path ? "#e0b84f" : void 0 }, children: [
            ge(j, f),
            j !== u.path && "  " + t("(will be changed)")
          ] }),
          _ ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(We, { api: n, initial: j || f, onPick: (g) => {
              M(g), T(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => T(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => T(!0), children: t("Change folder") }) }),
          j !== u.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !b.trim(), children: t("Save") }),
          /* @__PURE__ */ e(N, { onClick: h, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: O, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function Ve(i) {
  const t = se(), { projectKey: n, todos: d, projects: u, home: f, busy: c, run: h, api: p, navigate: I, onBack: b, onPathChange: D, initialTaskId: k } = i, y = u.find((l) => l.path === n), [x, U] = r(!1), j = n === E ? t("Standalone tasks") : (y == null ? void 0 : y.name) ?? n, M = (y == null ? void 0 : y.color) || void 0, [_, T] = r("all"), [$, O] = r("all"), [g, S] = r(!1), [W, Y] = r(""), [q, B] = r(""), [m, P] = r(""), [Z, G] = r(k ?? null);
  H(() => {
    if (n === E) return;
    let l = !0;
    const V = () => p.get(`${v}/projects/usage?path=${encodeURIComponent(n)}`).then((L) => {
      l && ae(L);
    }).catch(() => {
    });
    V();
    const o = setInterval(() => void V(), 3e4);
    return () => {
      l = !1, clearInterval(o);
    };
  }, [p, n]);
  const [Q, ae] = r(null), [J, oe] = r(""), z = _ === "all" ? d : d.filter((l) => l.status === _), ee = (_ !== "running" || $ === "all" ? z : $ === "working" ? z.filter((l) => l.live === "working") : z.filter((l) => !!l.live && l.live !== "working")).filter((l) => !J.trim() || l.title.toLowerCase().includes(J.trim().toLowerCase())).sort((l, V) => Se(V) - Se(l)), F = ee.find((l) => l.id === Z) ?? ee[0] ?? null, le = (l) => {
    l.preventDefault(), !(!W.trim() || c) && h(async () => {
      await p.post(`${v}/todos`, { title: W, description: q, jira_key: m, project: n }), Y(""), B(""), P(""), S(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(pe, { children: [
    x && y && /* @__PURE__ */ e(
      Qe,
      {
        api: p,
        run: h,
        project: y,
        home: f,
        taskCount: d.length,
        onClose: () => U(!1),
        onMoved: D,
        onDeleted: b
      }
    ),
    /* @__PURE__ */ a("div", { className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: b, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: M }, children: [
        y != null && y.icon ? `${y.icon} ` : "",
        j
      ] }),
      n !== E && /* @__PURE__ */ e("span", { className: "muted", children: ge(n, f) }),
      n !== E && Q && Q.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: Q.credits.toFixed(2), sessions: Q.sessions }) }),
      n !== E && y && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => U(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Pe, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: J, onChange: (l) => oe(l.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("All"), count: d.length, on: _ === "all", color: "#e8e8ea", onClick: () => {
            T("all"), O("all");
          } }),
          Ne.map((l) => /* @__PURE__ */ e(
            K,
            {
              label: t(he[l]),
              count: d.filter((V) => V.status === l).length,
              on: _ === l,
              color: ue[l],
              onClick: () => {
                T(l), O("all");
              }
            },
            l
          ))
        ] }),
        _ === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(K, { label: t("All"), count: z.length, on: $ === "all", color: "#e8e8ea", onClick: () => O("all") }),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Thinking"),
              count: z.filter((l) => l.live === "working").length,
              on: $ === "working",
              color: me.working,
              onClick: () => O("working")
            }
          ),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Waiting for you"),
              count: z.filter((l) => !!l.live && l.live !== "working").length,
              on: $ === "attention",
              color: me.idle,
              onClick: () => O("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(N, { primary: !0, onClick: () => S(!g), children: t(g ? "Close" : "New task") }),
        g && /* @__PURE__ */ a("form", { onSubmit: le, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (l) => Y(l.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: q, onChange: (l) => B(l.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: m, onChange: (l) => P(l.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          ee.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          ee.map((l) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(F == null ? void 0 : F.id) === l.id ? " sel" : ""}`,
              style: { "--accent": M || "#6c9fff" },
              onClick: () => G(l.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(Ce, { todo: l }),
                  l.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: l.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: l.title })
              ]
            },
            l.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: F ? /* @__PURE__ */ e(Xe, { todo: F, open: !0, detail: !0, onToggle: () => {
      }, projects: u, busy: c, run: h, api: p, navigate: I, siblings: d }, F.id) : /* @__PURE__ */ e(De, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Xe(i) {
  const t = se(), { todo: n, open: d, onToggle: u, projects: f, busy: c, run: h, api: p, navigate: I, detail: b, siblings: D } = i, [k, y] = r(""), [x, U] = r(null), j = n.worktree_path ?? "";
  H(() => {
    if (!b || !j) {
      U(null);
      return;
    }
    let s = !0;
    return p.get(`${v}/todos/${n.id}/worktree`).then((X) => {
      s && U(X);
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [b, n.id, j, n.status, n.version, p]);
  const M = je(), [_, T] = r(!1), [$, O] = r(n.blocked_reason), [g, S] = r(!1), [W, Y] = r(n.title), [q, B] = r(n.description), [m, P] = r(n.jira_key), [Z, G] = r(n.draft_description || n.description), [Q, ae] = r(!1), [J, oe] = r(""), [z, re] = r(""), [ee, F] = r(!1);
  H(() => {
    G(n.draft_description || n.description);
  }, [n.draft_description, n.description]), H(() => {
    const s = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    b && s && p.post(`${v}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [b, n.id, n.status, n.updated_at, n.seen_at, p]);
  const le = (s, X = {}) => h(() => p.post(`${v}/todos/${n.id}/status`, { version: n.version, status: s, ...X }), t("Status updated")), l = (s) => {
    if (s === "blocked") {
      T(!0);
      return;
    }
    T(!1), le(s);
  }, V = (s) => {
    s.preventDefault(), $.trim() && (T(!1), le("blocked", { reason: $ }));
  }, o = (s) => {
    F(!1), s !== n.project && h(() => p.patch(`${v}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, L = (s) => {
    s.preventDefault(), !(!W.trim() || c) && h(async () => {
      await p.patch(`${v}/todos/${n.id}`, { version: n.version, title: W, description: q, jira_key: m }), S(!1);
    }, t("Saved"));
  }, C = (s) => {
    s.preventDefault(), !(!J.trim() || c) && h(async () => {
      await p.post(`${v}/todos/${n.id}/notes`, { text: J }), oe("");
    }, t("Note added"));
  }, te = (s) => {
    s.preventDefault(), !(!k.trim() || c) && h(async () => {
      await p.post(`${v}/todos/${n.id}/reply`, { version: n.version, text: k }), y("");
    }, t("Reply sent"));
  }, ne = () => {
    const s = Z.trim();
    !s || c || (h(() => p.post(`${v}/todos/${n.id}/approve`, { description: s }), t("Description approved")), ae(!1));
  }, ce = !!n.description && n.status !== "running", [R, de] = r(null);
  H(() => {
    if (!d || !n.launched_session_id) return;
    let s = !0;
    return p.get(`${v}/todos/${n.id}/usage`).then((X) => {
      s && de(X);
    }).catch(() => {
      s && de({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [ie, w] = r(null);
  H(() => {
    if (b || !d || !n.launched_session_id) return;
    let s = !0;
    const X = () => p.get(`${v}/todos/${n.id}/session`).then((Ae) => {
      s && w(Ae.turns ?? []);
    }).catch(() => {
      s && w([]);
    });
    X();
    const Le = setInterval(() => void X(), 1e4);
    return () => {
      s = !1, clearInterval(Le);
    };
  }, [d, b, n.id, n.launched_session_id, n.live, p]);
  const A = f.find((s) => s.path === n.project), fe = (A == null ? void 0 : A.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !b && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: u, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(Ce, { todo: n }) }),
      /* @__PURE__ */ e("span", { className: "title", onClick: u, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: n.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: u,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: n.summary ? t("Summary: {summary}", { summary: n.summary }) : n.description ? n.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (A == null ? void 0 : A.color) || "#aab0bb", borderColor: (A == null ? void 0 : A.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        A != null && A.icon ? `${A.icon} ` : "",
        fe
      ] }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => I(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: u, children: t(d ? "collapse" : "details") })
    ] }),
    b && /* @__PURE__ */ a("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: n.title }),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => I(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (d || b) && /* @__PURE__ */ a("div", { className: "fold", children: [
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        n.live && /* @__PURE__ */ a("div", { style: { color: me[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(ye[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ne.map((s) => /* @__PURE__ */ e(
          K,
          {
            label: t(he[s]),
            on: n.status === s,
            color: ue[s],
            disabled: c,
            onClick: () => l(s)
          },
          s
        )) }),
        _ && /* @__PURE__ */ a("form", { onSubmit: V, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: $,
              onChange: (s) => O(s.target.value)
            }
          ),
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !$.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(N, { onClick: () => T(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: n.project === E, disabled: c, onClick: () => o(E) }),
          f.map((s) => /* @__PURE__ */ e(K, { label: s.name, on: n.project === s.path, disabled: c, onClick: () => o(s.path) }, s.path)),
          !ee && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => F(!0), children: t("move…") })
        ] })
      ] }),
      n.summary && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session summary") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            readOnly: !0,
            value: n.summary,
            rows: 3,
            className: "resizable",
            onFocus: (s) => s.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { onClick: () => {
          var s;
          (s = navigator.clipboard) == null || s.writeText(n.summary), M(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        g ? /* @__PURE__ */ a("form", { onSubmit: L, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (s) => Y(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: q, onChange: (s) => B(s.target.value) }),
          /* @__PURE__ */ e("input", { value: m, onChange: (s) => P(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(N, { onClick: () => S(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(pe, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(Be, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            Y(n.title), B(n.description), P(n.jira_key), S(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || Q || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: Z, onChange: (s) => G(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { onClick: () => void h(() => p.post(`${v}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(N, { primary: !0, onClick: ne, disabled: c || !Z.trim(), children: t("Approve description") }),
          Q && /* @__PURE__ */ e(N, { onClick: () => ae(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        G(n.description), ae(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (n.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (n.notes ?? []).map((s) => /* @__PURE__ */ a("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ a("span", { className: "muted", children: [
            new Date(s.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: s.text })
        ] }, s.at)),
        /* @__PURE__ */ a("form", { onSubmit: C, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: J, onChange: (s) => oe(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", disabled: !J.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: me[n.live] }, children: [
            "● ",
            t(ye[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(he[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => I(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: te, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: k, onChange: (s) => y(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", primary: !0, disabled: !k.trim() || c, children: t("Reply to the agent →") })
        ] }),
        b && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(qe, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0 }) }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (n.sessions ?? []).slice(0, -1).reverse().map((s) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => I(`/chat?sid=${encodeURIComponent(s.key)}`),
              children: new Date(s.at * 1e3).toLocaleString()
            },
            s.key
          ))
        ] }),
        !b && ie && ie.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !b && (ie ?? []).slice(-3).map((s, X) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, X))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        R != null && R.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (R.credits ?? 0).toFixed(2),
            turns: R.turns ?? 0,
            steps: R.steps ?? 0,
            minutes: Math.round((R.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (R.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(R ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            N,
            {
              primary: !0,
              disabled: c || !ce,
              onClick: () => void h(() => p.post(`${v}/todos/${n.id}/launch`, {}), t("Session launched")),
              children: t("Launch in a new session")
            }
          ),
          !n.description && /* @__PURE__ */ e("span", { className: "muted", children: t("approve the description first") })
        ] }),
        /* @__PURE__ */ a("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: !!n.worktree,
              disabled: c || !n.project,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (s) => void h(() => p.patch(`${v}/todos/${n.id}`, { version: n.version, worktree: s.target.checked }), t("Saved"))
            }
          ),
          /* @__PURE__ */ e("span", { children: t("Isolate in a git worktree") }),
          /* @__PURE__ */ e("span", { className: "muted", children: t("Its own folder and branch, so tasks of one project run in parallel.") })
        ] }),
        n.worktree_path && /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Worktree") }),
          /* @__PURE__ */ a("div", { children: [
            "🌿 ",
            /* @__PURE__ */ e("b", { children: n.worktree_branch }),
            x && (x.exists ? /* @__PURE__ */ a("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: x.ahead ?? 0 }),
              " · ",
              x.dirty ? t("uncommitted changes") : t("clean")
            ] }) : /* @__PURE__ */ a("span", { className: "muted", children: [
              " · ",
              t("folder removed")
            ] }))
          ] }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e(
              N,
              {
                primary: !0,
                disabled: c || n.status !== "done" || !(x != null && x.exists) || !!(x != null && x.dirty),
                onClick: () => void h(() => p.post(`${v}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              N,
              {
                disabled: c || n.status === "running" || !(x != null && x.exists),
                onClick: () => void h(() => p.post(`${v}/todos/${n.id}/worktree/remove`, {}), t("Worktree removed")),
                children: t("Remove worktree")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Start after:") }),
          /* @__PURE__ */ a(
            "select",
            {
              value: n.after ?? "",
              disabled: c,
              onChange: (s) => void h(() => p.patch(`${v}/todos/${n.id}`, { version: n.version, after: s.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (D ?? []).filter((s) => s.project === n.project && s.id !== n.id).map((s) => /* @__PURE__ */ e("option", { value: s.id, children: s.title }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: z, onChange: (s) => re(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            N,
            {
              disabled: c || !z,
              onClick: () => void h(() => p.post(`${v}/todos/${n.id}/schedule`, { at: z || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(pe, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void h(() => p.post(`${v}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void h(() => p.del(`${v}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  at as default
};
