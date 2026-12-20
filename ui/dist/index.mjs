import { jsx as e, jsxs as a, Fragment as me } from "react/jsx-runtime";
import { useAppApi as Le, useNotify as Se, useNavigate as Oe, useAppInfo as Ae, useNavBadge as Re, ChatEmbed as ze } from "@kirocrew/app-sdk";
import { Btn as N, EmptyState as je, MarkdownRenderer as qe } from "@kirocrew/app-sdk/ui";
import { createContext as Be, useContext as Fe, useState as i, useCallback as ke, useEffect as H, useMemo as Ke } from "react";
const Ue = [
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
    "Waiting for approval": "Чекає підтвердження",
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
    "Waiting for approval": "Ждёт подтверждения",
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
function $e(r, t, n) {
  const d = r === "en" ? void 0 : Je[r];
  let u = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [f, c] of Object.entries(n)) u = u.split(`{${f}}`).join(String(c));
  return u;
}
const De = Be({ lang: "en", t: (r, t) => $e("en", r, t) });
function ie() {
  return Fe(De).t;
}
const v = "/api/apps/task-dashboard", O = "", Ce = ["open", "running", "done", "blocked", "cancelled"], re = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, be = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ue = {
  working: "Thinking",
  approval: "Waiting for approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, ge = { working: "#6c9fff", approval: "#b58cff", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, xe = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], we = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], ye = "tdb.lastProject", Me = `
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
function Ie(r) {
  return (r.status === "done" || r.status === "blocked") && (!r.seen_at || (r.updated_at ?? 0) > r.seen_at);
}
function _e(r) {
  return !!r.live && r.live !== "working" || Ie(r) || !!r.description && !!r.draft_description;
}
function pe(r) {
  return r.live ? ge[r.live] : be[r.status];
}
function Ne(r) {
  return r instanceof Error ? r.message : String(r);
}
function fe(r, t) {
  return r ? t && r === t ? "~" : t && r.startsWith(t + "/") ? "~" + r.slice(t.length) : r : "";
}
function K(r) {
  const t = r.on ? { background: r.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${r.on ? " on" : ""}`, style: t, disabled: r.disabled, onClick: r.onClick, children: [
    r.label,
    r.count !== void 0 ? ` ${r.count}` : ""
  ] });
}
function Te({ todos: r }) {
  const t = ie(), n = r.length, d = r.filter((f) => f.status === "done").length, u = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${u}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function He({ todos: r }) {
  const t = ie(), n = Ce.map((d) => ({ s: d, n: r.filter((u) => u.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: u }) => /* @__PURE__ */ a("span", { style: { color: be[d] }, children: [
    "● ",
    u,
    " ",
    t(re[d]).toLowerCase()
  ] }, d)) });
}
function nt() {
  const [r, t] = i("en"), n = (m, W) => $e(r, m, W), d = Le(), u = Se(), f = Oe(), [c, h] = i([]), [p, I] = i([]), [b, $] = i(""), [x, k] = i(() => {
    try {
      return localStorage.getItem(ye);
    } catch {
      return null;
    }
  }), [w, U] = i(!1), [j, J] = i(null), _ = ke((m) => {
    k(m);
    try {
      m === null ? localStorage.removeItem(ye) : localStorage.setItem(ye, m);
    } catch {
    }
  }, []);
  H(() => {
    w && x && x !== O && !p.some((m) => m.path === x) && _(null);
  }, [w, x, p, _]);
  const [T, D] = i(null), [A, g] = i(!1), S = ke(async () => {
    try {
      const m = await d.get(`${v}/todos`);
      h(m.todos), I(m.projects), $(m.home), D(null), U(!0), m.language && t(m.language);
    } catch (m) {
      D(Ne(m));
    }
  }, [d]), P = Ae().active !== !1;
  H(() => {
    if (!P) return;
    S();
    const m = setInterval(() => void S(), 5e3);
    return () => clearInterval(m);
  }, [S, P]);
  const Y = Re(), q = c.filter(_e).length;
  H(() => {
    Y(q);
  }, [q, Y]);
  const B = async (m, W) => {
    g(!0);
    try {
      await m(), W && u(W, { type: "success" }), await S();
    } catch (X) {
      u(Ne(X), { type: "error" });
    } finally {
      g(!1);
    }
  };
  return /* @__PURE__ */ e(De.Provider, { value: { lang: r, t: n }, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Me }),
    /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: r, onChange: (m) => {
          const W = m.target.value;
          t(W), B(() => d.put(`${v}/settings`, { language: W }));
        }, children: Ue.map((m) => /* @__PURE__ */ e("option", { value: m.code, children: m.label }, m.code)) })
      ] })
    ] }),
    T && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: T }) }),
    x === null ? /* @__PURE__ */ e(
      Ye,
      {
        todos: c,
        projects: p,
        home: b,
        busy: A,
        run: B,
        api: d,
        onOpen: _,
        onOpenTask: (m, W) => {
          J({ key: m, id: W }), _(m);
        }
      }
    ) : /* @__PURE__ */ e(
      Qe,
      {
        projectKey: x,
        todos: c.filter((m) => m.project === x),
        projects: p,
        home: b,
        busy: A,
        run: B,
        onPathChange: _,
        api: d,
        navigate: f,
        onBack: () => {
          J(null), _(null);
        },
        initialTaskId: j && j.key === x ? j.id : null
      },
      x
    )
  ] }) });
}
function We(r) {
  const t = ie(), { api: n, onPick: d, initial: u } = r, [f, c] = i(null), [h, p] = i(""), I = ke(async ($) => {
    try {
      const x = await n.get(`${v}/dirs${$ ? `?path=${encodeURIComponent($)}` : ""}`);
      c(x), p("");
    } catch (x) {
      p(Ne(x));
    }
  }, [n]);
  if (H(() => {
    I(u || void 0);
  }, [I, u]), !f) return /* @__PURE__ */ e("div", { className: "muted", children: h || t("Opening folders…") });
  const b = f.path.replace(f.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void I(f.home), children: t("home") }),
      b.map(($, x) => {
        const k = f.home + "/" + b.slice(0, x + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void I(k), children: $ })
        ] }, k);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      f.parent && /* @__PURE__ */ e(K, { label: t("↑ up"), onClick: () => void I(f.parent) }),
      f.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      f.dirs.map(($) => /* @__PURE__ */ e(K, { label: `📁 ${$}`, onClick: () => void I(f.path + "/" + $) }, $))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => d(f.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: fe(f.path, f.home) })
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h })
  ] });
}
function Ye(r) {
  const t = ie(), { todos: n, projects: d, home: u, busy: f, run: c, api: h, onOpen: p, onOpenTask: I } = r, [b, $] = i(null), [x, k] = i(null), [w, U] = i(!1), [j, J] = i(""), _ = (o, E) => {
    const C = d.map((he) => he.path), ee = C.indexOf(o), te = C.indexOf(E);
    ee < 0 || te < 0 || ee === te || (C.splice(ee, 1), C.splice(te, 0, o), c(() => h.put(`${v}/projects/order`, { paths: C })));
  }, [T, D] = i("none"), [A, g] = i(""), [S, P] = i(""), [Y, q] = i(!1), [B, m] = i(xe[0]), [W, X] = i(we[0]), [G, Q] = i(""), [ne, M] = i(""), [se, z] = i(""), [le, Z] = i(O), F = Ke(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((o) => o.project === O) },
    ...d.map((o) => ({ key: o.path, name: o.name, path: o.path, color: o.color, icon: o.icon, todos: n.filter((E) => E.project === o.path) }))
  ], [n, d, t]), de = (o) => {
    o.preventDefault(), !(!S || f) && c(async () => {
      await h.post(`${v}/projects`, { name: A, path: S, color: B, icon: W }), g(""), P(""), D("none");
    }, t("Project created"));
  }, l = (o) => {
    o.preventDefault(), !(!G.trim() || f) && c(async () => {
      await h.post(`${v}/todos`, { title: G, description: ne, project: le, jira_key: se }), Q(""), M(""), z(""), D("none");
    }, t("Task created"));
  }, ae = F.filter((o) => {
    const E = j.trim().toLowerCase();
    return !E || o.name.toLowerCase().includes(E) || o.path.toLowerCase().includes(E);
  });
  return /* @__PURE__ */ a(me, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => {
        q(!1), D(T === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(N, { onClick: () => D(T === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: j,
          onChange: (o) => J(o.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const o = (y) => {
        var L;
        return y === O ? t("Standalone tasks") : ((L = d.find((ve) => ve.path === y)) == null ? void 0 : L.name) ?? y;
      }, E = Ie, C = n.filter(_e), ee = Date.now() / 1e3 - 7 * 24 * 3600, te = n.filter((y) => (y.status === "done" || y.status === "cancelled") && (y.updated_at ?? 0) >= ee).sort((y, L) => (L.updated_at ?? 0) - (y.updated_at ?? 0)).slice(0, 15), he = n.filter(E).length, R = j.trim().toLowerCase(), ce = R ? n.filter((y) => `${y.title} ${y.jira_key} ${y.description}`.toLowerCase().includes(R)) : [], oe = (y) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => h.post(`${v}/todos/${y.id}/seen`, {})), I(y.project, y.id);
          },
          children: [
            /* @__PURE__ */ e("span", { className: "pill", style: { color: pe(y), borderColor: pe(y) }, children: y.live ? t(ue[y.live]) : t(re[y.status]) }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: y.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: o(y.project) })
          ]
        },
        y.id
      );
      return /* @__PURE__ */ a(me, { children: [
        C.length > 0 && !R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              C.length
            ] }),
            he > 0 && /* @__PURE__ */ e(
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
          C.map(oe)
        ] }),
        te.length > 0 && !R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": w,
              style: { textAlign: "left", padding: 0 },
              onClick: () => U((y) => !y),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                w ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                te.length
              ] })
            }
          ),
          w && te.map(oe)
        ] }),
        R && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ce.length
          ] }),
          ce.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ce.map(oe)
        ] })
      ] });
    })(),
    T === "project" && /* @__PURE__ */ a("form", { onSubmit: de, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: A, onChange: (o) => g(o.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          xe.map((o) => /* @__PURE__ */ e(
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
          we.map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => X(o),
              style: { fontSize: 18, background: W === o ? "#262a33" : "transparent", border: "1px solid " + (W === o ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: o
            },
            o
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        S && !Y ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: fe(S, u) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => q(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(We, { api: h, initial: u, onPick: (o) => {
          P(o), q(!1);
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
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: le === O, onClick: () => Z(O) }),
          d.map((o) => /* @__PURE__ */ e(K, { label: o.name, on: le === o.path, onClick: () => Z(o.path) }, o.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ne, onChange: (o) => M(o.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: se, onChange: (o) => z(o.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !G.trim() || f, children: t("Create task") }) })
    ] }),
    F.length === 0 && /* @__PURE__ */ e(je, { title: t("No projects yet") }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: ae.map((o) => {
      const E = o.key !== O;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: E,
          className: `card glow${o.key === O ? " dashed" : ""}${b === o.key ? " dragging" : ""}${x === o.key && b && b !== o.key ? " drop" : ""}`,
          style: { "--c": o.color || "#6f7581" },
          onDragStart: E ? (C) => {
            $(o.key), C.dataTransfer.effectAllowed = "move", C.dataTransfer.setData("text/plain", o.key);
          } : void 0,
          onDragOver: E && b ? (C) => {
            C.preventDefault(), k(o.key);
          } : void 0,
          onDragLeave: () => k((C) => C === o.key ? null : C),
          onDrop: E && b ? (C) => {
            C.preventDefault();
            const ee = b;
            $(null), k(null), _(ee, o.key);
          } : void 0,
          onDragEnd: () => {
            $(null), k(null);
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
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: o.path ? fe(o.path, u) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Te, { todos: o.todos }),
            /* @__PURE__ */ e(He, { todos: o.todos })
          ]
        },
        o.key || "standalone"
      );
    }) })
  ] });
}
function Ge(r) {
  const t = ie(), { api: n, run: d, project: u, home: f, taskCount: c, onClose: h, onMoved: p, onDeleted: I } = r, [b, $] = i(u.name), [x, k] = i(u.color), [w, U] = i(u.icon), [j, J] = i(u.path), [_, T] = i(!1);
  H(() => {
    const g = (S) => {
      S.key === "Escape" && h();
    };
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, [h]);
  const D = (g) => {
    if (g.preventDefault(), !b.trim()) return;
    const S = { name: b.trim(), color: x, icon: w }, P = j !== u.path;
    P && (S.path = j), d(async () => {
      await n.patch(`${v}/projects?path=${encodeURIComponent(u.path)}`, S), h(), P && p(j);
    }, t("Settings saved"));
  }, A = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: u.name })) || d(async () => {
      await n.del(`${v}/projects?path=${encodeURIComponent(u.path)}`), h(), I();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: h, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (g) => g.stopPropagation(),
      onSubmit: D,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: b, onChange: (g) => $(g.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            xe.map((g) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => k(g),
                "aria-label": g,
                style: { width: 22, height: 22, borderRadius: 11, background: g, border: x === g ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              g
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            we.map((g) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => U(g),
                style: { fontSize: 18, background: w === g ? "#262a33" : "transparent", border: "1px solid " + (w === g ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: g
              },
              g
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: j !== u.path ? "#e0b84f" : void 0 }, children: [
            fe(j, f),
            j !== u.path && "  " + t("(will be changed)")
          ] }),
          _ ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(We, { api: n, initial: j || f, onPick: (g) => {
              J(g), T(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => T(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => T(!0), children: t("Change folder") }) }),
          j !== u.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !b.trim(), children: t("Save") }),
          /* @__PURE__ */ e(N, { onClick: h, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: A, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function Qe(r) {
  const t = ie(), { projectKey: n, todos: d, projects: u, home: f, busy: c, run: h, api: p, navigate: I, onBack: b, onPathChange: $, initialTaskId: x } = r, k = u.find((l) => l.path === n), [w, U] = i(!1), j = n === O ? t("Standalone tasks") : (k == null ? void 0 : k.name) ?? n, J = (k == null ? void 0 : k.color) || void 0, [_, T] = i("all"), [D, A] = i("all"), [g, S] = i(!1), [P, Y] = i(""), [q, B] = i(""), [m, W] = i(""), [X, G] = i(x ?? null);
  H(() => {
    if (n === O) return;
    let l = !0;
    const ae = () => p.get(`${v}/projects/usage?path=${encodeURIComponent(n)}`).then((E) => {
      l && ne(E);
    }).catch(() => {
    });
    ae();
    const o = setInterval(() => void ae(), 3e4);
    return () => {
      l = !1, clearInterval(o);
    };
  }, [p, n]);
  const [Q, ne] = i(null), [M, se] = i(""), z = _ === "all" ? d : d.filter((l) => l.status === _), Z = (_ !== "running" || D === "all" ? z : D === "working" ? z.filter((l) => l.live === "working") : z.filter((l) => !!l.live && l.live !== "working")).filter((l) => !M.trim() || l.title.toLowerCase().includes(M.trim().toLowerCase())), F = Z.find((l) => l.id === X) ?? Z[0] ?? null, de = (l) => {
    l.preventDefault(), !(!P.trim() || c) && h(async () => {
      await p.post(`${v}/todos`, { title: P, description: q, jira_key: m, project: n }), Y(""), B(""), W(""), S(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(me, { children: [
    w && k && /* @__PURE__ */ e(
      Ge,
      {
        api: p,
        run: h,
        project: k,
        home: f,
        taskCount: d.length,
        onClose: () => U(!1),
        onMoved: $,
        onDeleted: b
      }
    ),
    /* @__PURE__ */ a("div", { className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: b, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: J }, children: [
        k != null && k.icon ? `${k.icon} ` : "",
        j
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: fe(n, f) }),
      n !== O && Q && Q.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: Q.credits.toFixed(2), sessions: Q.sessions }) }),
      n !== O && k && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => U(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Te, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: M, onChange: (l) => se(l.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("All"), count: d.length, on: _ === "all", color: "#e8e8ea", onClick: () => {
            T("all"), A("all");
          } }),
          Ce.map((l) => /* @__PURE__ */ e(
            K,
            {
              label: t(re[l]),
              count: d.filter((ae) => ae.status === l).length,
              on: _ === l,
              color: be[l],
              onClick: () => {
                T(l), A("all");
              }
            },
            l
          ))
        ] }),
        _ === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(K, { label: t("All"), count: z.length, on: D === "all", color: "#e8e8ea", onClick: () => A("all") }),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Thinking"),
              count: z.filter((l) => l.live === "working").length,
              on: D === "working",
              color: ge.working,
              onClick: () => A("working")
            }
          ),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Waiting for you"),
              count: z.filter((l) => !!l.live && l.live !== "working").length,
              on: D === "attention",
              color: ge.idle,
              onClick: () => A("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(N, { primary: !0, onClick: () => S(!g), children: t(g ? "Close" : "New task") }),
        g && /* @__PURE__ */ a("form", { onSubmit: de, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: P, onChange: (l) => Y(l.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: q, onChange: (l) => B(l.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: m, onChange: (l) => W(l.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !P.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          Z.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          Z.map((l) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(F == null ? void 0 : F.id) === l.id ? " sel" : ""}`,
              style: { "--accent": J || "#6c9fff" },
              onClick: () => G(l.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e("span", { className: "pill", style: { color: pe(l), borderColor: pe(l) }, children: l.live ? t(ue[l.live]) : t(re[l.status]) }),
                  l.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: l.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: l.title })
              ]
            },
            l.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: F ? /* @__PURE__ */ e(Ve, { todo: F, open: !0, detail: !0, onToggle: () => {
      }, projects: u, busy: c, run: h, api: p, navigate: I, siblings: d }, F.id) : /* @__PURE__ */ e(je, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Ve(r) {
  const t = ie(), { todo: n, open: d, onToggle: u, projects: f, busy: c, run: h, api: p, navigate: I, detail: b, siblings: $ } = r, [x, k] = i(""), [w, U] = i(null), j = n.worktree_path ?? "";
  H(() => {
    if (!b || !j) {
      U(null);
      return;
    }
    let s = !0;
    return p.get(`${v}/todos/${n.id}/worktree`).then((V) => {
      s && U(V);
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [b, n.id, j, n.status, n.version, p]);
  const J = Se(), [_, T] = i(!1), [D, A] = i(n.blocked_reason), [g, S] = i(!1), [P, Y] = i(n.title), [q, B] = i(n.description), [m, W] = i(n.jira_key), [X, G] = i(n.draft_description || n.description), [Q, ne] = i(!1), [M, se] = i(""), [z, le] = i(""), [Z, F] = i(!1);
  H(() => {
    G(n.draft_description || n.description);
  }, [n.draft_description, n.description]), H(() => {
    const s = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    b && s && p.post(`${v}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [b, n.id, n.status, n.updated_at, n.seen_at, p]);
  const de = (s, V = {}) => h(() => p.post(`${v}/todos/${n.id}/status`, { version: n.version, status: s, ...V }), t("Status updated")), l = (s) => {
    if (s === "blocked") {
      T(!0);
      return;
    }
    T(!1), de(s);
  }, ae = (s) => {
    s.preventDefault(), D.trim() && (T(!1), de("blocked", { reason: D }));
  }, o = (s) => {
    F(!1), s !== n.project && h(() => p.patch(`${v}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, E = (s) => {
    s.preventDefault(), !(!P.trim() || c) && h(async () => {
      await p.patch(`${v}/todos/${n.id}`, { version: n.version, title: P, description: q, jira_key: m }), S(!1);
    }, t("Saved"));
  }, C = (s) => {
    s.preventDefault(), !(!M.trim() || c) && h(async () => {
      await p.post(`${v}/todos/${n.id}/notes`, { text: M }), se("");
    }, t("Note added"));
  }, ee = (s) => {
    s.preventDefault(), !(!x.trim() || c) && h(async () => {
      await p.post(`${v}/todos/${n.id}/reply`, { version: n.version, text: x }), k("");
    }, t("Reply sent"));
  }, te = () => {
    const s = X.trim();
    !s || c || (h(() => p.post(`${v}/todos/${n.id}/approve`, { description: s }), t("Description approved")), ne(!1));
  }, he = !!n.description && n.status !== "running", [R, ce] = i(null);
  H(() => {
    if (!d || !n.launched_session_id) return;
    let s = !0;
    return p.get(`${v}/todos/${n.id}/usage`).then((V) => {
      s && ce(V);
    }).catch(() => {
      s && ce({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [oe, y] = i(null);
  H(() => {
    if (b || !d || !n.launched_session_id) return;
    let s = !0;
    const V = () => p.get(`${v}/todos/${n.id}/session`).then((Ee) => {
      s && y(Ee.turns ?? []);
    }).catch(() => {
      s && y([]);
    });
    V();
    const Pe = setInterval(() => void V(), 1e4);
    return () => {
      s = !1, clearInterval(Pe);
    };
  }, [d, b, n.id, n.launched_session_id, n.live, p]);
  const L = f.find((s) => s.path === n.project), ve = (L == null ? void 0 : L.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !b && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: u,
          style: { color: pe(n), borderColor: pe(n), background: "transparent", cursor: "pointer" },
          children: n.live ? t(ue[n.live]) : t(re[n.status])
        }
      ),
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
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (L == null ? void 0 : L.color) || "#aab0bb", borderColor: (L == null ? void 0 : L.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        L != null && L.icon ? `${L.icon} ` : "",
        ve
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
        n.live && /* @__PURE__ */ a("div", { style: { color: ge[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(ue[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ce.map((s) => /* @__PURE__ */ e(
          K,
          {
            label: t(re[s]),
            on: n.status === s,
            color: be[s],
            disabled: c,
            onClick: () => l(s)
          },
          s
        )) }),
        _ && /* @__PURE__ */ a("form", { onSubmit: ae, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: D,
              onChange: (s) => A(s.target.value)
            }
          ),
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !D.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(N, { onClick: () => T(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: n.project === O, disabled: c, onClick: () => o(O) }),
          f.map((s) => /* @__PURE__ */ e(K, { label: s.name, on: n.project === s.path, disabled: c, onClick: () => o(s.path) }, s.path)),
          !Z && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => F(!0), children: t("move…") })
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
          (s = navigator.clipboard) == null || s.writeText(n.summary), J(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        g ? /* @__PURE__ */ a("form", { onSubmit: E, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: P, onChange: (s) => Y(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: q, onChange: (s) => B(s.target.value) }),
          /* @__PURE__ */ e("input", { value: m, onChange: (s) => W(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !P.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(N, { onClick: () => S(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(me, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(qe, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            Y(n.title), B(n.description), W(n.jira_key), S(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || Q || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: X, onChange: (s) => G(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { onClick: () => void h(() => p.post(`${v}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(N, { primary: !0, onClick: te, disabled: c || !X.trim(), children: t("Approve description") }),
          Q && /* @__PURE__ */ e(N, { onClick: () => ne(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        G(n.description), ne(!0);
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
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: M, onChange: (s) => se(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", disabled: !M.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: ge[n.live] }, children: [
            "● ",
            t(ue[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(re[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => I(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: ee, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: x, onChange: (s) => k(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", primary: !0, disabled: !x.trim() || c, children: t("Reply to the agent →") })
        ] }),
        b && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(ze, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0 }) }),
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
        !b && oe && oe.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !b && (oe ?? []).slice(-3).map((s, V) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, V))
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
              disabled: c || !he,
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
            w && (w.exists ? /* @__PURE__ */ a("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: w.ahead ?? 0 }),
              " · ",
              w.dirty ? t("uncommitted changes") : t("clean")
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
                disabled: c || n.status !== "done" || !(w != null && w.exists) || !!(w != null && w.dirty),
                onClick: () => void h(() => p.post(`${v}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              N,
              {
                disabled: c || n.status === "running" || !(w != null && w.exists),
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
                ($ ?? []).filter((s) => s.project === n.project && s.id !== n.id).map((s) => /* @__PURE__ */ e("option", { value: s.id, children: s.title }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: z, onChange: (s) => le(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            N,
            {
              disabled: c || !z,
              onClick: () => void h(() => p.post(`${v}/todos/${n.id}/schedule`, { at: z || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(me, { children: [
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
  nt as default
};
