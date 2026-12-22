import { jsxs as n, jsx as e, Fragment as le } from "react/jsx-runtime";
import { ChatEmbed as Nt, useAppApi as dt, useNotify as Ve, useNavigate as Ct, useNavBadge as St, useAppInfo as Yt } from "@kirocrew/app-sdk";
import { Btn as A, Modal as _e, MarkdownRenderer as Ke, EmptyState as _t } from "@kirocrew/app-sdk/ui";
import { createContext as Tt, useContext as $t, useState as s, useEffect as M, useMemo as xe, useRef as ct, useCallback as Te } from "react";
import { FolderOpen as at, Brain as jt, Sparkles as De, Plus as Ee, Sliders as Dt, RotateCcw as Je, Loader2 as Gt, CheckCircle2 as Pt, AlertCircle as Ue, Ban as Qt, Clock as Xt, Layers as Zt, Terminal as en, ChevronRight as tn, X as pt, Eye as nn, MessageSquare as zt, Pencil as Wt, Check as Rt, Copy as Et, ExternalLink as gt, Trash2 as Ot, Search as an, Workflow as rn, Play as ln, Square as sn, ArrowRight as on } from "lucide-react";
const ht = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], dn = {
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
    "Loading…": "Завантаження…",
    "Show cancelled": "Показати скасовані"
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
    "Loading…": "Загрузка…",
    "Show cancelled": "Показать отменённые"
  }
};
function It(l, t, a) {
  const p = l === "en" ? void 0 : dn[l];
  let o = (p == null ? void 0 : p[t]) ?? t;
  if (a) for (const [h, f] of Object.entries(a)) o = o.split(`{${h}}`).join(String(f));
  return o;
}
const Lt = Tt({ lang: "en", t: (l, t) => It("en", l, t) });
function he() {
  return $t(Lt).t;
}
const ae = "/api/apps/task-dashboard/plan", fe = A, bt = {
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
}, we = ["planning", "running", "waiting_approval"], Qe = ["interrupted", "failed", "cancelled"], vt = ["failed", "interrupted"];
function Pe(l) {
  return bt[l] ?? bt.pending;
}
function Se(l) {
  return (Math.round((l || 0) * 1e3) / 1e3).toLocaleString("ru-RU", {
    minimumFractionDigits: l > 0 && l < 0.01 ? 3 : 0,
    maximumFractionDigits: 3
  });
}
function At(l) {
  const t = Number(l);
  return Number.isFinite(t) && t > 0 ? t : 0;
}
function rt(l) {
  if (!l) return "домашняя папка";
  const t = l.replace(/\/+$/, ""), a = t.match(/^\/(?:home|Users)\/[^/]+(.*)$/), p = a ? `~${a[1] || ""}` : t, o = p.split("/").filter(Boolean);
  return o.length <= 3 ? p : `${o[0]}/…/${o.slice(-2).join("/")}`;
}
function cn(l) {
  if (!l) return "";
  const t = Math.max(0, Math.floor(Date.now() / 1e3 - l));
  return t < 45 ? "только что" : t < 3600 ? `${Math.floor(t / 60)} мин назад` : t < 86400 ? `${Math.floor(t / 3600)} ч назад` : new Date(l * 1e3).toLocaleDateString("ru-RU", { day: "2-digit", month: "short" });
}
function pn(l, t) {
  const a = /* @__PURE__ */ new Set([t]);
  let p = !0;
  for (; p; ) {
    p = !1;
    for (const o of l)
      !a.has(o.id) && o.depends_on.some((h) => a.has(h)) && (a.add(o.id), p = !0);
  }
  return a;
}
function hn({
  recentProjects: l,
  submitting: t,
  onCreate: a,
  onCancel: p
}) {
  const [o, h] = s({
    title: "",
    request: "",
    project: "",
    use_obsidian: !0,
    max_credits: 0
  }), f = !t && (!!o.request.trim() || !!o.title.trim()), m = (i) => {
    (i.metaKey || i.ctrlKey) && i.key === "Enter" && f && (i.preventDefault(), a(o, !0));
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
        value: o.request,
        onChange: (i) => h({ ...o, request: i.target.value }),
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
            value: o.title,
            onChange: (i) => h({ ...o, title: i.target.value }),
            placeholder: "Подставится из первой строки цели"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: "Рабочая папка проекта" }),
        /* @__PURE__ */ e(
          "input",
          {
            value: o.project,
            onChange: (i) => h({ ...o, project: i.target.value }),
            placeholder: "Пусто — домашняя папка (~)"
          }
        )
      ] })
    ] }),
    l.length > 0 && /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 8 }, children: [
      /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 11.5 }, children: "Недавние папки:" }),
      l.map((i) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: `fl-filter-chip${o.project === i ? " on" : ""}`,
          title: i,
          onClick: () => h({ ...o, project: o.project === i ? "" : i }),
          children: [
            /* @__PURE__ */ e(at, { size: 11 }),
            /* @__PURE__ */ e("span", { children: rt(i) })
          ]
        },
        i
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
          value: o.max_credits,
          onChange: (i) => h({ ...o, max_credits: At(i.target.value) })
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
              checked: o.use_obsidian,
              onChange: (i) => h({ ...o, use_obsidian: i.target.checked })
            }
          ),
          /* @__PURE__ */ e(jt, { size: 16, style: { color: "var(--fl-accent)", flexShrink: 0 } }),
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
          onClick: () => a(o, !0),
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
          onClick: () => a(o, !1),
          children: [
            /* @__PURE__ */ e(Ee, { size: 15 }),
            /* @__PURE__ */ e("span", { children: "Сохранить как черновик" })
          ]
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: p, children: "Отмена" })
    ] })
  ] });
}
const un = {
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
function fn({
  api: l,
  cfg: t,
  activeSection: a,
  setCfg: p,
  notify: o
}) {
  const [h, f] = s(t.settings), [m, i] = s({
    planner: t.prompts.planner.text,
    step: t.prompts.step.text,
    analysis: t.prompts.analysis.text
  }), [j, g] = s(null);
  M(() => {
    f(t.settings), i({
      planner: t.prompts.planner.text,
      step: t.prompts.step.text,
      analysis: t.prompts.analysis.text
    });
  }, [t]);
  const D = async () => {
    try {
      const r = await l.put(`${ae}/settings`, h);
      p(r), o("Параметры выполнения сохранены", { type: "success" });
    } catch (r) {
      o(String(r), { type: "error" });
    }
  }, P = async (r, y = !1) => {
    try {
      const S = await l.put(
        `${ae}/prompts/${r}`,
        y ? { reset: !0 } : { text: m[r] }
      );
      p(S), o(y ? "Возвращён стандартный промпт" : "Промпт сохранён", { type: "success" });
    } catch (S) {
      o(String(S), { type: "error" });
    }
  }, z = (r) => {
    var y;
    (y = navigator.clipboard) == null || y.writeText(r), o(`Переменная ${r} скопирована`, { type: "info" });
  }, x = a === "all" || a === "execution", N = ["planner", "step", "analysis"].filter(
    (r) => a === "all" || a === r
  );
  return /* @__PURE__ */ n("div", { className: "stack", children: [
    x && /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8, marginBottom: 4 }, children: [
        /* @__PURE__ */ e(Dt, { size: 16, style: { color: "var(--fl-accent)" } }),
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
      /* @__PURE__ */ e("div", { className: "pl-row", style: { marginTop: 16 }, children: /* @__PURE__ */ e("button", { type: "button", className: "fl-btn primary", onClick: D, children: "Сохранить настройки" }) })
    ] }),
    N.map((r) => {
      const y = un[r], S = t.prompts[r].default, w = m[r] !== t.prompts[r].text;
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
              onClick: () => z(k),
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
            onChange: (k) => i({ ...m, [r]: k.target.value })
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
                onClick: () => P(r),
                children: "Сохранить промпт"
              }
            ),
            w && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn ghost",
                onClick: () => i({ ...m, [r]: t.prompts[r].text }),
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
      _e,
      {
        open: j !== null,
        onClose: () => g(null),
        title: "Вернуть стандартный промпт?",
        maxWidth: 440,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => g(null), children: "Отмена" }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                const r = j;
                g(null), r && await P(r, !0);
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
function Mt({ status: l, size: t = 13 }) {
  const a = Pe(l).color;
  return we.includes(l) ? /* @__PURE__ */ e(Gt, { size: t, className: "fl-spin", style: { color: a, flexShrink: 0 } }) : l === "done" ? /* @__PURE__ */ e(Pt, { size: t, style: { color: a, flexShrink: 0 } }) : l === "ready" ? /* @__PURE__ */ e(De, { size: t, style: { color: a, flexShrink: 0 } }) : l === "failed" || l === "interrupted" ? /* @__PURE__ */ e(Ue, { size: t, style: { color: a, flexShrink: 0 } }) : l === "skipped" || l === "cancelled" ? /* @__PURE__ */ e(Qt, { size: t, style: { color: a, flexShrink: 0 } }) : /* @__PURE__ */ e(Xt, { size: t, style: { color: a, flexShrink: 0 } });
}
function He({ status: l }) {
  const t = Pe(l);
  return /* @__PURE__ */ n("span", { className: "fl-pill", style: { "--st-c": t.color }, children: [
    /* @__PURE__ */ e(Mt, { status: l, size: 12 }),
    /* @__PURE__ */ e("span", { children: t.label })
  ] });
}
function mn({
  steps: l,
  large: t = !1,
  focusId: a,
  onSelectStep: p
}) {
  const o = l.length || 1;
  return /* @__PURE__ */ e("div", { className: `fl-bar${t ? " lg" : ""}`, children: l.map((h) => {
    const f = Pe(h.status), m = h.status === "pending", i = a === h.id;
    return /* @__PURE__ */ e(
      "span",
      {
        className: `fl-bar-seg${p ? " clickable" : ""}`,
        title: `№${h.id} · ${h.title} (${f.label})`,
        onClick: p ? () => p(h.id) : void 0,
        style: {
          width: `${100 / o}%`,
          background: f.color,
          opacity: m ? 0.24 : i ? 1 : 0.88,
          outline: i ? "1.5px solid var(--fl-text-strong)" : void 0
        }
      },
      h.id
    );
  }) });
}
function gn({
  steps: l,
  stages: t,
  focusId: a,
  upIds: p,
  downIds: o,
  editable: h,
  busy: f,
  onFocus: m,
  onAddStep: i,
  onStartPlanning: j
}) {
  const [g, D] = s("board"), P = (z) => {
    z.target === z.currentTarget && a && m("");
  };
  return /* @__PURE__ */ n("section", { className: "fl-card", children: [
    /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
          /* @__PURE__ */ e("h2", { children: "Конвейер по этапам" }),
          l.length > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
            t.length,
            " ",
            t.length === 1 ? "этап" : t.length < 5 ? "этапа" : "этапов",
            " · ",
            l.length,
            " ",
            l.length === 1 ? "шаг" : l.length < 5 ? "шага" : "шагов"
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: "Шаги внутри одного этапа независимы и выполняются параллельно. Нажми на карточку, чтобы подсветить связи и открыть отчёт." })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
        h && /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: i, children: [
          /* @__PURE__ */ e(Ee, { size: 14 }),
          /* @__PURE__ */ e("span", { children: "Шаг" })
        ] }),
        l.length > 0 && /* @__PURE__ */ n("div", { className: "fl-seg", role: "tablist", "aria-label": "Режим отображения", children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: g === "board" ? "on" : "",
              onClick: () => D("board"),
              children: [
                /* @__PURE__ */ e(Zt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Граф" })
              ]
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: g === "list" ? "on" : "",
              onClick: () => D("list"),
              children: [
                /* @__PURE__ */ e(en, { size: 13 }),
                /* @__PURE__ */ e("span", { children: "Список" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    l.length === 0 ? /* @__PURE__ */ n("div", { className: "fl-empty", style: { padding: "40px 20px" }, children: [
      /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(De, { size: 20 }) }),
      /* @__PURE__ */ e("b", { children: "Шаги плана ещё не созданы" }),
      /* @__PURE__ */ e("div", { style: { maxWidth: 440 }, children: "Запусти планировщик, чтобы ИИ декомпозировал цель на независимые параллельные этапы, или добавь шаги вручную." }),
      !f && /* @__PURE__ */ n("div", { className: "pl-row", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn primary", onClick: j, children: [
          /* @__PURE__ */ e(De, { size: 15 }),
          /* @__PURE__ */ e("span", { children: "Составить план" })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn subtle", onClick: i, children: [
          /* @__PURE__ */ e(Ee, { size: 15 }),
          /* @__PURE__ */ e("span", { children: "Добавить шаг вручную" })
        ] })
      ] })
    ] }) : g === "board" ? /* @__PURE__ */ n(le, { children: [
      /* @__PURE__ */ e("div", { className: "fl-board-scroll", onClick: P, children: /* @__PURE__ */ e("div", { className: "fl-board", onClick: P, children: t.map(([z, x], N) => {
        const r = x.filter((S) => S.status === "done").length, y = r === x.length && x.length > 0;
        return /* @__PURE__ */ n("div", { className: "fl-stage-wrap", children: [
          N > 0 && /* @__PURE__ */ e("div", { className: "fl-stage-arrow", "aria-hidden": "true", children: /* @__PURE__ */ e(tn, { size: 18 }) }),
          /* @__PURE__ */ n("div", { className: "fl-lane", onClick: P, children: [
            /* @__PURE__ */ n("div", { className: "fl-lane-head", children: [
              /* @__PURE__ */ n("span", { className: "fl-lane-title", children: [
                y && /* @__PURE__ */ e(Pt, { size: 13, style: { color: "var(--fl-ok)" } }),
                /* @__PURE__ */ n("span", { children: [
                  "Этап ",
                  z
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
              const w = S.id === a, k = !!a && !w && p.has(S.id), q = !!a && !w && o.has(S.id), v = !!a && !w && !k && !q, T = we.includes(S.status), L = Pe(S.status), B = [
                "fl-node",
                T ? "running" : "",
                w ? "sel" : "",
                k ? "up" : "",
                q ? "down" : "",
                v ? "dim" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ n(
                "div",
                {
                  className: B,
                  style: { "--st-c": L.color },
                  onClick: () => m(w ? "" : S.id),
                  children: [
                    /* @__PURE__ */ n("div", { className: "fl-node-top", children: [
                      /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                        "№",
                        S.id
                      ] }),
                      k ? /* @__PURE__ */ e("span", { className: "fl-rel-tag up", children: "← входной" }) : q ? /* @__PURE__ */ e("span", { className: "fl-rel-tag down", children: "→ ждёт его" }) : /* @__PURE__ */ n("span", { className: "row-nowrap", style: { gap: 5 }, children: [
                        /* @__PURE__ */ e(Mt, { status: S.status, size: 12 }),
                        /* @__PURE__ */ e("span", { children: L.label })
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
                      S.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: "старт" }) : S.depends_on.map((I) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                        "← №",
                        I
                      ] }, I)),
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
        ] }, z);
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
      ([z, x]) => x.map((N) => {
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
                  z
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
function bn({
  plan: l,
  step: t,
  byId: a,
  downIds: p,
  editable: o,
  startInEdit: h,
  onClearEditFlag: f,
  onSelectStep: m,
  onClose: i,
  onSaveStep: j,
  onDeleteStep: g,
  onRerunFromStep: D,
  onOpenChat: P,
  notify: z
}) {
  const x = t.slot_keys ?? [], N = o && t.status !== "pending" && t.depends_on.every((b) => {
    var d;
    return ((d = a.get(b)) == null ? void 0 : d.status) === "done";
  }), r = x.length > 0, y = we.includes(t.status), [S, w] = s("overview"), [k, q] = s(""), [v, T] = s(!1), [L, B] = s(!1), [I, Q] = s(!1), [se, H] = s(!1), [Z, te] = s(t.title), [re, J] = s(t.description), [ie, ee] = s(t.check ?? ""), [F, Y] = s(t.depends_on), [oe, G] = s(t.trust ?? !0);
  M(() => {
    te(t.title), J(t.description), ee(t.check ?? ""), Y(t.depends_on), G(t.trust ?? !0);
  }, [t.id, l.version, t.title, t.description, t.check, t.depends_on, t.trust]), M(() => {
    const b = x[x.length - 1] ?? "";
    q(b);
  }, [t.id, x.length]), M(() => {
    if (h && o) {
      w("edit"), f();
      return;
    }
    w((b) => b === "edit" && !o || b === "session" && !r || b === "edit" ? "overview" : b);
  }, [t.id]);
  const X = xe(
    () => [...pn(l.steps, t.id)],
    [l.steps, t.id]
  ), _ = () => {
    var b;
    t.result && ((b = navigator.clipboard) == null || b.writeText(t.result), T(!0), z("Отчёт шага скопирован", { type: "success" }), setTimeout(() => T(!1), 1800));
  }, V = (b) => {
    Y((d) => d.includes(b) ? d.filter((K) => K !== b) : [...d, b]);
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
                /* @__PURE__ */ e(nn, { size: 13 }),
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
                /* @__PURE__ */ e(zt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: y ? "Сессия ●" : "Сессия" })
              ]
            }
          ),
          o && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: S === "edit" ? "on" : "",
              onClick: () => w("edit"),
              children: [
                /* @__PURE__ */ e(Wt, { size: 13 }),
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
            onClick: () => H(!0),
            children: [
              /* @__PURE__ */ e(Je, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "Перезапустить шаг" })
            ]
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: "fl-btn sm ghost", onClick: i, title: "Закрыть панель (Esc)", children: /* @__PURE__ */ e(pt, { size: 15 }) })
      ] })
    ] }),
    S === "overview" && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 16, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: "Ждёт:" }),
          t.depends_on.length > 0 ? t.depends_on.map((b) => {
            var d;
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
                  /* @__PURE__ */ e("span", { children: ((d = a.get(b)) == null ? void 0 : d.title) ?? b })
                ]
              },
              b
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: "ничего (стартует на 1-м этапе)" })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: "Открывает:" }),
          p.size > 0 ? [...p].map((b) => {
            var d;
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
                  /* @__PURE__ */ e("span", { children: ((d = a.get(b)) == null ? void 0 : d.title) ?? b })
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
            /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: _, children: [
              v ? /* @__PURE__ */ e(Rt, { size: 13 }) : /* @__PURE__ */ e(Et, { size: 13 }),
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
          x.map((b, d) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${k === b ? " on" : ""}`,
              onClick: () => q(b),
              children: x.length > 1 ? `Попытка ${d + 1}` : b
            },
            b
          ))
        ] }),
        k && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            onClick: () => P(k),
            children: [
              /* @__PURE__ */ e(gt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "Открыть в разделе Чаты" })
            ]
          }
        )
      ] }),
      !y && /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: "Примечание: если в настройках включены «Временные сессии», сессия автоматически удаляется после получения ответа (итоговый отчёт сохранён во вкладке «Обзор»)." }),
      k && /* @__PURE__ */ e("div", { className: "fl-embed-box", children: /* @__PURE__ */ e(Nt, { slotKey: k, frameless: !0, startAtBottom: !0 }, k) })
    ] }),
    S === "edit" && o && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Название шага" }),
        /* @__PURE__ */ e(
          "input",
          {
            value: Z,
            onChange: (b) => te(b.target.value),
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
            value: re,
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
            value: ie,
            onChange: (b) => ee(b.target.value),
            placeholder: "Как агент и ревьюер поймут, что шаг выполнен качественно и без пропусков"
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Входные зависимости (от каких шагов нужен результат)" }),
        /* @__PURE__ */ n("div", { className: "fl-deps-grid", children: [
          l.steps.filter((b) => b.id !== t.id).map((b) => {
            const d = F.includes(b.id);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: `fl-dep-tog${d ? " on" : ""}`,
                onClick: () => V(b.id),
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
          l.steps.length < 2 && /* @__PURE__ */ e("span", { className: "pl-muted", children: "В плане пока нет других шагов" })
        ] })
      ] }),
      /* @__PURE__ */ n("label", { className: "pl-row", style: { cursor: "pointer", gap: 8 }, children: [
        /* @__PURE__ */ e("input", { type: "checkbox", checked: oe, onChange: (b) => G(b.target.checked) }),
        /* @__PURE__ */ e("span", { children: "trust: без запросов разрешений" })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 4, paddingTop: 12, borderTop: "1px solid var(--fl-border)" }, children: [
        /* @__PURE__ */ n("div", { className: "pl-row", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-btn primary",
              disabled: !Z.trim(),
              onClick: async () => {
                await j(t.id, {
                  title: Z.trim(),
                  description: re,
                  check: ie,
                  depends_on: F,
                  trust: oe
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
            onClick: () => Q(!0),
            children: [
              /* @__PURE__ */ e(Ot, { size: 14 }),
              /* @__PURE__ */ e("span", { children: "Удалить шаг" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      _e,
      {
        open: L,
        onClose: () => B(!1),
        title: `№${t.id} · ${t.title}`,
        maxWidth: 960,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: _, children: v ? "Скопировано" : "Копировать Markdown" }),
          /* @__PURE__ */ e(fe, { primary: !0, onClick: () => B(!1), children: "Закрыть" })
        ] }),
        children: /* @__PURE__ */ e("div", { className: "fl-portal fl-md-wrap expanded", style: { border: "none", padding: "4px 2px" }, children: /* @__PURE__ */ e(Ke, { content: t.result }) })
      }
    ),
    /* @__PURE__ */ e(
      _e,
      {
        open: I,
        onClose: () => Q(!1),
        title: `Удалить шаг №${t.id}?`,
        maxWidth: 440,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => Q(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                Q(!1), await g(t.id);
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
      _e,
      {
        open: se,
        onClose: () => H(!1),
        title: `Перезапустить с шага №${t.id}?`,
        maxWidth: 480,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => H(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            fe,
            {
              primary: !0,
              onClick: async () => {
                H(!1), await D(t.id);
              },
              children: "Сбросить и запустить"
            }
          )
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", style: { fontSize: 13.5, lineHeight: 1.55 }, children: [
          /* @__PURE__ */ e("p", { style: { margin: "0 0 8px" }, children: "Статус следующих шагов будет сброшен в «Ожидает», остальные выполненные шаги сохранят свои результаты:" }),
          /* @__PURE__ */ e("div", { className: "pl-row", style: { gap: 6 }, children: X.map((b) => {
            var d;
            return /* @__PURE__ */ n("span", { className: "fl-pill", children: [
              "№",
              b,
              " · ",
              ((d = a.get(b)) == null ? void 0 : d.title) ?? b
            ] }, b);
          }) })
        ] })
      }
    )
  ] });
}
const vn = `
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
function yn() {
  const l = dt(), t = Ve(), a = Ct(), p = St(), [o, h] = s("plans"), [f, m] = s("all"), [i, j] = s([]), [g, D] = s(""), [P, z] = s("all"), [x, N] = s(""), [r, y] = s(null), [S, w] = s(""), [k, q] = s(!1), [v, T] = s(!1), [L, B] = s(!1), [I, Q] = s(null), [se, H] = s(!1), [Z, te] = s(!1), [re, J] = s(!1), [ie, ee] = s(!1), [F, Y] = s({ title: "", request: "", project: "", use_obsidian: !0, max_credits: 0 }), oe = ct(null), G = Te(async () => {
    try {
      const c = await l.get(`${ae}/plans`);
      j(c.plans);
    } catch (c) {
      t(String(c), { type: "error" });
    }
  }, [l, t]), X = Te(
    async (c) => {
      if (!c) {
        y(null);
        return;
      }
      try {
        y(await l.get(`${ae}/plans/${c}`));
      } catch (W) {
        t(String(W), { type: "error" });
      }
    },
    [l, t]
  );
  M(() => {
    G();
  }, [G]), M(() => {
    !x && !v && i.length > 0 && N(i[0].id);
  }, [i, x, v]), M(() => {
    X(x);
  }, [x, X]), M(() => {
    w(""), q(!1);
  }, [x]), M(() => {
    if (!S) return;
    const c = (W) => {
      W.key === "Escape" && w("");
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [S]);
  const _ = xe(
    () => i.filter((c) => we.includes(c.status)).length,
    [i]
  );
  M(() => {
    try {
      p(_);
    } catch {
    }
  }, [_, p]);
  const V = _ > 0 || !!(r != null && r.busy) || we.includes((r == null ? void 0 : r.status) ?? "");
  M(() => {
    if (!V) return;
    const c = setInterval(() => {
      G(), x && X(x);
    }, 2200);
    return () => clearInterval(c);
  }, [V, x, X, G]), M(() => {
    o === "settings" && l.get(`${ae}/settings`).then(Q).catch((c) => t(String(c), { type: "error" }));
  }, [o, l, t]);
  const b = async (c, W) => {
    try {
      await c(), W && t(W, { type: "success" }), await G(), x && await X(x);
    } catch (R) {
      t(String(R), { type: "error" }), x && await X(x);
    }
  }, d = xe(() => {
    const c = /* @__PURE__ */ new Set();
    for (const W of i)
      if (W.project && !c.has(W.project) && c.add(W.project), c.size >= 5) break;
    return [...c];
  }, [i]), K = xe(() => {
    const c = g.trim().toLowerCase();
    return i.filter((W) => !(P === "active" && !we.includes(W.status) || P === "done" && W.status !== "done" || P === "issues" && !vt.includes(W.status) || c && !W.title.toLowerCase().includes(c) && !(W.project ?? "").toLowerCase().includes(c)));
  }, [i, g, P]), C = (c) => {
    w(c), c && requestAnimationFrame(() => {
      var W;
      (W = oe.current) == null || W.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }, O = async (c, W) => {
    B(!0);
    try {
      const R = await l.post(`${ae}/plans`, c);
      W ? (await l.post(`${ae}/plans/${R.id}/plan`), t("План создан, планировщик запущен", { type: "success" })) : t("Черновик создан", { type: "success" }), T(!1), N(R.id), await G(), await X(R.id);
    } catch (R) {
      t(String(R), { type: "error" });
    } finally {
      B(!1);
    }
  }, ne = async () => {
    if (!r) return;
    const c = new Set(r.steps.map((Fe) => Fe.id));
    let W = r.steps.length + 1;
    for (; c.has(`s${W}`); ) W++;
    const R = `s${W}`, ye = {
      id: R,
      title: `Новый шаг ${W}`,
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
      await l.put(`${ae}/plans/${r.id}`, {
        version: r.version,
        steps: [...r.steps, ye]
      }), q(!0), w(R);
    }, "Шаг добавлен");
  }, $ = async (c, W) => {
    r && await b(async () => {
      const R = r.steps.map((ye) => ye.id === c ? { ...ye, ...W } : ye);
      await l.put(`${ae}/plans/${r.id}`, {
        version: r.version,
        steps: R
      });
    }, "Шаг сохранён");
  }, ce = async (c) => {
    r && await b(async () => {
      const W = r.steps.filter((R) => R.id !== c).map((R) => ({ ...R, depends_on: R.depends_on.filter((ye) => ye !== c) }));
      await l.put(`${ae}/plans/${r.id}`, {
        version: r.version,
        steps: W
      }), w("");
    }, "Шаг удалён");
  }, ge = async (c) => {
    r && await b(async () => {
      await l.post(`${ae}/plans/${r.id}/steps/${c}/retry`);
    }, "Конвейер перезапущен с выбранного шага");
  }, be = async () => {
    r && await b(async () => {
      const c = r.steps.map((W) => ({ ...W, status: "pending", error: "" }));
      await l.put(`${ae}/plans/${r.id}`, {
        version: r.version,
        steps: c
      }), await l.post(`${ae}/plans/${r.id}/run`);
    }, "Конвейер запущен заново");
  }, U = () => {
    r && (Y({
      title: r.title,
      request: r.request,
      project: r.project,
      use_obsidian: r.use_obsidian,
      max_credits: r.max_credits
    }), ee(!0));
  }, ve = async () => {
    !r || !F.title.trim() || await b(async () => {
      await l.put(`${ae}/plans/${r.id}`, {
        version: r.version,
        title: F.title.trim(),
        request: F.request,
        project: F.project,
        use_obsidian: F.use_obsidian,
        max_credits: F.max_credits
      }), ee(!1);
    }, "Описание плана обновлено");
  }, Ce = !!r && !r.busy && !we.includes(r.status), Ye = xe(() => {
    const c = /* @__PURE__ */ new Map();
    for (const W of (r == null ? void 0 : r.steps) ?? []) {
      const R = W.stage ?? 1;
      c.set(R, [...c.get(R) ?? [], W]);
    }
    return [...c.entries()].sort((W, R) => W[0] - R[0]);
  }, [r]), Le = xe(
    () => new Map(((r == null ? void 0 : r.steps) ?? []).map((c) => [c.id, c])),
    [r]
  ), ke = S ? Le.get(S) : void 0, Ge = xe(() => new Set((ke == null ? void 0 : ke.depends_on) ?? []), [ke]), Ae = xe(
    () => new Set(
      ((r == null ? void 0 : r.steps) ?? []).filter((c) => S && c.depends_on.includes(S)).map((c) => c.id)
    ),
    [r, S]
  ), Me = (r == null ? void 0 : r.steps.filter((c) => c.status === "done").length) ?? 0, me = (r == null ? void 0 : r.steps.filter((c) => we.includes(c.status)).length) ?? 0, Be = () => {
    var c;
    r != null && r.results_dir && ((c = navigator.clipboard) == null || c.writeText(r.results_dir), H(!0), t("Путь к результатам скопирован", { type: "success" }), setTimeout(() => H(!1), 1800));
  };
  return /* @__PURE__ */ n("div", { className: "fl", children: [
    /* @__PURE__ */ e("style", { children: vn }),
    /* @__PURE__ */ n("aside", { className: "fl-sidebar", children: [
      /* @__PURE__ */ e("div", { className: "fl-brand", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: `fl-btn icon-only subtle${o === "settings" ? " on" : ""}`,
          title: o === "settings" ? "Вернуться к планам" : "Настройки и промпты",
          onClick: () => h(o === "settings" ? "plans" : "settings"),
          children: /* @__PURE__ */ e(Dt, { size: 15 })
        }
      ) }),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn primary",
          style: { width: "100%", padding: "9px 12px" },
          onClick: () => {
            T(!0), N(""), h("plans");
          },
          children: [
            /* @__PURE__ */ e(Ee, { size: 16 }),
            /* @__PURE__ */ e("span", { children: "Новый план" })
          ]
        }
      ),
      o === "settings" ? /* @__PURE__ */ n("div", { className: "stack", style: { gap: 6, marginTop: 4 }, children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { padding: "0 4px 2px" }, children: "Разделы настроек" }),
        [
          ["all", "Все разделы"],
          ["execution", "Параметры запуска"],
          ["planner", "Промпт планировщика"],
          ["step", "Промпт шага"],
          ["analysis", "Промпт анализа"]
        ].map(([c, W]) => /* @__PURE__ */ e(
          "div",
          {
            className: `fl-plan-item${f === c ? " sel" : ""}`,
            onClick: () => m(c),
            children: /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
              /* @__PURE__ */ e("span", { style: { fontWeight: 550, color: "var(--fl-text-strong)" }, children: W }),
              c !== "all" && c !== "execution" && I && !I.prompts[c].default && /* @__PURE__ */ e("span", { className: "fl-chip", style: { color: "var(--fl-accent)" }, children: "изменён" })
            ] })
          },
          c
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
      ] }) : /* @__PURE__ */ n(le, { children: [
        i.length > 0 && /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ n("div", { className: "fl-search", children: [
            /* @__PURE__ */ e(an, { size: 14, className: "ic" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: g,
                onChange: (c) => D(c.target.value),
                placeholder: "Поиск плана или папки…"
              }
            ),
            g && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn fl-search-clear",
                onClick: () => D(""),
                title: "Очистить поиск",
                children: /* @__PURE__ */ e(pt, { size: 13 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "fl-filters", children: [
            ["all", "Все", i.length],
            ["active", "В работе", _],
            ["done", "Готово", i.filter((c) => c.status === "done").length],
            [
              "issues",
              "Сбои",
              i.filter((c) => vt.includes(c.status)).length
            ]
          ].map(([c, W, R]) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${P === c ? " on" : ""}`,
              onClick: () => z(c),
              children: [
                /* @__PURE__ */ e("span", { children: W }),
                R > 0 && /* @__PURE__ */ e("span", { className: "cnt", children: R })
              ]
            },
            c
          )) })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-plan-list", children: [
          i.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: "Планов пока нет. Нажми «Новый план», чтобы создать первый конвейер." }),
          i.length > 0 && K.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: "По фильтру ничего не найдено." }),
          K.map((c) => {
            const W = c.steps_total ? Math.round(c.steps_done / c.steps_total * 100) : 0, R = Pe(c.status);
            return /* @__PURE__ */ n(
              "div",
              {
                className: `fl-plan-item${!v && c.id === x ? " sel" : ""}`,
                onClick: () => {
                  T(!1), N(c.id);
                },
                children: [
                  /* @__PURE__ */ e("div", { className: "fl-plan-title", children: c.title }),
                  /* @__PURE__ */ n("div", { className: "fl-plan-sub", children: [
                    /* @__PURE__ */ e("span", { className: "truncate", title: c.project || "домашняя папка", children: c.project ? rt(c.project) : "~" }),
                    /* @__PURE__ */ e("span", { children: cn(c.updated_at) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 7, gap: 6 }, children: [
                    /* @__PURE__ */ e(He, { status: c.status }),
                    /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                      c.steps_done,
                      "/",
                      c.steps_total,
                      " · ",
                      Se(c.credits),
                      " кр"
                    ] })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "fl-bar", children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: "fl-bar-seg",
                      style: {
                        width: `${W}%`,
                        background: R.color
                      }
                    }
                  ) })
                ]
              },
              c.id
            );
          })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("main", { className: "fl-main", children: /* @__PURE__ */ n("div", { className: "fl-main-inner", children: [
      o === "settings" && I && /* @__PURE__ */ e(
        fn,
        {
          api: l,
          cfg: I,
          activeSection: f,
          setCfg: Q,
          notify: t
        }
      ),
      o === "plans" && v && /* @__PURE__ */ e(
        hn,
        {
          recentProjects: d,
          submitting: L,
          onCreate: O,
          onCancel: () => {
            T(!1), !x && i.length > 0 && N(i[0].id);
          }
        }
      ),
      o === "plans" && !v && !r && /* @__PURE__ */ n("div", { className: "fl-empty", children: [
        /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(rn, { size: 22 }) }),
        /* @__PURE__ */ e("b", { children: "Выбери план слева или запусти новый конвейер" }),
        /* @__PURE__ */ e("div", { style: { maxWidth: 420 }, children: "Flowline разбивает сложную задачу на независимые этапы, выполняет их параллельно в сессиях Kiro и собирает проверяемый отчёт." }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn primary",
            style: { marginTop: 6 },
            onClick: () => T(!0),
            children: [
              /* @__PURE__ */ e(Ee, { size: 16 }),
              /* @__PURE__ */ e("span", { children: "Создать новый план" })
            ]
          }
        )
      ] }),
      o === "plans" && !v && r && /* @__PURE__ */ n(le, { children: [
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
                    me > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                      "активно сессий: ",
                      me
                    ] }),
                    Ce && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        className: "fl-btn sm ghost",
                        onClick: U,
                        title: "Изменить название, цель или папку проекта",
                        children: [
                          /* @__PURE__ */ e(Wt, { size: 12 }),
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
                        jt,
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
                mn,
                {
                  steps: r.steps,
                  large: !0,
                  focusId: S,
                  onSelectStep: (c) => C(S === c ? "" : c)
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
                  se ? /* @__PURE__ */ e(Rt, { size: 12 }) : /* @__PURE__ */ e(Et, { size: 12 }),
                  /* @__PURE__ */ e("span", { children: se ? "Скопировано" : "Копировать путь" })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { className: "fl-actions-bar", children: [
                !r.busy && r.steps.length === 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => b(
                      () => l.post(`${ae}/plans/${r.id}/plan`),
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
                      () => l.post(`${ae}/plans/${r.id}/run`),
                      Qe.includes(r.status) ? "Выполнение продолжено" : "Конвейер запущен"
                    ),
                    children: [
                      /* @__PURE__ */ e(ln, { size: 15 }),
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
                      () => l.post(`${ae}/plans/${r.id}/plan`),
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
                      () => l.post(`${ae}/plans/${r.id}/cancel`),
                      "Конвейер остановлен"
                    ),
                    children: [
                      /* @__PURE__ */ e(sn, { size: 14 }),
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
                        const c = await l.post(
                          `${ae}/plans/${r.id}/analyze`
                        );
                        a(c.url);
                      } catch (c) {
                        t(String(c), { type: "error" });
                      }
                    },
                    children: [
                      /* @__PURE__ */ e(zt, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Анализ в чате" }),
                      /* @__PURE__ */ e(on, { size: 13 })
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
                    onClick: () => te(!0),
                    children: [
                      /* @__PURE__ */ e(Ot, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: "Удалить" })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          gn,
          {
            steps: r.steps,
            stages: Ye,
            focusId: S,
            upIds: Ge,
            downIds: Ae,
            editable: Ce,
            busy: r.busy || we.includes(r.status),
            onFocus: C,
            onAddStep: ne,
            onStartPlanning: () => void b(
              () => l.post(`${ae}/plans/${r.id}/plan`),
              "Планировщик запущен"
            )
          }
        ),
        /* @__PURE__ */ e("div", { ref: oe, children: ke && /* @__PURE__ */ e(
          bn,
          {
            plan: r,
            step: ke,
            byId: Le,
            downIds: Ae,
            editable: Ce,
            startInEdit: k,
            onClearEditFlag: () => q(!1),
            onSelectStep: C,
            onClose: () => w(""),
            onSaveStep: $,
            onDeleteStep: ce,
            onRerunFromStep: ge,
            onOpenChat: (c) => a(`/chat?sid=${c}`),
            notify: t
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ e(
      _e,
      {
        open: Z,
        onClose: () => te(!1),
        title: "Удалить план?",
        maxWidth: 440,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => te(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                if (!r) return;
                const c = r.id;
                te(!1), await b(
                  () => l.del(`${ae}/plans/${c}`),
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
      _e,
      {
        open: re,
        onClose: () => J(!1),
        title: "Запустить все шаги с начала?",
        maxWidth: 460,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => J(!1), children: "Отмена" }),
          /* @__PURE__ */ e(
            fe,
            {
              primary: !0,
              onClick: async () => {
                J(!1), await be();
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
      _e,
      {
        open: ie,
        onClose: () => ee(!1),
        title: "Параметры плана",
        maxWidth: 560,
        footer: /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => ee(!1), children: "Отмена" }),
          /* @__PURE__ */ e(fe, { primary: !0, disabled: !F.title.trim(), onClick: ve, children: "Сохранить" })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: "Название плана" }),
          /* @__PURE__ */ e(
            "input",
            {
              value: F.title,
              onChange: (c) => Y({ ...F, title: c.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: "Цель / запрос" }),
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 5,
              value: F.request,
              onChange: (c) => Y({ ...F, request: c.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: "Рабочая папка проекта" }),
          /* @__PURE__ */ e(
            "input",
            {
              value: F.project,
              onChange: (c) => Y({ ...F, project: c.target.value }),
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
              onChange: (c) => Y({ ...F, max_credits: At(c.target.value) })
            }
          ),
          /* @__PURE__ */ n("label", { className: "pl-row", style: { marginTop: 14, cursor: "pointer", gap: 8 }, children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: F.use_obsidian,
                onChange: (c) => Y({ ...F, use_obsidian: c.target.checked })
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
function xn(l) {
  const t = new Date(l.getTime() + 3 * Ze).getUTCFullYear(), a = new Date(Date.UTC(t, 0, 4)), p = a.getTime() - (a.getUTCDay() + 6) % 7 * Ze, o = Math.round((l.getTime() - p) / (7 * Ze)) + 1;
  return `${t}-W${String(o).padStart(2, "0")}`;
}
const Re = (l) => `${Math.floor(l / 60)}:${String(l % 60).padStart(2, "0")}`;
function wn(l, t) {
  switch (t.code) {
    case "approximate":
      return l("Done date is approximate (no saved done date, the last update is used): {title}", { title: t.title ?? "" });
    case "no_key":
      return l("No Jira key, this row cannot be written: {title} ({date})", { title: t.title ?? "", date: t.date ?? "" });
    case "over_limit":
      return l("{date}: more than 8 h planned ({total})", { date: t.date ?? "", total: Re(t.total ?? 0) });
    case "jt_read_failed":
      return l("Could not read the logged time from Tempo, so duplicates are not checked: {error}", { error: t.error ?? "" });
    default:
      return t.code;
  }
}
function kn() {
  const l = he(), t = dt(), a = Ve(), [p, o] = s(null), [h, f] = s([]), [m, i] = s([]), [j, g] = s(!1), [D, P] = s(null), [z, x] = s(null), N = (v) => {
    g(!0), t.get(`${Xe}/week-draft${v ? `?week=${v}` : ""}`).then((T) => {
      o(T), f(T.rows), P(null), x(null);
    }).catch((T) => P(T instanceof Error ? T.message : String(T))).finally(() => g(!1));
  };
  if (M(() => {
    N(""), t.get(`${Xe}/activities`).then((v) => i(v.activities)).catch(() => i([]));
  }, []), !p) return D ? /* @__PURE__ */ e("div", { className: "danger", children: l("Could not load data: {error}", { error: D }) }) : /* @__PURE__ */ e("div", { className: "muted", children: l("Loading…") });
  const r = (v) => {
    const T = /* @__PURE__ */ new Date(`${p.monday}T00:00:00Z`);
    T.setUTCDate(T.getUTCDate() + 7 * v), N(xn(T));
  }, y = (v) => {
    var T;
    return (((T = p.days.find((L) => L.date === v)) == null ? void 0 : T.logged) ?? 0) + h.filter((L) => L.date === v).reduce((L, B) => L + B.minutes, 0);
  }, S = h.reduce((v, T) => v + T.minutes, 0), w = h.some((v) => !v.key), k = (v, T) => f((L) => L.map((B, I) => I === v ? { ...B, ...T } : B)), q = () => {
    window.confirm(l("Write {rows} rows ({hours} h) to Tempo? One approval for the whole week.", { rows: h.length, hours: (S / 60).toFixed(1) })) && (g(!0), t.post(`${Xe}/week-draft/write`, { week: p.week, rows: h, approved: !0 }).then((v) => {
      x(v), v.ok ? (a(l("Written: {count} rows.", { count: v.written.length }), { type: "success" }), N(p.week)) : a(l("Not finished: {error}", { error: v.error ?? v.code ?? "" }), { type: "error" });
    }).catch((v) => a(v instanceof Error ? v.message : String(v), { type: "error" })).finally(() => g(!1)));
  };
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 12 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ n("button", { type: "button", className: "chip", disabled: j, onClick: () => r(-1), children: [
        "‹ ",
        l("Previous week")
      ] }),
      /* @__PURE__ */ e("strong", { children: p.week }),
      /* @__PURE__ */ n("button", { type: "button", className: "chip", disabled: j, onClick: () => r(1), children: [
        l("Next week"),
        " ›"
      ] }),
      /* @__PURE__ */ n("span", { className: "muted", children: [
        l("Draft: {time}", { time: Re(S) }),
        " · ",
        l("Already in Tempo: {time}", { time: Re(p.week_logged) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: p.days.map((v) => {
      const T = y(v.date), L = T > qe;
      return /* @__PURE__ */ n("span", { className: "pill", style: L ? { color: "#ec6f6f", borderColor: "#ec6f6f" } : void 0, children: [
        v.date.slice(5),
        " ",
        Re(T)
      ] }, v.date);
    }) }),
    p.warnings.length > 0 && /* @__PURE__ */ e("div", { className: "muted", style: { display: "grid", gap: 4 }, children: p.warnings.map((v, T) => /* @__PURE__ */ n("span", { children: [
      "• ",
      wn(l, v)
    ] }, T)) }),
    p.in_progress.length > 0 && /* @__PURE__ */ n("div", { className: "muted", children: [
      l("In progress this week, not added to the draft:"),
      " ",
      p.in_progress.map((v) => v.title).join("; ")
    ] }),
    h.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: l("Nothing to write for this week.") }) : /* @__PURE__ */ n("table", { style: { width: "100%", borderCollapse: "collapse" }, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ n("tr", { style: { textAlign: "left" }, children: [
        /* @__PURE__ */ e("th", { children: l("Date") }),
        /* @__PURE__ */ e("th", { children: l("Key") }),
        /* @__PURE__ */ e("th", { children: l("Task") }),
        /* @__PURE__ */ e("th", { children: l("Minutes") }),
        /* @__PURE__ */ e("th", { children: l("Activity") }),
        /* @__PURE__ */ e("th", { children: l("Description") }),
        /* @__PURE__ */ e("th", { children: l("Day") })
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: h.map((v, T) => {
        const L = T === 0 || h[T - 1].date !== v.date, B = y(v.date) > qe;
        return /* @__PURE__ */ n("tr", { children: [
          /* @__PURE__ */ e("td", { children: v.date.slice(5) }),
          /* @__PURE__ */ e("td", { children: v.key || /* @__PURE__ */ e("span", { className: "danger", children: l("no key") }) }),
          /* @__PURE__ */ n("td", { children: [
            v.title,
            v.approximate && /* @__PURE__ */ n("span", { className: "muted", children: [
              " (",
              l("approx."),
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
              onChange: (I) => k(T, { minutes: Math.min(qe, Math.max(0, Math.round(Number(I.target.value) || 0))) })
            }
          ) }),
          /* @__PURE__ */ e("td", { children: m.length > 0 ? /* @__PURE__ */ e("select", { value: v.activity, onChange: (I) => k(T, { activity: I.target.value }), children: (m.includes(v.activity) ? m : [v.activity, ...m]).map((I) => /* @__PURE__ */ e("option", { value: I, children: I }, I)) }) : /* @__PURE__ */ e("input", { value: v.activity, onChange: (I) => k(T, { activity: I.target.value }) }) }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("input", { value: v.desc, style: { width: "100%" }, onChange: (I) => k(T, { desc: I.target.value }) }) }),
          /* @__PURE__ */ e("td", { style: { fontWeight: L ? 600 : void 0, color: L && B ? "#ec6f6f" : void 0 }, children: L ? Re(y(v.date)) : "" })
        ] }, `${v.date}-${T}`);
      }) })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "chip on", disabled: j || h.length === 0 || w, onClick: q, children: l("Write week") }),
      w && /* @__PURE__ */ e("span", { className: "danger", children: l("Rows without a Jira key cannot be written.") })
    ] }),
    z && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4 }, children: [
      z.ok ? /* @__PURE__ */ e("span", { children: l("Written: {count} rows.", { count: z.written.length }) }) : /* @__PURE__ */ e("span", { className: "danger", children: l("Not finished: {error}", { error: z.error ?? z.code ?? "" }) }),
      !z.ok && /* @__PURE__ */ e("span", { className: "muted", children: l("Written before the stop: {count}", { count: z.written.length }) }),
      z.failed && /* @__PURE__ */ e("span", { className: "muted", children: l("Failed row: {key} {date}", { key: z.failed.key, date: z.failed.date }) }),
      z.note && /* @__PURE__ */ e("span", { className: "muted", children: l("Note: {path}", { path: z.note }) })
    ] })
  ] });
}
const E = "/api/apps/task-dashboard", de = "", ut = ["open", "running", "verifying", "done", "blocked", "cancelled"], Oe = {
  open: "Open",
  running: "In progress",
  verifying: "On review",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, ze = {
  open: "#e0b84f",
  running: "#6c9fff",
  verifying: "#b58cff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, lt = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing",
  stalled: "Stalled: no new output"
}, Ie = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c", stalled: "#f0a04b" }, et = 4e3, yt = (l) => l.split(`
`).map((t) => t.trim()).filter(Boolean), it = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], st = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], tt = "tdb.lastProject", je = "not_delivered", nt = "tdb.summaryPanel", Bt = Tt(() => {
});
function Ft(l, t) {
  M(() => {
    const a = l.current;
    if (!a) return;
    const p = a.closest(".tdb"), o = () => p == null ? void 0 : p.style.setProperty(t, `${a.offsetHeight}px`);
    o();
    const h = new ResizeObserver(o);
    return h.observe(a), () => h.disconnect();
  }, [l, t]);
}
const Nn = `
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
`, Cn = 14 * 24 * 3600;
function xt(l, t) {
  return l.status === "cancelled" && (l.updated_at ?? 0) < t - Cn;
}
function qt(l) {
  return (l.status === "done" || l.status === "blocked") && (!l.seen_at || (l.updated_at ?? 0) > l.seen_at);
}
function Kt(l) {
  return l.status === "blocked" || !!l.live && l.live !== "working" || qt(l) || !!l.description && !!l.draft_description;
}
function Ne(l) {
  return l instanceof Error ? l.message : String(l);
}
function $e(l, t) {
  return l ? t && l === t ? "~" : t && l.startsWith(t + "/") ? "~" + l.slice(t.length) : l : "";
}
function ue(l) {
  const t = l.on ? { background: l.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${l.on ? " on" : ""}`, style: t, disabled: l.disabled, onClick: l.onClick, children: [
    l.label,
    l.count !== void 0 ? ` ${l.count}` : ""
  ] });
}
function ft({ todo: l }) {
  const t = he(), a = Ie[l.live ?? "idle"];
  return /* @__PURE__ */ n("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: ze[l.status], borderColor: ze[l.status] }, children: t(Oe[l.status]) }),
    l.live && /* @__PURE__ */ n("span", { className: "pill", title: t("Session state:"), style: { color: a, borderColor: a }, children: [
      "● ",
      t(lt[l.live])
    ] })
  ] });
}
function wt(l) {
  if (l.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(l.sessions ?? []).map((a) => a.at));
  return Math.max(l.updated_at ?? 0, t);
}
function Jt({ todos: l }) {
  const t = he(), a = l.length, p = l.filter((h) => h.status === "done").length, o = a ? Math.round(p / a * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${o}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: p, total: a }) })
  ] });
}
function Sn({ todos: l }) {
  const t = he(), a = ut.map((p) => ({ s: p, n: l.filter((o) => o.status === p).length })).filter((p) => p.n > 0);
  return a.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: a.map(({ s: p, n: o }) => /* @__PURE__ */ n("span", { style: { color: ze[p] }, children: [
    "● ",
    o,
    " ",
    t(Oe[p]).toLowerCase()
  ] }, p)) });
}
const _n = { pass: "#6fcf97", fail: "#ec6f6f", unknown: "#e0b84f" }, Tn = { pass: "✓", fail: "✗", unknown: "?" };
function $n(l) {
  const t = he(), a = l.verdict;
  return a.mode === "forced" ? /* @__PURE__ */ e("span", { className: "muted", children: t("Closed without the check: {reason}", { reason: a.reason }) }) : /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, fontSize: 13 }, children: [
    /* @__PURE__ */ n("span", { className: "muted", children: [
      t("Last check"),
      ": ",
      new Date(a.at * 1e3).toLocaleString(),
      " · ",
      t(a.status === "done" ? "Passed" : "Not passed")
    ] }),
    a.error && /* @__PURE__ */ e("span", { className: "danger", children: a.error }),
    a.items.map((p) => /* @__PURE__ */ n("div", { style: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { color: _n[p.verdict], fontWeight: 600 }, children: Tn[p.verdict] }),
      /* @__PURE__ */ n("span", { style: { overflowWrap: "anywhere" }, children: [
        p.text,
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("span", { className: "muted", children: p.evidence })
      ] })
    ] }, p.id))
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
}, jn = {
  no_branch: "No branch",
  dirty: "Not committed",
  unpushed: "Not pushed",
  pushed_no_mr: "Pushed, no MR",
  mr_open: "MR open",
  in_develop: "Delivered",
  in_main: "In release"
}, Dn = {
  no_branch: "No branch with this Jira key was found in the project folder.",
  dirty: "The branch has uncommitted changes.",
  unpushed: "Some commits are not on origin yet.",
  pushed_no_mr: "Pushed to origin, no merge request yet.",
  mr_open: "The merge request is open and not merged yet.",
  in_develop: "Merged into develop: ready for the release.",
  in_main: "Merged into main: in the current release."
}, Pn = {
  dirty: "Uncommitted changes",
  unpushed: "Commits not on origin",
  jira_done_not_delivered: "Jira says Done, but the code is not in develop",
  not_a_repo: "The project folder is not a git repository"
}, zn = ["готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"];
function Wn(l) {
  return !!l.jira_status && zn.includes(l.jira_status.trim().toLowerCase());
}
function ot(l) {
  const t = l.delivery;
  return !t || l.status === "cancelled" || t.warnings.includes("not_a_repo") || t.stage === "in_develop" || t.stage === "in_main" || t.stage === "no_branch" && !t.key ? !1 : l.status === "done" || Wn(t);
}
const Rn = ["open", "merged", "closed", "unknown"];
function kt(l) {
  const t = he(), [a, p] = s(!1), { todo: o, api: h, interactive: f } = l, m = o.delivery;
  if (!m || m.stage === "no_branch" && !m.key && o.status !== "done") return null;
  const i = mt[m.stage], j = [t(Dn[m.stage]), ...m.warnings.map((D) => t(Pn[D] ?? D))].join(`
`), g = `⎇ ${t(jn[m.stage])}${m.warnings.length ? " ⚠" : ""}`;
  return f ? /* @__PURE__ */ n("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: j,
        "aria-expanded": a,
        onClick: () => p((D) => !D),
        style: { color: i, borderColor: i, background: "transparent", cursor: "pointer" },
        children: g
      }
    ),
    a && /* @__PURE__ */ e(En, { todoId: o.id, api: h })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: j, style: { color: i, borderColor: i }, children: g });
}
function En(l) {
  const t = he(), { todoId: a, api: p } = l, [o, h] = s(null), [f, m] = s("");
  if (M(() => {
    let j = !0, g;
    const D = () => {
      p.get(`${E}/todos/${a}/delivery`).then((P) => {
        j && (h(P), m(""), P.refreshing && (g = setTimeout(D, 3e3)));
      }).catch((P) => {
        j && m(Ne(P));
      });
    };
    return D(), () => {
      j = !1, g && clearTimeout(g);
    };
  }, [p, a]), f) return /* @__PURE__ */ e("span", { className: "danger", children: f });
  if (!o) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const i = o.repos.flatMap((j) => j.branches.map((g) => ({ repo: j.name, b: g })));
  return /* @__PURE__ */ n("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    i.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: o.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    i.map(({ repo: j, b: g }) => {
      const D = [
        g.dirty ? t("uncommitted changes") : "",
        g.unpushed ? t("{n} commits not on origin", { n: g.unpushed }) : "",
        g.in_main ? t("in main") : g.in_develop ? t("in develop") : ""
      ].filter(Boolean).join(" · ");
      return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 2 }, children: [
        /* @__PURE__ */ n("span", { children: [
          "⎇ ",
          /* @__PURE__ */ e("b", { children: g.branch }),
          " ",
          /* @__PURE__ */ e("span", { className: "muted", children: j })
        ] }),
        D && /* @__PURE__ */ e("span", { className: "muted", children: D }),
        g.mr.state !== "none" && /* @__PURE__ */ n("span", { children: [
          t("Merge request"),
          ": ",
          t(Rn.includes(g.mr.state) ? g.mr.state : "unknown"),
          g.mr.target ? ` → ${g.mr.target}` : "",
          " ",
          g.mr.url && /* @__PURE__ */ e("a", { href: g.mr.url, target: "_blank", rel: "noreferrer", children: t("Open link") }),
          g.mr.error && /* @__PURE__ */ n("span", { className: "muted", children: [
            " · ",
            g.mr.error
          ] })
        ] })
      ] }, `${j}:${g.branch}`);
    }),
    o.jira && /* @__PURE__ */ n("span", { className: "muted", children: [
      "Jira: ",
      o.jira.status ?? t("unknown"),
      o.jira.error ? ` · ${o.jira.error}` : ""
    ] }),
    o.stale && /* @__PURE__ */ e("span", { className: "muted", children: t("Data is older than its check interval; it is being refreshed.") })
  ] });
}
function Yn() {
  var K;
  const [l, t] = s("en"), a = (C, O) => It(l, C, O), p = dt(), o = Ve(), h = Ct(), [f, m] = s([]), [i, j] = s([]), [g, D] = s(""), [P, z] = s({ updated_at: null, running: !1, projects: {} }), [x, N] = s(null), [r, y] = s(() => {
    try {
      return localStorage.getItem(tt);
    } catch {
      return null;
    }
  }), [S, w] = s(!1), [k, q] = s("tasks"), [v, T] = s("ok"), [L, B] = s(null), I = Te((C) => {
    y(C);
    try {
      C === null ? localStorage.removeItem(tt) : localStorage.setItem(tt, C);
    } catch {
    }
  }, []);
  M(() => {
    S && r && r !== de && !i.some((C) => C.path === r) && I(null);
  }, [S, r, i, I]);
  const [Q, se] = s(null), [H, Z] = s(!1), [te, re] = s(!1), [J, ie] = s(() => {
    try {
      return localStorage.getItem(nt) === "1";
    } catch {
      return !1;
    }
  }), [ee, F] = s(null), Y = ct(null);
  Ft(Y, "--tdb-top-h");
  const oe = Te((C) => {
    F(C), ie(!0);
    try {
      localStorage.setItem(nt, "1");
    } catch {
    }
  }, []), G = () => {
    const C = !J;
    ie(C);
    try {
      localStorage.setItem(nt, C ? "1" : "0");
    } catch {
    }
  }, X = Te(async () => {
    try {
      const C = await p.get(`${E}/todos`);
      m(C.todos), j(C.projects), D(C.home), z(C.delivery), se(null), w(!0), T(C.gateway ?? "ok"), C.language && t(C.language);
    } catch (C) {
      se(Ne(C));
    }
  }, [p]), _ = Yt().active !== !1;
  M(() => {
    if (!_) return;
    X();
    const C = setInterval(() => void X(), 5e3);
    return () => clearInterval(C);
  }, [X, _]);
  const V = St(), b = f.filter(Kt).length;
  M(() => {
    V(b);
  }, [b, V]);
  const d = async (C, O) => {
    Z(!0);
    try {
      await C(), O && o(O, { type: "success" }), await X();
    } catch (ne) {
      o(Ne(ne), { type: "error" });
    } finally {
      Z(!1);
    }
  };
  return /* @__PURE__ */ e(Lt.Provider, { value: { lang: l, t: a }, children: /* @__PURE__ */ e(Bt.Provider, { value: oe, children: /* @__PURE__ */ n("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Nn }),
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
        /* @__PURE__ */ e("select", { value: l, onChange: (C) => {
          const O = C.target.value;
          t(O), d(() => p.put(`${E}/settings`, { language: O }));
        }, children: ht.map((C) => /* @__PURE__ */ e("option", { value: C.code, children: C.label }, C.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            onClick: G,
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
            onClick: () => re(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    te && /* @__PURE__ */ e(
      Ln,
      {
        api: p,
        run: d,
        home: g,
        lang: l,
        onClose: () => re(!1),
        onSaved: (C) => {
          t(C), re(!1);
        }
      }
    ),
    k === "plan" ? /* @__PURE__ */ e(yn, {}) : k === "time" ? /* @__PURE__ */ e(kn, {}) : /* @__PURE__ */ n("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ n("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        Q && /* @__PURE__ */ e("div", { className: "danger", children: a("Could not load data: {error}", { error: Q }) }),
        v === "unresponsive" && /* @__PURE__ */ e("div", { className: "danger", children: a("KiroCrew gateway does not respond: session states are not updated.") }),
        r === null ? /* @__PURE__ */ e(
          In,
          {
            todos: f,
            projects: i,
            home: g,
            busy: H,
            run: d,
            api: p,
            delivery: P,
            onOpen: (C, O) => {
              N(O ?? null), I(C);
            },
            onOpenTask: (C, O) => {
              B({ key: C, id: O }), N(null), I(C);
            }
          }
        ) : /* @__PURE__ */ e(
          Fn,
          {
            projectKey: r,
            todos: f.filter((C) => C.project === r),
            projects: i,
            home: g,
            busy: H,
            run: d,
            onPathChange: I,
            api: p,
            navigate: h,
            onBack: () => {
              B(null), N(null), I(null);
            },
            initialTaskId: L && L.key === r ? L.id : null,
            initialFilter: x,
            notRepo: !!((K = P.projects[r]) != null && K.not_repo)
          },
          r
        )
      ] }),
      J && /* @__PURE__ */ e(On, { api: p, onClose: G, filePath: ee, onFilePath: F })
    ] })
  ] }) }) });
}
function On(l) {
  const { api: t, onClose: a, filePath: p, onFilePath: o } = l, h = he(), [f, m] = s(null), [i, j] = s(null), [g, D] = s(""), [P, z] = s(""), x = Te(async () => {
    try {
      m(await t.get(`${E}/summaries`)), D("");
    } catch (r) {
      D(Ne(r));
    }
  }, [t]);
  M(() => {
    x();
    const r = setInterval(() => void x(), 1e4);
    return () => clearInterval(r);
  }, [x]), M(() => {
    if (j(null), z(""), p === null) return;
    let r = !0;
    return t.get(`${E}/file?path=${encodeURIComponent(p)}`).then((y) => {
      r && j(y);
    }).catch((y) => {
      r && z(Ne(y));
    }), () => {
      r = !1;
    };
  }, [t, p]);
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
    p !== null ? /* @__PURE__ */ n(le, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => o(null), children: [
        "← ",
        h("Back to the list")
      ] }) }),
      P && /* @__PURE__ */ e("div", { className: "danger", children: h("Could not open the file: {error}", { error: P }) }),
      i && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: i.path }),
      i && i.truncated && /* @__PURE__ */ e("div", { className: "muted", children: h("Only the first part is shown: the file is larger than 512 KB.") }),
      i && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(Ke, { content: i.content }) })
    ] }) : f && f.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: h("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((f == null ? void 0 : f.files) ?? []).map((r) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => o(`${(f == null ? void 0 : f.dir) ?? ""}/${r.name}`), style: {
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
    f && p === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: h("Folder: {dir}", { dir: f.dir }) })
  ] });
}
function Ut(l) {
  const t = he(), { api: a, onPick: p, initial: o } = l, [h, f] = s(null), [m, i] = s(""), j = Te(async (D) => {
    try {
      const P = await a.get(`${E}/dirs${D ? `?path=${encodeURIComponent(D)}` : ""}`);
      f(P), i("");
    } catch (P) {
      i(Ne(P));
    }
  }, [a]);
  if (M(() => {
    j(o || void 0);
  }, [j, o]), !h) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const g = h.path.replace(h.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(h.home), children: t("home") }),
      g.map((D, P) => {
        const z = h.home + "/" + g.slice(0, P + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(z), children: D })
        ] }, z);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      h.parent && /* @__PURE__ */ e(ue, { label: t("↑ up"), onClick: () => void j(h.parent) }),
      h.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      h.dirs.map((D) => /* @__PURE__ */ e(ue, { label: `📁 ${D}`, onClick: () => void j(h.path + "/" + D) }, D))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(A, { primary: !0, onClick: () => p(h.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: $e(h.path, h.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function In(l) {
  const t = he(), { todos: a, projects: p, home: o, busy: h, run: f, api: m, delivery: i, onOpen: j, onOpenTask: g } = l, [D, P] = s(null), [z, x] = s(null), [N, r] = s(!1), [y, S] = s(""), w = (d, K) => {
    const C = p.map(($) => $.path), O = C.indexOf(d), ne = C.indexOf(K);
    O < 0 || ne < 0 || O === ne || (C.splice(O, 1), C.splice(ne, 0, d), f(() => m.put(`${E}/projects/order`, { paths: C })));
  }, [k, q] = s("none"), [v, T] = s(""), [L, B] = s(""), [I, Q] = s(!1), [se, H] = s(it[0]), [Z, te] = s(st[0]), [re, J] = s(""), [ie, ee] = s(""), [F, Y] = s(""), [oe, G] = s(de), X = xe(() => [
    { key: de, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: a.filter((d) => d.project === de) },
    ...p.map((d) => ({ key: d.path, name: d.name, path: d.path, color: d.color, icon: d.icon, todos: a.filter((K) => K.project === d.path) }))
  ], [a, p, t]), _ = (d) => {
    d.preventDefault(), !(!L || h) && f(async () => {
      await m.post(`${E}/projects`, { name: v, path: L, color: se, icon: Z }), T(""), B(""), q("none");
    }, t("Project created"));
  }, V = (d) => {
    d.preventDefault(), !(!re.trim() || h) && f(async () => {
      await m.post(`${E}/todos`, { title: re, description: ie, project: oe, jira_key: F }), J(""), ee(""), Y(""), q("none");
    }, t("Task created"));
  }, b = X.filter((d) => {
    const K = y.trim().toLowerCase();
    return !K || d.name.toLowerCase().includes(K) || d.path.toLowerCase().includes(K);
  });
  return /* @__PURE__ */ n(le, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(A, { primary: !0, onClick: () => {
        Q(!1), q(k === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(A, { onClick: () => q(k === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: y,
          onChange: (d) => S(d.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const d = (U) => {
        var ve;
        return U === de ? t("Standalone tasks") : ((ve = p.find((Ce) => Ce.path === U)) == null ? void 0 : ve.name) ?? U;
      }, K = qt, C = a.filter(Kt), O = Date.now() / 1e3 - 7 * 24 * 3600, ne = a.filter((U) => (U.status === "done" || U.status === "cancelled") && (U.updated_at ?? 0) >= O).sort((U, ve) => (ve.updated_at ?? 0) - (U.updated_at ?? 0)).slice(0, 15), $ = a.filter(K).length, ce = y.trim().toLowerCase(), ge = ce ? a.filter((U) => `${U.title} ${U.jira_key} ${U.description}`.toLowerCase().includes(ce)) : [], be = (U) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            f(() => m.post(`${E}/todos/${U.id}/seen`, {})), g(U.project, U.id);
          },
          children: [
            /* @__PURE__ */ e(ft, { todo: U }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: U.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: d(U.project) })
          ]
        },
        U.id
      );
      return /* @__PURE__ */ n(le, { children: [
        C.length > 0 && !ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ n("span", { children: [
              t("Needs attention"),
              " · ",
              C.length
            ] }),
            $ > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void f(() => m.post(`${E}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          C.map(be)
        ] }),
        ne.length > 0 && !ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": N,
              style: { textAlign: "left", padding: 0 },
              onClick: () => r((U) => !U),
              children: /* @__PURE__ */ n("span", { className: "label", children: [
                N ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                ne.length
              ] })
            }
          ),
          N && ne.map(be)
        ] }),
        ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ge.length
          ] }),
          ge.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ge.map(be)
        ] })
      ] });
    })(),
    k === "project" && /* @__PURE__ */ n("form", { onSubmit: _, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: v, onChange: (d) => T(d.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          it.map((d) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => H(d),
              "aria-label": d,
              style: { width: 22, height: 22, borderRadius: 11, background: d, border: se === d ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            d
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          st.map((d) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => te(d),
              style: { fontSize: 18, background: Z === d ? "#262a33" : "transparent", border: "1px solid " + (Z === d ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: d
            },
            d
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        L && !I ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: $e(L, o) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Q(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Ut, { api: m, initial: o, onPick: (d) => {
          B(d), Q(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !L || h, children: t("Create project") }) })
    ] }),
    k === "task" && /* @__PURE__ */ n("form", { onSubmit: V, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: re, onChange: (d) => J(d.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(ue, { label: t("Standalone tasks"), on: oe === de, onClick: () => G(de) }),
          p.map((d) => /* @__PURE__ */ e(ue, { label: d.name, on: oe === d.path, onClick: () => G(d.path) }, d.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ie, onChange: (d) => ee(d.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: F, onChange: (d) => Y(d.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !re.trim() || h, children: t("Create task") }) })
    ] }),
    X.length === 0 && /* @__PURE__ */ e(_t, { title: t("No projects yet") }),
    /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ n("span", { children: [
        t("Delivery check"),
        ": ",
        i.updated_at ? t("updated {time}", { time: new Date(i.updated_at * 1e3).toLocaleString() }) : t("not checked yet")
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          disabled: h || i.running,
          onClick: () => void f(() => m.post(`${E}/delivery/refresh`, {})),
          children: i.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    p.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: b.map((d) => {
      var C;
      const K = d.key !== de;
      return /* @__PURE__ */ n(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: K,
          className: `card glow${d.key === de ? " dashed" : ""}${D === d.key ? " dragging" : ""}${z === d.key && D && D !== d.key ? " drop" : ""}`,
          style: { "--c": d.color || "#6f7581" },
          onDragStart: K ? (O) => {
            P(d.key), O.dataTransfer.effectAllowed = "move", O.dataTransfer.setData("text/plain", d.key);
          } : void 0,
          onDragOver: K && D ? (O) => {
            O.preventDefault(), x(d.key);
          } : void 0,
          onDragLeave: () => x((O) => O === d.key ? null : O),
          onDrop: K && D ? (O) => {
            O.preventDefault();
            const ne = D;
            P(null), x(null), w(ne, d.key);
          } : void 0,
          onDragEnd: () => {
            P(null), x(null);
          },
          onClick: () => j(d.key),
          onKeyDown: (O) => {
            O.key === "Enter" && j(d.key);
          },
          children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: d.color || void 0 }, children: [
                d.icon ? `${d.icon} ` : "",
                d.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: d.path ? $e(d.path, o) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Jt, { todos: d.todos }),
            /* @__PURE__ */ e(Sn, { todos: d.todos }),
            d.key !== de && ((C = i.projects[d.key]) == null ? void 0 : C.not_repo) && /* @__PURE__ */ n("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const O = d.todos.filter(ot).length;
              return O > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: mt.unpushed },
                  onClick: (ne) => {
                    ne.stopPropagation(), j(d.key, je);
                  },
                  onKeyDown: (ne) => ne.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: O })
                }
              ) : null;
            })()
          ]
        },
        d.key || "standalone"
      );
    }) })
  ] });
}
function Ln(l) {
  const t = he(), { api: a, run: p, home: o, lang: h, onClose: f, onSaved: m } = l, [i, j] = s(null), [g, D] = s(null), [P, z] = s(h), [x, N] = s(""), [r, y] = s(null);
  return M(() => {
    const w = (k) => {
      k.key === "Escape" && !r && f();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [f, r]), M(() => {
    a.get(`${E}/settings`).then((w) => {
      j(w), N(w.summary_dir_is_default ? "" : w.summary_dir);
    }).catch((w) => D(Ne(w)));
  }, []), /* @__PURE__ */ n("div", { onClick: f, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ n(
      "form",
      {
        onClick: (w) => w.stopPropagation(),
        onSubmit: (w) => {
          w.preventDefault(), p(async () => {
            const k = await a.put(`${E}/settings`, { language: P, summary_dir: x.trim() });
            j(k), N(k.summary_dir_is_default ? "" : k.summary_dir), m(P);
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
            /* @__PURE__ */ e("select", { value: P, onChange: (w) => z(w.target.value), children: ht.map((w) => /* @__PURE__ */ e("option", { value: w.code, children: w.label }, w.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: x,
                onChange: (w) => N(w.target.value),
                disabled: !i,
                placeholder: (i == null ? void 0 : i.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ n("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              i && $e(i.summary_dir_default, o)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(A, { type: "button", onClick: () => N(""), disabled: !i, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            An.map((w) => /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ht[w]) }),
              /* @__PURE__ */ e(A, { type: "button", onClick: () => y(w), children: t("Edit") })
            ] }, w))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i ? $e(i.data_dir, o) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(A, { type: "button", onClick: f, children: t("Cancel") }),
            /* @__PURE__ */ e(A, { type: "submit", primary: !0, disabled: !i, children: t("Save") })
          ] })
        ]
      }
    ),
    r && /* @__PURE__ */ e(Mn, { api: a, run: p, kind: r, lang: h, onClose: () => y(null) })
  ] });
}
const An = ["launch", "draft"], Ht = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function Mn(l) {
  const t = he(), { api: a, run: p, kind: o, onClose: h } = l, [f, m] = s(l.lang), [i, j] = s(null), [g, D] = s(""), [P, z] = s(null);
  M(() => {
    const y = (S) => {
      S.key === "Escape" && h();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [h]), M(() => {
    j(null), z(null), a.get(`${E}/prompts/${o}/${f}`).then((y) => {
      j(y), D(y.text);
    }).catch((y) => z(Ne(y)));
  }, [o, f]);
  const x = (y, S) => {
    p(async () => {
      const w = await a.put(`${E}/prompts/${o}/${f}`, y);
      j(w), D(w.text);
    }, S);
  }, N = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && x({ text: "" }, t("Prompt reset"));
  }, r = i !== null && g !== i.text;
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
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ht[o]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: f, onChange: (y) => m(y.target.value), children: ht.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
              i && /* @__PURE__ */ e("span", { className: "muted", children: i.custom ? t("Customised") : t("Built-in default") })
            ] }),
            P && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: P }) }),
            /* @__PURE__ */ n("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              i && /* @__PURE__ */ n(le, { children: [
                t("Placeholders:"),
                " ",
                i.placeholders.map((y) => `{${y}}`).join(" "),
                ". "
              ] }),
              i && i.required.length > 0 && /* @__PURE__ */ n(le, { children: [
                t("Must stay in the text:"),
                " ",
                i.required.map((y) => `{${y}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: g,
                onChange: (y) => D(y.target.value),
                disabled: !i,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(A, { type: "button", onClick: N, disabled: !i || !i.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(A, { type: "button", onClick: h, children: t("Cancel") }),
                /* @__PURE__ */ e(A, { type: "submit", primary: !0, disabled: !r, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Bn(l) {
  const t = he(), { api: a, run: p, project: o, home: h, taskCount: f, onClose: m, onMoved: i, onDeleted: j } = l, [g, D] = s(o.name), [P, z] = s(o.color), [x, N] = s(o.icon), [r, y] = s(o.path), [S, w] = s(!1), k = o.playbook, [q, v] = s(((k == null ? void 0 : k.standards) ?? []).join(`
`)), [T, L] = s((k == null ? void 0 : k.output_template) ?? ""), [B, I] = s((k == null ? void 0 : k.default_trust) == null ? "task" : k.default_trust ? "on" : "off"), [Q, se] = s(((k == null ? void 0 : k.mcp_allowed) ?? []).join(`
`)), [H, Z] = s(null), [te, re] = s([]), J = yt(q), ie = yt(Q), ee = T.length + J.reduce((_, V) => _ + V.length + 3, 0) > et, F = () => {
    const _ = T.trim();
    return !J.length && !_ && B === "task" && !ie.length ? null : { standards: J, output_template: T, default_trust: B === "task" ? null : B === "on", mcp_allowed: ie };
  }, Y = (_) => _.code === "missing_path" ? t("Not found in the vault: {path}", { path: _.path ?? "" }) : _.code === "no_vault" ? t("The vault folder does not exist: {path}", { path: _.path ?? "" }) : t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.");
  M(() => {
    const _ = (V) => {
      V.key === "Escape" && m();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [m]);
  const oe = (_) => {
    if (_.preventDefault(), !g.trim()) return;
    const V = { name: g.trim(), color: P, icon: x, playbook: F() }, b = r !== o.path;
    b && (V.path = r), p(async () => {
      const d = await a.patch(`${E}/projects?path=${encodeURIComponent(o.path)}`, V), K = (d == null ? void 0 : d.warnings) ?? [];
      b && i(r), K.length ? re(K) : m();
    }, t("Settings saved"));
  }, G = () => {
    p(async () => {
      Z(await a.post(`${E}/projects/playbook/check`, { standards: J }));
    });
  }, X = () => {
    f > 0 || !window.confirm(t("Delete project “{name}”?", { name: o.name })) || p(async () => {
      await a.del(`${E}/projects?path=${encodeURIComponent(o.path)}`), m(), j();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ n(
    "form",
    {
      onClick: (_) => _.stopPropagation(),
      onSubmit: oe,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: g, onChange: (_) => D(_.target.value) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            it.map((_) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => z(_),
                "aria-label": _,
                style: { width: 22, height: 22, borderRadius: 11, background: _, border: P === _ ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              _
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            st.map((_) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => N(_),
                style: { fontSize: 18, background: x === _ ? "#262a33" : "transparent", border: "1px solid " + (x === _ ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: _
              },
              _
            ))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ n("div", { className: "muted", style: { wordBreak: "break-all", color: r !== o.path ? "#e0b84f" : void 0 }, children: [
            $e(r, h),
            r !== o.path && "  " + t("(will be changed)")
          ] }),
          S ? /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Ut, { api: a, initial: r || h, onPick: (_) => {
              y(_), w(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(A, { onClick: () => w(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(A, { onClick: () => w(!0), children: t("Change folder") }) }),
          r !== o.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10, borderTop: "1px solid #262a33", paddingTop: 12 }, children: [
          /* @__PURE__ */ e("div", { style: { fontSize: 14, fontWeight: 600 }, children: t("Playbook") }),
          /* @__PURE__ */ e("div", { className: "muted", children: t("Standards and the response format go into the first message of each new session. Running sessions are not changed.") }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Standards: note paths in the Obsidian vault, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 4, value: q, onChange: (_) => {
              v(_.target.value), Z(null);
            } }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }, children: [
              /* @__PURE__ */ e(A, { onClick: G, children: t("Check paths") }),
              H && /* @__PURE__ */ e("span", { className: "muted", children: H.vault_ok ? t("Vault: {path}", { path: H.vault }) : t("The vault folder does not exist: {path}", { path: H.vault }) })
            ] }),
            H == null ? void 0 : H.paths.map((_) => /* @__PURE__ */ n("div", { className: "muted", style: { color: _.exists ? void 0 : "#e0b84f" }, children: [
              _.path,
              " - ",
              _.exists ? t("Found") : t("Not found")
            ] }, _.path))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Response format") }),
            /* @__PURE__ */ e("textarea", { rows: 6, maxLength: et, value: T, onChange: (_) => L(_.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("{count} of {max} characters", { count: T.length, max: et }) }),
            ee && /* @__PURE__ */ e("div", { style: { color: "#e0b84f" }, children: t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Default trust for the tasks") }),
            /* @__PURE__ */ n("select", { value: B, onChange: (_) => I(_.target.value), children: [
              /* @__PURE__ */ e("option", { value: "task", children: t("Each task decides") }),
              /* @__PURE__ */ e("option", { value: "on", children: t("On") }),
              /* @__PURE__ */ e("option", { value: "off", children: t("Off") })
            ] }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Used when a task has no trust setting of its own.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("MCP servers the project needs, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 2, value: Q, onChange: (_) => se(_.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Allow them in KiroCrew at the first launch.") })
          ] }),
          te.length > 0 && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, color: "#e0b84f" }, children: [
            /* @__PURE__ */ e("div", { children: t("Saved. Check the warnings below.") }),
            te.map((_, V) => /* @__PURE__ */ e("div", { children: Y(_) }, V))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !g.trim(), children: t("Save") }),
          /* @__PURE__ */ e(A, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          f === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: X, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: f }) })
        ] })
      ]
    }
  ) });
}
function Fn(l) {
  const t = he(), { projectKey: a, todos: p, projects: o, home: h, busy: f, run: m, api: i, navigate: j, onBack: g, onPathChange: D, initialTaskId: P, initialFilter: z, notRepo: x } = l, N = o.find(($) => $.path === a), [r, y] = s(!1), S = a === de ? t("Standalone tasks") : (N == null ? void 0 : N.name) ?? a, w = (N == null ? void 0 : N.color) || void 0, [k, q] = s(
    z === je ? je : "all"
  ), [v, T] = s("all"), [L, B] = s(!1), [I, Q] = s(""), [se, H] = s(""), [Z, te] = s(""), [re, J] = s(P ?? null), ie = ct(null);
  Ft(ie, "--pp-head-h"), M(() => {
    if (a === de) return;
    let $ = !0;
    const ce = () => i.get(`${E}/projects/usage?path=${encodeURIComponent(a)}`).then((be) => {
      $ && F(be);
    }).catch(() => {
    });
    ce();
    const ge = setInterval(() => void ce(), 3e4);
    return () => {
      $ = !1, clearInterval(ge);
    };
  }, [i, a]);
  const [ee, F] = s(null), [Y, oe] = s(""), [G, X] = s(!1), _ = Date.now() / 1e3, V = p.filter(($) => xt($, _)).length, b = G ? p : p.filter(($) => !xt($, _)), d = k === "all" ? b : k === je ? b.filter(ot) : b.filter(($) => $.status === k), C = (k !== "running" || v === "all" ? d : v === "working" ? d.filter(($) => $.live === "working") : d.filter(($) => !!$.live && $.live !== "working")).filter(($) => !Y.trim() || $.title.toLowerCase().includes(Y.trim().toLowerCase())).sort(($, ce) => wt(ce) - wt($)), O = C.find(($) => $.id === re) ?? C[0] ?? null, ne = ($) => {
    $.preventDefault(), !(!I.trim() || f) && m(async () => {
      await i.post(`${E}/todos`, { title: I, description: se, jira_key: Z, project: a }), Q(""), H(""), te(""), B(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ n(le, { children: [
    r && N && /* @__PURE__ */ e(
      Bn,
      {
        api: i,
        run: m,
        project: N,
        home: h,
        taskCount: p.length,
        onClose: () => y(!1),
        onMoved: D,
        onDeleted: g
      }
    ),
    /* @__PURE__ */ n("div", { ref: ie, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: g, children: t("← All projects") }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: w }, children: [
        N != null && N.icon ? `${N.icon} ` : "",
        S
      ] }),
      a !== de && /* @__PURE__ */ e("span", { className: "muted", children: $e(a, h) }),
      x && /* @__PURE__ */ n("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      a !== de && ee && ee.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: ee.credits.toFixed(2), sessions: ee.sessions }) }),
      a !== de && N && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => y(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ n("div", { className: "pp-layout", children: [
      /* @__PURE__ */ n("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Jt, { todos: p }),
        /* @__PURE__ */ e("input", { className: "search", value: Y, onChange: ($) => oe($.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(ue, { label: t("All"), count: b.length, on: k === "all", color: "#e8e8ea", onClick: () => {
            q("all"), T("all");
          } }),
          ut.map(($) => /* @__PURE__ */ e(
            ue,
            {
              label: t(Oe[$]),
              count: b.filter((ce) => ce.status === $).length,
              on: k === $,
              color: ze[$],
              onClick: () => {
                q($), T("all");
              }
            },
            $
          )),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Not delivered"),
              count: b.filter(ot).length,
              color: mt.unpushed,
              on: k === je,
              onClick: () => {
                q(je), T("all");
              }
            }
          ),
          (V > 0 || G) && /* @__PURE__ */ e(
            ue,
            {
              label: t("Show cancelled"),
              count: V,
              color: ze.cancelled,
              on: G,
              onClick: () => X(!G)
            }
          )
        ] }),
        k === "running" && /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(ue, { label: t("All"), count: d.length, on: v === "all", color: "#e8e8ea", onClick: () => T("all") }),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Thinking"),
              count: d.filter(($) => $.live === "working").length,
              on: v === "working",
              color: Ie.working,
              onClick: () => T("working")
            }
          ),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Waiting for you"),
              count: d.filter(($) => !!$.live && $.live !== "working").length,
              on: v === "attention",
              color: Ie.idle,
              onClick: () => T("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(A, { primary: !0, onClick: () => B(!L), children: t(L ? "Close" : "New task") }),
        L && /* @__PURE__ */ n("form", { onSubmit: ne, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: I, onChange: ($) => Q($.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: ($) => H($.target.value) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: Z, onChange: ($) => te($.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !I.trim() || f, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ n("div", { className: "tlist", children: [
          C.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: p.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          C.map(($) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `tcard${(O == null ? void 0 : O.id) === $.id ? " sel" : ""}`,
              style: { "--accent": w || "#6c9fff" },
              onClick: () => J($.id),
              children: [
                /* @__PURE__ */ n("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(ft, { todo: $ }),
                  $.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: $.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: $.title })
              ]
            },
            $.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: O ? /* @__PURE__ */ e(qn, { todo: O, open: !0, detail: !0, onToggle: () => {
      }, projects: o, busy: f, run: m, api: i, navigate: j, siblings: p }, O.id) : /* @__PURE__ */ e(_t, { title: p.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function qn(l) {
  var Fe;
  const t = he(), { todo: a, open: p, onToggle: o, projects: h, busy: f, run: m, api: i, navigate: j, detail: g, siblings: D } = l, [P, z] = s(""), [x, N] = s(null), r = a.worktree_path ?? "";
  M(() => {
    if (!g || !r) {
      N(null);
      return;
    }
    let u = !0;
    return i.get(`${E}/todos/${a.id}/worktree`).then((pe) => {
      u && N(pe);
    }).catch(() => {
    }), () => {
      u = !1;
    };
  }, [g, a.id, r, a.status, a.version, i]);
  const y = Ve(), [S, w] = s(!1), [k, q] = s(a.blocked_reason), [v, T] = s(!1), [L, B] = s(a.title), [I, Q] = s(a.description), [se, H] = s(a.jira_key), [Z, te] = s(a.draft_description || a.description), [re, J] = s(!1), [ie, ee] = s((a.draft_acceptance ?? []).join(`
`)), [F, Y] = s(!1), [oe, G] = s(""), [X, _] = s(!1), [V, b] = s(""), [d, K] = s(""), [C, O] = s(""), [ne, $] = s(!1), ce = $t(Bt);
  M(() => {
    te(a.draft_description || a.description);
  }, [a.draft_description, a.description]), M(() => {
    ee((a.draft_acceptance ?? []).join(`
`));
  }, [a.draft_acceptance]), M(() => {
    const u = (a.status === "done" || a.status === "blocked") && (!a.seen_at || (a.updated_at ?? 0) > a.seen_at);
    g && u && i.post(`${E}/todos/${a.id}/seen`, {}).catch(() => {
    });
  }, [g, a.id, a.status, a.updated_at, a.seen_at, i]);
  const ge = (u, pe = {}) => m(() => i.post(`${E}/todos/${a.id}/status`, { version: a.version, status: u, ...pe }), t("Status updated")), be = (u) => {
    if (u === "blocked") {
      w(!0);
      return;
    }
    w(!1), ge(u);
  }, U = (u) => {
    u.preventDefault(), k.trim() && (w(!1), ge("blocked", { reason: k }));
  }, ve = (u) => {
    $(!1), u !== a.project && m(() => i.patch(`${E}/todos/${a.id}`, { version: a.version, project: u }), t("Task moved"));
  }, Ce = (u) => {
    u.preventDefault(), !(!L.trim() || f) && m(async () => {
      await i.patch(`${E}/todos/${a.id}`, { version: a.version, title: L, description: I, jira_key: se }), T(!1);
    }, t("Saved"));
  }, Ye = (u) => {
    u.preventDefault(), !(!d.trim() || f) && m(async () => {
      await i.post(`${E}/todos/${a.id}/notes`, { text: d }), K("");
    }, t("Note added"));
  }, Le = (u) => {
    u.preventDefault(), !(!P.trim() || f) && m(async () => {
      await i.post(`${E}/todos/${a.id}/reply`, { version: a.version, text: P }), z("");
    }, t("Reply sent"));
  }, ke = () => {
    const u = Z.trim();
    if (!u || f) return;
    const pe = ie.split(`
`).map((We) => We.trim()).filter(Boolean);
    m(() => i.post(`${E}/todos/${a.id}/approve`, { description: u, acceptance: pe }), t("Description approved")), J(!1);
  }, Ge = (u) => {
    u.preventDefault();
    const pe = oe.split(`
`).map((We) => We.trim()).filter(Boolean);
    m(() => i.patch(`${E}/todos/${a.id}`, { version: a.version, acceptance: pe }), t("Saved")), Y(!1);
  }, Ae = (u) => {
    u.preventDefault(), V.trim() && (_(!1), m(() => i.post(`${E}/todos/${a.id}/force-done`, { version: a.version, reason: V }), t("Closed without the check")), b(""));
  }, Me = !!a.description && a.status !== "running", [me, Be] = s(null);
  M(() => {
    if (!p || !a.launched_session_id) return;
    let u = !0;
    return i.get(`${E}/todos/${a.id}/usage`).then((pe) => {
      u && Be(pe);
    }).catch(() => {
      u && Be({ available: !1 });
    }), () => {
      u = !1;
    };
  }, [p, a.id, a.launched_session_id]);
  const [c, W] = s(null);
  M(() => {
    if (g || !p || !a.launched_session_id) return;
    let u = !0;
    const pe = () => i.get(`${E}/todos/${a.id}/session`).then((Vt) => {
      u && W(Vt.turns ?? []);
    }).catch(() => {
      u && W([]);
    });
    pe();
    const We = setInterval(() => void pe(), 1e4);
    return () => {
      u = !1, clearInterval(We);
    };
  }, [p, g, a.id, a.launched_session_id, a.live, i]);
  const R = h.find((u) => u.path === a.project), ye = (R == null ? void 0 : R.name) ?? (a.project ? a.project : t("Standalone"));
  return /* @__PURE__ */ n("div", { className: "row", children: [
    !g && /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: o, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(ft, { todo: a }) }),
      /* @__PURE__ */ e(kt, { todo: a, api: i }),
      /* @__PURE__ */ e("span", { className: "title", onClick: o, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: o,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: a.summary ? t("Summary: {summary}", { summary: a.summary }) : a.description ? a.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (R == null ? void 0 : R.color) || "#aab0bb", borderColor: (R == null ? void 0 : R.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        R != null && R.icon ? `${R.icon} ` : "",
        ye
      ] }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => j(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: o, children: t(p ? "collapse" : "details") })
    ] }),
    g && /* @__PURE__ */ n("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: a.title }),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ e(kt, { todo: a, api: i, interactive: !0 }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => j(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (p || g) && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        a.live && /* @__PURE__ */ n("div", { style: { color: Ie[a.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(lt[a.live])
        ] }),
        a.live === "stalled" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "sessbtn",
            title: t("Stops the turn that runs in the session. The task keeps its status."),
            onClick: () => void m(() => i.post(`${E}/todos/${a.id}/stop`, {}), t("Turn stopped")),
            children: t("Stop turn")
          }
        ),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ut.filter((u) => u !== "verifying" || a.status === "verifying").map((u) => /* @__PURE__ */ e(
          ue,
          {
            label: t(Oe[u]),
            on: a.status === u,
            color: ze[u],
            disabled: f,
            onClick: () => be(u)
          },
          u
        )) }),
        a.status === "verifying" && /* @__PURE__ */ n("div", { className: "muted", children: [
          /* @__PURE__ */ e("span", { style: { display: "inline-block", animation: "tdb-spin 1s linear infinite" }, children: "◌" }),
          " ",
          t("Checking the acceptance criteria…")
        ] }),
        a.status !== "done" && a.status !== "cancelled" && (X ? /* @__PURE__ */ n("form", { onSubmit: Ae, style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1, minWidth: 200 },
              value: V,
              onChange: (u) => b(u.target.value),
              placeholder: t("Why it is closed without the check")
            }
          ),
          /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !V.trim() || f, children: t("Close without the check") }),
          /* @__PURE__ */ e(A, { onClick: () => _(!1), children: t("Cancel") })
        ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => _(!0), children: t("Close by force") }) })),
        S && /* @__PURE__ */ n("form", { onSubmit: U, style: { display: "flex", gap: 8 }, children: [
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
          /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !k.trim() || f, children: t("Block") }),
          /* @__PURE__ */ e(A, { onClick: () => w(!1), children: t("Cancel") })
        ] }),
        a.blocked_reason && a.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: a.blocked_reason }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(ue, { label: t("Standalone tasks"), on: a.project === de, disabled: f, onClick: () => ve(de) }),
          h.map((u) => /* @__PURE__ */ e(ue, { label: u.name, on: a.project === u.path, disabled: f, onClick: () => ve(u.path) }, u.path)),
          !ne && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => $(!0), children: t("move…") })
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
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(A, { onClick: () => {
          var u;
          (u = navigator.clipboard) == null || u.writeText(a.summary), y(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        v ? /* @__PURE__ */ n("form", { onSubmit: Ce, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: L, onChange: (u) => B(u.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: I, onChange: (u) => Q(u.target.value) }),
          /* @__PURE__ */ e("input", { value: se, onChange: (u) => H(u.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: !L.trim() || f, children: t("Save") }),
            /* @__PURE__ */ e(A, { onClick: () => T(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(le, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: a.description ? /* @__PURE__ */ e(Ke, { content: a.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            B(a.title), Q(a.description), H(a.jira_key), T(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria") }),
        F ? /* @__PURE__ */ n("form", { onSubmit: Ge, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("textarea", { rows: 4, value: oe, onChange: (u) => G(u.target.value), placeholder: t("One criterion per line") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(A, { primary: !0, type: "submit", disabled: f, children: t("Save") }),
            /* @__PURE__ */ e(A, { onClick: () => Y(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(le, { children: [
          (a.acceptance ?? []).length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No criteria yet: done needs them, or close the task by force.") }) : /* @__PURE__ */ e("ol", { style: { margin: 0, paddingLeft: 20, display: "grid", gap: 3 }, children: (a.acceptance ?? []).map((u, pe) => /* @__PURE__ */ e("li", { style: { overflowWrap: "anywhere" }, children: u }, pe)) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            G((a.acceptance ?? []).join(`
`)), Y(!0);
          }, children: t("edit") }) })
        ] }),
        a.verdict && /* @__PURE__ */ e($n, { verdict: a.verdict })
      ] }),
      !a.description || re || a.draft_description ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: Z, onChange: (u) => te(u.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria (one per line)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ie, onChange: (u) => ee(u.target.value), placeholder: t("One criterion per line") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(A, { onClick: () => void m(() => i.post(`${E}/todos/${a.id}/generate`, {}), t("Draft ready")), disabled: f, children: t("Generate") }),
          /* @__PURE__ */ e(A, { primary: !0, onClick: ke, disabled: f || !Z.trim(), children: t("Approve description") }),
          re && /* @__PURE__ */ e(A, { onClick: () => J(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        te(a.description), J(!0);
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
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: d, onChange: (u) => K(u.target.value) }),
          /* @__PURE__ */ e(A, { type: "submit", disabled: !d.trim() || f, children: t("Add") })
        ] })
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          a.live ? /* @__PURE__ */ n("span", { style: { color: Ie[a.live] }, children: [
            "● ",
            t(lt[a.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(Oe[a.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => j(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`), children: t("Open session →") })
        ] }),
        a.status === "blocked" && /* @__PURE__ */ n("form", { onSubmit: Le, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: P, onChange: (u) => z(u.target.value) }),
          /* @__PURE__ */ e(A, { type: "submit", primary: !0, disabled: !P.trim() || f, children: t("Reply to the agent →") })
        ] }),
        g && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(Nt, { slotKey: a.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (u) => ce(u) }) }),
        (a.sessions ?? []).length > 1 && /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (a.sessions ?? []).slice(0, -1).reverse().map((u) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => j(`/chat?sid=${encodeURIComponent(u.key)}`),
              children: new Date(u.at * 1e3).toLocaleString()
            },
            u.key
          ))
        ] }),
        !g && c && c.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !g && (c ?? []).slice(-3).map((u, pe) => /* @__PURE__ */ n("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: u.time ? new Date(u.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: u.prompt }),
          u.reply && /* @__PURE__ */ e("div", { className: "ta", children: u.reply })
        ] }, pe))
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        me != null && me.available ? /* @__PURE__ */ n("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (me.credits ?? 0).toFixed(2),
            turns: me.turns ?? 0,
            steps: me.steps ?? 0,
            minutes: Math.round((me.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (me.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(me ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !a.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            A,
            {
              primary: !0,
              disabled: f || !Me,
              onClick: () => void m(() => i.post(`${E}/todos/${a.id}/launch`, {}), t("Session launched")),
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
              checked: (a.trust ?? ((Fe = R == null ? void 0 : R.playbook) == null ? void 0 : Fe.default_trust) ?? !0) !== !1,
              disabled: f,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (u) => void m(() => i.patch(`${E}/todos/${a.id}`, { version: a.version, trust: u.target.checked }), t("Saved"))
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
              onChange: (u) => void m(() => i.patch(`${E}/todos/${a.id}`, { version: a.version, worktree: u.target.checked }), t("Saved"))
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
              A,
              {
                primary: !0,
                disabled: f || a.status !== "done" || !(x != null && x.exists) || !!(x != null && x.dirty),
                onClick: () => void m(() => i.post(`${E}/todos/${a.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              A,
              {
                disabled: f || a.status === "running" || !(x != null && x.exists),
                onClick: () => void m(() => i.post(`${E}/todos/${a.id}/worktree/remove`, {}), t("Worktree removed")),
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
              onChange: (u) => void m(() => i.patch(`${E}/todos/${a.id}`, { version: a.version, after: u.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (D ?? []).filter((u) => u.project === a.project && u.id !== a.id).map((u) => /* @__PURE__ */ e("option", { value: u.id, children: u.title }, u.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: C, onChange: (u) => O(u.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            A,
            {
              disabled: f || !C,
              onClick: () => void m(() => i.post(`${E}/todos/${a.id}/schedule`, { at: C || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          a.scheduled_at && /* @__PURE__ */ n(le, { children: [
            /* @__PURE__ */ e("span", { children: new Date(a.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => i.post(`${E}/todos/${a.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => i.del(`${E}/todos/${a.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Yn as default
};
