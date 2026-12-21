import { jsx as e, jsxs as a, Fragment as re } from "react/jsx-runtime";
import { useAppApi as Ue, useNotify as $e, useNavigate as Ye, useAppInfo as Je, useNavBadge as Ge, ChatEmbed as Ve } from "@kirocrew/app-sdk";
import { Btn as S, EmptyState as Ie, MarkdownRenderer as De } from "@kirocrew/app-sdk/ui";
import { createContext as _e, useContext as Te, useState as l, useCallback as ge, useEffect as R, useRef as Ee, useMemo as Qe } from "react";
const Ne = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], Xe = {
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
    "Summary files": "Файли підсумків",
    "Show summary files": "Показати файли підсумків",
    "Hide summary files": "Сховати файли підсумків",
    "No summary files yet. They appear here when a session finishes.": "Файлів підсумків ще немає. Вони з’являться тут після завершення сесії.",
    "Back to the list": "До списку",
    "Could not open the file: {error}": "Не вдалося відкрити файл: {error}",
    "Only the first part is shown: the file is larger than 512 KB.": "Показано лише початок: файл більший за 512 КБ.",
    "Folder: {dir}": "Папка: {dir}",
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
    "Summary files": "Файлы саммари",
    "Show summary files": "Показать файлы саммари",
    "Hide summary files": "Скрыть файлы саммари",
    "No summary files yet. They appear here when a session finishes.": "Файлов саммари пока нет. Они появятся здесь после завершения сессии.",
    "Back to the list": "К списку",
    "Could not open the file: {error}": "Не удалось открыть файл: {error}",
    "Only the first part is shown: the file is larger than 512 KB.": "Показано только начало: файл больше 512 КБ.",
    "Folder: {dir}": "Папка: {dir}",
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
function We(o, t, n) {
  const d = o === "en" ? void 0 : Xe[o];
  let h = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [p, c] of Object.entries(n)) h = h.split(`{${p}}`).join(String(c));
  return h;
}
const Le = _e({ lang: "en", t: (o, t) => We("en", o, t) });
function Z() {
  return Te(Le).t;
}
const k = "/api/apps/task-dashboard", O = "", Se = ["open", "running", "done", "blocked", "cancelled"], fe = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, ye = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, xe = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, be = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, we = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], Ce = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], ve = "tdb.lastProject", ke = "tdb.summaryPanel", Re = _e(() => {
});
function Oe(o, t) {
  R(() => {
    const n = o.current;
    if (!n) return;
    const d = n.closest(".tdb"), h = () => d == null ? void 0 : d.style.setProperty(t, `${n.offsetHeight}px`);
    h();
    const p = new ResizeObserver(h);
    return p.observe(n), () => p.disconnect();
  }, [o, t]);
}
const Ze = `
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
.tdb .pp-head { position: sticky; top: var(--tdb-top-h, 0px); z-index: 5; background: #16181e; padding: 10px 0; }
.tdb .detail-head { position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px)); z-index: 4; background: #161920; }
.tdb .tdb-top { position: sticky; top: 0; z-index: 6; background: #16181e; margin: 0 -24px; padding: 10px 24px; }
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
.tdb .pp-side { display: grid; gap: 14px; min-width: 0; position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px) + 12px); }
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
function Ae(o) {
  return (o.status === "done" || o.status === "blocked") && (!o.seen_at || (o.updated_at ?? 0) > o.seen_at);
}
function ze(o) {
  return o.status === "blocked" || !!o.live && o.live !== "working" || Ae(o) || !!o.description && !!o.draft_description;
}
function ce(o) {
  return o instanceof Error ? o.message : String(o);
}
function pe(o, t) {
  return o ? t && o === t ? "~" : t && o.startsWith(t + "/") ? "~" + o.slice(t.length) : o : "";
}
function X(o) {
  const t = o.on ? { background: o.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${o.on ? " on" : ""}`, style: t, disabled: o.disabled, onClick: o.onClick, children: [
    o.label,
    o.count !== void 0 ? ` ${o.count}` : ""
  ] });
}
function je({ todo: o }) {
  const t = Z(), n = be[o.live ?? "idle"];
  return /* @__PURE__ */ a("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: ye[o.status], borderColor: ye[o.status] }, children: t(fe[o.status]) }),
    o.live && /* @__PURE__ */ a("span", { className: "pill", title: t("Session state:"), style: { color: n, borderColor: n }, children: [
      "● ",
      t(xe[o.live])
    ] })
  ] });
}
function Pe(o) {
  if (o.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(o.sessions ?? []).map((n) => n.at));
  return Math.max(o.updated_at ?? 0, t);
}
function Be({ todos: o }) {
  const t = Z(), n = o.length, d = o.filter((p) => p.status === "done").length, h = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${h}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function et({ todos: o }) {
  const t = Z(), n = Se.map((d) => ({ s: d, n: o.filter((h) => h.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: h }) => /* @__PURE__ */ a("span", { style: { color: ye[d] }, children: [
    "● ",
    h,
    " ",
    t(fe[d]).toLowerCase()
  ] }, d)) });
}
function ut() {
  const [o, t] = l("en"), n = (m, z) => We(o, m, z), d = Ue(), h = $e(), p = Ye(), [c, g] = l([]), [r, j] = l([]), [b, P] = l(""), [x, w] = l(() => {
    try {
      return localStorage.getItem(ve);
    } catch {
      return null;
    }
  }), [C, T] = l(!1), [v, y] = l(null), _ = ge((m) => {
    w(m);
    try {
      m === null ? localStorage.removeItem(ve) : localStorage.setItem(ve, m);
    } catch {
    }
  }, []);
  R(() => {
    C && x && x !== O && !r.some((m) => m.path === x) && _(null);
  }, [C, x, r, _]);
  const [f, I] = l(null), [A, N] = l(!1), [E, W] = l(!1), [H, Y] = l(() => {
    try {
      return localStorage.getItem(ke) === "1";
    } catch {
      return !1;
    }
  }), [ee, te] = l(null), J = Ee(null);
  Oe(J, "--tdb-top-h");
  const se = ge((m) => {
    te(m), Y(!0);
    try {
      localStorage.setItem(ke, "1");
    } catch {
    }
  }, []), K = () => {
    const m = !H;
    Y(m);
    try {
      localStorage.setItem(ke, m ? "1" : "0");
    } catch {
    }
  }, q = ge(async () => {
    try {
      const m = await d.get(`${k}/todos`);
      g(m.todos), j(m.projects), P(m.home), I(null), T(!0), m.language && t(m.language);
    } catch (m) {
      I(ce(m));
    }
  }, [d]), F = Je().active !== !1;
  R(() => {
    if (!F) return;
    q();
    const m = setInterval(() => void q(), 5e3);
    return () => clearInterval(m);
  }, [q, F]);
  const G = Ge(), V = c.filter(ze).length;
  R(() => {
    G(V);
  }, [V, G]);
  const M = async (m, z) => {
    N(!0);
    try {
      await m(), z && h(z, { type: "success" }), await q();
    } catch (Q) {
      h(ce(Q), { type: "error" });
    } finally {
      N(!1);
    }
  };
  return /* @__PURE__ */ e(Le.Provider, { value: { lang: o, t: n }, children: /* @__PURE__ */ e(Re.Provider, { value: se, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Ze }),
    /* @__PURE__ */ a("div", { ref: J, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: o, onChange: (m) => {
          const z = m.target.value;
          t(z), M(() => d.put(`${k}/settings`, { language: z }));
        }, children: Ne.map((m) => /* @__PURE__ */ e("option", { value: m.code, children: m.label }, m.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            onClick: K,
            "aria-pressed": H,
            title: n(H ? "Hide summary files" : "Show summary files"),
            "aria-label": n(H ? "Hide summary files" : "Show summary files"),
            style: { fontSize: 16, lineHeight: 1 },
            children: "📄"
          }
        ),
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
      at,
      {
        api: d,
        run: M,
        home: b,
        lang: o,
        onClose: () => W(!1),
        onSaved: (m) => {
          t(m), W(!1);
        }
      }
    ),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ a("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        f && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: f }) }),
        x === null ? /* @__PURE__ */ e(
          nt,
          {
            todos: c,
            projects: r,
            home: b,
            busy: A,
            run: M,
            api: d,
            onOpen: _,
            onOpenTask: (m, z) => {
              y({ key: m, id: z }), _(m);
            }
          }
        ) : /* @__PURE__ */ e(
          rt,
          {
            projectKey: x,
            todos: c.filter((m) => m.project === x),
            projects: r,
            home: b,
            busy: A,
            run: M,
            onPathChange: _,
            api: d,
            navigate: p,
            onBack: () => {
              y(null), _(null);
            },
            initialTaskId: v && v.key === x ? v.id : null
          },
          x
        )
      ] }),
      H && /* @__PURE__ */ e(tt, { api: d, onClose: K, filePath: ee, onFilePath: te })
    ] })
  ] }) }) });
}
function tt(o) {
  const { api: t, onClose: n, filePath: d, onFilePath: h } = o, p = Z(), [c, g] = l(null), [r, j] = l(null), [b, P] = l(""), [x, w] = l(""), C = ge(async () => {
    try {
      g(await t.get(`${k}/summaries`)), P("");
    } catch (v) {
      P(ce(v));
    }
  }, [t]);
  R(() => {
    C();
    const v = setInterval(() => void C(), 1e4);
    return () => clearInterval(v);
  }, [C]), R(() => {
    if (j(null), w(""), d === null) return;
    let v = !0;
    return t.get(`${k}/file?path=${encodeURIComponent(d)}`).then((y) => {
      v && j(y);
    }).catch((y) => {
      v && w(ce(y));
    }), () => {
      v = !1;
    };
  }, [t, d]);
  const T = (v) => new Date(v * 1e3).toLocaleString();
  return /* @__PURE__ */ a("aside", { "aria-label": p("Summary files"), style: {
    width: 380,
    maxWidth: "45%",
    flex: "0 0 auto",
    position: "sticky",
    top: "calc(var(--tdb-top-h, 56px) + 8px)",
    maxHeight: "calc(100vh - var(--tdb-top-h, 56px) - 16px)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minHeight: 0,
    boxSizing: "border-box",
    border: "1px solid #2a2e37",
    borderRadius: 10,
    padding: 12,
    background: "#1b1e25"
  }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: p("Summary files") }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          onClick: n,
          title: p("Hide summary files"),
          "aria-label": p("Hide summary files"),
          style: { fontSize: 18, lineHeight: 1 },
          children: "×"
        }
      )
    ] }),
    b && /* @__PURE__ */ e("div", { className: "danger", children: b }),
    d !== null ? /* @__PURE__ */ a(re, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => h(null), children: [
        "← ",
        p("Back to the list")
      ] }) }),
      x && /* @__PURE__ */ e("div", { className: "danger", children: p("Could not open the file: {error}", { error: x }) }),
      r && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: r.path }),
      r && r.truncated && /* @__PURE__ */ e("div", { className: "muted", children: p("Only the first part is shown: the file is larger than 512 KB.") }),
      r && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(De, { content: r.content }) })
    ] }) : c && c.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: p("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((c == null ? void 0 : c.files) ?? []).map((v) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => h(`${(c == null ? void 0 : c.dir) ?? ""}/${v.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "#e8e8ea",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: v.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: T(v.modified) })
    ] }) }, v.name)) }),
    c && d === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: p("Folder: {dir}", { dir: c.dir }) })
  ] });
}
function Fe(o) {
  const t = Z(), { api: n, onPick: d, initial: h } = o, [p, c] = l(null), [g, r] = l(""), j = ge(async (P) => {
    try {
      const x = await n.get(`${k}/dirs${P ? `?path=${encodeURIComponent(P)}` : ""}`);
      c(x), r("");
    } catch (x) {
      r(ce(x));
    }
  }, [n]);
  if (R(() => {
    j(h || void 0);
  }, [j, h]), !p) return /* @__PURE__ */ e("div", { className: "muted", children: g || t("Opening folders…") });
  const b = p.path.replace(p.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(p.home), children: t("home") }),
      b.map((P, x) => {
        const w = p.home + "/" + b.slice(0, x + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(w), children: P })
        ] }, w);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      p.parent && /* @__PURE__ */ e(X, { label: t("↑ up"), onClick: () => void j(p.parent) }),
      p.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      p.dirs.map((P) => /* @__PURE__ */ e(X, { label: `📁 ${P}`, onClick: () => void j(p.path + "/" + P) }, P))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(S, { primary: !0, onClick: () => d(p.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: pe(p.path, p.home) })
    ] }),
    g && /* @__PURE__ */ e("div", { className: "danger", children: g })
  ] });
}
function nt(o) {
  const t = Z(), { todos: n, projects: d, home: h, busy: p, run: c, api: g, onOpen: r, onOpenTask: j } = o, [b, P] = l(null), [x, w] = l(null), [C, T] = l(!1), [v, y] = l(""), _ = (i, L) => {
    const D = d.map((me) => me.path), ie = D.indexOf(i), oe = D.indexOf(L);
    ie < 0 || oe < 0 || ie === oe || (D.splice(ie, 1), D.splice(oe, 0, i), c(() => g.put(`${k}/projects/order`, { paths: D })));
  }, [f, I] = l("none"), [A, N] = l(""), [E, W] = l(""), [H, Y] = l(!1), [ee, te] = l(we[0]), [J, se] = l(Ce[0]), [K, q] = l(""), [F, G] = l(""), [V, M] = l(""), [m, z] = l(O), Q = Qe(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((i) => i.project === O) },
    ...d.map((i) => ({ key: i.path, name: i.name, path: i.path, color: i.color, icon: i.icon, todos: n.filter((L) => L.project === i.path) }))
  ], [n, d, t]), ne = (i) => {
    i.preventDefault(), !(!E || p) && c(async () => {
      await g.post(`${k}/projects`, { name: A, path: E, color: ee, icon: J }), N(""), W(""), I("none");
    }, t("Project created"));
  }, he = (i) => {
    i.preventDefault(), !(!K.trim() || p) && c(async () => {
      await g.post(`${k}/todos`, { title: K, description: F, project: m, jira_key: V }), q(""), G(""), M(""), I("none");
    }, t("Task created"));
  }, u = Q.filter((i) => {
    const L = v.trim().toLowerCase();
    return !L || i.name.toLowerCase().includes(L) || i.path.toLowerCase().includes(L);
  });
  return /* @__PURE__ */ a(re, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(S, { primary: !0, onClick: () => {
        Y(!1), I(f === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(S, { onClick: () => I(f === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: v,
          onChange: (i) => y(i.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const i = ($) => {
        var de;
        return $ === O ? t("Standalone tasks") : ((de = d.find((B) => B.path === $)) == null ? void 0 : de.name) ?? $;
      }, L = Ae, D = n.filter(ze), ie = Date.now() / 1e3 - 7 * 24 * 3600, oe = n.filter(($) => ($.status === "done" || $.status === "cancelled") && ($.updated_at ?? 0) >= ie).sort(($, de) => (de.updated_at ?? 0) - ($.updated_at ?? 0)).slice(0, 15), me = n.filter(L).length, le = v.trim().toLowerCase(), U = le ? n.filter(($) => `${$.title} ${$.jira_key} ${$.description}`.toLowerCase().includes(le)) : [], ue = ($) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => g.post(`${k}/todos/${$.id}/seen`, {})), j($.project, $.id);
          },
          children: [
            /* @__PURE__ */ e(je, { todo: $ }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: $.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: i($.project) })
          ]
        },
        $.id
      );
      return /* @__PURE__ */ a(re, { children: [
        D.length > 0 && !le && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              D.length
            ] }),
            me > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void c(() => g.post(`${k}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          D.map(ue)
        ] }),
        oe.length > 0 && !le && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": C,
              style: { textAlign: "left", padding: 0 },
              onClick: () => T(($) => !$),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                C ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                oe.length
              ] })
            }
          ),
          C && oe.map(ue)
        ] }),
        le && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            U.length
          ] }),
          U.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : U.map(ue)
        ] })
      ] });
    })(),
    f === "project" && /* @__PURE__ */ a("form", { onSubmit: ne, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: A, onChange: (i) => N(i.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          we.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => te(i),
              "aria-label": i,
              style: { width: 22, height: 22, borderRadius: 11, background: i, border: ee === i ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            i
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          Ce.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => se(i),
              style: { fontSize: 18, background: J === i ? "#262a33" : "transparent", border: "1px solid " + (J === i ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: i
            },
            i
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        E && !H ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: pe(E, h) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Y(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Fe, { api: g, initial: h, onPick: (i) => {
          W(i), Y(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !E || p, children: t("Create project") }) })
    ] }),
    f === "task" && /* @__PURE__ */ a("form", { onSubmit: he, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: K, onChange: (i) => q(i.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(X, { label: t("Standalone tasks"), on: m === O, onClick: () => z(O) }),
          d.map((i) => /* @__PURE__ */ e(X, { label: i.name, on: m === i.path, onClick: () => z(i.path) }, i.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: F, onChange: (i) => G(i.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: V, onChange: (i) => M(i.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !K.trim() || p, children: t("Create task") }) })
    ] }),
    Q.length === 0 && /* @__PURE__ */ e(Ie, { title: t("No projects yet") }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: u.map((i) => {
      const L = i.key !== O;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: L,
          className: `card glow${i.key === O ? " dashed" : ""}${b === i.key ? " dragging" : ""}${x === i.key && b && b !== i.key ? " drop" : ""}`,
          style: { "--c": i.color || "#6f7581" },
          onDragStart: L ? (D) => {
            P(i.key), D.dataTransfer.effectAllowed = "move", D.dataTransfer.setData("text/plain", i.key);
          } : void 0,
          onDragOver: L && b ? (D) => {
            D.preventDefault(), w(i.key);
          } : void 0,
          onDragLeave: () => w((D) => D === i.key ? null : D),
          onDrop: L && b ? (D) => {
            D.preventDefault();
            const ie = b;
            P(null), w(null), _(ie, i.key);
          } : void 0,
          onDragEnd: () => {
            P(null), w(null);
          },
          onClick: () => r(i.key),
          onKeyDown: (D) => {
            D.key === "Enter" && r(i.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: i.color || void 0 }, children: [
                i.icon ? `${i.icon} ` : "",
                i.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i.path ? pe(i.path, h) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Be, { todos: i.todos }),
            /* @__PURE__ */ e(et, { todos: i.todos })
          ]
        },
        i.key || "standalone"
      );
    }) })
  ] });
}
function at(o) {
  const t = Z(), { api: n, run: d, home: h, lang: p, onClose: c, onSaved: g } = o, [r, j] = l(null), [b, P] = l(null), [x, w] = l(p), [C, T] = l(""), [v, y] = l(null);
  return R(() => {
    const f = (I) => {
      I.key === "Escape" && !v && c();
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [c, v]), R(() => {
    n.get(`${k}/settings`).then((f) => {
      j(f), T(f.summary_dir_is_default ? "" : f.summary_dir);
    }).catch((f) => P(ce(f)));
  }, []), /* @__PURE__ */ a("div", { onClick: c, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ a(
      "form",
      {
        onClick: (f) => f.stopPropagation(),
        onSubmit: (f) => {
          f.preventDefault(), d(async () => {
            const I = await n.put(`${k}/settings`, { language: x, summary_dir: C.trim() });
            j(I), T(I.summary_dir_is_default ? "" : I.summary_dir), g(x);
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
            /* @__PURE__ */ e("select", { value: x, onChange: (f) => w(f.target.value), children: Ne.map((f) => /* @__PURE__ */ e("option", { value: f.code, children: f.label }, f.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: C,
                onChange: (f) => T(f.target.value),
                disabled: !r,
                placeholder: (r == null ? void 0 : r.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ a("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              r && pe(r.summary_dir_default, h)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { type: "button", onClick: () => T(""), disabled: !r, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            st.map((f) => /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(He[f]) }),
              /* @__PURE__ */ e(S, { type: "button", onClick: () => y(f), children: t("Edit") })
            ] }, f))
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: r ? pe(r.data_dir, h) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(S, { type: "button", onClick: c, children: t("Cancel") }),
            /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !r, children: t("Save") })
          ] })
        ]
      }
    ),
    v && /* @__PURE__ */ e(it, { api: n, run: d, kind: v, lang: p, onClose: () => y(null) })
  ] });
}
const st = ["launch", "draft"], He = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function it(o) {
  const t = Z(), { api: n, run: d, kind: h, onClose: p } = o, [c, g] = l(o.lang), [r, j] = l(null), [b, P] = l(""), [x, w] = l(null);
  R(() => {
    const y = (_) => {
      _.key === "Escape" && p();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [p]), R(() => {
    j(null), w(null), n.get(`${k}/prompts/${h}/${c}`).then((y) => {
      j(y), P(y.text);
    }).catch((y) => w(ce(y)));
  }, [h, c]);
  const C = (y, _) => {
    d(async () => {
      const f = await n.put(`${k}/prompts/${h}/${c}`, y);
      j(f), P(f.text);
    }, _);
  }, T = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && C({ text: "" }, t("Prompt reset"));
  }, v = r !== null && b !== r.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (y) => {
        y.stopPropagation(), p();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ a(
        "form",
        {
          onClick: (y) => y.stopPropagation(),
          onSubmit: (y) => {
            y.preventDefault(), v && C({ text: b }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(He[h]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: p, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: c, onChange: (y) => g(y.target.value), children: Ne.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
              r && /* @__PURE__ */ e("span", { className: "muted", children: r.custom ? t("Customised") : t("Built-in default") })
            ] }),
            x && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: x }) }),
            /* @__PURE__ */ a("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              r && /* @__PURE__ */ a(re, { children: [
                t("Placeholders:"),
                " ",
                r.placeholders.map((y) => `{${y}}`).join(" "),
                ". "
              ] }),
              r && r.required.length > 0 && /* @__PURE__ */ a(re, { children: [
                t("Must stay in the text:"),
                " ",
                r.required.map((y) => `{${y}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: b,
                onChange: (y) => P(y.target.value),
                disabled: !r,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(S, { type: "button", onClick: T, disabled: !r || !r.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(S, { type: "button", onClick: p, children: t("Cancel") }),
                /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !v, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function ot(o) {
  const t = Z(), { api: n, run: d, project: h, home: p, taskCount: c, onClose: g, onMoved: r, onDeleted: j } = o, [b, P] = l(h.name), [x, w] = l(h.color), [C, T] = l(h.icon), [v, y] = l(h.path), [_, f] = l(!1);
  R(() => {
    const N = (E) => {
      E.key === "Escape" && g();
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [g]);
  const I = (N) => {
    if (N.preventDefault(), !b.trim()) return;
    const E = { name: b.trim(), color: x, icon: C }, W = v !== h.path;
    W && (E.path = v), d(async () => {
      await n.patch(`${k}/projects?path=${encodeURIComponent(h.path)}`, E), g(), W && r(v);
    }, t("Settings saved"));
  }, A = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: h.name })) || d(async () => {
      await n.del(`${k}/projects?path=${encodeURIComponent(h.path)}`), g(), j();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: g, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (N) => N.stopPropagation(),
      onSubmit: I,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: g, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: b, onChange: (N) => P(N.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            we.map((N) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => w(N),
                "aria-label": N,
                style: { width: 22, height: 22, borderRadius: 11, background: N, border: x === N ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              N
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            Ce.map((N) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => T(N),
                style: { fontSize: 18, background: C === N ? "#262a33" : "transparent", border: "1px solid " + (C === N ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: N
              },
              N
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: v !== h.path ? "#e0b84f" : void 0 }, children: [
            pe(v, p),
            v !== h.path && "  " + t("(will be changed)")
          ] }),
          _ ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Fe, { api: n, initial: v || p, onPick: (N) => {
              y(N), f(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { onClick: () => f(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { onClick: () => f(!0), children: t("Change folder") }) }),
          v !== h.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !b.trim(), children: t("Save") }),
          /* @__PURE__ */ e(S, { onClick: g, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: A, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function rt(o) {
  const t = Z(), { projectKey: n, todos: d, projects: h, home: p, busy: c, run: g, api: r, navigate: j, onBack: b, onPathChange: P, initialTaskId: x } = o, w = h.find((u) => u.path === n), [C, T] = l(!1), v = n === O ? t("Standalone tasks") : (w == null ? void 0 : w.name) ?? n, y = (w == null ? void 0 : w.color) || void 0, [_, f] = l("all"), [I, A] = l("all"), [N, E] = l(!1), [W, H] = l(""), [Y, ee] = l(""), [te, J] = l(""), [se, K] = l(x ?? null), q = Ee(null);
  Oe(q, "--pp-head-h"), R(() => {
    if (n === O) return;
    let u = !0;
    const i = () => r.get(`${k}/projects/usage?path=${encodeURIComponent(n)}`).then((D) => {
      u && G(D);
    }).catch(() => {
    });
    i();
    const L = setInterval(() => void i(), 3e4);
    return () => {
      u = !1, clearInterval(L);
    };
  }, [r, n]);
  const [F, G] = l(null), [V, M] = l(""), m = _ === "all" ? d : d.filter((u) => u.status === _), Q = (_ !== "running" || I === "all" ? m : I === "working" ? m.filter((u) => u.live === "working") : m.filter((u) => !!u.live && u.live !== "working")).filter((u) => !V.trim() || u.title.toLowerCase().includes(V.trim().toLowerCase())).sort((u, i) => Pe(i) - Pe(u)), ne = Q.find((u) => u.id === se) ?? Q[0] ?? null, he = (u) => {
    u.preventDefault(), !(!W.trim() || c) && g(async () => {
      await r.post(`${k}/todos`, { title: W, description: Y, jira_key: te, project: n }), H(""), ee(""), J(""), E(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(re, { children: [
    C && w && /* @__PURE__ */ e(
      ot,
      {
        api: r,
        run: g,
        project: w,
        home: p,
        taskCount: d.length,
        onClose: () => T(!1),
        onMoved: P,
        onDeleted: b
      }
    ),
    /* @__PURE__ */ a("div", { ref: q, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: b, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: y }, children: [
        w != null && w.icon ? `${w.icon} ` : "",
        v
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: pe(n, p) }),
      n !== O && F && F.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: F.credits.toFixed(2), sessions: F.sessions }) }),
      n !== O && w && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => T(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Be, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: V, onChange: (u) => M(u.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(X, { label: t("All"), count: d.length, on: _ === "all", color: "#e8e8ea", onClick: () => {
            f("all"), A("all");
          } }),
          Se.map((u) => /* @__PURE__ */ e(
            X,
            {
              label: t(fe[u]),
              count: d.filter((i) => i.status === u).length,
              on: _ === u,
              color: ye[u],
              onClick: () => {
                f(u), A("all");
              }
            },
            u
          ))
        ] }),
        _ === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(X, { label: t("All"), count: m.length, on: I === "all", color: "#e8e8ea", onClick: () => A("all") }),
          /* @__PURE__ */ e(
            X,
            {
              label: t("Thinking"),
              count: m.filter((u) => u.live === "working").length,
              on: I === "working",
              color: be.working,
              onClick: () => A("working")
            }
          ),
          /* @__PURE__ */ e(
            X,
            {
              label: t("Waiting for you"),
              count: m.filter((u) => !!u.live && u.live !== "working").length,
              on: I === "attention",
              color: be.idle,
              onClick: () => A("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(S, { primary: !0, onClick: () => E(!N), children: t(N ? "Close" : "New task") }),
        N && /* @__PURE__ */ a("form", { onSubmit: he, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (u) => H(u.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: Y, onChange: (u) => ee(u.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: te, onChange: (u) => J(u.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          Q.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          Q.map((u) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(ne == null ? void 0 : ne.id) === u.id ? " sel" : ""}`,
              style: { "--accent": y || "#6c9fff" },
              onClick: () => K(u.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(je, { todo: u }),
                  u.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: u.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: u.title })
              ]
            },
            u.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: ne ? /* @__PURE__ */ e(lt, { todo: ne, open: !0, detail: !0, onToggle: () => {
      }, projects: h, busy: c, run: g, api: r, navigate: j, siblings: d }, ne.id) : /* @__PURE__ */ e(Ie, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function lt(o) {
  const t = Z(), { todo: n, open: d, onToggle: h, projects: p, busy: c, run: g, api: r, navigate: j, detail: b, siblings: P } = o, [x, w] = l(""), [C, T] = l(null), v = n.worktree_path ?? "";
  R(() => {
    if (!b || !v) {
      T(null);
      return;
    }
    let s = !0;
    return r.get(`${k}/todos/${n.id}/worktree`).then((ae) => {
      s && T(ae);
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [b, n.id, v, n.status, n.version, r]);
  const y = $e(), [_, f] = l(!1), [I, A] = l(n.blocked_reason), [N, E] = l(!1), [W, H] = l(n.title), [Y, ee] = l(n.description), [te, J] = l(n.jira_key), [se, K] = l(n.draft_description || n.description), [q, F] = l(!1), [G, V] = l(""), [M, m] = l(""), [z, Q] = l(!1), ne = Te(Re);
  R(() => {
    K(n.draft_description || n.description);
  }, [n.draft_description, n.description]), R(() => {
    const s = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    b && s && r.post(`${k}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [b, n.id, n.status, n.updated_at, n.seen_at, r]);
  const he = (s, ae = {}) => g(() => r.post(`${k}/todos/${n.id}/status`, { version: n.version, status: s, ...ae }), t("Status updated")), u = (s) => {
    if (s === "blocked") {
      f(!0);
      return;
    }
    f(!1), he(s);
  }, i = (s) => {
    s.preventDefault(), I.trim() && (f(!1), he("blocked", { reason: I }));
  }, L = (s) => {
    Q(!1), s !== n.project && g(() => r.patch(`${k}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, D = (s) => {
    s.preventDefault(), !(!W.trim() || c) && g(async () => {
      await r.patch(`${k}/todos/${n.id}`, { version: n.version, title: W, description: Y, jira_key: te }), E(!1);
    }, t("Saved"));
  }, ie = (s) => {
    s.preventDefault(), !(!G.trim() || c) && g(async () => {
      await r.post(`${k}/todos/${n.id}/notes`, { text: G }), V("");
    }, t("Note added"));
  }, oe = (s) => {
    s.preventDefault(), !(!x.trim() || c) && g(async () => {
      await r.post(`${k}/todos/${n.id}/reply`, { version: n.version, text: x }), w("");
    }, t("Reply sent"));
  }, me = () => {
    const s = se.trim();
    !s || c || (g(() => r.post(`${k}/todos/${n.id}/approve`, { description: s }), t("Description approved")), F(!1));
  }, le = !!n.description && n.status !== "running", [U, ue] = l(null);
  R(() => {
    if (!d || !n.launched_session_id) return;
    let s = !0;
    return r.get(`${k}/todos/${n.id}/usage`).then((ae) => {
      s && ue(ae);
    }).catch(() => {
      s && ue({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [$, de] = l(null);
  R(() => {
    if (b || !d || !n.launched_session_id) return;
    let s = !0;
    const ae = () => r.get(`${k}/todos/${n.id}/session`).then((Me) => {
      s && de(Me.turns ?? []);
    }).catch(() => {
      s && de([]);
    });
    ae();
    const qe = setInterval(() => void ae(), 1e4);
    return () => {
      s = !1, clearInterval(qe);
    };
  }, [d, b, n.id, n.launched_session_id, n.live, r]);
  const B = p.find((s) => s.path === n.project), Ke = (B == null ? void 0 : B.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !b && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: h, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(je, { todo: n }) }),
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
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (B == null ? void 0 : B.color) || "#aab0bb", borderColor: (B == null ? void 0 : B.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        B != null && B.icon ? `${B.icon} ` : "",
        Ke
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
        n.live && /* @__PURE__ */ a("div", { style: { color: be[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(xe[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Se.map((s) => /* @__PURE__ */ e(
          X,
          {
            label: t(fe[s]),
            on: n.status === s,
            color: ye[s],
            disabled: c,
            onClick: () => u(s)
          },
          s
        )) }),
        _ && /* @__PURE__ */ a("form", { onSubmit: i, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: I,
              onChange: (s) => A(s.target.value)
            }
          ),
          /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !I.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(S, { onClick: () => f(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(X, { label: t("Standalone tasks"), on: n.project === O, disabled: c, onClick: () => L(O) }),
          p.map((s) => /* @__PURE__ */ e(X, { label: s.name, on: n.project === s.path, disabled: c, onClick: () => L(s.path) }, s.path)),
          !z && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Q(!0), children: t("move…") })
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
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { onClick: () => {
          var s;
          (s = navigator.clipboard) == null || s.writeText(n.summary), y(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        N ? /* @__PURE__ */ a("form", { onSubmit: D, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (s) => H(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: Y, onChange: (s) => ee(s.target.value) }),
          /* @__PURE__ */ e("input", { value: te, onChange: (s) => J(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !W.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(S, { onClick: () => E(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(re, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(De, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            H(n.title), ee(n.description), J(n.jira_key), E(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || q || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: se, onChange: (s) => K(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(S, { onClick: () => void g(() => r.post(`${k}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(S, { primary: !0, onClick: me, disabled: c || !se.trim(), children: t("Approve description") }),
          q && /* @__PURE__ */ e(S, { onClick: () => F(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        K(n.description), F(!0);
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
        /* @__PURE__ */ a("form", { onSubmit: ie, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: G, onChange: (s) => V(s.target.value) }),
          /* @__PURE__ */ e(S, { type: "submit", disabled: !G.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: be[n.live] }, children: [
            "● ",
            t(xe[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(fe[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => j(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: oe, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: x, onChange: (s) => w(s.target.value) }),
          /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !x.trim() || c, children: t("Reply to the agent →") })
        ] }),
        b && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(Ve, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (s) => ne(s) }) }),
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
        !b && $ && $.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !b && ($ ?? []).slice(-3).map((s, ae) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, ae))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        U != null && U.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (U.credits ?? 0).toFixed(2),
            turns: U.turns ?? 0,
            steps: U.steps ?? 0,
            minutes: Math.round((U.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (U.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(U ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            S,
            {
              primary: !0,
              disabled: c || !le,
              onClick: () => void g(() => r.post(`${k}/todos/${n.id}/launch`, {}), t("Session launched")),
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
              onChange: (s) => void g(() => r.patch(`${k}/todos/${n.id}`, { version: n.version, trust: s.target.checked }), t("Saved"))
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
              onChange: (s) => void g(() => r.patch(`${k}/todos/${n.id}`, { version: n.version, worktree: s.target.checked }), t("Saved"))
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
              S,
              {
                primary: !0,
                disabled: c || n.status !== "done" || !(C != null && C.exists) || !!(C != null && C.dirty),
                onClick: () => void g(() => r.post(`${k}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              S,
              {
                disabled: c || n.status === "running" || !(C != null && C.exists),
                onClick: () => void g(() => r.post(`${k}/todos/${n.id}/worktree/remove`, {}), t("Worktree removed")),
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
              onChange: (s) => void g(() => r.patch(`${k}/todos/${n.id}`, { version: n.version, after: s.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (P ?? []).filter((s) => s.project === n.project && s.id !== n.id).map((s) => /* @__PURE__ */ e("option", { value: s.id, children: s.title }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: M, onChange: (s) => m(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            S,
            {
              disabled: c || !M,
              onClick: () => void g(() => r.post(`${k}/todos/${n.id}/schedule`, { at: M || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(re, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void g(() => r.post(`${k}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void g(() => r.del(`${k}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  ut as default
};
