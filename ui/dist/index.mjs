import { jsxs as n, jsx as e, Fragment as ae } from "react/jsx-runtime";
import { ChatEmbed as kt, useAppApi as dt, useNotify as Ve, useNavigate as Nt, useNavBadge as Ct, useAppInfo as Vt } from "@kirocrew/app-sdk";
import { Btn as L, Modal as Te, MarkdownRenderer as Ke, EmptyState as St } from "@kirocrew/app-sdk/ui";
import { createContext as Tt, useContext as _t, useState as o, useEffect as M, useMemo as be, useRef as ct, useCallback as _e } from "react";
import { FolderOpen as at, Brain as $t, Sparkles as De, Plus as Re, Sliders as jt, RotateCcw as Je, Loader2 as Yt, CheckCircle2 as Dt, AlertCircle as Ue, Ban as Gt, Clock as Qt, Layers as Xt, Terminal as Zt, ChevronRight as en, X as pt, Eye as tn, MessageSquare as Pt, Pencil as zt, Check as Wt, Copy as Rt, ExternalLink as gt, Trash2 as Et, Search as nn, Workflow as an, Play as rn, Square as ln, ArrowRight as sn } from "lucide-react";
const ht = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], on = {
  uk: {
    Plan: "План",
    "Stalled: no new output": "Зависла: немає нового виводу",
    "KiroCrew gateway does not respond: session states are not updated.": "Шлюз KiroCrew не відповідає: стани сесій не оновлюються.",
    "Stop turn": "Зупинити хід",
    "Turn stopped": "Хід зупинено",
    "Stops the turn that runs in the session. The task keeps its status.": "Зупиняє хід, що виконується в сесії. Статус задачі не змінюється.",
    "On review": "На перевірці",
    "Checking the acceptance criteria…": "Перевіряю критерії готовності…",
    "Acceptance criteria": "Критерії готовності",
    "Acceptance criteria (one per line)": "Критерії готовності (по одному в рядку)",
    "One criterion per line": "Один критерій у рядку",
    "No criteria yet: done needs them, or close the task by force.": "Критеріїв ще немає: для done вони потрібні, або закрийте задачу примусово.",
    "Close by force": "Закрити примусово",
    "Why it is closed without the check": "Чому закривається без перевірки",
    "Close without the check": "Закрити без перевірки",
    "Closed without the check: {reason}": "Закрито без перевірки: {reason}",
    "Closed without the check": "Закрито без перевірки",
    "Last check": "Остання перевірка",
    Passed: "Пройдено",
    "Not passed": "Не пройдено",
    "Delivery check": "Перевірка доставки",
    "not checked yet": "ще не перевірено",
    "updated {time}": "оновлено {time}",
    Refresh: "Оновити",
    "Refreshing…": "Оновлюється…",
    "Checking…": "Перевіряється…",
    "Done, not delivered: {n}": "Зроблено, не доставлено: {n}",
    "Not a git repository: delivery is not checked.": "Не git-репозиторій: доставка не перевіряється.",
    "The project folder is not a git repository.": "Папка проєкту не є git-репозиторієм.",
    "No branch with this Jira key was found.": "Гілку з цим ключем Jira не знайдено.",
    "{n} commits not on origin": "комітів немає на origin: {n}",
    "in main": "у main",
    "in develop": "у develop",
    "Merge request": "Merge request",
    "Open link": "Відкрити посилання",
    unknown: "невідомо",
    open: "відкритий",
    merged: "змерджений",
    closed: "закритий",
    "Data is older than its check interval; it is being refreshed.": "Дані старші за інтервал перевірки; оновлюються у фоні.",
    "No branch": "Немає гілки",
    "Not committed": "Не закомічено",
    "Not pushed": "Не запушено",
    "Pushed, no MR": "Запушено, MR немає",
    "MR open": "MR відкрито",
    Delivered: "Доставлено",
    "In release": "У релізі",
    "Not delivered": "Не доставлено",
    "No branch with this Jira key was found in the project folder.": "У папці проєкту не знайдено гілки з цим ключем Jira.",
    "The branch has uncommitted changes.": "У гілці є незакомічені зміни.",
    "Some commits are not on origin yet.": "Частина комітів ще не на origin.",
    "Pushed to origin, no merge request yet.": "Запушено на origin, merge request ще немає.",
    "The merge request is open and not merged yet.": "Merge request відкрито і ще не змерджено.",
    "Merged into develop: ready for the release.": "Змерджено в develop: готово до релізу.",
    "Merged into main: in the current release.": "Змерджено в main: у поточному релізі.",
    "Uncommitted changes": "Незакомічені зміни",
    "Commits not on origin": "Коміти не на origin",
    "Jira says Done, but the code is not in develop": "Jira: Готово, але код не в develop",
    "The project folder is not a git repository": "Папка проєкту не є git-репозиторієм",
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
    "Task Dashboard": "Task Dashboard",
    Playbook: "Плейбук",
    "Standards and the response format go into the first message of each new session. Running sessions are not changed.": "Стандарти і формат відповіді йдуть у перше повідомлення кожної нової сесії. Запущені сесії не змінюються.",
    "Standards: note paths in the Obsidian vault, one per line": "Стандарти: шляхи до нотаток в Obsidian, по одному на рядок",
    "Check paths": "Перевірити шляхи",
    "Vault: {path}": "Сховище: {path}",
    "The vault folder does not exist: {path}": "Папку сховища не знайдено: {path}",
    Found: "Знайдено",
    "Not found": "Не знайдено",
    "Not found in the vault: {path}": "Немає в сховищі: {path}",
    "Response format": "Формат відповіді",
    "{count} of {max} characters": "{count} з {max} символів",
    "The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.": "Стандарти і формат разом довші, ніж дозволяє перше повідомлення: формат піде у файл, а повідомлення посилатиметься на нього.",
    "Default trust for the tasks": "Довіра за замовчуванням для завдань",
    "Each task decides": "Вирішує кожне завдання",
    On: "Увімкнено",
    Off: "Вимкнено",
    "Used when a task has no trust setting of its own.": "Діє, якщо у завдання немає власного налаштування довіри.",
    "MCP servers the project needs, one per line": "MCP-сервери, потрібні проєкту, по одному на рядок",
    "Allow them in KiroCrew at the first launch.": "Дозвольте в KiroCrew при першому запуску.",
    "Saved. Check the warnings below.": "Збережено. Перевірте попередження нижче.",
    Time: "Облік часу",
    "Previous week": "Попередній тиждень",
    "Next week": "Наступний тиждень",
    "Draft: {time}": "Чернетка: {time}",
    "Already in Tempo: {time}": "Вже в Tempo: {time}",
    Date: "Дата",
    Key: "Ключ",
    Task: "Задача",
    Minutes: "Хвилини",
    Activity: "Вид",
    Day: "День",
    "no key": "без ключа",
    "approx.": "приблизно",
    "Write week": "Записати тиждень",
    "Write {rows} rows ({hours} h) to Tempo? One approval for the whole week.": "Записати {rows} рядків ({hours} год) у Tempo? Один апрув на весь тиждень.",
    "Rows without a Jira key cannot be written.": "Рядки без ключа Jira не можна записати.",
    "Written: {count} rows.": "Записано рядків: {count}.",
    "Not finished: {error}": "Не завершено: {error}",
    "Written before the stop: {count}": "Записано до зупинки: {count}",
    "Failed row: {key} {date}": "Рядок, що не пройшов: {key} {date}",
    "Note: {path}": "Нотатка: {path}",
    "In progress this week, not added to the draft:": "У роботі цього тижня, не додано в чернетку:",
    "Nothing to write for this week.": "За цей тиждень немає що записати.",
    "Done date is approximate (no saved done date, the last update is used): {title}": "Дата закриття приблизна (дати немає, взято останнє оновлення): {title}",
    "No Jira key, this row cannot be written: {title} ({date})": "Немає ключа Jira, рядок не можна записати: {title} ({date})",
    "{date}: more than 8 h planned ({total})": "{date}: понад 8 год ({total})",
    "Could not read the logged time from Tempo, so duplicates are not checked: {error}": "Не вдалося прочитати записаний час з Tempo, тому дублі не перевіряються: {error}",
    "Loading…": "Завантаження…"
  },
  ru: {
    Plan: "План",
    "Stalled: no new output": "Зависла: нет нового вывода",
    "KiroCrew gateway does not respond: session states are not updated.": "Шлюз KiroCrew не отвечает: состояния сессий не обновляются.",
    "Stop turn": "Остановить ход",
    "Turn stopped": "Ход остановлен",
    "Stops the turn that runs in the session. The task keeps its status.": "Останавливает ход, который выполняется в сессии. Статус задачи не меняется.",
    "On review": "На проверке",
    "Checking the acceptance criteria…": "Проверяю критерии готовности…",
    "Acceptance criteria": "Критерии готовности",
    "Acceptance criteria (one per line)": "Критерии готовности (по одному в строке)",
    "One criterion per line": "Один критерий в строке",
    "No criteria yet: done needs them, or close the task by force.": "Критериев пока нет: для done они нужны, или закройте задачу принудительно.",
    "Close by force": "Закрыть принудительно",
    "Why it is closed without the check": "Почему закрывается без проверки",
    "Close without the check": "Закрыть без проверки",
    "Closed without the check: {reason}": "Закрыто без проверки: {reason}",
    "Closed without the check": "Закрыто без проверки",
    "Last check": "Последняя проверка",
    Passed: "Пройдено",
    "Not passed": "Не пройдено",
    "Delivery check": "Проверка доставки",
    "not checked yet": "ещё не проверено",
    "updated {time}": "обновлено {time}",
    Refresh: "Обновить",
    "Refreshing…": "Обновляется…",
    "Checking…": "Проверяется…",
    "Done, not delivered: {n}": "Сделано, не доставлено: {n}",
    "Not a git repository: delivery is not checked.": "Не git-репозиторий: доставка не проверяется.",
    "The project folder is not a git repository.": "Папка проекта не является git-репозиторием.",
    "No branch with this Jira key was found.": "Ветка с этим ключом Jira не найдена.",
    "{n} commits not on origin": "коммитов нет на origin: {n}",
    "in main": "в main",
    "in develop": "в develop",
    "Merge request": "Merge request",
    "Open link": "Открыть ссылку",
    unknown: "неизвестно",
    open: "открыт",
    merged: "слит",
    closed: "закрыт",
    "Data is older than its check interval; it is being refreshed.": "Данные старше интервала проверки; обновляются в фоне.",
    "No branch": "Нет ветки",
    "Not committed": "Не закоммичено",
    "Not pushed": "Не запушено",
    "Pushed, no MR": "Запушено, MR нет",
    "MR open": "MR открыт",
    Delivered: "Доставлено",
    "In release": "В релизе",
    "Not delivered": "Не доставлено",
    "No branch with this Jira key was found in the project folder.": "В папке проекта не найдено ветки с этим ключом Jira.",
    "The branch has uncommitted changes.": "В ветке есть незакоммиченные изменения.",
    "Some commits are not on origin yet.": "Часть коммитов ещё не на origin.",
    "Pushed to origin, no merge request yet.": "Запушено на origin, merge request ещё нет.",
    "The merge request is open and not merged yet.": "Merge request открыт и ещё не слит.",
    "Merged into develop: ready for the release.": "Слито в develop: готово к релизу.",
    "Merged into main: in the current release.": "Слито в main: в текущем релизе.",
    "Uncommitted changes": "Незакоммиченные изменения",
    "Commits not on origin": "Коммиты не на origin",
    "Jira says Done, but the code is not in develop": "Jira: Готово, но код не в develop",
    "The project folder is not a git repository": "Папка проекта не является git-репозиторием",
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
    "Task Dashboard": "Task Dashboard",
    Playbook: "Плейбук",
    "Standards and the response format go into the first message of each new session. Running sessions are not changed.": "Стандарты и формат ответа попадают в первое сообщение каждой новой сессии. Запущенные сессии не меняются.",
    "Standards: note paths in the Obsidian vault, one per line": "Стандарты: пути к заметкам в Obsidian, по одному на строку",
    "Check paths": "Проверить пути",
    "Vault: {path}": "Хранилище: {path}",
    "The vault folder does not exist: {path}": "Папка хранилища не найдена: {path}",
    Found: "Найдено",
    "Not found": "Не найдено",
    "Not found in the vault: {path}": "Нет в хранилище: {path}",
    "Response format": "Формат ответа",
    "{count} of {max} characters": "{count} из {max} символов",
    "The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.": "Стандарты и формат вместе длиннее, чем допускает первое сообщение: формат пойдёт в файл, а сообщение будет ссылаться на него.",
    "Default trust for the tasks": "Доверие по умолчанию для задач",
    "Each task decides": "Решает каждая задача",
    On: "Включено",
    Off: "Выключено",
    "Used when a task has no trust setting of its own.": "Действует, если у задачи нет собственной настройки доверия.",
    "MCP servers the project needs, one per line": "MCP-серверы, нужные проекту, по одному на строку",
    "Allow them in KiroCrew at the first launch.": "Разрешите в KiroCrew при первом запуске.",
    "Saved. Check the warnings below.": "Сохранено. Проверьте предупреждения ниже.",
    Time: "Учёт времени",
    "Previous week": "Предыдущая неделя",
    "Next week": "Следующая неделя",
    "Draft: {time}": "Черновик: {time}",
    "Already in Tempo: {time}": "Уже в Tempo: {time}",
    Date: "Дата",
    Key: "Ключ",
    Task: "Задача",
    Minutes: "Минуты",
    Activity: "Вид",
    Day: "День",
    "no key": "без ключа",
    "approx.": "примерно",
    "Write week": "Записать неделю",
    "Write {rows} rows ({hours} h) to Tempo? One approval for the whole week.": "Записать {rows} строк ({hours} ч) в Tempo? Одно подтверждение на всю неделю.",
    "Rows without a Jira key cannot be written.": "Строки без ключа Jira нельзя записать.",
    "Written: {count} rows.": "Записано строк: {count}.",
    "Not finished: {error}": "Не завершено: {error}",
    "Written before the stop: {count}": "Записано до остановки: {count}",
    "Failed row: {key} {date}": "Строка, которая не прошла: {key} {date}",
    "Note: {path}": "Заметка: {path}",
    "In progress this week, not added to the draft:": "В работе на этой неделе, не добавлено в черновик:",
    "Nothing to write for this week.": "За эту неделю нечего записать.",
    "Done date is approximate (no saved done date, the last update is used): {title}": "Дата закрытия приблизительная (даты нет, взято последнее обновление): {title}",
    "No Jira key, this row cannot be written: {title} ({date})": "Нет ключа Jira, строку нельзя записать: {title} ({date})",
    "{date}: more than 8 h planned ({total})": "{date}: больше 8 ч ({total})",
    "Could not read the logged time from Tempo, so duplicates are not checked: {error}": "Не удалось прочитать записанное время из Tempo, поэтому дубликаты не проверяются: {error}",
    "Loading…": "Загрузка…"
  }
};
function Ot(i, t, a) {
  const c = i === "en" ? void 0 : on[i];
  let d = (c == null ? void 0 : c[t]) ?? t;
  if (a) for (const [h, f] of Object.entries(a)) d = d.split(`{${h}}`).join(String(f));
  return d;
}
const It = Tt({ lang: "en", t: (i, t) => Ot("en", i, t) });
function ce() {
  return _t(It).t;
}
const te = "/api/apps/task-dashboard/plan", pe = L, bt = {
  draft: { label: "Черновик", color: "var(--fl-muted)", tone: "neutral" },
  planning: { label: "Планирование", color: "var(--fl-info)", tone: "info" },
  ready: { label: "Готов к запуску", color: "var(--fl-ready)", tone: "ready" },
  running: { label: "Выполняется", color: "var(--fl-info)", tone: "info" },
  waiting_approval: { label: "Ждёт подтверждения", color: "var(--fl-warn)", tone: "warn" },
  done: { label: "Выполнено", color: "var(--fl-ok)", tone: "ok" },
  failed: { label: "Ошибка", color: "var(--fl-danger)", tone: "danger" },
  interrupted: { label: "Прервано", color: "var(--fl-warn)", tone: "warn" },
  cancelled: { label: "Остановлено", color: "var(--fl-warn)", tone: "warn" },
  pending: { label: "Ожидает", color: "var(--fl-slate)", tone: "neutral" },
  skipped: { label: "Пропущен", color: "var(--fl-slate)", tone: "neutral" }
}, ve = ["planning", "running", "waiting_approval"], Qe = ["interrupted", "failed", "cancelled"], vt = ["failed", "interrupted"];
function Pe(i) {
  return bt[i] ?? bt.pending;
}
function Se(i) {
  return (Math.round((i || 0) * 1e3) / 1e3).toLocaleString("ru-RU", {
    minimumFractionDigits: i > 0 && i < 0.01 ? 3 : 0,
    maximumFractionDigits: 3
  });
}
function Lt(i) {
  const t = Number(i);
  return Number.isFinite(t) && t > 0 ? t : 0;
}
function rt(i) {
  if (!i) return "домашняя папка";
  const t = i.replace(/\/+$/, ""), a = t.match(/^\/(?:home|Users)\/[^/]+(.*)$/), c = a ? `~${a[1] || ""}` : t, d = c.split("/").filter(Boolean);
  return d.length <= 3 ? c : `${d[0]}/…/${d.slice(-2).join("/")}`;
}
function dn(i) {
  if (!i) return "";
  const t = Math.max(0, Math.floor(Date.now() / 1e3 - i));
  return t < 45 ? "только что" : t < 3600 ? `${Math.floor(t / 60)} мин назад` : t < 86400 ? `${Math.floor(t / 3600)} ч назад` : new Date(i * 1e3).toLocaleDateString("ru-RU", { day: "2-digit", month: "short" });
}
function cn(i, t) {
  const a = /* @__PURE__ */ new Set([t]);
  let c = !0;
  for (; c; ) {
    c = !1;
    for (const d of i)
      !a.has(d.id) && d.depends_on.some((h) => a.has(h)) && (a.add(d.id), c = !0);
  }
  return a;
}
function pn({
  recentProjects: i,
  submitting: t,
  onCreate: a,
  onCancel: c
}) {
  const [d, h] = o({
    title: "",
    request: "",
    project: "",
    use_obsidian: !0,
    max_credits: 0
  }), f = !t && (!!d.request.trim() || !!d.title.trim()), m = (s) => {
    (s.metaKey || s.ctrlKey) && s.key === "Enter" && f && (s.preventDefault(), a(d, !0));
  };
  return /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
    /* @__PURE__ */ e("div", { className: "eyebrow", children: "Новый конвейер" }),
    /* @__PURE__ */ e("h1", { style: { margin: "6px 0 4px" }, children: "Какую задачу нужно разобрать и выполнить?" }),
    /* @__PURE__ */ e("div", { className: "pl-muted", children: "Опиши цель и контекст. Планировщик Kiro соберёт параллельный граф шагов с критериями готовности." }),
    /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 16 }, children: "Цель и детали запроса" }),
    /* @__PURE__ */ e(
      "textarea",
      {
        rows: 6,
        autoFocus: !0,
        value: d.request,
        onChange: (s) => h({ ...d, request: s.target.value }),
        onKeyDown: m,
        placeholder: "Например: проанализировать, почему лямбды долго обрабатывают заявки в проде, проверить поллеры, память, холодные старты и свести отчёт с цифрами"
      }
    ),
    /* @__PURE__ */ n("div", { className: "pl-muted", style: { fontSize: 11.5, marginTop: 4 }, children: [
      "Совет: нажми ",
      /* @__PURE__ */ e("code", { children: "Ctrl + Enter" }),
      ", чтобы сразу создать и запустить планировщик."
    ] }),
    /* @__PURE__ */ n("div", { className: "fl-grid2", style: { marginTop: 6 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: "Короткое название (необязательно)" }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.title,
            onChange: (s) => h({ ...d, title: s.target.value }),
            placeholder: "Подставится из первой строки цели"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: "Рабочая папка проекта" }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.project,
            onChange: (s) => h({ ...d, project: s.target.value }),
            placeholder: "Пусто — домашняя папка (~)"
          }
        )
      ] })
    ] }),
    i.length > 0 && /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 8 }, children: [
      /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 11.5 }, children: "Недавние папки:" }),
      i.map((s) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: `fl-filter-chip${d.project === s ? " on" : ""}`,
          title: s,
          onClick: () => h({ ...d, project: d.project === s ? "" : s }),
          children: [
            /* @__PURE__ */ e(at, { size: 11 }),
            /* @__PURE__ */ e("span", { children: rt(s) })
          ]
        },
        s
      ))
    ] }),
    /* @__PURE__ */ n("div", { style: { marginTop: 12, maxWidth: 260 }, children: [
      /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Лимит кредитов (0 — без лимита)" }),
      /* @__PURE__ */ e(
        "input",
        {
          type: "number",
          min: 0,
          step: "any",
          value: d.max_credits,
          onChange: (s) => h({ ...d, max_credits: Lt(s.target.value) })
        }
      )
    ] }),
    /* @__PURE__ */ n(
      "label",
      {
        className: "fl-box pl-row",
        style: {
          marginTop: 16,
          cursor: "pointer",
          gap: 10,
          padding: "10px 13px"
        },
        children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: d.use_obsidian,
              onChange: (s) => h({ ...d, use_obsidian: s.target.checked })
            }
          ),
          /* @__PURE__ */ e($t, { size: 16, style: { color: "var(--fl-accent)", flexShrink: 0 } }),
          /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: "Подключить базу знаний Obsidian и MCP-знания" }),
            /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: "Планировщик предварительно найдёт релевантные заметки и учтёт архитектуру и ранбуки." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ n("div", { className: "pl-row", style: { marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--fl-border)" }, children: [
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn primary",
          disabled: !f,
          onClick: () => a(d, !0),
          children: [
            /* @__PURE__ */ e(De, { size: 15 }),
            /* @__PURE__ */ e("span", { children: "Создать и составить план" })
          ]
        }
      ),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn subtle",
          disabled: !f,
          onClick: () => a(d, !1),
          children: [
            /* @__PURE__ */ e(Re, { size: 15 }),
            /* @__PURE__ */ e("span", { children: "Сохранить как черновик" })
          ]
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: c, children: "Отмена" })
    ] })
  ] });
}
const hn = {
  planner: {
    title: "Промпт планировщика",
    subtitle: "Формирует DAG шагов в формате JSON. Схему JSON-ответа менять нельзя.",
    vars: ["{request}", "{project}", "{sources}"]
  },
  step: {
    title: "Промпт исполнителя шага",
    subtitle: "Запускается в отдельной сессии Kiro для каждого готового шага.",
    vars: [
      "{goal}",
      "{project}",
      "{step_id}",
      "{step_title}",
      "{step_description}",
      "{step_check}",
      "{dependencies}",
      "{retry_note}"
    ]
  },
  analysis: {
    title: "Промпт финального анализа в чате",
    subtitle: "Первое сообщение при открытии интерактивного разбора результатов.",
    vars: ["{title}", "{goal}", "{results_dir}", "{checks}"]
  }
};
function un({
  api: i,
  cfg: t,
  activeSection: a,
  setCfg: c,
  notify: d
}) {
  const [h, f] = o(t.settings), [m, s] = o({
    planner: t.prompts.planner.text,
    step: t.prompts.step.text,
    analysis: t.prompts.analysis.text
  }), [$, g] = o(null);
  M(() => {
    f(t.settings), s({
      planner: t.prompts.planner.text,
      step: t.prompts.step.text,
      analysis: t.prompts.analysis.text
    });
  }, [t]);
  const j = async () => {
    try {
      const r = await i.put(`${te}/settings`, h);
      c(r), d("Параметры выполнения сохранены", { type: "success" });
    } catch (r) {
      d(String(r), { type: "error" });
    }
  }, D = async (r, y = !1) => {
    try {
      const S = await i.put(
        `${te}/prompts/${r}`,
        y ? { reset: !0 } : { text: m[r] }
      );
      c(S), d(y ? "Возвращён стандартный промпт" : "Промпт сохранён", { type: "success" });
    } catch (S) {
      d(String(S), { type: "error" });
    }
  }, P = (r) => {
    var y;
    (y = navigator.clipboard) == null || y.writeText(r), d(`Переменная ${r} скопирована`, { type: "info" });
  }, x = a === "all" || a === "execution", N = ["planner", "step", "analysis"].filter(
    (r) => a === "all" || a === r
  );
  return /* @__PURE__ */ n("div", { className: "stack", children: [
    x && /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8, marginBottom: 4 }, children: [
        /* @__PURE__ */ e(jt, { size: 16, style: { color: "var(--fl-accent)" } }),
        /* @__PURE__ */ e("h2", { children: "Параметры выполнения конвейера" })
      ] }),
      /* @__PURE__ */ e("div", { className: "pl-muted", children: "Применяются ко всем новым запускам и следующим шагам без перезапуска Kiro Crew." }),
      /* @__PURE__ */ n("div", { className: "fl-grid2", style: { marginTop: 12 }, children: [
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Параллельных шагов (1–8)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 1,
              max: 8,
              value: h.max_parallel,
              onChange: (r) => f({ ...h, max_parallel: Number(r.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Повторов упавшего шага (0–3)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              max: 3,
              value: h.retries,
              onChange: (r) => f({ ...h, retries: Number(r.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Таймаут ответа шага, сек (60–7200)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 60,
              max: 7200,
              value: h.step_timeout_s,
              onChange: (r) => f({ ...h, step_timeout_s: Number(r.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Путь к хранилищу Obsidian" }),
          /* @__PURE__ */ e(
            "input",
            {
              value: h.obsidian_path,
              onChange: (r) => f({ ...h, obsidian_path: r.target.value })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ n(
        "label",
        {
          className: "fl-box pl-row",
          style: { marginTop: 16, cursor: "pointer", gap: 10, padding: "10px 13px" },
          children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: h.temporary_sessions,
                onChange: (r) => f({ ...h, temporary_sessions: r.target.checked })
              }
            ),
            /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: 1 }, children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: "Временные сессии (автоочистка сайдбара чатов)" }),
              /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: "Удалять технические сессии планировщика и шагов сразу после сохранения отчёта. Учёт кредитов в журнале полностью сохраняется." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ n("label", { className: "fl-box pl-row", style: { marginTop: 10, cursor: "pointer", gap: 10, padding: "10px 13px" }, children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: h.planner_trust,
            onChange: (r) => f({ ...h, planner_trust: r.target.checked })
          }
        ),
        /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: "Планировщик работает с trust" })
      ] }),
      /* @__PURE__ */ e("div", { className: "pl-row", style: { marginTop: 16 }, children: /* @__PURE__ */ e("button", { type: "button", className: "fl-btn primary", onClick: j, children: "Сохранить настройки" }) })
    ] }),
    N.map((r) => {
      const y = hn[r], S = t.prompts[r].default, w = m[r] !== t.prompts[r].text;
      return /* @__PURE__ */ n("section", { className: "fl-card", children: [
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { gap: 10 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("h2", { children: y.title }),
            /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: y.subtitle })
          ] }),
          /* @__PURE__ */ e(
            "span",
            {
              className: "fl-pill",
              style: {
                "--st-c": S ? "var(--fl-slate)" : "var(--fl-accent)"
              },
              children: S ? "стандартный" : "кастомный"
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, margin: "12px 0 10px" }, children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 12 }, children: "Плейсхолдеры (клик копирует):" }),
          y.vars.map((k) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-var-chip",
              onClick: () => P(k),
              children: k
            },
            k
          ))
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            className: "mono",
            rows: 14,
            value: m[r],
            onChange: (k) => s({ ...m, [r]: k.target.value })
          }
        ),
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 12 }, children: [
          /* @__PURE__ */ n("div", { className: "pl-row", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn primary",
                disabled: !m[r].trim() || !w,
                onClick: () => D(r),
                children: "Сохранить промпт"
              }
            ),
            w && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn ghost",
                onClick: () => s({ ...m, [r]: t.prompts[r].text }),
                children: "Отменить правки"
              }
            )
          ] }),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "fl-btn subtle",
              disabled: S,
              onClick: () => g(r),
              children: [
                /* @__PURE__ */ e(Je, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Сбросить к стандартному" })
              ]
            }
          )
        ] })
      ] }, r);
    }),
    /* @__PURE__ */ e(
      Te,
      {
        open: $ !== null,
        onClose: () => g(null),
        title: "Вернуть стандартный промпт?",
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => g(null), children: "Отмена" }),
          /* @__PURE__ */ e(
            pe,
            {
              danger: !0,
              onClick: async () => {
                const r = $;
                g(null), r && await D(r, !0);
              },
              children: "Сбросить промпт"
            }
          )
        ] }),
        children: /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: "Пользовательский файл промпта будет удалён, и Flowline вернётся к встроенному шаблону по умолчанию." })
      }
    )
  ] });
}
function At({ status: i, size: t = 13 }) {
  const a = Pe(i).color;
  return ve.includes(i) ? /* @__PURE__ */ e(Yt, { size: t, className: "fl-spin", style: { color: a, flexShrink: 0 } }) : i === "done" ? /* @__PURE__ */ e(Dt, { size: t, style: { color: a, flexShrink: 0 } }) : i === "ready" ? /* @__PURE__ */ e(De, { size: t, style: { color: a, flexShrink: 0 } }) : i === "failed" || i === "interrupted" ? /* @__PURE__ */ e(Ue, { size: t, style: { color: a, flexShrink: 0 } }) : i === "skipped" || i === "cancelled" ? /* @__PURE__ */ e(Gt, { size: t, style: { color: a, flexShrink: 0 } }) : /* @__PURE__ */ e(Qt, { size: t, style: { color: a, flexShrink: 0 } });
}
function He({ status: i }) {
  const t = Pe(i);
  return /* @__PURE__ */ n("span", { className: "fl-pill", style: { "--st-c": t.color }, children: [
    /* @__PURE__ */ e(At, { status: i, size: 12 }),
    /* @__PURE__ */ e("span", { children: t.label })
  ] });
}
function fn({
  steps: i,
  large: t = !1,
  focusId: a,
  onSelectStep: c
}) {
  const d = i.length || 1;
  return /* @__PURE__ */ e("div", { className: `fl-bar${t ? " lg" : ""}`, children: i.map((h) => {
    const f = Pe(h.status), m = h.status === "pending", s = a === h.id;
    return /* @__PURE__ */ e(
      "span",
      {
        className: `fl-bar-seg${c ? " clickable" : ""}`,
        title: `№${h.id} · ${h.title} (${f.label})`,
        onClick: c ? () => c(h.id) : void 0,
        style: {
          width: `${100 / d}%`,
          background: f.color,
          opacity: m ? 0.24 : s ? 1 : 0.88,
          outline: s ? "1.5px solid var(--fl-text-strong)" : void 0
        }
      },
      h.id
    );
  }) });
}
function mn({
  steps: i,
  stages: t,
  focusId: a,
  upIds: c,
  downIds: d,
  editable: h,
  busy: f,
  onFocus: m,
  onAddStep: s,
  onStartPlanning: $
}) {
  const [g, j] = o("board"), D = (P) => {
    P.target === P.currentTarget && a && m("");
  };
  return /* @__PURE__ */ n("section", { className: "fl-card", children: [
    /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
          /* @__PURE__ */ e("h2", { children: "Конвейер по этапам" }),
          i.length > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
            t.length,
            " ",
            t.length === 1 ? "этап" : t.length < 5 ? "этапа" : "этапов",
            " · ",
            i.length,
            " ",
            i.length === 1 ? "шаг" : i.length < 5 ? "шага" : "шагов"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: "Шаги внутри одного этапа независимы и выполняются параллельно. Нажми на карточку, чтобы подсветить связи и открыть отчёт." })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
        h && /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: s, children: [
          /* @__PURE__ */ e(Re, { size: 14 }),
          /* @__PURE__ */ e("span", { children: "Шаг" })
        ] }),
        i.length > 0 && /* @__PURE__ */ n("div", { className: "fl-seg", role: "tablist", "aria-label": "Режим отображения", children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: g === "board" ? "on" : "",
              onClick: () => j("board"),
              children: [
                /* @__PURE__ */ e(Xt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Граф" })
              ]
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: g === "list" ? "on" : "",
              onClick: () => j("list"),
              children: [
                /* @__PURE__ */ e(Zt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Список" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    i.length === 0 ? /* @__PURE__ */ n("div", { className: "fl-empty", style: { padding: "40px 20px" }, children: [
      /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(De, { size: 20 }) }),
      /* @__PURE__ */ e("b", { children: "Шаги плана ещё не созданы" }),
      /* @__PURE__ */ e("div", { style: { maxWidth: 440 }, children: "Запусти планировщик, чтобы ИИ декомпозировал цель на независимые параллельные этапы, или добавь шаги вручную." }),
      !f && /* @__PURE__ */ n("div", { className: "pl-row", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn primary", onClick: $, children: [
          /* @__PURE__ */ e(De, { size: 15 }),
          /* @__PURE__ */ e("span", { children: "Составить план" })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn subtle", onClick: s, children: [
          /* @__PURE__ */ e(Re, { size: 15 }),
          /* @__PURE__ */ e("span", { children: "Добавить шаг вручную" })
        ] })
      ] })
    ] }) : g === "board" ? /* @__PURE__ */ n(ae, { children: [
      /* @__PURE__ */ e("div", { className: "fl-board-scroll", onClick: D, children: /* @__PURE__ */ e("div", { className: "fl-board", onClick: D, children: t.map(([P, x], N) => {
        const r = x.filter((S) => S.status === "done").length, y = r === x.length && x.length > 0;
        return /* @__PURE__ */ n("div", { className: "fl-stage-wrap", children: [
          N > 0 && /* @__PURE__ */ e("div", { className: "fl-stage-arrow", "aria-hidden": "true", children: /* @__PURE__ */ e(en, { size: 18 }) }),
          /* @__PURE__ */ n("div", { className: "fl-lane", onClick: D, children: [
            /* @__PURE__ */ n("div", { className: "fl-lane-head", children: [
              /* @__PURE__ */ n("span", { className: "fl-lane-title", children: [
                y && /* @__PURE__ */ e(Dt, { size: 13, style: { color: "var(--fl-ok)" } }),
                /* @__PURE__ */ n("span", { children: [
                  "Этап ",
                  P
                ] })
              ] }),
              /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                r,
                "/",
                x.length,
                x.length > 1 ? " · паралл." : ""
              ] })
            ] }),
            x.map((S) => {
              const w = S.id === a, k = !!a && !w && c.has(S.id), q = !!a && !w && d.has(S.id), v = !!a && !w && !k && !q, _ = ve.includes(S.status), O = Pe(S.status), B = [
                "fl-node",
                _ ? "running" : "",
                w ? "sel" : "",
                k ? "up" : "",
                q ? "down" : "",
                v ? "dim" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ n(
                "div",
                {
                  className: B,
                  style: { "--st-c": O.color },
                  onClick: () => m(w ? "" : S.id),
                  children: [
                    /* @__PURE__ */ n("div", { className: "fl-node-top", children: [
                      /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                        "№",
                        S.id
                      ] }),
                      k ? /* @__PURE__ */ e("span", { className: "fl-rel-tag up", children: "← входной" }) : q ? /* @__PURE__ */ e("span", { className: "fl-rel-tag down", children: "→ ждёт его" }) : /* @__PURE__ */ n("span", { className: "row-nowrap", style: { gap: 5 }, children: [
                        /* @__PURE__ */ e(At, { status: S.status, size: 12 }),
                        /* @__PURE__ */ e("span", { children: O.label })
                      ] })
                    ] }),
                    /* @__PURE__ */ e("div", { className: "fl-node-title", children: S.title }),
                    S.note && /* @__PURE__ */ n(
                      "div",
                      {
                        className: "fl-chip retry",
                        style: { marginBottom: 7, display: "inline-block", maxWidth: "100%", whiteSpace: "normal" },
                        children: [
                          "⚠ ",
                          S.note
                        ]
                      }
                    ),
                    /* @__PURE__ */ n("div", { className: "fl-node-foot", children: [
                      S.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: "старт" }) : S.depends_on.map((E) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                        "← №",
                        E
                      ] }, E)),
                      S.attempts > 1 && /* @__PURE__ */ n("span", { className: "fl-chip retry", title: `Попыток: ${S.attempts}`, children: [
                        "↻ ×",
                        S.attempts
                      ] }),
                      S.credits > 0 && /* @__PURE__ */ n("span", { className: "fl-node-cr", children: [
                        Se(S.credits),
                        " кр"
                      ] })
                    ] })
                  ]
                },
                S.id
              );
            })
          ] })
        ] }, P);
      }) }) }),
      /* @__PURE__ */ n("div", { className: "fl-legend", children: [
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch up" }),
          /* @__PURE__ */ e("span", { children: "Входные шаги (от чего зависит выбранный)" })
        ] }),
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch down" }),
          /* @__PURE__ */ e("span", { children: "Следующие шаги (что ждёт выбранный)" })
        ] }),
        a && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm ghost",
            style: { marginLeft: "auto" },
            onClick: () => m(""),
            children: [
              /* @__PURE__ */ e(pt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "Снять выделение (Esc)" })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ e("div", { className: "fl-list-group", children: t.map(
      ([P, x]) => x.map((N) => {
        const r = N.id === a;
        return /* @__PURE__ */ n(
          "div",
          {
            className: `fl-list-row${r ? " sel" : ""}`,
            onClick: () => m(r ? "" : N.id),
            children: [
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-start" }, children: [
                /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                  "№",
                  N.id
                ] }),
                /* @__PURE__ */ n("span", { className: "pl-muted", style: { fontSize: 11 }, children: [
                  "Этап ",
                  P
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, color: "var(--fl-text-strong)", marginBottom: 4 }, children: N.title }),
                N.description && /* @__PURE__ */ e(
                  "div",
                  {
                    className: "pl-muted",
                    style: {
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    },
                    children: N.description
                  }
                ),
                /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 7 }, children: [
                  N.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: "независимый старт" }) : N.depends_on.map((y) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                    "← №",
                    y
                  ] }, y)),
                  N.check && /* @__PURE__ */ e("span", { className: "fl-chip", title: N.check, children: "✓ критерий задан" })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }, children: [
                /* @__PURE__ */ e(He, { status: N.status }),
                /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                  N.attempts > 0 ? `${N.attempts} поп. · ` : "",
                  Se(N.credits),
                  " кр"
                ] })
              ] })
            ]
          },
          N.id
        );
      })
    ) })
  ] });
}
function gn({
  plan: i,
  step: t,
  byId: a,
  downIds: c,
  editable: d,
  startInEdit: h,
  onClearEditFlag: f,
  onSelectStep: m,
  onClose: s,
  onSaveStep: $,
  onDeleteStep: g,
  onRerunFromStep: j,
  onOpenChat: D,
  notify: P
}) {
  const x = t.slot_keys ?? [], N = d && t.status !== "pending" && t.depends_on.every((b) => {
    var l;
    return ((l = a.get(b)) == null ? void 0 : l.status) === "done";
  }), r = x.length > 0, y = ve.includes(t.status), [S, w] = o("overview"), [k, q] = o(""), [v, _] = o(!1), [O, B] = o(!1), [E, G] = o(!1), [le, V] = o(!1), [Q, ee] = o(t.title), [ne, J] = o(t.description), [re, X] = o(t.check ?? ""), [F, Y] = o(t.depends_on), [se, U] = o(t.trust ?? !0);
  M(() => {
    ee(t.title), J(t.description), X(t.check ?? ""), Y(t.depends_on), U(t.trust ?? !0);
  }, [t.id, i.version, t.title, t.description, t.check, t.depends_on, t.trust]), M(() => {
    const b = x[x.length - 1] ?? "";
    q(b);
  }, [t.id, x.length]), M(() => {
    if (h && d) {
      w("edit"), f();
      return;
    }
    w((b) => b === "edit" && !d || b === "session" && !r || b === "edit" ? "overview" : b);
  }, [t.id]);
  const Z = be(
    () => [...cn(i.steps, t.id)],
    [i.steps, t.id]
  ), C = () => {
    var b;
    t.result && ((b = navigator.clipboard) == null || b.writeText(t.result), _(!0), P("Отчёт шага скопирован", { type: "success" }), setTimeout(() => _(!1), 1800));
  }, K = (b) => {
    Y((l) => l.includes(b) ? l.filter((A) => A !== b) : [...l, b]);
  };
  return /* @__PURE__ */ n("section", { className: "fl-card fl-inspector", children: [
    /* @__PURE__ */ n("div", { className: "fl-inspector-head", children: [
      /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: "1 1 320px" }, children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8, marginBottom: 6 }, children: [
          /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
            "№",
            t.id
          ] }),
          t.stage && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
            "Этап ",
            t.stage
          ] }),
          /* @__PURE__ */ e(He, { status: t.status }),
          /* @__PURE__ */ n("span", { className: "pl-muted tabular", children: [
            "попыток: ",
            t.attempts,
            " · ",
            Se(t.credits),
            " кр"
          ] })
        ] }),
        /* @__PURE__ */ e("h2", { style: { fontSize: 16, lineHeight: 1.35, overflowWrap: "anywhere" }, children: t.title })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
        /* @__PURE__ */ n("div", { className: "fl-seg", children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: S === "overview" ? "on" : "",
              onClick: () => w("overview"),
              children: [
                /* @__PURE__ */ e(tn, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Обзор" })
              ]
            }
          ),
          r && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: S === "session" ? "on" : "",
              onClick: () => w("session"),
              children: [
                /* @__PURE__ */ e(Pt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: y ? "Сессия ●" : "Сессия" })
              ]
            }
          ),
          d && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: S === "edit" ? "on" : "",
              onClick: () => w("edit"),
              children: [
                /* @__PURE__ */ e(zt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Правка" })
              ]
            }
          )
        ] }),
        N && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            title: "Перезапустить этот шаг и все шаги, зависящие от него",
            onClick: () => V(!0),
            children: [
              /* @__PURE__ */ e(Je, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "Перезапустить шаг" })
            ]
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: "fl-btn sm ghost", onClick: s, title: "Закрыть панель (Esc)", children: /* @__PURE__ */ e(pt, { size: 15 }) })
      ] })
    ] }),
    S === "overview" && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 16, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: "Ждёт:" }),
          t.depends_on.length > 0 ? t.depends_on.map((b) => {
            var l;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill up",
                onClick: () => m(b),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "← №",
                    b
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((l = a.get(b)) == null ? void 0 : l.title) ?? b })
                ]
              },
              b
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: "ничего (стартует на 1-м этапе)" })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: "Открывает:" }),
          c.size > 0 ? [...c].map((b) => {
            var l;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill down",
                onClick: () => m(b),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "→ №",
                    b
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((l = a.get(b)) == null ? void 0 : l.title) ?? b })
                ]
              },
              b
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: "финальный шаг ветки" })
        ] })
      ] }),
      t.description && /* @__PURE__ */ n("div", { className: "fl-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 5 }, children: "Задание шага" }),
        /* @__PURE__ */ e("div", { className: "fl-desc", children: t.description })
      ] }),
      t.check && /* @__PURE__ */ n("div", { className: "fl-box check-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 4 }, children: "Критерий готовности" }),
        /* @__PURE__ */ e("div", { style: { color: "var(--fl-text-strong)" }, children: t.check })
      ] }),
      t.note && /* @__PURE__ */ n(
        "div",
        {
          className: "fl-alert",
          style: {
            marginTop: 0,
            background: "color-mix(in srgb, var(--fl-warn) 12%, var(--fl-surface))",
            borderColor: "color-mix(in srgb, var(--fl-warn) 45%, var(--fl-border))",
            color: "var(--fl-text-strong)"
          },
          children: [
            /* @__PURE__ */ e(Ue, { size: 16, style: { color: "var(--fl-warn)", flexShrink: 0, marginTop: 2 } }),
            /* @__PURE__ */ n("div", { style: { flex: 1 }, children: [
              /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: "Требуется внимание в сессии" }),
              /* @__PURE__ */ e("span", { children: t.note })
            ] }),
            r && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => w("session"),
                children: "Открыть сессию"
              }
            )
          ]
        }
      ),
      t.error && /* @__PURE__ */ n("div", { className: "fl-alert", style: { marginTop: 0 }, children: [
        /* @__PURE__ */ e(Ue, { size: 16, style: { flexShrink: 0, marginTop: 2 } }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: "Ошибка выполнения" }),
          /* @__PURE__ */ e("span", { children: t.error })
        ] })
      ] }),
      t.result ? /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ e("span", { className: "eyebrow", children: "Отчёт агента" }),
          /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
            /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: C, children: [
              v ? /* @__PURE__ */ e(Wt, { size: 13 }) : /* @__PURE__ */ e(Rt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: v ? "Скопировано" : "Копировать" })
            ] }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => B(!0),
                children: [
                  /* @__PURE__ */ e(gt, { size: 13 }),
                  /* @__PURE__ */ e("span", { children: "Широкое окно" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "fl-md-wrap", children: /* @__PURE__ */ e(Ke, { content: t.result }) })
      ] }) : !t.error && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "6px 2px" }, children: y ? "Шаг сейчас выполняется агентом. Открой вкладку «Сессия ●», чтобы наблюдать за ходом работы в реальном времени." : "Отчёт пока пуст — шаг ещё не выполнялся." })
    ] }),
    S === "session" && r && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 10 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: "Сессия:" }),
          x.map((b, l) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${k === b ? " on" : ""}`,
              onClick: () => q(b),
              children: x.length > 1 ? `Попытка ${l + 1}` : b
            },
            b
          ))
        ] }),
        k && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            onClick: () => D(k),
            children: [
              /* @__PURE__ */ e(gt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "Открыть в разделе Чаты" })
            ]
          }
        )
      ] }),
      !y && /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: "Примечание: если в настройках включены «Временные сессии», сессия автоматически удаляется после получения ответа (итоговый отчёт сохранён во вкладке «Обзор»)." }),
      k && /* @__PURE__ */ e("div", { className: "fl-embed-box", children: /* @__PURE__ */ e(kt, { slotKey: k, frameless: !0, startAtBottom: !0 }, k) })
    ] }),
    S === "edit" && d && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Название шага" }),
        /* @__PURE__ */ e(
          "input",
          {
            value: Q,
            onChange: (b) => ee(b.target.value),
            placeholder: "Короткое понятное действие"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Подробное задание для агента" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 5,
            value: ne,
            onChange: (b) => J(b.target.value),
            placeholder: "Что именно сделать, какие файлы, сервисы или команды проверить"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Критерий проверки (Definition of Done)" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 2,
            value: re,
            onChange: (b) => X(b.target.value),
            placeholder: "Как агент и ревьюер поймут, что шаг выполнен качественно и без пропусков"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Входные зависимости (от каких шагов нужен результат)" }),
        /* @__PURE__ */ n("div", { className: "fl-deps-grid", children: [
          i.steps.filter((b) => b.id !== t.id).map((b) => {
            const l = F.includes(b.id);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: `fl-dep-tog${l ? " on" : ""}`,
                onClick: () => K(b.id),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "№",
                    b.id
                  ] }),
                  /* @__PURE__ */ e("span", { children: b.title })
                ]
              },
              b.id
            );
          }),
          i.steps.length < 2 && /* @__PURE__ */ e("span", { className: "pl-muted", children: "В плане пока нет других шагов" })
        ] })
      ] }),
      /* @__PURE__ */ n("label", { className: "pl-row", style: { cursor: "pointer", gap: 8 }, children: [
        /* @__PURE__ */ e("input", { type: "checkbox", checked: se, onChange: (b) => U(b.target.checked) }),
        /* @__PURE__ */ e("span", { children: "trust: без запросов разрешений" })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 4, paddingTop: 12, borderTop: "1px solid var(--fl-border)" }, children: [
        /* @__PURE__ */ n("div", { className: "pl-row", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-btn primary",
              disabled: !Q.trim(),
              onClick: async () => {
                await $(t.id, {
                  title: Q.trim(),
                  description: ne,
                  check: re,
                  depends_on: F,
                  trust: se
                }), w("overview");
              },
              children: "Сохранить изменения"
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: () => w("overview"), children: "Отмена" })
        ] }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn pl-danger",
            onClick: () => G(!0),
            children: [
              /* @__PURE__ */ e(Et, { size: 14 }),
              /* @__PURE__ */ e("span", { children: "Удалить шаг" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      Te,
      {
        open: O,
        onClose: () => B(!1),
        title: `№${t.id} · ${t.title}`,
        maxWidth: 960,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: C, children: v ? "Скопировано" : "Копировать Markdown" }),
          /* @__PURE__ */ e(pe, { primary: !0, onClick: () => B(!1), children: "Закрыть" })
        ] }),
        children: /* @__PURE__ */ e("div", { className: "fl-portal fl-md-wrap expanded", style: { border: "none", padding: "4px 2px" }, children: /* @__PURE__ */ e(Ke, { content: t.result }) })
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: E,
        onClose: () => G(!1),
        title: `Удалить шаг №${t.id}?`,
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => G(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            pe,
            {
              danger: !0,
              onClick: async () => {
                G(!1), await g(t.id);
              },
              children: "Удалить шаг"
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          "Шаг ",
          /* @__PURE__ */ n("b", { children: [
            "«",
            t.title,
            "»"
          ] }),
          " будет удалён из плана, а ссылки на него в зависимостях других шагов очистятся автоматически."
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: le,
        onClose: () => V(!1),
        title: `Перезапустить с шага №${t.id}?`,
        maxWidth: 480,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => V(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            pe,
            {
              primary: !0,
              onClick: async () => {
                V(!1), await j(t.id);
              },
              children: "Сбросить и запустить"
            }
          )
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", style: { fontSize: 13.5, lineHeight: 1.55 }, children: [
          /* @__PURE__ */ e("p", { style: { margin: "0 0 8px" }, children: "Статус следующих шагов будет сброшен в «Ожидает», остальные выполненные шаги сохранят свои результаты:" }),
          /* @__PURE__ */ e("div", { className: "pl-row", style: { gap: 6 }, children: Z.map((b) => {
            var l;
            return /* @__PURE__ */ n("span", { className: "fl-pill", children: [
              "№",
              b,
              " · ",
              ((l = a.get(b)) == null ? void 0 : l.title) ?? b
            ] }, b);
          }) })
        ] })
      }
    )
  ] });
}
const bn = `
.fl, .fl-portal {
  --fl-bg: var(--bg, #0f1729);
  --fl-surface: var(--card, #131c30);
  --fl-elevated: var(--bg-elevated, #1a2540);
  --fl-hover: var(--bg-hover, #243050);
  --fl-panel: var(--panel, #0f1729);
  --fl-border: var(--border, rgba(148, 163, 184, 0.16));
  --fl-border-strong: var(--border-strong, rgba(148, 163, 184, 0.28));
  --fl-text: var(--text, #cbd5e1);
  --fl-text-strong: var(--text-strong, #f1f5f9);
  --fl-muted: var(--muted, #8b9aac);
  --fl-slate: var(--muted-strong, #64748b);
  --fl-accent: var(--accent, #10b981);
  --fl-accent-fg: var(--accent-fg, #04241a);
  --fl-ok: var(--ok, #22c55e);
  --fl-ready: color-mix(in srgb, var(--fl-ok) 78%, #a3e635);
  --fl-info: var(--info, #60a5fa);
  --fl-warn: var(--warn, #eab308);
  --fl-danger: var(--danger, #f43f5e);
  --fl-mono: var(--mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}

.fl {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  min-height: 100%;
  height: 100%;
  color: var(--fl-text);
  font-size: 13.5px;
  line-height: 1.5;
  box-sizing: border-box;
}
.fl *, .fl *::before, .fl *::after,
.fl-portal *, .fl-portal *::before, .fl-portal *::after { box-sizing: border-box; }
.fl-portal { color: var(--fl-text); font-size: 13.5px; line-height: 1.5; }
.fl-portal .pl-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }

/* Typography & Layout primitives */
.fl h1 { margin: 0; font-size: 20px; font-weight: 650; color: var(--fl-text-strong); letter-spacing: -0.015em; line-height: 1.3; }
.fl h2 { margin: 0; font-size: 14.5px; font-weight: 600; color: var(--fl-text-strong); letter-spacing: -0.01em; }
.fl h3 { margin: 0; font-size: 13px; font-weight: 600; color: var(--fl-text-strong); }
.fl .pl-muted { color: var(--fl-muted); font-size: 12.5px; }
.fl .eyebrow { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.07em; color: var(--fl-muted); }
.fl .pl-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.fl .row-nowrap { display: flex; gap: 8px; align-items: center; min-width: 0; }
.fl .spread { justify-content: space-between; }
.fl .stack { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.fl .tabular { font-variant-numeric: tabular-nums; }

/* Sidebar */
.fl-sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 14px;
  border-right: 1px solid var(--fl-border);
  background: color-mix(in srgb, var(--fl-panel) 72%, var(--fl-surface));
  min-height: 0;
  overflow-y: auto;
}
.fl-brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 4px;
}
.fl-brand-title {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 15px;
  font-weight: 650;
  color: var(--fl-text-strong);
  letter-spacing: -0.01em;
}
.fl-brand-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--fl-accent) 16%, var(--fl-elevated));
  color: var(--fl-accent);
  border: 1px solid color-mix(in srgb, var(--fl-accent) 32%, var(--fl-border));
  flex: 0 0 auto;
}

/* Main workspace scroll area */
.fl-main {
  padding: 20px 24px 36px;
  overflow-y: auto;
  min-width: 0;
  min-height: 0;
}
.fl-main-inner {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

/* Cards */
.fl-card {
  background: var(--fl-surface);
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.08));
  min-width: 0;
}
.fl-card.hero-card {
  position: relative;
  overflow: hidden;
}
.fl-card.hero-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--hero-accent, var(--fl-border-strong));
  opacity: 0.85;
}

/* Form controls */
.fl input:not([type=checkbox]), .fl textarea, .fl select,
.fl-portal input:not([type=checkbox]), .fl-portal textarea, .fl-portal select {
  width: 100%;
  padding: 8.5px 11px;
  border-radius: 9px;
  border: 1px solid var(--fl-border);
  background: color-mix(in srgb, var(--fl-bg) 65%, var(--fl-surface));
  color: var(--fl-text-strong);
  font: inherit;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
.fl input:not([type=checkbox])::placeholder, .fl textarea::placeholder {
  color: color-mix(in srgb, var(--fl-muted) 75%, transparent);
}
.fl input:not([type=checkbox]):focus, .fl textarea:focus, .fl select:focus,
.fl-portal input:not([type=checkbox]):focus, .fl-portal textarea:focus, .fl-portal select:focus {
  border-color: color-mix(in srgb, var(--fl-accent) 65%, var(--fl-border-strong));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fl-accent) 16%, transparent);
  background: var(--fl-surface);
}
.fl textarea {
  min-height: 76px;
  resize: vertical;
  line-height: 1.55;
}
.fl textarea.mono {
  font-family: var(--fl-mono);
  font-size: 12.5px;
  line-height: 1.6;
}
.fl input[type=checkbox], .fl-portal input[type=checkbox] {
  width: 16px;
  height: 16px;
  accent-color: var(--fl-accent);
  cursor: pointer;
  flex: 0 0 auto;
}
.fl label.fl-label, .fl-portal label.fl-label {
  display: block;
  margin: 12px 0 5px;
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 500;
}

/* Search box in sidebar */
.fl-search {
  position: relative;
  display: flex;
  align-items: center;
}
.fl-search svg.ic {
  position: absolute;
  left: 10px;
  color: var(--fl-muted);
  pointer-events: none;
}
.fl-search input {
  padding-left: 32px !important;
  padding-right: 28px !important;
  padding-top: 7px !important;
  padding-bottom: 7px !important;
  font-size: 12.5px !important;
  border-radius: 9px !important;
}
.fl-search-clear {
  position: absolute;
  right: 6px;
  width: 20px;
  height: 20px;
  padding: 0 !important;
  border: none !important;
  background: transparent !important;
  color: var(--fl-muted) !important;
  justify-content: center;
  border-radius: 5px !important;
}
.fl-search-clear:hover { color: var(--fl-text-strong) !important; }

/* Buttons */
.fl button.fl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 9px;
  border: 1px solid var(--fl-border);
  background: var(--fl-elevated);
  color: var(--fl-text-strong);
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.06s ease;
}
.fl button.fl-btn:hover:not(:disabled) {
  background: var(--fl-hover);
  border-color: var(--fl-border-strong);
}
.fl button.fl-btn:active:not(:disabled) { transform: translateY(1px); }
.fl button.fl-btn:disabled { opacity: 0.42; cursor: not-allowed; }
.fl button.fl-btn.primary {
  background: var(--fl-accent);
  border-color: transparent;
  color: var(--fl-accent-fg);
  font-weight: 600;
}
.fl button.fl-btn.primary:hover:not(:disabled) {
  filter: brightness(1.07);
}
.fl button.fl-btn.ghost {
  background: transparent;
  border-color: transparent;
  color: var(--fl-muted);
}
.fl button.fl-btn.ghost:hover:not(:disabled) {
  background: color-mix(in srgb, var(--fl-text) 7%, transparent);
  color: var(--fl-text-strong);
}
.fl button.fl-btn.subtle {
  background: transparent;
  border-color: var(--fl-border);
  color: var(--fl-text);
}
.fl button.fl-btn.subtle:hover:not(:disabled) {
  background: var(--fl-elevated);
  color: var(--fl-text-strong);
}
.fl button.fl-btn.pl-danger {
  color: var(--fl-danger);
  border-color: color-mix(in srgb, var(--fl-danger) 32%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-danger) 7%, transparent);
}
.fl button.fl-btn.pl-danger:hover:not(:disabled) {
  background: color-mix(in srgb, var(--fl-danger) 15%, transparent);
  border-color: color-mix(in srgb, var(--fl-danger) 55%, var(--fl-border));
}
.fl button.fl-btn.sm {
  padding: 4.5px 9.5px;
  font-size: 12px;
  border-radius: 7px;
  gap: 5px;
}
.fl button.fl-btn.icon-only {
  padding: 6px;
  width: 32px;
  height: 32px;
}
.fl button.fl-btn.icon-only.on {
  background: color-mix(in srgb, var(--fl-accent) 16%, var(--fl-elevated));
  border-color: color-mix(in srgb, var(--fl-accent) 45%, var(--fl-border));
  color: var(--fl-accent);
}

/* Filter chips */
.fl-filters {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.fl-filter-chip {
  padding: 3px 8.5px;
  border-radius: 999px;
  border: 1px solid var(--fl-border);
  background: transparent;
  color: var(--fl-muted);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.14s ease;
}
.fl-filter-chip:hover {
  border-color: var(--fl-border-strong);
  color: var(--fl-text-strong);
}
.fl-filter-chip.on {
  background: color-mix(in srgb, var(--fl-accent) 15%, var(--fl-elevated));
  border-color: color-mix(in srgb, var(--fl-accent) 45%, var(--fl-border));
  color: var(--fl-text-strong);
}
.fl-filter-chip .cnt {
  opacity: 0.72;
  font-variant-numeric: tabular-nums;
}

/* Sidebar plan list */
.fl-plan-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-height: 0;
}
.fl-plan-item {
  position: relative;
  padding: 11px 12px;
  border-radius: 11px;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  text-align: left;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.fl-plan-item:hover {
  background: color-mix(in srgb, var(--fl-elevated) 65%, transparent);
  border-color: var(--fl-border);
}
.fl-plan-item.sel {
  background: var(--fl-surface);
  border-color: color-mix(in srgb, var(--fl-accent) 45%, var(--fl-border-strong));
  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.12));
}
.fl-plan-item.sel::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  bottom: 9px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--fl-accent);
}
.fl-plan-title {
  font-weight: 550;
  color: var(--fl-text-strong);
  font-size: 13px;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 7px;
  overflow-wrap: anywhere;
}
.fl-plan-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  color: var(--fl-muted);
  margin-bottom: 7px;
}

/* Status Pills & Dots */
.fl-dot {
  width: 7.5px;
  height: 7.5px;
  border-radius: 50%;
  display: inline-block;
  flex: 0 0 auto;
}
.fl-pill {
  display: inline-flex;
  align-items: center;
  gap: 5.5px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 550;
  white-space: nowrap;
  background: color-mix(in srgb, var(--st-c, var(--fl-slate)) 12%, var(--fl-elevated));
  border: 1px solid color-mix(in srgb, var(--st-c, var(--fl-slate)) 32%, var(--fl-border));
  color: color-mix(in srgb, var(--st-c, var(--fl-slate)) 82%, var(--fl-text-strong));
}
.fl-spin {
  animation: fl-spin 1s linear infinite;
}
@keyframes fl-spin {
  to { transform: rotate(360deg); }
}
@keyframes fl-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

/* Progress bars */
.fl-bar {
  height: 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-text) 10%, transparent);
  overflow: hidden;
  display: flex;
  gap: 2px;
}
.fl-bar.lg {
  height: 8px;
  padding: 0;
}
.fl-bar-seg {
  display: block;
  height: 100%;
  border-radius: 2px;
  transition: width 0.35s ease, opacity 0.2s ease, transform 0.15s ease;
}
.fl-bar-seg.clickable {
  cursor: pointer;
}
.fl-bar-seg.clickable:hover {
  filter: brightness(1.2);
}

/* Hero Plan Header */
.fl-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 20px;
  align-items: start;
}
.fl-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin-top: 10px;
}
.fl-meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 7px;
  font-size: 12px;
  color: var(--fl-muted);
  background: color-mix(in srgb, var(--fl-elevated) 70%, transparent);
  border: 1px solid var(--fl-border);
  max-width: 100%;
}
.fl-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(96px, 1fr));
  gap: 8px;
}
.fl-stat {
  background: color-mix(in srgb, var(--fl-elevated) 72%, var(--fl-surface));
  border: 1px solid var(--fl-border);
  border-radius: 11px;
  padding: 9px 12px;
  min-width: 0;
}
.fl-stat.total {
  border-color: color-mix(in srgb, var(--fl-accent) 32%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-accent) 7%, var(--fl-surface));
}
.fl-stat b {
  display: block;
  font-size: 17px;
  font-weight: 650;
  color: var(--fl-text-strong);
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
}
.fl-actions-bar {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--fl-border);
}
.fl-alert {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--fl-danger) 10%, var(--fl-surface));
  border: 1px solid color-mix(in srgb, var(--fl-danger) 35%, var(--fl-border));
  color: color-mix(in srgb, var(--fl-danger) 85%, var(--fl-text-strong));
  font-size: 12.5px;
  display: flex;
  gap: 9px;
  align-items: flex-start;
  overflow-wrap: anywhere;
}
.fl-results-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 12px;
  padding: 7px 10px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-bg) 55%, var(--fl-surface));
  border: 1px solid var(--fl-border);
  font-size: 12px;
}
.fl-results-strip code {
  font-family: var(--fl-mono);
  font-size: 11.5px;
  color: var(--fl-text);
  word-break: break-all;
  flex: 1 1 auto;
  min-width: 160px;
}

/* Segmented switcher */
.fl-seg {
  display: inline-flex;
  gap: 3px;
  padding: 3px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-bg) 65%, var(--fl-surface));
  border: 1px solid var(--fl-border);
}
.fl-seg button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4.5px 10px;
  border-radius: 6.5px;
  border: none;
  background: transparent;
  color: var(--fl-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
  transition: all 0.14s ease;
}
.fl-seg button:hover { color: var(--fl-text-strong); }
.fl-seg button.on {
  background: var(--fl-elevated);
  color: var(--fl-text-strong);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
}

/* Stage Pipeline Board */
.fl-board-scroll {
  overflow-x: auto;
  margin: 0 -6px;
  padding: 2px 6px 10px;
}
.fl-board {
  display: flex;
  gap: 10px;
  align-items: stretch;
  min-width: min-content;
}
.fl-stage-wrap {
  display: flex;
  align-items: stretch;
  gap: 10px;
}
.fl-stage-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: color-mix(in srgb, var(--fl-muted) 55%, transparent);
  padding-top: 6px;
  flex: 0 0 auto;
}
.fl-lane {
  width: 256px;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 11px;
  border-radius: 13px;
  background: color-mix(in srgb, var(--fl-bg) 48%, var(--fl-surface));
  border: 1px solid var(--fl-border);
}
.fl-lane-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding: 0 3px 8px;
  border-bottom: 1px solid var(--fl-border);
}
.fl-lane-title {
  font-weight: 650;
  font-size: 12px;
  color: var(--fl-text-strong);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.fl-lane-badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--fl-elevated);
  color: var(--fl-muted);
  border: 1px solid var(--fl-border);
  font-variant-numeric: tabular-nums;
}

/* Step Node Card */
.fl-node {
  position: relative;
  padding: 11px 12px 10px 14px;
  border-radius: 11px;
  background: var(--fl-surface);
  border: 1px solid var(--fl-border);
  cursor: pointer;
  transition: opacity 0.18s ease, transform 0.16s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
  overflow: hidden;
  text-align: left;
}
.fl-node::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3.5px;
  background: var(--st-c, var(--fl-slate));
}
.fl-node:hover {
  background: color-mix(in srgb, var(--fl-elevated) 60%, var(--fl-surface));
  border-color: var(--fl-border-strong);
  transform: translateY(-1px);
}
.fl-node.running {
  border-color: color-mix(in srgb, var(--fl-info) 55%, var(--fl-border));
  box-shadow: 0 0 20px -8px color-mix(in srgb, var(--fl-info) 55%, transparent);
}
.fl-node.running::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--fl-info), transparent);
  background-size: 200% 100%;
  animation: fl-shimmer 1.8s ease-in-out infinite;
}
@keyframes fl-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.fl-node.sel {
  border-color: var(--fl-text-strong);
  background: color-mix(in srgb, var(--fl-elevated) 80%, var(--fl-surface));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--fl-text-strong) 45%, transparent), var(--shadow-sm, 0 2px 6px rgba(0, 0, 0, 0.15));
}
.fl-node.up {
  border-color: color-mix(in srgb, var(--fl-info) 75%, var(--fl-border));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--fl-info) 35%, transparent);
  background: color-mix(in srgb, var(--fl-info) 7%, var(--fl-surface));
}
.fl-node.down {
  border-color: color-mix(in srgb, var(--fl-warn) 75%, var(--fl-border));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--fl-warn) 35%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 7%, var(--fl-surface));
}
.fl-node.dim {
  opacity: 0.36;
}
.fl-node.dim:hover {
  opacity: 0.78;
}
.fl-node-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--fl-muted);
  font-variant-numeric: tabular-nums;
}
.fl-node-id {
  font-family: var(--fl-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--fl-text) 8%, transparent);
  color: var(--fl-text);
}
.fl-rel-tag {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
}
.fl-rel-tag.up {
  background: color-mix(in srgb, var(--fl-info) 18%, transparent);
  color: var(--fl-info);
}
.fl-rel-tag.down {
  background: color-mix(in srgb, var(--fl-warn) 18%, transparent);
  color: var(--fl-warn);
}
.fl-node-title {
  margin: 7px 0 9px;
  font-weight: 560;
  font-size: 13px;
  line-height: 1.38;
  color: var(--fl-text-strong);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.fl-node-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  min-height: 20px;
}
.fl-chip {
  font-size: 11px;
  padding: 1px 6.5px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--fl-text) 7%, transparent);
  color: var(--fl-muted);
  font-variant-numeric: tabular-nums;
}
.fl-chip.retry {
  color: var(--fl-warn);
  background: color-mix(in srgb, var(--fl-warn) 12%, transparent);
}
.fl-node-cr {
  margin-left: auto;
  font-size: 11px;
  color: var(--fl-muted);
  font-variant-numeric: tabular-nums;
}

/* Legend */
.fl-legend {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--fl-border);
  color: var(--fl-muted);
  font-size: 12px;
}
.fl-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.fl-swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  display: inline-block;
}
.fl-swatch.up {
  background: color-mix(in srgb, var(--fl-info) 35%, transparent);
  border: 1.5px solid var(--fl-info);
}
.fl-swatch.down {
  background: color-mix(in srgb, var(--fl-warn) 35%, transparent);
  border: 1.5px solid var(--fl-warn);
}

/* Step List View (table-like stage grouped list) */
.fl-list-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fl-list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--fl-bg) 40%, var(--fl-surface));
  border: 1px solid var(--fl-border);
  cursor: pointer;
  transition: border-color 0.14s ease, background 0.14s ease;
}
.fl-list-row:hover {
  border-color: var(--fl-border-strong);
  background: color-mix(in srgb, var(--fl-elevated) 55%, var(--fl-surface));
}
.fl-list-row.sel {
  border-color: var(--fl-accent);
  background: color-mix(in srgb, var(--fl-accent) 7%, var(--fl-surface));
}

/* Step Inspector Card */
.fl-inspector {
  border-color: color-mix(in srgb, var(--fl-accent) 32%, var(--fl-border-strong));
  animation: fl-fade-in 0.18s ease;
}
@keyframes fl-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
.fl-inspector-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--fl-border);
}
.fl-links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  font-size: 12px;
}
.fl-link-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  padding: 3px 9.5px;
  border-radius: 999px;
  cursor: pointer;
  border: 1px solid var(--fl-border);
  background: var(--fl-elevated);
  color: var(--fl-text-strong);
  transition: all 0.14s ease;
}
.fl-link-pill:hover { filter: brightness(1.1); }
.fl-link-pill.up {
  border-color: color-mix(in srgb, var(--fl-info) 48%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-info) 12%, var(--fl-surface));
  color: color-mix(in srgb, var(--fl-info) 85%, var(--fl-text-strong));
}
.fl-link-pill.down {
  border-color: color-mix(in srgb, var(--fl-warn) 48%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 12%, var(--fl-surface));
  color: color-mix(in srgb, var(--fl-warn) 85%, var(--fl-text-strong));
}
.fl-box {
  padding: 12px 14px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--fl-bg) 52%, var(--fl-surface));
  border: 1px solid var(--fl-border);
  min-width: 0;
}
.fl-box.check-box {
  border-left: 3px solid var(--fl-accent);
}
.fl-desc {
  white-space: pre-wrap;
  line-height: 1.6;
  color: var(--fl-text);
  overflow-wrap: anywhere;
}
.fl-md-wrap {
  padding: 14px 16px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--fl-bg) 50%, var(--fl-surface));
  border: 1px solid var(--fl-border);
  max-height: 520px;
  overflow: auto;
  min-width: 0;
}
.fl-md-wrap.expanded {
  max-height: none;
}
.fl-embed-box {
  border-radius: 11px;
  border: 1px solid var(--fl-border);
  background: color-mix(in srgb, var(--fl-bg) 45%, var(--fl-surface));
  height: 460px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Dependency toggle chips in Step Editor */
.fl-deps-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.fl-dep-tog {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  padding: 4.5px 10px;
  border-radius: 999px;
  border: 1px solid var(--fl-border);
  background: transparent;
  color: var(--fl-muted);
  cursor: pointer;
  font: inherit;
  transition: all 0.14s ease;
}
.fl-dep-tog:hover {
  border-color: var(--fl-border-strong);
  color: var(--fl-text-strong);
}
.fl-dep-tog.on {
  background: color-mix(in srgb, var(--fl-accent) 15%, var(--fl-elevated));
  border-color: color-mix(in srgb, var(--fl-accent) 50%, var(--fl-border));
  color: var(--fl-text-strong);
  font-weight: 550;
}

/* Variable chips in Prompt Studio */
.fl-var-chip {
  font-family: var(--fl-mono);
  font-size: 11.5px;
  padding: 2px 7.5px;
  border-radius: 6px;
  border: 1px solid var(--fl-border);
  background: color-mix(in srgb, var(--fl-elevated) 75%, transparent);
  color: var(--fl-text);
  cursor: pointer;
  transition: all 0.12s ease;
}
.fl-var-chip:hover {
  border-color: var(--fl-accent);
  color: var(--fl-accent);
}

/* Grids & Empty states */
.fl-narrow { max-width: 780px; }
.fl-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.fl-empty {
  padding: 56px 24px;
  text-align: center;
  color: var(--fl-muted);
  border: 1px dashed var(--fl-border-strong);
  border-radius: 16px;
  background: color-mix(in srgb, var(--fl-surface) 55%, transparent);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.fl-empty-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--fl-accent) 14%, var(--fl-elevated));
  color: var(--fl-accent);
  border: 1px solid color-mix(in srgb, var(--fl-accent) 28%, var(--fl-border));
}
.fl-empty b {
  color: var(--fl-text-strong);
  font-size: 15.5px;
  font-weight: 600;
}

@media (max-width: 960px) {
  .fl { grid-template-columns: 1fr; height: auto; }
  .fl-sidebar { border-right: none; border-bottom: 1px solid var(--fl-border); max-height: 360px; }
  .fl-hero { grid-template-columns: 1fr; }
  .fl-grid2 { grid-template-columns: 1fr; }
  .fl-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
`;
function vn() {
  const i = dt(), t = Ve(), a = Nt(), c = Ct(), [d, h] = o("plans"), [f, m] = o("all"), [s, $] = o([]), [g, j] = o(""), [D, P] = o("all"), [x, N] = o(""), [r, y] = o(null), [S, w] = o(""), [k, q] = o(!1), [v, _] = o(!1), [O, B] = o(!1), [E, G] = o(null), [le, V] = o(!1), [Q, ee] = o(!1), [ne, J] = o(!1), [re, X] = o(!1), [F, Y] = o({ title: "", request: "", project: "", use_obsidian: !0, max_credits: 0 }), se = ct(null), U = _e(async () => {
    try {
      const p = await i.get(`${te}/plans`);
      $(p.plans);
    } catch (p) {
      t(String(p), { type: "error" });
    }
  }, [i, t]), Z = _e(
    async (p) => {
      if (!p) {
        y(null);
        return;
      }
      try {
        y(await i.get(`${te}/plans/${p}`));
      } catch (z) {
        t(String(z), { type: "error" });
      }
    },
    [i, t]
  );
  M(() => {
    U();
  }, [U]), M(() => {
    !x && !v && s.length > 0 && N(s[0].id);
  }, [s, x, v]), M(() => {
    Z(x);
  }, [x, Z]), M(() => {
    w(""), q(!1);
  }, [x]), M(() => {
    if (!S) return;
    const p = (z) => {
      z.key === "Escape" && w("");
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [S]);
  const C = be(
    () => s.filter((p) => ve.includes(p.status)).length,
    [s]
  );
  M(() => {
    try {
      c(C);
    } catch {
    }
  }, [C, c]);
  const K = C > 0 || !!(r != null && r.busy) || ve.includes((r == null ? void 0 : r.status) ?? "");
  M(() => {
    if (!K) return;
    const p = setInterval(() => {
      U(), x && Z(x);
    }, 2200);
    return () => clearInterval(p);
  }, [K, x, Z, U]), M(() => {
    d === "settings" && i.get(`${te}/settings`).then(G).catch((p) => t(String(p), { type: "error" }));
  }, [d, i, t]);
  const b = async (p, z) => {
    try {
      await p(), z && t(z, { type: "success" }), await U(), x && await Z(x);
    } catch (W) {
      t(String(W), { type: "error" }), x && await Z(x);
    }
  }, l = be(() => {
    const p = /* @__PURE__ */ new Set();
    for (const z of s)
      if (z.project && !p.has(z.project) && p.add(z.project), p.size >= 5) break;
    return [...p];
  }, [s]), A = be(() => {
    const p = g.trim().toLowerCase();
    return s.filter((z) => !(D === "active" && !ve.includes(z.status) || D === "done" && z.status !== "done" || D === "issues" && !vt.includes(z.status) || p && !z.title.toLowerCase().includes(p) && !(z.project ?? "").toLowerCase().includes(p)));
  }, [s, g, D]), T = (p) => {
    w(p), p && requestAnimationFrame(() => {
      var z;
      (z = se.current) == null || z.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }, I = async (p, z) => {
    B(!0);
    try {
      const W = await i.post(`${te}/plans`, p);
      z ? (await i.post(`${te}/plans/${W.id}/plan`), t("План создан, планировщик запущен", { type: "success" })) : t("Черновик создан", { type: "success" }), _(!1), N(W.id), await U(), await Z(W.id);
    } catch (W) {
      t(String(W), { type: "error" });
    } finally {
      B(!1);
    }
  }, ie = async () => {
    if (!r) return;
    const p = new Set(r.steps.map((Fe) => Fe.id));
    let z = r.steps.length + 1;
    for (; p.has(`s${z}`); ) z++;
    const W = `s${z}`, ge = {
      id: W,
      title: `Новый шаг ${z}`,
      description: "",
      check: "",
      depends_on: [],
      status: "pending",
      result: "",
      error: "",
      credits: 0,
      attempts: 0,
      slot_keys: [],
      trust: !0
    };
    await b(async () => {
      await i.put(`${te}/plans/${r.id}`, {
        version: r.version,
        steps: [...r.steps, ge]
      }), q(!0), w(W);
    }, "Шаг добавлен");
  }, ye = async (p, z) => {
    r && await b(async () => {
      const W = r.steps.map((ge) => ge.id === p ? { ...ge, ...z } : ge);
      await i.put(`${te}/plans/${r.id}`, {
        version: r.version,
        steps: W
      });
    }, "Шаг сохранён");
  }, fe = async (p) => {
    r && await b(async () => {
      const z = r.steps.filter((W) => W.id !== p).map((W) => ({ ...W, depends_on: W.depends_on.filter((ge) => ge !== p) }));
      await i.put(`${te}/plans/${r.id}`, {
        version: r.version,
        steps: z
      }), w("");
    }, "Шаг удалён");
  }, xe = async (p) => {
    r && await b(async () => {
      await i.post(`${te}/plans/${r.id}/steps/${p}/retry`);
    }, "Конвейер перезапущен с выбранного шага");
  }, Ne = async () => {
    r && await b(async () => {
      const p = r.steps.map((z) => ({ ...z, status: "pending", error: "" }));
      await i.put(`${te}/plans/${r.id}`, {
        version: r.version,
        steps: p
      }), await i.post(`${te}/plans/${r.id}/run`);
    }, "Конвейер запущен заново");
  }, H = () => {
    r && (Y({
      title: r.title,
      request: r.request,
      project: r.project,
      use_obsidian: r.use_obsidian,
      max_credits: r.max_credits
    }), X(!0));
  }, me = async () => {
    !r || !F.title.trim() || await b(async () => {
      await i.put(`${te}/plans/${r.id}`, {
        version: r.version,
        title: F.title.trim(),
        request: F.request,
        project: F.project,
        use_obsidian: F.use_obsidian,
        max_credits: F.max_credits
      }), X(!1);
    }, "Описание плана обновлено");
  }, Ce = !!r && !r.busy && !ve.includes(r.status), Ye = be(() => {
    const p = /* @__PURE__ */ new Map();
    for (const z of (r == null ? void 0 : r.steps) ?? []) {
      const W = z.stage ?? 1;
      p.set(W, [...p.get(W) ?? [], z]);
    }
    return [...p.entries()].sort((z, W) => z[0] - W[0]);
  }, [r]), Le = be(
    () => new Map(((r == null ? void 0 : r.steps) ?? []).map((p) => [p.id, p])),
    [r]
  ), we = S ? Le.get(S) : void 0, Ge = be(() => new Set((we == null ? void 0 : we.depends_on) ?? []), [we]), Ae = be(
    () => new Set(
      ((r == null ? void 0 : r.steps) ?? []).filter((p) => S && p.depends_on.includes(S)).map((p) => p.id)
    ),
    [r, S]
  ), Me = (r == null ? void 0 : r.steps.filter((p) => p.status === "done").length) ?? 0, ue = (r == null ? void 0 : r.steps.filter((p) => ve.includes(p.status)).length) ?? 0, Be = () => {
    var p;
    r != null && r.results_dir && ((p = navigator.clipboard) == null || p.writeText(r.results_dir), V(!0), t("Путь к результатам скопирован", { type: "success" }), setTimeout(() => V(!1), 1800));
  };
  return /* @__PURE__ */ n("div", { className: "fl", children: [
    /* @__PURE__ */ e("style", { children: bn }),
    /* @__PURE__ */ n("aside", { className: "fl-sidebar", children: [
      /* @__PURE__ */ e("div", { className: "fl-brand", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: `fl-btn icon-only subtle${d === "settings" ? " on" : ""}`,
          title: d === "settings" ? "Вернуться к планам" : "Настройки и промпты",
          onClick: () => h(d === "settings" ? "plans" : "settings"),
          children: /* @__PURE__ */ e(jt, { size: 15 })
        }
      ) }),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn primary",
          style: { width: "100%", padding: "9px 12px" },
          onClick: () => {
            _(!0), N(""), h("plans");
          },
          children: [
            /* @__PURE__ */ e(Re, { size: 16 }),
            /* @__PURE__ */ e("span", { children: "Новый план" })
          ]
        }
      ),
      d === "settings" ? /* @__PURE__ */ n("div", { className: "stack", style: { gap: 6, marginTop: 4 }, children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { padding: "0 4px 2px" }, children: "Разделы настроек" }),
        [
          ["all", "Все разделы"],
          ["execution", "Параметры запуска"],
          ["planner", "Промпт планировщика"],
          ["step", "Промпт шага"],
          ["analysis", "Промпт анализа"]
        ].map(([p, z]) => /* @__PURE__ */ e(
          "div",
          {
            className: `fl-plan-item${f === p ? " sel" : ""}`,
            onClick: () => m(p),
            children: /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
              /* @__PURE__ */ e("span", { style: { fontWeight: 550, color: "var(--fl-text-strong)" }, children: z }),
              p !== "all" && p !== "execution" && E && !E.prompts[p].default && /* @__PURE__ */ e("span", { className: "fl-chip", style: { color: "var(--fl-accent)" }, children: "изменён" })
            ] })
          },
          p
        )),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "fl-btn subtle",
            style: { marginTop: 8, width: "100%" },
            onClick: () => h("plans"),
            children: "← Вернуться к планам"
          }
        )
      ] }) : /* @__PURE__ */ n(ae, { children: [
        s.length > 0 && /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ n("div", { className: "fl-search", children: [
            /* @__PURE__ */ e(nn, { size: 14, className: "ic" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: g,
                onChange: (p) => j(p.target.value),
                placeholder: "Поиск плана или папки…"
              }
            ),
            g && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn fl-search-clear",
                onClick: () => j(""),
                title: "Очистить поиск",
                children: /* @__PURE__ */ e(pt, { size: 13 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "fl-filters", children: [
            ["all", "Все", s.length],
            ["active", "В работе", C],
            ["done", "Готово", s.filter((p) => p.status === "done").length],
            [
              "issues",
              "Сбои",
              s.filter((p) => vt.includes(p.status)).length
            ]
          ].map(([p, z, W]) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${D === p ? " on" : ""}`,
              onClick: () => P(p),
              children: [
                /* @__PURE__ */ e("span", { children: z }),
                W > 0 && /* @__PURE__ */ e("span", { className: "cnt", children: W })
              ]
            },
            p
          )) })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-plan-list", children: [
          s.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: "Планов пока нет. Нажми «Новый план», чтобы создать первый конвейер." }),
          s.length > 0 && A.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: "По фильтру ничего не найдено." }),
          A.map((p) => {
            const z = p.steps_total ? Math.round(p.steps_done / p.steps_total * 100) : 0, W = Pe(p.status);
            return /* @__PURE__ */ n(
              "div",
              {
                className: `fl-plan-item${!v && p.id === x ? " sel" : ""}`,
                onClick: () => {
                  _(!1), N(p.id);
                },
                children: [
                  /* @__PURE__ */ e("div", { className: "fl-plan-title", children: p.title }),
                  /* @__PURE__ */ n("div", { className: "fl-plan-sub", children: [
                    /* @__PURE__ */ e("span", { className: "truncate", title: p.project || "домашняя папка", children: p.project ? rt(p.project) : "~" }),
                    /* @__PURE__ */ e("span", { children: dn(p.updated_at) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 7, gap: 6 }, children: [
                    /* @__PURE__ */ e(He, { status: p.status }),
                    /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                      p.steps_done,
                      "/",
                      p.steps_total,
                      " · ",
                      Se(p.credits),
                      " кр"
                    ] })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "fl-bar", children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: "fl-bar-seg",
                      style: {
                        width: `${z}%`,
                        background: W.color
                      }
                    }
                  ) })
                ]
              },
              p.id
            );
          })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("main", { className: "fl-main", children: /* @__PURE__ */ n("div", { className: "fl-main-inner", children: [
      d === "settings" && E && /* @__PURE__ */ e(
        un,
        {
          api: i,
          cfg: E,
          activeSection: f,
          setCfg: G,
          notify: t
        }
      ),
      d === "plans" && v && /* @__PURE__ */ e(
        pn,
        {
          recentProjects: l,
          submitting: O,
          onCreate: I,
          onCancel: () => {
            _(!1), !x && s.length > 0 && N(s[0].id);
          }
        }
      ),
      d === "plans" && !v && !r && /* @__PURE__ */ n("div", { className: "fl-empty", children: [
        /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(an, { size: 22 }) }),
        /* @__PURE__ */ e("b", { children: "Выбери план слева или запусти новый конвейер" }),
        /* @__PURE__ */ e("div", { style: { maxWidth: 420 }, children: "Flowline разбивает сложную задачу на независимые этапы, выполняет их параллельно в сессиях Kiro и собирает проверяемый отчёт." }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn primary",
            style: { marginTop: 6 },
            onClick: () => _(!0),
            children: [
              /* @__PURE__ */ e(Re, { size: 16 }),
              /* @__PURE__ */ e("span", { children: "Создать новый план" })
            ]
          }
        )
      ] }),
      d === "plans" && !v && r && /* @__PURE__ */ n(ae, { children: [
        /* @__PURE__ */ n(
          "section",
          {
            className: "fl-card hero-card",
            style: {
              "--hero-accent": Pe(r.status).color
            },
            children: [
              /* @__PURE__ */ n("div", { className: "fl-hero", children: [
                /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                  /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
                    /* @__PURE__ */ e(He, { status: r.status }),
                    ue > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                      "активно сессий: ",
                      ue
                    ] }),
                    Ce && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        className: "fl-btn sm ghost",
                        onClick: H,
                        title: "Изменить название, цель или папку проекта",
                        children: [
                          /* @__PURE__ */ e(zt, { size: 12 }),
                          /* @__PURE__ */ e("span", { children: "Изменить" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e("h1", { style: { marginTop: 9, overflowWrap: "anywhere" }, children: r.title }),
                  r.request && r.request.trim() !== r.title.trim() && /* @__PURE__ */ e(
                    "div",
                    {
                      className: "pl-muted",
                      style: {
                        marginTop: 6,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden"
                      },
                      title: r.request,
                      children: r.request
                    }
                  ),
                  /* @__PURE__ */ n("div", { className: "fl-meta-row", children: [
                    /* @__PURE__ */ n("span", { className: "fl-meta-tag", title: r.project || "домашняя папка", children: [
                      /* @__PURE__ */ e(at, { size: 13 }),
                      /* @__PURE__ */ e("span", { children: rt(r.project) })
                    ] }),
                    /* @__PURE__ */ n("span", { className: "fl-meta-tag", children: [
                      /* @__PURE__ */ e(
                        $t,
                        {
                          size: 13,
                          style: { color: r.use_obsidian ? "var(--fl-accent)" : void 0 }
                        }
                      ),
                      /* @__PURE__ */ e("span", { children: r.use_obsidian ? "Obsidian подключён" : "Без Obsidian" })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "fl-meta-tag tabular", children: /* @__PURE__ */ n("span", { children: [
                      "Готово ",
                      Me,
                      " из ",
                      r.steps.length
                    ] }) })
                  ] })
                ] }),
                /* @__PURE__ */ n("div", { className: "fl-stats", children: [
                  /* @__PURE__ */ n("div", { className: "fl-stat total", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: "Всего кр." }),
                    /* @__PURE__ */ e("b", { children: Se(r.credits.total) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: "План" }),
                    /* @__PURE__ */ e("b", { children: Se(r.credits.planning) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: "Шаги" }),
                    /* @__PURE__ */ e("b", { children: Se(r.credits.steps) })
                  ] })
                ] })
              ] }),
              r.steps.length > 0 && /* @__PURE__ */ e("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ e(
                fn,
                {
                  steps: r.steps,
                  large: !0,
                  focusId: S,
                  onSelectStep: (p) => T(S === p ? "" : p)
                }
              ) }),
              r.error && /* @__PURE__ */ n("div", { className: "fl-alert", children: [
                /* @__PURE__ */ e(Ue, { size: 16, style: { flexShrink: 0, marginTop: 1 } }),
                /* @__PURE__ */ e("span", { children: r.error })
              ] }),
              r.results_dir && r.steps.length > 0 && /* @__PURE__ */ n("div", { className: "fl-results-strip", children: [
                /* @__PURE__ */ e(at, { size: 14, style: { color: "var(--fl-muted)", flexShrink: 0 } }),
                /* @__PURE__ */ e("span", { className: "pl-muted", children: "Артефакты и report.md:" }),
                /* @__PURE__ */ e("code", { children: r.results_dir }),
                /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: Be, children: [
                  le ? /* @__PURE__ */ e(Wt, { size: 12 }) : /* @__PURE__ */ e(Rt, { size: 12 }),
                  /* @__PURE__ */ e("span", { children: le ? "Скопировано" : "Копировать путь" })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { className: "fl-actions-bar", children: [
                !r.busy && r.steps.length === 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => b(
                      () => i.post(`${te}/plans/${r.id}/plan`),
                      "Планировщик запущен"
                    ),
                    children: [
                      /* @__PURE__ */ e(De, { size: 15 }),
                      /* @__PURE__ */ e("span", { children: "Составить план" })
                    ]
                  }
                ),
                !r.busy && r.steps.length > 0 && r.status !== "done" && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => b(
                      () => i.post(`${te}/plans/${r.id}/run`),
                      Qe.includes(r.status) ? "Выполнение продолжено" : "Конвейер запущен"
                    ),
                    children: [
                      /* @__PURE__ */ e(rn, { size: 15 }),
                      /* @__PURE__ */ e("span", { children: Qe.includes(r.status) ? "Продолжить незавершённые" : "Запустить конвейер" })
                    ]
                  }
                ),
                !r.busy && r.steps.length > 0 && r.status === "done" && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => J(!0),
                    children: [
                      /* @__PURE__ */ e(Je, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Запустить заново" })
                    ]
                  }
                ),
                !r.busy && r.steps.length > 0 && Qe.includes(r.status) && Me > 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => J(!0),
                    children: [
                      /* @__PURE__ */ e(Je, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Перезапустить с нуля" })
                    ]
                  }
                ),
                !r.busy && r.steps.length > 0 && (r.status === "draft" || r.status === "ready") && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => b(
                      () => i.post(`${te}/plans/${r.id}/plan`),
                      "Планировщик перезапущен"
                    ),
                    children: [
                      /* @__PURE__ */ e(De, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Пересобрать план" })
                    ]
                  }
                ),
                r.busy && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn pl-danger",
                    onClick: () => b(
                      () => i.post(`${te}/plans/${r.id}/cancel`),
                      "Конвейер остановлен"
                    ),
                    children: [
                      /* @__PURE__ */ e(ln, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Остановить выполнение" })
                    ]
                  }
                ),
                !r.busy && r.steps.length > 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    title: "Открыть постоянную сессию чата с путём к report.md и критериями всех шагов",
                    onClick: async () => {
                      try {
                        const p = await i.post(
                          `${te}/plans/${r.id}/analyze`
                        );
                        a(p.url);
                      } catch (p) {
                        t(String(p), { type: "error" });
                      }
                    },
                    children: [
                      /* @__PURE__ */ e(Pt, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Анализ в чате" }),
                      /* @__PURE__ */ e(sn, { size: 13 })
                    ]
                  }
                ),
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn pl-danger",
                    style: { marginLeft: "auto" },
                    disabled: r.busy,
                    onClick: () => ee(!0),
                    children: [
                      /* @__PURE__ */ e(Et, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Удалить" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          mn,
          {
            steps: r.steps,
            stages: Ye,
            focusId: S,
            upIds: Ge,
            downIds: Ae,
            editable: Ce,
            busy: r.busy || ve.includes(r.status),
            onFocus: T,
            onAddStep: ie,
            onStartPlanning: () => void b(
              () => i.post(`${te}/plans/${r.id}/plan`),
              "Планировщик запущен"
            )
          }
        ),
        /* @__PURE__ */ e("div", { ref: se, children: we && /* @__PURE__ */ e(
          gn,
          {
            plan: r,
            step: we,
            byId: Le,
            downIds: Ae,
            editable: Ce,
            startInEdit: k,
            onClearEditFlag: () => q(!1),
            onSelectStep: T,
            onClose: () => w(""),
            onSaveStep: ye,
            onDeleteStep: fe,
            onRerunFromStep: xe,
            onOpenChat: (p) => a(`/chat?sid=${p}`),
            notify: t
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ e(
      Te,
      {
        open: Q,
        onClose: () => ee(!1),
        title: "Удалить план?",
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => ee(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            pe,
            {
              danger: !0,
              onClick: async () => {
                if (!r) return;
                const p = r.id;
                ee(!1), await b(
                  () => i.del(`${te}/plans/${p}`),
                  "План удалён"
                ), N("");
              },
              children: "Удалить план"
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          "План ",
          /* @__PURE__ */ n("b", { children: [
            "«",
            r == null ? void 0 : r.title,
            "»"
          ] }),
          " будет удалён из списка Flowline. Созданные постоянные сессии в Kiro Crew сохранятся."
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: ne,
        onClose: () => J(!1),
        title: "Запустить все шаги с начала?",
        maxWidth: 460,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => J(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            pe,
            {
              primary: !0,
              onClick: async () => {
                J(!1), await Ne();
              },
              children: "Сбросить и запустить"
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          "Все ",
          (r == null ? void 0 : r.steps.length) ?? 0,
          " шагов плана перейдут в статус «Ожидает» и конвейер выполнит их заново с первого этапа."
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: re,
        onClose: () => X(!1),
        title: "Параметры плана",
        maxWidth: 560,
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(pe, { onClick: () => X(!1), children: "Отмена" }),
          /* @__PURE__ */ e(pe, { primary: !0, disabled: !F.title.trim(), onClick: me, children: "Сохранить" })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Название плана" }),
          /* @__PURE__ */ e(
            "input",
            {
              value: F.title,
              onChange: (p) => Y({ ...F, title: p.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: "Цель / запрос" }),
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 5,
              value: F.request,
              onChange: (p) => Y({ ...F, request: p.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: "Рабочая папка проекта" }),
          /* @__PURE__ */ e(
            "input",
            {
              value: F.project,
              onChange: (p) => Y({ ...F, project: p.target.value }),
              placeholder: "Пусто — домашняя папка (~)"
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: "Лимит кредитов (0 — без лимита)" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              step: "any",
              value: F.max_credits,
              onChange: (p) => Y({ ...F, max_credits: Lt(p.target.value) })
            }
          ),
          /* @__PURE__ */ n("label", { className: "pl-row", style: { marginTop: 14, cursor: "pointer", gap: 8 }, children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: F.use_obsidian,
                onChange: (p) => Y({ ...F, use_obsidian: p.target.checked })
              }
            ),
            /* @__PURE__ */ e("span", { children: "Учитывать заметки Obsidian при планировании" })
          ] })
        ] })
      }
    )
  ] });
}
const Xe = "/api/apps/task-dashboard/timesheet", qe = 480, Ze = 864e5;
function yn(i) {
  const t = new Date(i.getTime() + 3 * Ze).getUTCFullYear(), a = new Date(Date.UTC(t, 0, 4)), c = a.getTime() - (a.getUTCDay() + 6) % 7 * Ze, d = Math.round((i.getTime() - c) / (7 * Ze)) + 1;
  return `${t}-W${String(d).padStart(2, "0")}`;
}
const We = (i) => `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
function xn(i, t) {
  switch (t.code) {
    case "approximate":
      return i("Done date is approximate (no saved done date, the last update is used): {title}", { title: t.title ?? "" });
    case "no_key":
      return i("No Jira key, this row cannot be written: {title} ({date})", { title: t.title ?? "", date: t.date ?? "" });
    case "over_limit":
      return i("{date}: more than 8 h planned ({total})", { date: t.date ?? "", total: We(t.total ?? 0) });
    case "jt_read_failed":
      return i("Could not read the logged time from Tempo, so duplicates are not checked: {error}", { error: t.error ?? "" });
    default:
      return t.code;
  }
}
function wn() {
  const i = ce(), t = dt(), a = Ve(), [c, d] = o(null), [h, f] = o([]), [m, s] = o([]), [$, g] = o(!1), [j, D] = o(null), [P, x] = o(null), N = (v) => {
    g(!0), t.get(`${Xe}/week-draft${v ? `?week=${v}` : ""}`).then((_) => {
      d(_), f(_.rows), D(null), x(null);
    }).catch((_) => D(_ instanceof Error ? _.message : String(_))).finally(() => g(!1));
  };
  if (M(() => {
    N(""), t.get(`${Xe}/activities`).then((v) => s(v.activities)).catch(() => s([]));
  }, []), !c) return j ? /* @__PURE__ */ e("div", { className: "danger", children: i("Could not load data: {error}", { error: j }) }) : /* @__PURE__ */ e("div", { className: "muted", children: i("Loading…") });
  const r = (v) => {
    const _ = /* @__PURE__ */ new Date(`${c.monday}T00:00:00Z`);
    _.setUTCDate(_.getUTCDate() + 7 * v), N(yn(_));
  }, y = (v) => {
    var _;
    return (((_ = c.days.find((O) => O.date === v)) == null ? void 0 : _.logged) ?? 0) + h.filter((O) => O.date === v).reduce((O, B) => O + B.minutes, 0);
  }, S = h.reduce((v, _) => v + _.minutes, 0), w = h.some((v) => !v.key), k = (v, _) => f((O) => O.map((B, E) => E === v ? { ...B, ..._ } : B)), q = () => {
    window.confirm(i("Write {rows} rows ({hours} h) to Tempo? One approval for the whole week.", { rows: h.length, hours: (S / 60).toFixed(1) })) && (g(!0), t.post(`${Xe}/week-draft/write`, { week: c.week, rows: h, approved: !0 }).then((v) => {
      x(v), v.ok ? (a(i("Written: {count} rows.", { count: v.written.length }), { type: "success" }), N(c.week)) : a(i("Not finished: {error}", { error: v.error ?? v.code ?? "" }), { type: "error" });
    }).catch((v) => a(v instanceof Error ? v.message : String(v), { type: "error" })).finally(() => g(!1)));
  };
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 12 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ n("button", { type: "button", className: "chip", disabled: $, onClick: () => r(-1), children: [
        "‹ ",
        i("Previous week")
      ] }),
      /* @__PURE__ */ e("strong", { children: c.week }),
      /* @__PURE__ */ n("button", { type: "button", className: "chip", disabled: $, onClick: () => r(1), children: [
        i("Next week"),
        " ›"
      ] }),
      /* @__PURE__ */ n("span", { className: "muted", children: [
        i("Draft: {time}", { time: We(S) }),
        " · ",
        i("Already in Tempo: {time}", { time: We(c.week_logged) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: c.days.map((v) => {
      const _ = y(v.date), O = _ > qe;
      return /* @__PURE__ */ n("span", { className: "pill", style: O ? { color: "#ec6f6f", borderColor: "#ec6f6f" } : void 0, children: [
        v.date.slice(5),
        " ",
        We(_)
      ] }, v.date);
    }) }),
    c.warnings.length > 0 && /* @__PURE__ */ e("div", { className: "muted", style: { display: "grid", gap: 4 }, children: c.warnings.map((v, _) => /* @__PURE__ */ n("span", { children: [
      "• ",
      xn(i, v)
    ] }, _)) }),
    c.in_progress.length > 0 && /* @__PURE__ */ n("div", { className: "muted", children: [
      i("In progress this week, not added to the draft:"),
      " ",
      c.in_progress.map((v) => v.title).join("; ")
    ] }),
    h.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: i("Nothing to write for this week.") }) : /* @__PURE__ */ n("table", { style: { width: "100%", borderCollapse: "collapse" }, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ n("tr", { style: { textAlign: "left" }, children: [
        /* @__PURE__ */ e("th", { children: i("Date") }),
        /* @__PURE__ */ e("th", { children: i("Key") }),
        /* @__PURE__ */ e("th", { children: i("Task") }),
        /* @__PURE__ */ e("th", { children: i("Minutes") }),
        /* @__PURE__ */ e("th", { children: i("Activity") }),
        /* @__PURE__ */ e("th", { children: i("Description") }),
        /* @__PURE__ */ e("th", { children: i("Day") })
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: h.map((v, _) => {
        const O = _ === 0 || h[_ - 1].date !== v.date, B = y(v.date) > qe;
        return /* @__PURE__ */ n("tr", { children: [
          /* @__PURE__ */ e("td", { children: v.date.slice(5) }),
          /* @__PURE__ */ e("td", { children: v.key || /* @__PURE__ */ e("span", { className: "danger", children: i("no key") }) }),
          /* @__PURE__ */ n("td", { children: [
            v.title,
            v.approximate && /* @__PURE__ */ n("span", { className: "muted", children: [
              " (",
              i("approx."),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              max: qe,
              step: 5,
              style: { width: 80 },
              value: v.minutes,
              onChange: (E) => k(_, { minutes: Math.min(qe, Math.max(0, Math.round(Number(E.target.value) || 0))) })
            }
          ) }),
          /* @__PURE__ */ e("td", { children: m.length > 0 ? /* @__PURE__ */ e("select", { value: v.activity, onChange: (E) => k(_, { activity: E.target.value }), children: (m.includes(v.activity) ? m : [v.activity, ...m]).map((E) => /* @__PURE__ */ e("option", { value: E, children: E }, E)) }) : /* @__PURE__ */ e("input", { value: v.activity, onChange: (E) => k(_, { activity: E.target.value }) }) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("input", { value: v.desc, style: { width: "100%" }, onChange: (E) => k(_, { desc: E.target.value }) }) }),
          /* @__PURE__ */ e("td", { style: { fontWeight: O ? 600 : void 0, color: O && B ? "#ec6f6f" : void 0 }, children: O ? We(y(v.date)) : "" })
        ] }, `${v.date}-${_}`);
      }) })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "chip on", disabled: $ || h.length === 0 || w, onClick: q, children: i("Write week") }),
      w && /* @__PURE__ */ e("span", { className: "danger", children: i("Rows without a Jira key cannot be written.") })
    ] }),
    P && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4 }, children: [
      P.ok ? /* @__PURE__ */ e("span", { children: i("Written: {count} rows.", { count: P.written.length }) }) : /* @__PURE__ */ e("span", { className: "danger", children: i("Not finished: {error}", { error: P.error ?? P.code ?? "" }) }),
      !P.ok && /* @__PURE__ */ e("span", { className: "muted", children: i("Written before the stop: {count}", { count: P.written.length }) }),
      P.failed && /* @__PURE__ */ e("span", { className: "muted", children: i("Failed row: {key} {date}", { key: P.failed.key, date: P.failed.date }) }),
      P.note && /* @__PURE__ */ e("span", { className: "muted", children: i("Note: {path}", { path: P.note }) })
    ] })
  ] });
}
const R = "/api/apps/task-dashboard", oe = "", ut = ["open", "running", "verifying", "done", "blocked", "cancelled"], Ee = {
  open: "Open",
  running: "In progress",
  verifying: "On review",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, Oe = {
  open: "#e0b84f",
  running: "#6c9fff",
  verifying: "#b58cff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, it = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing",
  stalled: "Stalled: no new output"
}, Ie = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c", stalled: "#f0a04b" }, et = 4e3, yt = (i) => i.split(`
`).map((t) => t.trim()).filter(Boolean), lt = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], st = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], tt = "tdb.lastProject", je = "not_delivered", nt = "tdb.summaryPanel", Mt = Tt(() => {
});
function Bt(i, t) {
  M(() => {
    const a = i.current;
    if (!a) return;
    const c = a.closest(".tdb"), d = () => c == null ? void 0 : c.style.setProperty(t, `${a.offsetHeight}px`);
    d();
    const h = new ResizeObserver(d);
    return h.observe(a), () => h.disconnect();
  }, [i, t]);
}
const kn = `
@keyframes tdb-spin { to { transform: rotate(360deg) } }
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
function Ft(i) {
  return (i.status === "done" || i.status === "blocked") && (!i.seen_at || (i.updated_at ?? 0) > i.seen_at);
}
function qt(i) {
  return i.status === "blocked" || !!i.live && i.live !== "working" || Ft(i) || !!i.description && !!i.draft_description;
}
function ke(i) {
  return i instanceof Error ? i.message : String(i);
}
function $e(i, t) {
  return i ? t && i === t ? "~" : t && i.startsWith(t + "/") ? "~" + i.slice(t.length) : i : "";
}
function he(i) {
  const t = i.on ? { background: i.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${i.on ? " on" : ""}`, style: t, disabled: i.disabled, onClick: i.onClick, children: [
    i.label,
    i.count !== void 0 ? ` ${i.count}` : ""
  ] });
}
function ft({ todo: i }) {
  const t = ce(), a = Ie[i.live ?? "idle"];
  return /* @__PURE__ */ n("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: Oe[i.status], borderColor: Oe[i.status] }, children: t(Ee[i.status]) }),
    i.live && /* @__PURE__ */ n("span", { className: "pill", title: t("Session state:"), style: { color: a, borderColor: a }, children: [
      "● ",
      t(it[i.live])
    ] })
  ] });
}
function xt(i) {
  if (i.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(i.sessions ?? []).map((a) => a.at));
  return Math.max(i.updated_at ?? 0, t);
}
function Kt({ todos: i }) {
  const t = ce(), a = i.length, c = i.filter((h) => h.status === "done").length, d = a ? Math.round(c / a * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${d}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: c, total: a }) })
  ] });
}
function Nn({ todos: i }) {
  const t = ce(), a = ut.map((c) => ({ s: c, n: i.filter((d) => d.status === c).length })).filter((c) => c.n > 0);
  return a.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: a.map(({ s: c, n: d }) => /* @__PURE__ */ n("span", { style: { color: Oe[c] }, children: [
    "● ",
    d,
    " ",
    t(Ee[c]).toLowerCase()
  ] }, c)) });
}
const Cn = { pass: "#6fcf97", fail: "#ec6f6f", unknown: "#e0b84f" }, Sn = { pass: "✓", fail: "✗", unknown: "?" };
function Tn(i) {
  const t = ce(), a = i.verdict;
  return a.mode === "forced" ? /* @__PURE__ */ e("span", { className: "muted", children: t("Closed without the check: {reason}", { reason: a.reason }) }) : /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, fontSize: 13 }, children: [
    /* @__PURE__ */ n("span", { className: "muted", children: [
      t("Last check"),
      ": ",
      new Date(a.at * 1e3).toLocaleString(),
      " · ",
      t(a.status === "done" ? "Passed" : "Not passed")
    ] }),
    a.error && /* @__PURE__ */ e("span", { className: "danger", children: a.error }),
    a.items.map((c) => /* @__PURE__ */ n("div", { style: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { color: Cn[c.verdict], fontWeight: 600 }, children: Sn[c.verdict] }),
      /* @__PURE__ */ n("span", { style: { overflowWrap: "anywhere" }, children: [
        c.text,
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("span", { className: "muted", children: c.evidence })
      ] })
    ] }, c.id))
  ] });
}
const mt = {
  no_branch: "#8b919c",
  dirty: "#ec6f6f",
  unpushed: "#e0b84f",
  pushed_no_mr: "#e0b84f",
  mr_open: "#6c9fff",
  in_develop: "#6fcf97",
  in_main: "#4fd1c5"
}, _n = {
  no_branch: "No branch",
  dirty: "Not committed",
  unpushed: "Not pushed",
  pushed_no_mr: "Pushed, no MR",
  mr_open: "MR open",
  in_develop: "Delivered",
  in_main: "In release"
}, $n = {
  no_branch: "No branch with this Jira key was found in the project folder.",
  dirty: "The branch has uncommitted changes.",
  unpushed: "Some commits are not on origin yet.",
  pushed_no_mr: "Pushed to origin, no merge request yet.",
  mr_open: "The merge request is open and not merged yet.",
  in_develop: "Merged into develop: ready for the release.",
  in_main: "Merged into main: in the current release."
}, jn = {
  dirty: "Uncommitted changes",
  unpushed: "Commits not on origin",
  jira_done_not_delivered: "Jira says Done, but the code is not in develop",
  not_a_repo: "The project folder is not a git repository"
}, Dn = ["готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"];
function Pn(i) {
  return !!i.jira_status && Dn.includes(i.jira_status.trim().toLowerCase());
}
function ot(i) {
  const t = i.delivery;
  return !t || i.status === "cancelled" || t.warnings.includes("not_a_repo") || t.stage === "in_develop" || t.stage === "in_main" || t.stage === "no_branch" && !t.key ? !1 : i.status === "done" || Pn(t);
}
const zn = ["open", "merged", "closed", "unknown"];
function wt(i) {
  const t = ce(), [a, c] = o(!1), { todo: d, api: h, interactive: f } = i, m = d.delivery;
  if (!m || m.stage === "no_branch" && !m.key && d.status !== "done") return null;
  const s = mt[m.stage], $ = [t($n[m.stage]), ...m.warnings.map((j) => t(jn[j] ?? j))].join(`
`), g = `⎇ ${t(_n[m.stage])}${m.warnings.length ? " ⚠" : ""}`;
  return f ? /* @__PURE__ */ n("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: $,
        "aria-expanded": a,
        onClick: () => c((j) => !j),
        style: { color: s, borderColor: s, background: "transparent", cursor: "pointer" },
        children: g
      }
    ),
    a && /* @__PURE__ */ e(Wn, { todoId: d.id, api: h })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: $, style: { color: s, borderColor: s }, children: g });
}
function Wn(i) {
  const t = ce(), { todoId: a, api: c } = i, [d, h] = o(null), [f, m] = o("");
  if (M(() => {
    let $ = !0, g;
    const j = () => {
      c.get(`${R}/todos/${a}/delivery`).then((D) => {
        $ && (h(D), m(""), D.refreshing && (g = setTimeout(j, 3e3)));
      }).catch((D) => {
        $ && m(ke(D));
      });
    };
    return j(), () => {
      $ = !1, g && clearTimeout(g);
    };
  }, [c, a]), f) return /* @__PURE__ */ e("span", { className: "danger", children: f });
  if (!d) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const s = d.repos.flatMap(($) => $.branches.map((g) => ({ repo: $.name, b: g })));
  return /* @__PURE__ */ n("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    s.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    s.map(({ repo: $, b: g }) => {
      const j = [
        g.dirty ? t("uncommitted changes") : "",
        g.unpushed ? t("{n} commits not on origin", { n: g.unpushed }) : "",
        g.in_main ? t("in main") : g.in_develop ? t("in develop") : ""
      ].filter(Boolean).join(" · ");
      return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 2 }, children: [
        /* @__PURE__ */ n("span", { children: [
          "⎇ ",
          /* @__PURE__ */ e("b", { children: g.branch }),
          " ",
          /* @__PURE__ */ e("span", { className: "muted", children: $ })
        ] }),
        j && /* @__PURE__ */ e("span", { className: "muted", children: j }),
        g.mr.state !== "none" && /* @__PURE__ */ n("span", { children: [
          t("Merge request"),
          ": ",
          t(zn.includes(g.mr.state) ? g.mr.state : "unknown"),
          g.mr.target ? ` → ${g.mr.target}` : "",
          " ",
          g.mr.url && /* @__PURE__ */ e("a", { href: g.mr.url, target: "_blank", rel: "noreferrer", children: t("Open link") }),
          g.mr.error && /* @__PURE__ */ n("span", { className: "muted", children: [
            " · ",
            g.mr.error
          ] })
        ] })
      ] }, `${$}:${g.branch}`);
    }),
    d.jira && /* @__PURE__ */ n("span", { className: "muted", children: [
      "Jira: ",
      d.jira.status ?? t("unknown"),
      d.jira.error ? ` · ${d.jira.error}` : ""
    ] }),
    d.stale && /* @__PURE__ */ e("span", { className: "muted", children: t("Data is older than its check interval; it is being refreshed.") })
  ] });
}
function Hn() {
  var A;
  const [i, t] = o("en"), a = (T, I) => Ot(i, T, I), c = dt(), d = Ve(), h = Nt(), [f, m] = o([]), [s, $] = o([]), [g, j] = o(""), [D, P] = o({ updated_at: null, running: !1, projects: {} }), [x, N] = o(null), [r, y] = o(() => {
    try {
      return localStorage.getItem(tt);
    } catch {
      return null;
    }
  }), [S, w] = o(!1), [k, q] = o("tasks"), [v, _] = o("ok"), [O, B] = o(null), E = _e((T) => {
    y(T);
    try {
      T === null ? localStorage.removeItem(tt) : localStorage.setItem(tt, T);
    } catch {
    }
  }, []);
  M(() => {
    S && r && r !== oe && !s.some((T) => T.path === r) && E(null);
  }, [S, r, s, E]);
  const [G, le] = o(null), [V, Q] = o(!1), [ee, ne] = o(!1), [J, re] = o(() => {
    try {
      return localStorage.getItem(nt) === "1";
    } catch {
      return !1;
    }
  }), [X, F] = o(null), Y = ct(null);
  Bt(Y, "--tdb-top-h");
  const se = _e((T) => {
    F(T), re(!0);
    try {
      localStorage.setItem(nt, "1");
    } catch {
    }
  }, []), U = () => {
    const T = !J;
    re(T);
    try {
      localStorage.setItem(nt, T ? "1" : "0");
    } catch {
    }
  }, Z = _e(async () => {
    try {
      const T = await c.get(`${R}/todos`);
      m(T.todos), $(T.projects), j(T.home), P(T.delivery), le(null), w(!0), _(T.gateway ?? "ok"), T.language && t(T.language);
    } catch (T) {
      le(ke(T));
    }
  }, [c]), C = Vt().active !== !1;
  M(() => {
    if (!C) return;
    Z();
    const T = setInterval(() => void Z(), 5e3);
    return () => clearInterval(T);
  }, [Z, C]);
  const K = Ct(), b = f.filter(qt).length;
  M(() => {
    K(b);
  }, [b, K]);
  const l = async (T, I) => {
    Q(!0);
    try {
      await T(), I && d(I, { type: "success" }), await Z();
    } catch (ie) {
      d(ke(ie), { type: "error" });
    } finally {
      Q(!1);
    }
  };
  return /* @__PURE__ */ e(It.Provider, { value: { lang: i, t: a }, children: /* @__PURE__ */ e(Mt.Provider, { value: se, children: /* @__PURE__ */ n("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: kn }),
    /* @__PURE__ */ n("div", { ref: Y, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ n("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ n("span", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${k === "tasks" ? " on" : ""}`,
              "aria-pressed": k === "tasks",
              onClick: () => q("tasks"),
              children: a("Tasks")
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${k === "plan" ? " on" : ""}`,
              "aria-pressed": k === "plan",
              onClick: () => q("plan"),
              children: a("Plan")
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${k === "time" ? " on" : ""}`,
              "aria-pressed": k === "time",
              onClick: () => q("time"),
              children: a("Time")
            }
          )
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: a("Language") }),
        /* @__PURE__ */ e("select", { value: i, onChange: (T) => {
          const I = T.target.value;
          t(I), l(() => c.put(`${R}/settings`, { language: I }));
        }, children: ht.map((T) => /* @__PURE__ */ e("option", { value: T.code, children: T.label }, T.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            onClick: U,
            "aria-pressed": J,
            title: a(J ? "Hide summary files" : "Show summary files"),
            "aria-label": a(J ? "Hide summary files" : "Show summary files"),
            style: { fontSize: 16, lineHeight: 1 },
            children: "📄"
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            title: a("Application settings"),
            "aria-label": a("Application settings"),
            onClick: () => ne(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    ee && /* @__PURE__ */ e(
      On,
      {
        api: c,
        run: l,
        home: g,
        lang: i,
        onClose: () => ne(!1),
        onSaved: (T) => {
          t(T), ne(!1);
        }
      }
    ),
    k === "plan" ? /* @__PURE__ */ e(vn, {}) : k === "time" ? /* @__PURE__ */ e(wn, {}) : /* @__PURE__ */ n("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ n("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        G && /* @__PURE__ */ e("div", { className: "danger", children: a("Could not load data: {error}", { error: G }) }),
        v === "unresponsive" && /* @__PURE__ */ e("div", { className: "danger", children: a("KiroCrew gateway does not respond: session states are not updated.") }),
        r === null ? /* @__PURE__ */ e(
          En,
          {
            todos: f,
            projects: s,
            home: g,
            busy: V,
            run: l,
            api: c,
            delivery: D,
            onOpen: (T, I) => {
              N(I ?? null), E(T);
            },
            onOpenTask: (T, I) => {
              B({ key: T, id: I }), N(null), E(T);
            }
          }
        ) : /* @__PURE__ */ e(
          Mn,
          {
            projectKey: r,
            todos: f.filter((T) => T.project === r),
            projects: s,
            home: g,
            busy: V,
            run: l,
            onPathChange: E,
            api: c,
            navigate: h,
            onBack: () => {
              B(null), N(null), E(null);
            },
            initialTaskId: O && O.key === r ? O.id : null,
            initialFilter: x,
            notRepo: !!((A = D.projects[r]) != null && A.not_repo)
          },
          r
        )
      ] }),
      J && /* @__PURE__ */ e(Rn, { api: c, onClose: U, filePath: X, onFilePath: F })
    ] })
  ] }) }) });
}
function Rn(i) {
  const { api: t, onClose: a, filePath: c, onFilePath: d } = i, h = ce(), [f, m] = o(null), [s, $] = o(null), [g, j] = o(""), [D, P] = o(""), x = _e(async () => {
    try {
      m(await t.get(`${R}/summaries`)), j("");
    } catch (r) {
      j(ke(r));
    }
  }, [t]);
  M(() => {
    x();
    const r = setInterval(() => void x(), 1e4);
    return () => clearInterval(r);
  }, [x]), M(() => {
    if ($(null), P(""), c === null) return;
    let r = !0;
    return t.get(`${R}/file?path=${encodeURIComponent(c)}`).then((y) => {
      r && $(y);
    }).catch((y) => {
      r && P(ke(y));
    }), () => {
      r = !1;
    };
  }, [t, c]);
  const N = (r) => new Date(r * 1e3).toLocaleString();
  return /* @__PURE__ */ n("aside", { "aria-label": h("Summary files"), style: {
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
    /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: h("Summary files") }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          onClick: a,
          title: h("Hide summary files"),
          "aria-label": h("Hide summary files"),
          style: { fontSize: 18, lineHeight: 1 },
          children: "×"
        }
      )
    ] }),
    g && /* @__PURE__ */ e("div", { className: "danger", children: g }),
    c !== null ? /* @__PURE__ */ n(ae, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => d(null), children: [
        "← ",
        h("Back to the list")
      ] }) }),
      D && /* @__PURE__ */ e("div", { className: "danger", children: h("Could not open the file: {error}", { error: D }) }),
      s && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: s.path }),
      s && s.truncated && /* @__PURE__ */ e("div", { className: "muted", children: h("Only the first part is shown: the file is larger than 512 KB.") }),
      s && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(Ke, { content: s.content }) })
    ] }) : f && f.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: h("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((f == null ? void 0 : f.files) ?? []).map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => d(`${(f == null ? void 0 : f.dir) ?? ""}/${r.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "#e8e8ea",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: r.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: N(r.modified) })
    ] }) }, r.name)) }),
    f && c === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: h("Folder: {dir}", { dir: f.dir }) })
  ] });
}
function Jt(i) {
  const t = ce(), { api: a, onPick: c, initial: d } = i, [h, f] = o(null), [m, s] = o(""), $ = _e(async (j) => {
    try {
      const D = await a.get(`${R}/dirs${j ? `?path=${encodeURIComponent(j)}` : ""}`);
      f(D), s("");
    } catch (D) {
      s(ke(D));
    }
  }, [a]);
  if (M(() => {
    $(d || void 0);
  }, [$, d]), !h) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const g = h.path.replace(h.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void $(h.home), children: t("home") }),
      g.map((j, D) => {
        const P = h.home + "/" + g.slice(0, D + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void $(P), children: j })
        ] }, P);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      h.parent && /* @__PURE__ */ e(he, { label: t("↑ up"), onClick: () => void $(h.parent) }),
      h.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      h.dirs.map((j) => /* @__PURE__ */ e(he, { label: `📁 ${j}`, onClick: () => void $(h.path + "/" + j) }, j))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(L, { primary: !0, onClick: () => c(h.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: $e(h.path, h.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function En(i) {
  const t = ce(), { todos: a, projects: c, home: d, busy: h, run: f, api: m, delivery: s, onOpen: $, onOpenTask: g } = i, [j, D] = o(null), [P, x] = o(null), [N, r] = o(!1), [y, S] = o(""), w = (l, A) => {
    const T = c.map((ye) => ye.path), I = T.indexOf(l), ie = T.indexOf(A);
    I < 0 || ie < 0 || I === ie || (T.splice(I, 1), T.splice(ie, 0, l), f(() => m.put(`${R}/projects/order`, { paths: T })));
  }, [k, q] = o("none"), [v, _] = o(""), [O, B] = o(""), [E, G] = o(!1), [le, V] = o(lt[0]), [Q, ee] = o(st[0]), [ne, J] = o(""), [re, X] = o(""), [F, Y] = o(""), [se, U] = o(oe), Z = be(() => [
    { key: oe, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: a.filter((l) => l.project === oe) },
    ...c.map((l) => ({ key: l.path, name: l.name, path: l.path, color: l.color, icon: l.icon, todos: a.filter((A) => A.project === l.path) }))
  ], [a, c, t]), C = (l) => {
    l.preventDefault(), !(!O || h) && f(async () => {
      await m.post(`${R}/projects`, { name: v, path: O, color: le, icon: Q }), _(""), B(""), q("none");
    }, t("Project created"));
  }, K = (l) => {
    l.preventDefault(), !(!ne.trim() || h) && f(async () => {
      await m.post(`${R}/todos`, { title: ne, description: re, project: se, jira_key: F }), J(""), X(""), Y(""), q("none");
    }, t("Task created"));
  }, b = Z.filter((l) => {
    const A = y.trim().toLowerCase();
    return !A || l.name.toLowerCase().includes(A) || l.path.toLowerCase().includes(A);
  });
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(L, { primary: !0, onClick: () => {
        G(!1), q(k === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(L, { onClick: () => q(k === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: y,
          onChange: (l) => S(l.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const l = (H) => {
        var me;
        return H === oe ? t("Standalone tasks") : ((me = c.find((Ce) => Ce.path === H)) == null ? void 0 : me.name) ?? H;
      }, A = Ft, T = a.filter(qt), I = Date.now() / 1e3 - 7 * 24 * 3600, ie = a.filter((H) => (H.status === "done" || H.status === "cancelled") && (H.updated_at ?? 0) >= I).sort((H, me) => (me.updated_at ?? 0) - (H.updated_at ?? 0)).slice(0, 15), ye = a.filter(A).length, fe = y.trim().toLowerCase(), xe = fe ? a.filter((H) => `${H.title} ${H.jira_key} ${H.description}`.toLowerCase().includes(fe)) : [], Ne = (H) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            f(() => m.post(`${R}/todos/${H.id}/seen`, {})), g(H.project, H.id);
          },
          children: [
            /* @__PURE__ */ e(ft, { todo: H }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: H.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: l(H.project) })
          ]
        },
        H.id
      );
      return /* @__PURE__ */ n(ae, { children: [
        T.length > 0 && !fe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ n("span", { children: [
              t("Needs attention"),
              " · ",
              T.length
            ] }),
            ye > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void f(() => m.post(`${R}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          T.map(Ne)
        ] }),
        ie.length > 0 && !fe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": N,
              style: { textAlign: "left", padding: 0 },
              onClick: () => r((H) => !H),
              children: /* @__PURE__ */ n("span", { className: "label", children: [
                N ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                ie.length
              ] })
            }
          ),
          N && ie.map(Ne)
        ] }),
        fe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            xe.length
          ] }),
          xe.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : xe.map(Ne)
        ] })
      ] });
    })(),
    k === "project" && /* @__PURE__ */ n("form", { onSubmit: C, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: v, onChange: (l) => _(l.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          lt.map((l) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => V(l),
              "aria-label": l,
              style: { width: 22, height: 22, borderRadius: 11, background: l, border: le === l ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            l
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          st.map((l) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => ee(l),
              style: { fontSize: 18, background: Q === l ? "#262a33" : "transparent", border: "1px solid " + (Q === l ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: l
            },
            l
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        O && !E ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: $e(O, d) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => G(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Jt, { api: m, initial: d, onPick: (l) => {
          B(l), G(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !O || h, children: t("Create project") }) })
    ] }),
    k === "task" && /* @__PURE__ */ n("form", { onSubmit: K, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: ne, onChange: (l) => J(l.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(he, { label: t("Standalone tasks"), on: se === oe, onClick: () => U(oe) }),
          c.map((l) => /* @__PURE__ */ e(he, { label: l.name, on: se === l.path, onClick: () => U(l.path) }, l.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: re, onChange: (l) => X(l.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: F, onChange: (l) => Y(l.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !ne.trim() || h, children: t("Create task") }) })
    ] }),
    Z.length === 0 && /* @__PURE__ */ e(St, { title: t("No projects yet") }),
    /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ n("span", { children: [
        t("Delivery check"),
        ": ",
        s.updated_at ? t("updated {time}", { time: new Date(s.updated_at * 1e3).toLocaleString() }) : t("not checked yet")
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          disabled: h || s.running,
          onClick: () => void f(() => m.post(`${R}/delivery/refresh`, {})),
          children: s.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    c.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: b.map((l) => {
      var T;
      const A = l.key !== oe;
      return /* @__PURE__ */ n(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: A,
          className: `card glow${l.key === oe ? " dashed" : ""}${j === l.key ? " dragging" : ""}${P === l.key && j && j !== l.key ? " drop" : ""}`,
          style: { "--c": l.color || "#6f7581" },
          onDragStart: A ? (I) => {
            D(l.key), I.dataTransfer.effectAllowed = "move", I.dataTransfer.setData("text/plain", l.key);
          } : void 0,
          onDragOver: A && j ? (I) => {
            I.preventDefault(), x(l.key);
          } : void 0,
          onDragLeave: () => x((I) => I === l.key ? null : I),
          onDrop: A && j ? (I) => {
            I.preventDefault();
            const ie = j;
            D(null), x(null), w(ie, l.key);
          } : void 0,
          onDragEnd: () => {
            D(null), x(null);
          },
          onClick: () => $(l.key),
          onKeyDown: (I) => {
            I.key === "Enter" && $(l.key);
          },
          children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: l.color || void 0 }, children: [
                l.icon ? `${l.icon} ` : "",
                l.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: l.path ? $e(l.path, d) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Kt, { todos: l.todos }),
            /* @__PURE__ */ e(Nn, { todos: l.todos }),
            l.key !== oe && ((T = s.projects[l.key]) == null ? void 0 : T.not_repo) && /* @__PURE__ */ n("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const I = l.todos.filter(ot).length;
              return I > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: mt.unpushed },
                  onClick: (ie) => {
                    ie.stopPropagation(), $(l.key, je);
                  },
                  onKeyDown: (ie) => ie.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: I })
                }
              ) : null;
            })()
          ]
        },
        l.key || "standalone"
      );
    }) })
  ] });
}
function On(i) {
  const t = ce(), { api: a, run: c, home: d, lang: h, onClose: f, onSaved: m } = i, [s, $] = o(null), [g, j] = o(null), [D, P] = o(h), [x, N] = o(""), [r, y] = o(null);
  return M(() => {
    const w = (k) => {
      k.key === "Escape" && !r && f();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [f, r]), M(() => {
    a.get(`${R}/settings`).then((w) => {
      $(w), N(w.summary_dir_is_default ? "" : w.summary_dir);
    }).catch((w) => j(ke(w)));
  }, []), /* @__PURE__ */ n("div", { onClick: f, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ n(
      "form",
      {
        onClick: (w) => w.stopPropagation(),
        onSubmit: (w) => {
          w.preventDefault(), c(async () => {
            const k = await a.put(`${R}/settings`, { language: D, summary_dir: x.trim() });
            $(k), N(k.summary_dir_is_default ? "" : k.summary_dir), m(D);
          }, t("Settings saved"));
        },
        className: "panel",
        style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
        children: [
          /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Application settings") }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: f, children: t("Close (Esc)") })
          ] }),
          g && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: g }) }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Language") }),
            /* @__PURE__ */ e("select", { value: D, onChange: (w) => P(w.target.value), children: ht.map((w) => /* @__PURE__ */ e("option", { value: w.code, children: w.label }, w.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: x,
                onChange: (w) => N(w.target.value),
                disabled: !s,
                placeholder: (s == null ? void 0 : s.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ n("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              s && $e(s.summary_dir_default, d)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(L, { type: "button", onClick: () => N(""), disabled: !s, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            In.map((w) => /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ut[w]) }),
              /* @__PURE__ */ e(L, { type: "button", onClick: () => y(w), children: t("Edit") })
            ] }, w))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: s ? $e(s.data_dir, d) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(L, { type: "button", onClick: f, children: t("Cancel") }),
            /* @__PURE__ */ e(L, { type: "submit", primary: !0, disabled: !s, children: t("Save") })
          ] })
        ]
      }
    ),
    r && /* @__PURE__ */ e(Ln, { api: a, run: c, kind: r, lang: h, onClose: () => y(null) })
  ] });
}
const In = ["launch", "draft"], Ut = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function Ln(i) {
  const t = ce(), { api: a, run: c, kind: d, onClose: h } = i, [f, m] = o(i.lang), [s, $] = o(null), [g, j] = o(""), [D, P] = o(null);
  M(() => {
    const y = (S) => {
      S.key === "Escape" && h();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [h]), M(() => {
    $(null), P(null), a.get(`${R}/prompts/${d}/${f}`).then((y) => {
      $(y), j(y.text);
    }).catch((y) => P(ke(y)));
  }, [d, f]);
  const x = (y, S) => {
    c(async () => {
      const w = await a.put(`${R}/prompts/${d}/${f}`, y);
      $(w), j(w.text);
    }, S);
  }, N = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && x({ text: "" }, t("Prompt reset"));
  }, r = s !== null && g !== s.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (y) => {
        y.stopPropagation(), h();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ n(
        "form",
        {
          onClick: (y) => y.stopPropagation(),
          onSubmit: (y) => {
            y.preventDefault(), r && x({ text: g }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ut[d]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: f, onChange: (y) => m(y.target.value), children: ht.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
              s && /* @__PURE__ */ e("span", { className: "muted", children: s.custom ? t("Customised") : t("Built-in default") })
            ] }),
            D && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: D }) }),
            /* @__PURE__ */ n("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              s && /* @__PURE__ */ n(ae, { children: [
                t("Placeholders:"),
                " ",
                s.placeholders.map((y) => `{${y}}`).join(" "),
                ". "
              ] }),
              s && s.required.length > 0 && /* @__PURE__ */ n(ae, { children: [
                t("Must stay in the text:"),
                " ",
                s.required.map((y) => `{${y}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: g,
                onChange: (y) => j(y.target.value),
                disabled: !s,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(L, { type: "button", onClick: N, disabled: !s || !s.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(L, { type: "button", onClick: h, children: t("Cancel") }),
                /* @__PURE__ */ e(L, { type: "submit", primary: !0, disabled: !r, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function An(i) {
  const t = ce(), { api: a, run: c, project: d, home: h, taskCount: f, onClose: m, onMoved: s, onDeleted: $ } = i, [g, j] = o(d.name), [D, P] = o(d.color), [x, N] = o(d.icon), [r, y] = o(d.path), [S, w] = o(!1), k = d.playbook, [q, v] = o(((k == null ? void 0 : k.standards) ?? []).join(`
`)), [_, O] = o((k == null ? void 0 : k.output_template) ?? ""), [B, E] = o((k == null ? void 0 : k.default_trust) == null ? "task" : k.default_trust ? "on" : "off"), [G, le] = o(((k == null ? void 0 : k.mcp_allowed) ?? []).join(`
`)), [V, Q] = o(null), [ee, ne] = o([]), J = yt(q), re = yt(G), X = _.length + J.reduce((C, K) => C + K.length + 3, 0) > et, F = () => {
    const C = _.trim();
    return !J.length && !C && B === "task" && !re.length ? null : { standards: J, output_template: _, default_trust: B === "task" ? null : B === "on", mcp_allowed: re };
  }, Y = (C) => C.code === "missing_path" ? t("Not found in the vault: {path}", { path: C.path ?? "" }) : C.code === "no_vault" ? t("The vault folder does not exist: {path}", { path: C.path ?? "" }) : t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.");
  M(() => {
    const C = (K) => {
      K.key === "Escape" && m();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [m]);
  const se = (C) => {
    if (C.preventDefault(), !g.trim()) return;
    const K = { name: g.trim(), color: D, icon: x, playbook: F() }, b = r !== d.path;
    b && (K.path = r), c(async () => {
      const l = await a.patch(`${R}/projects?path=${encodeURIComponent(d.path)}`, K), A = (l == null ? void 0 : l.warnings) ?? [];
      b && s(r), A.length ? ne(A) : m();
    }, t("Settings saved"));
  }, U = () => {
    c(async () => {
      Q(await a.post(`${R}/projects/playbook/check`, { standards: J }));
    });
  }, Z = () => {
    f > 0 || !window.confirm(t("Delete project “{name}”?", { name: d.name })) || c(async () => {
      await a.del(`${R}/projects?path=${encodeURIComponent(d.path)}`), m(), $();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ n(
    "form",
    {
      onClick: (C) => C.stopPropagation(),
      onSubmit: se,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: g, onChange: (C) => j(C.target.value) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            lt.map((C) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => P(C),
                "aria-label": C,
                style: { width: 22, height: 22, borderRadius: 11, background: C, border: D === C ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              C
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            st.map((C) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => N(C),
                style: { fontSize: 18, background: x === C ? "#262a33" : "transparent", border: "1px solid " + (x === C ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: C
              },
              C
            ))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ n("div", { className: "muted", style: { wordBreak: "break-all", color: r !== d.path ? "#e0b84f" : void 0 }, children: [
            $e(r, h),
            r !== d.path && "  " + t("(will be changed)")
          ] }),
          S ? /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Jt, { api: a, initial: r || h, onPick: (C) => {
              y(C), w(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(L, { onClick: () => w(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(L, { onClick: () => w(!0), children: t("Change folder") }) }),
          r !== d.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10, borderTop: "1px solid #262a33", paddingTop: 12 }, children: [
          /* @__PURE__ */ e("div", { style: { fontSize: 14, fontWeight: 600 }, children: t("Playbook") }),
          /* @__PURE__ */ e("div", { className: "muted", children: t("Standards and the response format go into the first message of each new session. Running sessions are not changed.") }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Standards: note paths in the Obsidian vault, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 4, value: q, onChange: (C) => {
              v(C.target.value), Q(null);
            } }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }, children: [
              /* @__PURE__ */ e(L, { onClick: U, children: t("Check paths") }),
              V && /* @__PURE__ */ e("span", { className: "muted", children: V.vault_ok ? t("Vault: {path}", { path: V.vault }) : t("The vault folder does not exist: {path}", { path: V.vault }) })
            ] }),
            V == null ? void 0 : V.paths.map((C) => /* @__PURE__ */ n("div", { className: "muted", style: { color: C.exists ? void 0 : "#e0b84f" }, children: [
              C.path,
              " - ",
              C.exists ? t("Found") : t("Not found")
            ] }, C.path))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Response format") }),
            /* @__PURE__ */ e("textarea", { rows: 6, maxLength: et, value: _, onChange: (C) => O(C.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("{count} of {max} characters", { count: _.length, max: et }) }),
            X && /* @__PURE__ */ e("div", { style: { color: "#e0b84f" }, children: t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Default trust for the tasks") }),
            /* @__PURE__ */ n("select", { value: B, onChange: (C) => E(C.target.value), children: [
              /* @__PURE__ */ e("option", { value: "task", children: t("Each task decides") }),
              /* @__PURE__ */ e("option", { value: "on", children: t("On") }),
              /* @__PURE__ */ e("option", { value: "off", children: t("Off") })
            ] }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Used when a task has no trust setting of its own.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("MCP servers the project needs, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 2, value: G, onChange: (C) => le(C.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Allow them in KiroCrew at the first launch.") })
          ] }),
          ee.length > 0 && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, color: "#e0b84f" }, children: [
            /* @__PURE__ */ e("div", { children: t("Saved. Check the warnings below.") }),
            ee.map((C, K) => /* @__PURE__ */ e("div", { children: Y(C) }, K))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !g.trim(), children: t("Save") }),
          /* @__PURE__ */ e(L, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          f === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: Z, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: f }) })
        ] })
      ]
    }
  ) });
}
function Mn(i) {
  const t = ce(), { projectKey: a, todos: c, projects: d, home: h, busy: f, run: m, api: s, navigate: $, onBack: g, onPathChange: j, initialTaskId: D, initialFilter: P, notRepo: x } = i, N = d.find((l) => l.path === a), [r, y] = o(!1), S = a === oe ? t("Standalone tasks") : (N == null ? void 0 : N.name) ?? a, w = (N == null ? void 0 : N.color) || void 0, [k, q] = o(
    P === je ? je : "all"
  ), [v, _] = o("all"), [O, B] = o(!1), [E, G] = o(""), [le, V] = o(""), [Q, ee] = o(""), [ne, J] = o(D ?? null), re = ct(null);
  Bt(re, "--pp-head-h"), M(() => {
    if (a === oe) return;
    let l = !0;
    const A = () => s.get(`${R}/projects/usage?path=${encodeURIComponent(a)}`).then((I) => {
      l && F(I);
    }).catch(() => {
    });
    A();
    const T = setInterval(() => void A(), 3e4);
    return () => {
      l = !1, clearInterval(T);
    };
  }, [s, a]);
  const [X, F] = o(null), [Y, se] = o(""), U = k === "all" ? c : k === je ? c.filter(ot) : c.filter((l) => l.status === k), C = (k !== "running" || v === "all" ? U : v === "working" ? U.filter((l) => l.live === "working") : U.filter((l) => !!l.live && l.live !== "working")).filter((l) => !Y.trim() || l.title.toLowerCase().includes(Y.trim().toLowerCase())).sort((l, A) => xt(A) - xt(l)), K = C.find((l) => l.id === ne) ?? C[0] ?? null, b = (l) => {
    l.preventDefault(), !(!E.trim() || f) && m(async () => {
      await s.post(`${R}/todos`, { title: E, description: le, jira_key: Q, project: a }), G(""), V(""), ee(""), B(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ n(ae, { children: [
    r && N && /* @__PURE__ */ e(
      An,
      {
        api: s,
        run: m,
        project: N,
        home: h,
        taskCount: c.length,
        onClose: () => y(!1),
        onMoved: j,
        onDeleted: g
      }
    ),
    /* @__PURE__ */ n("div", { ref: re, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: g, children: t("← All projects") }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: w }, children: [
        N != null && N.icon ? `${N.icon} ` : "",
        S
      ] }),
      a !== oe && /* @__PURE__ */ e("span", { className: "muted", children: $e(a, h) }),
      x && /* @__PURE__ */ n("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      a !== oe && X && X.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: X.credits.toFixed(2), sessions: X.sessions }) }),
      a !== oe && N && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => y(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ n("div", { className: "pp-layout", children: [
      /* @__PURE__ */ n("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Kt, { todos: c }),
        /* @__PURE__ */ e("input", { className: "search", value: Y, onChange: (l) => se(l.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(he, { label: t("All"), count: c.length, on: k === "all", color: "#e8e8ea", onClick: () => {
            q("all"), _("all");
          } }),
          ut.map((l) => /* @__PURE__ */ e(
            he,
            {
              label: t(Ee[l]),
              count: c.filter((A) => A.status === l).length,
              on: k === l,
              color: Oe[l],
              onClick: () => {
                q(l), _("all");
              }
            },
            l
          )),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Not delivered"),
              count: c.filter(ot).length,
              color: mt.unpushed,
              on: k === je,
              onClick: () => {
                q(je), _("all");
              }
            }
          )
        ] }),
        k === "running" && /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(he, { label: t("All"), count: U.length, on: v === "all", color: "#e8e8ea", onClick: () => _("all") }),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Thinking"),
              count: U.filter((l) => l.live === "working").length,
              on: v === "working",
              color: Ie.working,
              onClick: () => _("working")
            }
          ),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Waiting for you"),
              count: U.filter((l) => !!l.live && l.live !== "working").length,
              on: v === "attention",
              color: Ie.idle,
              onClick: () => _("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(L, { primary: !0, onClick: () => B(!O), children: t(O ? "Close" : "New task") }),
        O && /* @__PURE__ */ n("form", { onSubmit: b, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: E, onChange: (l) => G(l.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: le, onChange: (l) => V(l.target.value) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: Q, onChange: (l) => ee(l.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !E.trim() || f, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ n("div", { className: "tlist", children: [
          C.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: c.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          C.map((l) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `tcard${(K == null ? void 0 : K.id) === l.id ? " sel" : ""}`,
              style: { "--accent": w || "#6c9fff" },
              onClick: () => J(l.id),
              children: [
                /* @__PURE__ */ n("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(ft, { todo: l }),
                  l.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: l.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: l.title })
              ]
            },
            l.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: K ? /* @__PURE__ */ e(Bn, { todo: K, open: !0, detail: !0, onToggle: () => {
      }, projects: d, busy: f, run: m, api: s, navigate: $, siblings: c }, K.id) : /* @__PURE__ */ e(St, { title: c.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Bn(i) {
  var Fe;
  const t = ce(), { todo: a, open: c, onToggle: d, projects: h, busy: f, run: m, api: s, navigate: $, detail: g, siblings: j } = i, [D, P] = o(""), [x, N] = o(null), r = a.worktree_path ?? "";
  M(() => {
    if (!g || !r) {
      N(null);
      return;
    }
    let u = !0;
    return s.get(`${R}/todos/${a.id}/worktree`).then((de) => {
      u && N(de);
    }).catch(() => {
    }), () => {
      u = !1;
    };
  }, [g, a.id, r, a.status, a.version, s]);
  const y = Ve(), [S, w] = o(!1), [k, q] = o(a.blocked_reason), [v, _] = o(!1), [O, B] = o(a.title), [E, G] = o(a.description), [le, V] = o(a.jira_key), [Q, ee] = o(a.draft_description || a.description), [ne, J] = o(!1), [re, X] = o((a.draft_acceptance ?? []).join(`
`)), [F, Y] = o(!1), [se, U] = o(""), [Z, C] = o(!1), [K, b] = o(""), [l, A] = o(""), [T, I] = o(""), [ie, ye] = o(!1), fe = _t(Mt);
  M(() => {
    ee(a.draft_description || a.description);
  }, [a.draft_description, a.description]), M(() => {
    X((a.draft_acceptance ?? []).join(`
`));
  }, [a.draft_acceptance]), M(() => {
    const u = (a.status === "done" || a.status === "blocked") && (!a.seen_at || (a.updated_at ?? 0) > a.seen_at);
    g && u && s.post(`${R}/todos/${a.id}/seen`, {}).catch(() => {
    });
  }, [g, a.id, a.status, a.updated_at, a.seen_at, s]);
  const xe = (u, de = {}) => m(() => s.post(`${R}/todos/${a.id}/status`, { version: a.version, status: u, ...de }), t("Status updated")), Ne = (u) => {
    if (u === "blocked") {
      w(!0);
      return;
    }
    w(!1), xe(u);
  }, H = (u) => {
    u.preventDefault(), k.trim() && (w(!1), xe("blocked", { reason: k }));
  }, me = (u) => {
    ye(!1), u !== a.project && m(() => s.patch(`${R}/todos/${a.id}`, { version: a.version, project: u }), t("Task moved"));
  }, Ce = (u) => {
    u.preventDefault(), !(!O.trim() || f) && m(async () => {
      await s.patch(`${R}/todos/${a.id}`, { version: a.version, title: O, description: E, jira_key: le }), _(!1);
    }, t("Saved"));
  }, Ye = (u) => {
    u.preventDefault(), !(!l.trim() || f) && m(async () => {
      await s.post(`${R}/todos/${a.id}/notes`, { text: l }), A("");
    }, t("Note added"));
  }, Le = (u) => {
    u.preventDefault(), !(!D.trim() || f) && m(async () => {
      await s.post(`${R}/todos/${a.id}/reply`, { version: a.version, text: D }), P("");
    }, t("Reply sent"));
  }, we = () => {
    const u = Q.trim();
    if (!u || f) return;
    const de = re.split(`
`).map((ze) => ze.trim()).filter(Boolean);
    m(() => s.post(`${R}/todos/${a.id}/approve`, { description: u, acceptance: de }), t("Description approved")), J(!1);
  }, Ge = (u) => {
    u.preventDefault();
    const de = se.split(`
`).map((ze) => ze.trim()).filter(Boolean);
    m(() => s.patch(`${R}/todos/${a.id}`, { version: a.version, acceptance: de }), t("Saved")), Y(!1);
  }, Ae = (u) => {
    u.preventDefault(), K.trim() && (C(!1), m(() => s.post(`${R}/todos/${a.id}/force-done`, { version: a.version, reason: K }), t("Closed without the check")), b(""));
  }, Me = !!a.description && a.status !== "running", [ue, Be] = o(null);
  M(() => {
    if (!c || !a.launched_session_id) return;
    let u = !0;
    return s.get(`${R}/todos/${a.id}/usage`).then((de) => {
      u && Be(de);
    }).catch(() => {
      u && Be({ available: !1 });
    }), () => {
      u = !1;
    };
  }, [c, a.id, a.launched_session_id]);
  const [p, z] = o(null);
  M(() => {
    if (g || !c || !a.launched_session_id) return;
    let u = !0;
    const de = () => s.get(`${R}/todos/${a.id}/session`).then((Ht) => {
      u && z(Ht.turns ?? []);
    }).catch(() => {
      u && z([]);
    });
    de();
    const ze = setInterval(() => void de(), 1e4);
    return () => {
      u = !1, clearInterval(ze);
    };
  }, [c, g, a.id, a.launched_session_id, a.live, s]);
  const W = h.find((u) => u.path === a.project), ge = (W == null ? void 0 : W.name) ?? (a.project ? a.project : t("Standalone"));
  return /* @__PURE__ */ n("div", { className: "row", children: [
    !g && /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: d, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(ft, { todo: a }) }),
      /* @__PURE__ */ e(wt, { todo: a, api: s }),
      /* @__PURE__ */ e("span", { className: "title", onClick: d, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: d,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: a.summary ? t("Summary: {summary}", { summary: a.summary }) : a.description ? a.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (W == null ? void 0 : W.color) || "#aab0bb", borderColor: (W == null ? void 0 : W.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        W != null && W.icon ? `${W.icon} ` : "",
        ge
      ] }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => $(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: d, children: t(c ? "collapse" : "details") })
    ] }),
    g && /* @__PURE__ */ n("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: a.title }),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ e(wt, { todo: a, api: s, interactive: !0 }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => $(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (c || g) && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        a.live && /* @__PURE__ */ n("div", { style: { color: Ie[a.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(it[a.live])
        ] }),
        a.live === "stalled" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "sessbtn",
            title: t("Stops the turn that runs in the session. The task keeps its status."),
            onClick: () => void m(() => s.post(`${R}/todos/${a.id}/stop`, {}), t("Turn stopped")),
            children: t("Stop turn")
          }
        ),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ut.filter((u) => u !== "verifying" || a.status === "verifying").map((u) => /* @__PURE__ */ e(
          he,
          {
            label: t(Ee[u]),
            on: a.status === u,
            color: Oe[u],
            disabled: f,
            onClick: () => Ne(u)
          },
          u
        )) }),
        a.status === "verifying" && /* @__PURE__ */ n("div", { className: "muted", children: [
          /* @__PURE__ */ e("span", { style: { display: "inline-block", animation: "tdb-spin 1s linear infinite" }, children: "◌" }),
          " ",
          t("Checking the acceptance criteria…")
        ] }),
        a.status !== "done" && a.status !== "cancelled" && (Z ? /* @__PURE__ */ n("form", { onSubmit: Ae, style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1, minWidth: 200 },
              value: K,
              onChange: (u) => b(u.target.value),
              placeholder: t("Why it is closed without the check")
            }
          ),
          /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !K.trim() || f, children: t("Close without the check") }),
          /* @__PURE__ */ e(L, { onClick: () => C(!1), children: t("Cancel") })
        ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => C(!0), children: t("Close by force") }) })),
        S && /* @__PURE__ */ n("form", { onSubmit: H, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: k,
              onChange: (u) => q(u.target.value)
            }
          ),
          /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !k.trim() || f, children: t("Block") }),
          /* @__PURE__ */ e(L, { onClick: () => w(!1), children: t("Cancel") })
        ] }),
        a.blocked_reason && a.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: a.blocked_reason }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(he, { label: t("Standalone tasks"), on: a.project === oe, disabled: f, onClick: () => me(oe) }),
          h.map((u) => /* @__PURE__ */ e(he, { label: u.name, on: a.project === u.path, disabled: f, onClick: () => me(u.path) }, u.path)),
          !ie && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => ye(!0), children: t("move…") })
        ] })
      ] }),
      a.summary && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session summary") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            readOnly: !0,
            value: a.summary,
            rows: 3,
            className: "resizable",
            onFocus: (u) => u.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(L, { onClick: () => {
          var u;
          (u = navigator.clipboard) == null || u.writeText(a.summary), y(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        v ? /* @__PURE__ */ n("form", { onSubmit: Ce, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: O, onChange: (u) => B(u.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: E, onChange: (u) => G(u.target.value) }),
          /* @__PURE__ */ e("input", { value: le, onChange: (u) => V(u.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: !O.trim() || f, children: t("Save") }),
            /* @__PURE__ */ e(L, { onClick: () => _(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: a.description ? /* @__PURE__ */ e(Ke, { content: a.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            B(a.title), G(a.description), V(a.jira_key), _(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria") }),
        F ? /* @__PURE__ */ n("form", { onSubmit: Ge, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("textarea", { rows: 4, value: se, onChange: (u) => U(u.target.value), placeholder: t("One criterion per line") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(L, { primary: !0, type: "submit", disabled: f, children: t("Save") }),
            /* @__PURE__ */ e(L, { onClick: () => Y(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(ae, { children: [
          (a.acceptance ?? []).length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No criteria yet: done needs them, or close the task by force.") }) : /* @__PURE__ */ e("ol", { style: { margin: 0, paddingLeft: 20, display: "grid", gap: 3 }, children: (a.acceptance ?? []).map((u, de) => /* @__PURE__ */ e("li", { style: { overflowWrap: "anywhere" }, children: u }, de)) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            U((a.acceptance ?? []).join(`
`)), Y(!0);
          }, children: t("edit") }) })
        ] }),
        a.verdict && /* @__PURE__ */ e(Tn, { verdict: a.verdict })
      ] }),
      !a.description || ne || a.draft_description ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: Q, onChange: (u) => ee(u.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria (one per line)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: re, onChange: (u) => X(u.target.value), placeholder: t("One criterion per line") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(L, { onClick: () => void m(() => s.post(`${R}/todos/${a.id}/generate`, {}), t("Draft ready")), disabled: f, children: t("Generate") }),
          /* @__PURE__ */ e(L, { primary: !0, onClick: we, disabled: f || !Q.trim(), children: t("Approve description") }),
          ne && /* @__PURE__ */ e(L, { onClick: () => J(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        ee(a.description), J(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (a.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (a.notes ?? []).map((u) => /* @__PURE__ */ n("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ n("span", { className: "muted", children: [
            new Date(u.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: u.text })
        ] }, u.at)),
        /* @__PURE__ */ n("form", { onSubmit: Ye, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: l, onChange: (u) => A(u.target.value) }),
          /* @__PURE__ */ e(L, { type: "submit", disabled: !l.trim() || f, children: t("Add") })
        ] })
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          a.live ? /* @__PURE__ */ n("span", { style: { color: Ie[a.live] }, children: [
            "● ",
            t(it[a.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(Ee[a.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => $(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`), children: t("Open session →") })
        ] }),
        a.status === "blocked" && /* @__PURE__ */ n("form", { onSubmit: Le, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: D, onChange: (u) => P(u.target.value) }),
          /* @__PURE__ */ e(L, { type: "submit", primary: !0, disabled: !D.trim() || f, children: t("Reply to the agent →") })
        ] }),
        g && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(kt, { slotKey: a.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (u) => fe(u) }) }),
        (a.sessions ?? []).length > 1 && /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (a.sessions ?? []).slice(0, -1).reverse().map((u) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => $(`/chat?sid=${encodeURIComponent(u.key)}`),
              children: new Date(u.at * 1e3).toLocaleString()
            },
            u.key
          ))
        ] }),
        !g && p && p.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !g && (p ?? []).slice(-3).map((u, de) => /* @__PURE__ */ n("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: u.time ? new Date(u.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: u.prompt }),
          u.reply && /* @__PURE__ */ e("div", { className: "ta", children: u.reply })
        ] }, de))
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        ue != null && ue.available ? /* @__PURE__ */ n("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (ue.credits ?? 0).toFixed(2),
            turns: ue.turns ?? 0,
            steps: ue.steps ?? 0,
            minutes: Math.round((ue.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (ue.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ue ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !a.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            L,
            {
              primary: !0,
              disabled: f || !Me,
              onClick: () => void m(() => s.post(`${R}/todos/${a.id}/launch`, {}), t("Session launched")),
              children: t("Launch in a new session")
            }
          ),
          !a.description && /* @__PURE__ */ e("span", { className: "muted", children: t("approve the description first") })
        ] }),
        /* @__PURE__ */ n("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: (a.trust ?? ((Fe = W == null ? void 0 : W.playbook) == null ? void 0 : Fe.default_trust) ?? !0) !== !1,
              disabled: f,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (u) => void m(() => s.patch(`${R}/todos/${a.id}`, { version: a.version, trust: u.target.checked }), t("Saved"))
            }
          ),
          /* @__PURE__ */ e("span", { children: t("Trust mode: no approval prompts for tools") }),
          /* @__PURE__ */ e("span", { className: "muted", children: t("On by default. Scheduled runs go unattended, so turn it off if you want to approve each tool call.") })
        ] }),
        /* @__PURE__ */ n("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: !!a.worktree,
              disabled: f || !a.project,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (u) => void m(() => s.patch(`${R}/todos/${a.id}`, { version: a.version, worktree: u.target.checked }), t("Saved"))
            }
          ),
          /* @__PURE__ */ e("span", { children: t("Isolate in a git worktree") }),
          /* @__PURE__ */ e("span", { className: "muted", children: t("Its own folder and branch, so tasks of one project run in parallel.") })
        ] }),
        a.worktree_path && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Worktree") }),
          /* @__PURE__ */ n("div", { children: [
            "🌿 ",
            /* @__PURE__ */ e("b", { children: a.worktree_branch }),
            x && (x.exists ? /* @__PURE__ */ n("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: x.ahead ?? 0 }),
              " · ",
              x.dirty ? t("uncommitted changes") : t("clean")
            ] }) : /* @__PURE__ */ n("span", { className: "muted", children: [
              " · ",
              t("folder removed")
            ] }))
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e(
              L,
              {
                primary: !0,
                disabled: f || a.status !== "done" || !(x != null && x.exists) || !!(x != null && x.dirty),
                onClick: () => void m(() => s.post(`${R}/todos/${a.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              L,
              {
                disabled: f || a.status === "running" || !(x != null && x.exists),
                onClick: () => void m(() => s.post(`${R}/todos/${a.id}/worktree/remove`, {}), t("Worktree removed")),
                children: t("Remove worktree")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n("label", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Start after:") }),
          /* @__PURE__ */ n(
            "select",
            {
              value: a.after ?? "",
              disabled: f,
              onChange: (u) => void m(() => s.patch(`${R}/todos/${a.id}`, { version: a.version, after: u.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (j ?? []).filter((u) => u.project === a.project && u.id !== a.id).map((u) => /* @__PURE__ */ e("option", { value: u.id, children: u.title }, u.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: T, onChange: (u) => I(u.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            L,
            {
              disabled: f || !T,
              onClick: () => void m(() => s.post(`${R}/todos/${a.id}/schedule`, { at: T || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          a.scheduled_at && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ e("span", { children: new Date(a.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => s.post(`${R}/todos/${a.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => s.del(`${R}/todos/${a.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Hn as default
};
