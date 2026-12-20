import { jsx as e, jsxs as a, Fragment as re } from "react/jsx-runtime";
import { useAppApi as Oe, useNotify as Pe, useNavigate as ze, useAppInfo as Be, useNavBadge as qe, ChatEmbed as Fe } from "@kirocrew/app-sdk";
import { Btn as N, EmptyState as $e, MarkdownRenderer as Ke } from "@kirocrew/app-sdk/ui";
import { createContext as Me, useContext as Ue, useState as l, useCallback as ve, useEffect as q, useMemo as He } from "react";
const Ce = [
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
    "Trust mode: no approval prompts for tools": "Режим trust: без запитів на підтвердження інструментів",
    "On by default. Scheduled runs go unattended, so turn it off if you want to approve each tool call.": "За замовчуванням увімкнено. Запуски за розкладом йдуть без нагляду, тож вимкніть, якщо хочете підтверджувати кожен виклик інструмента.",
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
    Prompts: "Промпти",
    "Text sent to agent sessions. Each prompt opens in its own editor.": "Текст, який отримують сесії агентів. Кожен промпт відкривається у власному редакторі.",
    Edit: "Редагувати",
    "Session start message": "Перше повідомлення сесії",
    "Description generation prompt": "Промпт генерації опису",
    Customised: "Змінено користувачем",
    "Built-in default": "Вбудований стандарт",
    "Placeholders in {braces} are filled in when the prompt is sent.": "Змінні у фігурних дужках підставляються під час відправки промпту.",
    "Placeholders:": "Змінні:",
    "Must stay in the text:": "Обов’язково має лишитися в тексті:",
    "Reset this prompt to the built-in text?": "Скинути цей промпт до вбудованого тексту?",
    "Prompt reset": "Промпт скинуто",
    "Prompt saved": "Промпт збережено",
    "Reset to built-in": "Скинути до вбудованого",
    "Application settings": "Налаштування застосунку",
    "Also used for the prompts sent to agent sessions.": "Також мова промптів, які отримують сесії агентів.",
    "Summary folder": "Папка підсумків",
    "Where the end-of-session summary file is written. Empty means the default folder:": "Куди записується файл підсумку сесії. Порожнє значення означає типову папку:",
    "Reset to default": "Скинути до типового",
    "Data folder": "Папка даних",
    "Read-only. Tasks and this file are stored here; do not share it.": "Лише читання. Тут зберігаються завдання і цей файл; не передавайте його іншим.",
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
    "Trust mode: no approval prompts for tools": "Режим trust: без запросов на подтверждение инструментов",
    "On by default. Scheduled runs go unattended, so turn it off if you want to approve each tool call.": "По умолчанию включено. Запуски по расписанию идут без присмотра, поэтому выключите, если хотите подтверждать каждый вызов инструмента.",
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
    Prompts: "Промпты",
    "Text sent to agent sessions. Each prompt opens in its own editor.": "Текст, который получают сессии агентов. Каждый промпт открывается в отдельном редакторе.",
    Edit: "Редактировать",
    "Session start message": "Первое сообщение сессии",
    "Description generation prompt": "Промпт генерации описания",
    Customised: "Изменён пользователем",
    "Built-in default": "Встроенный стандарт",
    "Placeholders in {braces} are filled in when the prompt is sent.": "Переменные в фигурных скобках подставляются при отправке промпта.",
    "Placeholders:": "Переменные:",
    "Must stay in the text:": "Обязательно должно остаться в тексте:",
    "Reset this prompt to the built-in text?": "Сбросить этот промпт к встроенному тексту?",
    "Prompt reset": "Промпт сброшен",
    "Prompt saved": "Промпт сохранён",
    "Reset to built-in": "Сбросить к встроенному",
    "Application settings": "Настройки приложения",
    "Also used for the prompts sent to agent sessions.": "Также язык промптов, которые получают сессии агентов.",
    "Summary folder": "Папка итогов",
    "Where the end-of-session summary file is written. Empty means the default folder:": "Куда записывается файл итога сессии. Пустое значение означает папку по умолчанию:",
    "Reset to default": "Сбросить по умолчанию",
    "Data folder": "Папка данных",
    "Read-only. Tasks and this file are stored here; do not share it.": "Только чтение. Здесь хранятся задачи и этот файл; не передавайте его другим.",
    "Task Dashboard": "Task Dashboard"
  }
};
function _e(i, t, n) {
  const d = i === "en" ? void 0 : Je[i];
  let h = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [g, c] of Object.entries(n)) h = h.split(`{${g}}`).join(String(c));
  return h;
}
const De = Me({ lang: "en", t: (i, t) => _e("en", i, t) });
function ee() {
  return Ue(De).t;
}
const v = "/api/apps/task-dashboard", O = "", Ne = ["open", "running", "done", "blocked", "cancelled"], ue = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, me = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ke = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, ge = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, xe = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], we = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], ye = "tdb.lastProject", Ye = `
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
function Te(i) {
  return (i.status === "done" || i.status === "blocked") && (!i.seen_at || (i.updated_at ?? 0) > i.seen_at);
}
function Ie(i) {
  return i.status === "blocked" || !!i.live && i.live !== "working" || Te(i) || !!i.description && !!i.draft_description;
}
function fe(i) {
  return i instanceof Error ? i.message : String(i);
}
function le(i, t) {
  return i ? t && i === t ? "~" : t && i.startsWith(t + "/") ? "~" + i.slice(t.length) : i : "";
}
function Y(i) {
  const t = i.on ? { background: i.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${i.on ? " on" : ""}`, style: t, disabled: i.disabled, onClick: i.onClick, children: [
    i.label,
    i.count !== void 0 ? ` ${i.count}` : ""
  ] });
}
function Se({ todo: i }) {
  const t = ee(), n = ge[i.live ?? "idle"];
  return /* @__PURE__ */ a("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: me[i.status], borderColor: me[i.status] }, children: t(ue[i.status]) }),
    i.live && /* @__PURE__ */ a("span", { className: "pill", title: t("Session state:"), style: { color: n, borderColor: n }, children: [
      "● ",
      t(ke[i.live])
    ] })
  ] });
}
function je(i) {
  if (i.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(i.sessions ?? []).map((n) => n.at));
  return Math.max(i.updated_at ?? 0, t);
}
function Ee({ todos: i }) {
  const t = ee(), n = i.length, d = i.filter((g) => g.status === "done").length, h = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${h}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function Ge({ todos: i }) {
  const t = ee(), n = Ne.map((d) => ({ s: d, n: i.filter((h) => h.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: h }) => /* @__PURE__ */ a("span", { style: { color: me[d] }, children: [
    "● ",
    h,
    " ",
    t(ue[d]).toLowerCase()
  ] }, d)) });
}
function rt() {
  const [i, t] = l("en"), n = (y, I) => _e(i, y, I), d = Oe(), h = Pe(), g = ze(), [c, m] = l([]), [r, j] = l([]), [b, P] = l(""), [k, w] = l(() => {
    try {
      return localStorage.getItem(ye);
    } catch {
      return null;
    }
  }), [C, L] = l(!1), [S, f] = l(null), D = ve((y) => {
    w(y);
    try {
      y === null ? localStorage.removeItem(ye) : localStorage.setItem(ye, y);
    } catch {
    }
  }, []);
  q(() => {
    C && k && k !== O && !r.some((y) => y.path === k) && D(null);
  }, [C, k, r, D]);
  const [u, $] = l(null), [z, x] = l(!1), [E, W] = l(!1), M = ve(async () => {
    try {
      const y = await d.get(`${v}/todos`);
      m(y.todos), j(y.projects), P(y.home), $(null), L(!0), y.language && t(y.language);
    } catch (y) {
      $(fe(y));
    }
  }, [d]), U = Be().active !== !1;
  q(() => {
    if (!U) return;
    M();
    const y = setInterval(() => void M(), 5e3);
    return () => clearInterval(y);
  }, [M, U]);
  const G = qe(), Q = c.filter(Ie).length;
  q(() => {
    G(Q);
  }, [Q, G]);
  const F = async (y, I) => {
    x(!0);
    try {
      await y(), I && h(I, { type: "success" }), await M();
    } catch (H) {
      h(fe(H), { type: "error" });
    } finally {
      x(!1);
    }
  };
  return /* @__PURE__ */ e(De.Provider, { value: { lang: i, t: n }, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Ye }),
    /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: i, onChange: (y) => {
          const I = y.target.value;
          t(I), F(() => d.put(`${v}/settings`, { language: I }));
        }, children: Ce.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            title: n("Application settings"),
            "aria-label": n("Application settings"),
            onClick: () => W(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    E && /* @__PURE__ */ e(
      Qe,
      {
        api: d,
        run: F,
        home: b,
        lang: i,
        onClose: () => W(!1),
        onSaved: (y) => {
          t(y), W(!1);
        }
      }
    ),
    u && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: u }) }),
    k === null ? /* @__PURE__ */ e(
      Ve,
      {
        todos: c,
        projects: r,
        home: b,
        busy: z,
        run: F,
        api: d,
        onOpen: D,
        onOpenTask: (y, I) => {
          f({ key: y, id: I }), D(y);
        }
      }
    ) : /* @__PURE__ */ e(
      tt,
      {
        projectKey: k,
        todos: c.filter((y) => y.project === k),
        projects: r,
        home: b,
        busy: z,
        run: F,
        onPathChange: D,
        api: d,
        navigate: g,
        onBack: () => {
          f(null), D(null);
        },
        initialTaskId: S && S.key === k ? S.id : null
      },
      k
    )
  ] }) });
}
function We(i) {
  const t = ee(), { api: n, onPick: d, initial: h } = i, [g, c] = l(null), [m, r] = l(""), j = ve(async (P) => {
    try {
      const k = await n.get(`${v}/dirs${P ? `?path=${encodeURIComponent(P)}` : ""}`);
      c(k), r("");
    } catch (k) {
      r(fe(k));
    }
  }, [n]);
  if (q(() => {
    j(h || void 0);
  }, [j, h]), !g) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const b = g.path.replace(g.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(g.home), children: t("home") }),
      b.map((P, k) => {
        const w = g.home + "/" + b.slice(0, k + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(w), children: P })
        ] }, w);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      g.parent && /* @__PURE__ */ e(Y, { label: t("↑ up"), onClick: () => void j(g.parent) }),
      g.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      g.dirs.map((P) => /* @__PURE__ */ e(Y, { label: `📁 ${P}`, onClick: () => void j(g.path + "/" + P) }, P))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => d(g.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: le(g.path, g.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function Ve(i) {
  const t = ee(), { todos: n, projects: d, home: h, busy: g, run: c, api: m, onOpen: r, onOpenTask: j } = i, [b, P] = l(null), [k, w] = l(null), [C, L] = l(!1), [S, f] = l(""), D = (o, A) => {
    const T = d.map((he) => he.path), ne = T.indexOf(o), ae = T.indexOf(A);
    ne < 0 || ae < 0 || ne === ae || (T.splice(ne, 1), T.splice(ae, 0, o), c(() => m.put(`${v}/projects/order`, { paths: T })));
  }, [u, $] = l("none"), [z, x] = l(""), [E, W] = l(""), [M, U] = l(!1), [G, Q] = l(xe[0]), [F, y] = l(we[0]), [I, H] = l(""), [se, V] = l(""), [oe, K] = l(""), [de, te] = l(O), J = He(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((o) => o.project === O) },
    ...d.map((o) => ({ key: o.path, name: o.name, path: o.path, color: o.color, icon: o.icon, todos: n.filter((A) => A.project === o.path) }))
  ], [n, d, t]), ce = (o) => {
    o.preventDefault(), !(!E || g) && c(async () => {
      await m.post(`${v}/projects`, { name: z, path: E, color: G, icon: F }), x(""), W(""), $("none");
    }, t("Project created"));
  }, p = (o) => {
    o.preventDefault(), !(!I.trim() || g) && c(async () => {
      await m.post(`${v}/todos`, { title: I, description: se, project: de, jira_key: oe }), H(""), V(""), K(""), $("none");
    }, t("Task created"));
  }, X = J.filter((o) => {
    const A = S.trim().toLowerCase();
    return !A || o.name.toLowerCase().includes(A) || o.path.toLowerCase().includes(A);
  });
  return /* @__PURE__ */ a(re, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => {
        U(!1), $(u === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(N, { onClick: () => $(u === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: S,
          onChange: (o) => f(o.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const o = (_) => {
        var R;
        return _ === O ? t("Standalone tasks") : ((R = d.find((be) => be.path === _)) == null ? void 0 : R.name) ?? _;
      }, A = Te, T = n.filter(Ie), ne = Date.now() / 1e3 - 7 * 24 * 3600, ae = n.filter((_) => (_.status === "done" || _.status === "cancelled") && (_.updated_at ?? 0) >= ne).sort((_, R) => (R.updated_at ?? 0) - (_.updated_at ?? 0)).slice(0, 15), he = n.filter(A).length, B = S.trim().toLowerCase(), pe = B ? n.filter((_) => `${_.title} ${_.jira_key} ${_.description}`.toLowerCase().includes(B)) : [], ie = (_) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => m.post(`${v}/todos/${_.id}/seen`, {})), j(_.project, _.id);
          },
          children: [
            /* @__PURE__ */ e(Se, { todo: _ }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: _.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: o(_.project) })
          ]
        },
        _.id
      );
      return /* @__PURE__ */ a(re, { children: [
        T.length > 0 && !B && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              T.length
            ] }),
            he > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void c(() => m.post(`${v}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          T.map(ie)
        ] }),
        ae.length > 0 && !B && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": C,
              style: { textAlign: "left", padding: 0 },
              onClick: () => L((_) => !_),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                C ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                ae.length
              ] })
            }
          ),
          C && ae.map(ie)
        ] }),
        B && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            pe.length
          ] }),
          pe.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : pe.map(ie)
        ] })
      ] });
    })(),
    u === "project" && /* @__PURE__ */ a("form", { onSubmit: ce, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: z, onChange: (o) => x(o.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          xe.map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => Q(o),
              "aria-label": o,
              style: { width: 22, height: 22, borderRadius: 11, background: o, border: G === o ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            o
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          we.map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => y(o),
              style: { fontSize: 18, background: F === o ? "#262a33" : "transparent", border: "1px solid " + (F === o ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: o
            },
            o
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        E && !M ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: le(E, h) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => U(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(We, { api: m, initial: h, onPick: (o) => {
          W(o), U(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !E || g, children: t("Create project") }) })
    ] }),
    u === "task" && /* @__PURE__ */ a("form", { onSubmit: p, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: I, onChange: (o) => H(o.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(Y, { label: t("Standalone tasks"), on: de === O, onClick: () => te(O) }),
          d.map((o) => /* @__PURE__ */ e(Y, { label: o.name, on: de === o.path, onClick: () => te(o.path) }, o.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: (o) => V(o.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: oe, onChange: (o) => K(o.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !I.trim() || g, children: t("Create task") }) })
    ] }),
    J.length === 0 && /* @__PURE__ */ e($e, { title: t("No projects yet") }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: X.map((o) => {
      const A = o.key !== O;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: A,
          className: `card glow${o.key === O ? " dashed" : ""}${b === o.key ? " dragging" : ""}${k === o.key && b && b !== o.key ? " drop" : ""}`,
          style: { "--c": o.color || "#6f7581" },
          onDragStart: A ? (T) => {
            P(o.key), T.dataTransfer.effectAllowed = "move", T.dataTransfer.setData("text/plain", o.key);
          } : void 0,
          onDragOver: A && b ? (T) => {
            T.preventDefault(), w(o.key);
          } : void 0,
          onDragLeave: () => w((T) => T === o.key ? null : T),
          onDrop: A && b ? (T) => {
            T.preventDefault();
            const ne = b;
            P(null), w(null), D(ne, o.key);
          } : void 0,
          onDragEnd: () => {
            P(null), w(null);
          },
          onClick: () => r(o.key),
          onKeyDown: (T) => {
            T.key === "Enter" && r(o.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: o.color || void 0 }, children: [
                o.icon ? `${o.icon} ` : "",
                o.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: o.path ? le(o.path, h) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Ee, { todos: o.todos }),
            /* @__PURE__ */ e(Ge, { todos: o.todos })
          ]
        },
        o.key || "standalone"
      );
    }) })
  ] });
}
function Qe(i) {
  const t = ee(), { api: n, run: d, home: h, lang: g, onClose: c, onSaved: m } = i, [r, j] = l(null), [b, P] = l(null), [k, w] = l(g), [C, L] = l(""), [S, f] = l(null);
  return q(() => {
    const u = ($) => {
      $.key === "Escape" && !S && c();
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [c, S]), q(() => {
    n.get(`${v}/settings`).then((u) => {
      j(u), L(u.summary_dir_is_default ? "" : u.summary_dir);
    }).catch((u) => P(fe(u)));
  }, []), /* @__PURE__ */ a("div", { onClick: c, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ a(
      "form",
      {
        onClick: (u) => u.stopPropagation(),
        onSubmit: (u) => {
          u.preventDefault(), d(async () => {
            const $ = await n.put(`${v}/settings`, { language: k, summary_dir: C.trim() });
            j($), L($.summary_dir_is_default ? "" : $.summary_dir), m(k);
          }, t("Settings saved"));
        },
        className: "panel",
        style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
        children: [
          /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Application settings") }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: c, children: t("Close (Esc)") })
          ] }),
          b && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: b }) }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Language") }),
            /* @__PURE__ */ e("select", { value: k, onChange: (u) => w(u.target.value), children: Ce.map((u) => /* @__PURE__ */ e("option", { value: u.code, children: u.label }, u.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: C,
                onChange: (u) => L(u.target.value),
                disabled: !r,
                placeholder: (r == null ? void 0 : r.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ a("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              r && le(r.summary_dir_default, h)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { type: "button", onClick: () => L(""), disabled: !r, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            Xe.map((u) => /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Le[u]) }),
              /* @__PURE__ */ e(N, { type: "button", onClick: () => f(u), children: t("Edit") })
            ] }, u))
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: r ? le(r.data_dir, h) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(N, { type: "button", onClick: c, children: t("Cancel") }),
            /* @__PURE__ */ e(N, { type: "submit", primary: !0, disabled: !r, children: t("Save") })
          ] })
        ]
      }
    ),
    S && /* @__PURE__ */ e(Ze, { api: n, run: d, kind: S, lang: g, onClose: () => f(null) })
  ] });
}
const Xe = ["launch", "draft"], Le = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function Ze(i) {
  const t = ee(), { api: n, run: d, kind: h, onClose: g } = i, [c, m] = l(i.lang), [r, j] = l(null), [b, P] = l(""), [k, w] = l(null);
  q(() => {
    const f = (D) => {
      D.key === "Escape" && g();
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [g]), q(() => {
    j(null), w(null), n.get(`${v}/prompts/${h}/${c}`).then((f) => {
      j(f), P(f.text);
    }).catch((f) => w(fe(f)));
  }, [h, c]);
  const C = (f, D) => {
    d(async () => {
      const u = await n.put(`${v}/prompts/${h}/${c}`, f);
      j(u), P(u.text);
    }, D);
  }, L = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && C({ text: "" }, t("Prompt reset"));
  }, S = r !== null && b !== r.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (f) => {
        f.stopPropagation(), g();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ a(
        "form",
        {
          onClick: (f) => f.stopPropagation(),
          onSubmit: (f) => {
            f.preventDefault(), S && C({ text: b }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Le[h]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: g, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: c, onChange: (f) => m(f.target.value), children: Ce.map((f) => /* @__PURE__ */ e("option", { value: f.code, children: f.label }, f.code)) }),
              r && /* @__PURE__ */ e("span", { className: "muted", children: r.custom ? t("Customised") : t("Built-in default") })
            ] }),
            k && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: k }) }),
            /* @__PURE__ */ a("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              r && /* @__PURE__ */ a(re, { children: [
                t("Placeholders:"),
                " ",
                r.placeholders.map((f) => `{${f}}`).join(" "),
                ". "
              ] }),
              r && r.required.length > 0 && /* @__PURE__ */ a(re, { children: [
                t("Must stay in the text:"),
                " ",
                r.required.map((f) => `{${f}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: b,
                onChange: (f) => P(f.target.value),
                disabled: !r,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(N, { type: "button", onClick: L, disabled: !r || !r.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(N, { type: "button", onClick: g, children: t("Cancel") }),
                /* @__PURE__ */ e(N, { type: "submit", primary: !0, disabled: !S, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function et(i) {
  const t = ee(), { api: n, run: d, project: h, home: g, taskCount: c, onClose: m, onMoved: r, onDeleted: j } = i, [b, P] = l(h.name), [k, w] = l(h.color), [C, L] = l(h.icon), [S, f] = l(h.path), [D, u] = l(!1);
  q(() => {
    const x = (E) => {
      E.key === "Escape" && m();
    };
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, [m]);
  const $ = (x) => {
    if (x.preventDefault(), !b.trim()) return;
    const E = { name: b.trim(), color: k, icon: C }, W = S !== h.path;
    W && (E.path = S), d(async () => {
      await n.patch(`${v}/projects?path=${encodeURIComponent(h.path)}`, E), m(), W && r(S);
    }, t("Settings saved"));
  }, z = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: h.name })) || d(async () => {
      await n.del(`${v}/projects?path=${encodeURIComponent(h.path)}`), m(), j();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (x) => x.stopPropagation(),
      onSubmit: $,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: b, onChange: (x) => P(x.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            xe.map((x) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => w(x),
                "aria-label": x,
                style: { width: 22, height: 22, borderRadius: 11, background: x, border: k === x ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              x
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            we.map((x) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => L(x),
                style: { fontSize: 18, background: C === x ? "#262a33" : "transparent", border: "1px solid " + (C === x ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: x
              },
              x
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: S !== h.path ? "#e0b84f" : void 0 }, children: [
            le(S, g),
            S !== h.path && "  " + t("(will be changed)")
          ] }),
          D ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(We, { api: n, initial: S || g, onPick: (x) => {
              f(x), u(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => u(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => u(!0), children: t("Change folder") }) }),
          S !== h.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !b.trim(), children: t("Save") }),
          /* @__PURE__ */ e(N, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: z, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function tt(i) {
  const t = ee(), { projectKey: n, todos: d, projects: h, home: g, busy: c, run: m, api: r, navigate: j, onBack: b, onPathChange: P, initialTaskId: k } = i, w = h.find((p) => p.path === n), [C, L] = l(!1), S = n === O ? t("Standalone tasks") : (w == null ? void 0 : w.name) ?? n, f = (w == null ? void 0 : w.color) || void 0, [D, u] = l("all"), [$, z] = l("all"), [x, E] = l(!1), [W, M] = l(""), [U, G] = l(""), [Q, F] = l(""), [y, I] = l(k ?? null);
  q(() => {
    if (n === O) return;
    let p = !0;
    const X = () => r.get(`${v}/projects/usage?path=${encodeURIComponent(n)}`).then((A) => {
      p && se(A);
    }).catch(() => {
    });
    X();
    const o = setInterval(() => void X(), 3e4);
    return () => {
      p = !1, clearInterval(o);
    };
  }, [r, n]);
  const [H, se] = l(null), [V, oe] = l(""), K = D === "all" ? d : d.filter((p) => p.status === D), te = (D !== "running" || $ === "all" ? K : $ === "working" ? K.filter((p) => p.live === "working") : K.filter((p) => !!p.live && p.live !== "working")).filter((p) => !V.trim() || p.title.toLowerCase().includes(V.trim().toLowerCase())).sort((p, X) => je(X) - je(p)), J = te.find((p) => p.id === y) ?? te[0] ?? null, ce = (p) => {
    p.preventDefault(), !(!W.trim() || c) && m(async () => {
      await r.post(`${v}/todos`, { title: W, description: U, jira_key: Q, project: n }), M(""), G(""), F(""), E(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(re, { children: [
    C && w && /* @__PURE__ */ e(
      et,
      {
        api: r,
        run: m,
        project: w,
        home: g,
        taskCount: d.length,
        onClose: () => L(!1),
        onMoved: P,
        onDeleted: b
      }
    ),
    /* @__PURE__ */ a("div", { className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: b, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: f }, children: [
        w != null && w.icon ? `${w.icon} ` : "",
        S
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: le(n, g) }),
      n !== O && H && H.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: H.credits.toFixed(2), sessions: H.sessions }) }),
      n !== O && w && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => L(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Ee, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: V, onChange: (p) => oe(p.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(Y, { label: t("All"), count: d.length, on: D === "all", color: "#e8e8ea", onClick: () => {
            u("all"), z("all");
          } }),
          Ne.map((p) => /* @__PURE__ */ e(
            Y,
            {
              label: t(ue[p]),
              count: d.filter((X) => X.status === p).length,
              on: D === p,
              color: me[p],
              onClick: () => {
                u(p), z("all");
              }
            },
            p
          ))
        ] }),
        D === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(Y, { label: t("All"), count: K.length, on: $ === "all", color: "#e8e8ea", onClick: () => z("all") }),
          /* @__PURE__ */ e(
            Y,
            {
              label: t("Thinking"),
              count: K.filter((p) => p.live === "working").length,
              on: $ === "working",
              color: ge.working,
              onClick: () => z("working")
            }
          ),
          /* @__PURE__ */ e(
            Y,
            {
              label: t("Waiting for you"),
              count: K.filter((p) => !!p.live && p.live !== "working").length,
              on: $ === "attention",
              color: ge.idle,
              onClick: () => z("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(N, { primary: !0, onClick: () => E(!x), children: t(x ? "Close" : "New task") }),
        x && /* @__PURE__ */ a("form", { onSubmit: ce, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (p) => M(p.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: U, onChange: (p) => G(p.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: Q, onChange: (p) => F(p.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          te.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          te.map((p) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(J == null ? void 0 : J.id) === p.id ? " sel" : ""}`,
              style: { "--accent": f || "#6c9fff" },
              onClick: () => I(p.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(Se, { todo: p }),
                  p.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: p.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: p.title })
              ]
            },
            p.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: J ? /* @__PURE__ */ e(nt, { todo: J, open: !0, detail: !0, onToggle: () => {
      }, projects: h, busy: c, run: m, api: r, navigate: j, siblings: d }, J.id) : /* @__PURE__ */ e($e, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function nt(i) {
  const t = ee(), { todo: n, open: d, onToggle: h, projects: g, busy: c, run: m, api: r, navigate: j, detail: b, siblings: P } = i, [k, w] = l(""), [C, L] = l(null), S = n.worktree_path ?? "";
  q(() => {
    if (!b || !S) {
      L(null);
      return;
    }
    let s = !0;
    return r.get(`${v}/todos/${n.id}/worktree`).then((Z) => {
      s && L(Z);
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [b, n.id, S, n.status, n.version, r]);
  const f = Pe(), [D, u] = l(!1), [$, z] = l(n.blocked_reason), [x, E] = l(!1), [W, M] = l(n.title), [U, G] = l(n.description), [Q, F] = l(n.jira_key), [y, I] = l(n.draft_description || n.description), [H, se] = l(!1), [V, oe] = l(""), [K, de] = l(""), [te, J] = l(!1);
  q(() => {
    I(n.draft_description || n.description);
  }, [n.draft_description, n.description]), q(() => {
    const s = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    b && s && r.post(`${v}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [b, n.id, n.status, n.updated_at, n.seen_at, r]);
  const ce = (s, Z = {}) => m(() => r.post(`${v}/todos/${n.id}/status`, { version: n.version, status: s, ...Z }), t("Status updated")), p = (s) => {
    if (s === "blocked") {
      u(!0);
      return;
    }
    u(!1), ce(s);
  }, X = (s) => {
    s.preventDefault(), $.trim() && (u(!1), ce("blocked", { reason: $ }));
  }, o = (s) => {
    J(!1), s !== n.project && m(() => r.patch(`${v}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, A = (s) => {
    s.preventDefault(), !(!W.trim() || c) && m(async () => {
      await r.patch(`${v}/todos/${n.id}`, { version: n.version, title: W, description: U, jira_key: Q }), E(!1);
    }, t("Saved"));
  }, T = (s) => {
    s.preventDefault(), !(!V.trim() || c) && m(async () => {
      await r.post(`${v}/todos/${n.id}/notes`, { text: V }), oe("");
    }, t("Note added"));
  }, ne = (s) => {
    s.preventDefault(), !(!k.trim() || c) && m(async () => {
      await r.post(`${v}/todos/${n.id}/reply`, { version: n.version, text: k }), w("");
    }, t("Reply sent"));
  }, ae = () => {
    const s = y.trim();
    !s || c || (m(() => r.post(`${v}/todos/${n.id}/approve`, { description: s }), t("Description approved")), se(!1));
  }, he = !!n.description && n.status !== "running", [B, pe] = l(null);
  q(() => {
    if (!d || !n.launched_session_id) return;
    let s = !0;
    return r.get(`${v}/todos/${n.id}/usage`).then((Z) => {
      s && pe(Z);
    }).catch(() => {
      s && pe({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [ie, _] = l(null);
  q(() => {
    if (b || !d || !n.launched_session_id) return;
    let s = !0;
    const Z = () => r.get(`${v}/todos/${n.id}/session`).then((Re) => {
      s && _(Re.turns ?? []);
    }).catch(() => {
      s && _([]);
    });
    Z();
    const Ae = setInterval(() => void Z(), 1e4);
    return () => {
      s = !1, clearInterval(Ae);
    };
  }, [d, b, n.id, n.launched_session_id, n.live, r]);
  const R = g.find((s) => s.path === n.project), be = (R == null ? void 0 : R.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !b && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: h, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(Se, { todo: n }) }),
      /* @__PURE__ */ e("span", { className: "title", onClick: h, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: n.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: h,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: n.summary ? t("Summary: {summary}", { summary: n.summary }) : n.description ? n.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (R == null ? void 0 : R.color) || "#aab0bb", borderColor: (R == null ? void 0 : R.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        R != null && R.icon ? `${R.icon} ` : "",
        be
      ] }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => j(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t(d ? "collapse" : "details") })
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
          onClick: () => j(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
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
          t(ke[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ne.map((s) => /* @__PURE__ */ e(
          Y,
          {
            label: t(ue[s]),
            on: n.status === s,
            color: me[s],
            disabled: c,
            onClick: () => p(s)
          },
          s
        )) }),
        D && /* @__PURE__ */ a("form", { onSubmit: X, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: $,
              onChange: (s) => z(s.target.value)
            }
          ),
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !$.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(N, { onClick: () => u(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(Y, { label: t("Standalone tasks"), on: n.project === O, disabled: c, onClick: () => o(O) }),
          g.map((s) => /* @__PURE__ */ e(Y, { label: s.name, on: n.project === s.path, disabled: c, onClick: () => o(s.path) }, s.path)),
          !te && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => J(!0), children: t("move…") })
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
          (s = navigator.clipboard) == null || s.writeText(n.summary), f(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        x ? /* @__PURE__ */ a("form", { onSubmit: A, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (s) => M(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: U, onChange: (s) => G(s.target.value) }),
          /* @__PURE__ */ e("input", { value: Q, onChange: (s) => F(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(N, { onClick: () => E(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(re, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(Ke, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            M(n.title), G(n.description), F(n.jira_key), E(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || H || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: y, onChange: (s) => I(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { onClick: () => void m(() => r.post(`${v}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(N, { primary: !0, onClick: ae, disabled: c || !y.trim(), children: t("Approve description") }),
          H && /* @__PURE__ */ e(N, { onClick: () => se(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        I(n.description), se(!0);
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
        /* @__PURE__ */ a("form", { onSubmit: T, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: V, onChange: (s) => oe(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", disabled: !V.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: ge[n.live] }, children: [
            "● ",
            t(ke[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ue[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => j(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: ne, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: k, onChange: (s) => w(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", primary: !0, disabled: !k.trim() || c, children: t("Reply to the agent →") })
        ] }),
        b && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(Fe, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0 }) }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (n.sessions ?? []).slice(0, -1).reverse().map((s) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => j(`/chat?sid=${encodeURIComponent(s.key)}`),
              children: new Date(s.at * 1e3).toLocaleString()
            },
            s.key
          ))
        ] }),
        !b && ie && ie.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !b && (ie ?? []).slice(-3).map((s, Z) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, Z))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        B != null && B.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (B.credits ?? 0).toFixed(2),
            turns: B.turns ?? 0,
            steps: B.steps ?? 0,
            minutes: Math.round((B.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (B.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(B ? "no usage data for this session" : "loading…") })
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
              onClick: () => void m(() => r.post(`${v}/todos/${n.id}/launch`, {}), t("Session launched")),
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
              checked: n.trust !== !1,
              disabled: c,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (s) => void m(() => r.patch(`${v}/todos/${n.id}`, { version: n.version, trust: s.target.checked }), t("Saved"))
            }
          ),
          /* @__PURE__ */ e("span", { children: t("Trust mode: no approval prompts for tools") }),
          /* @__PURE__ */ e("span", { className: "muted", children: t("On by default. Scheduled runs go unattended, so turn it off if you want to approve each tool call.") })
        ] }),
        /* @__PURE__ */ a("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: !!n.worktree,
              disabled: c || !n.project,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (s) => void m(() => r.patch(`${v}/todos/${n.id}`, { version: n.version, worktree: s.target.checked }), t("Saved"))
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
            C && (C.exists ? /* @__PURE__ */ a("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: C.ahead ?? 0 }),
              " · ",
              C.dirty ? t("uncommitted changes") : t("clean")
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
                disabled: c || n.status !== "done" || !(C != null && C.exists) || !!(C != null && C.dirty),
                onClick: () => void m(() => r.post(`${v}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              N,
              {
                disabled: c || n.status === "running" || !(C != null && C.exists),
                onClick: () => void m(() => r.post(`${v}/todos/${n.id}/worktree/remove`, {}), t("Worktree removed")),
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
              onChange: (s) => void m(() => r.patch(`${v}/todos/${n.id}`, { version: n.version, after: s.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (P ?? []).filter((s) => s.project === n.project && s.id !== n.id).map((s) => /* @__PURE__ */ e("option", { value: s.id, children: s.title }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: K, onChange: (s) => de(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            N,
            {
              disabled: c || !K,
              onClick: () => void m(() => r.post(`${v}/todos/${n.id}/schedule`, { at: K || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(re, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => r.post(`${v}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => r.del(`${v}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  rt as default
};
