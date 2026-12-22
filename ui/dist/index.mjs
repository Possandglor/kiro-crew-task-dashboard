import { jsxs as n, jsx as e, Fragment as ne } from "react/jsx-runtime";
import { ChatEmbed as kt, useAppApi as Nt, useNotify as ot, useNavigate as Ct, useNavBadge as St, useAppInfo as Jt } from "@kirocrew/app-sdk";
import { Btn as O, Modal as Se, MarkdownRenderer as Ke, EmptyState as Tt } from "@kirocrew/app-sdk/ui";
import { createContext as Pt, useContext as Je, useState as c, useEffect as L, useMemo as xe, useRef as dt, useCallback as Te } from "react";
import { FolderOpen as nt, Brain as _t, Sparkles as Re, Plus as Ie, Sliders as Dt, RotateCcw as qe, Loader2 as Gt, CheckCircle2 as jt, AlertCircle as Ue, Ban as Vt, Clock as Yt, Layers as Qt, Terminal as Xt, ChevronRight as Zt, X as ct, Eye as en, MessageSquare as Rt, Pencil as $t, Check as Ot, Copy as At, ExternalLink as mt, Trash2 as zt, Search as tn, Workflow as nn, Play as an, Square as rn, ArrowRight as sn } from "lucide-react";
const pt = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], ln = {
  uk: {
    "Your check": "Ваша перевірка",
    "A criterion is not done: fix it, then check again.": "Один із критеріїв не виконано: виправте і перевірте ще раз.",
    "The reviewer could not check these. Check them yourself, then confirm or check again.": "Ревізор не зміг перевірити ці критерії. Перевірте їх самі, далі підтвердіть або перевірте ще раз.",
    "Confirm: the criteria are done": "Підтвердити: критерії виконано",
    "Check again": "Перевірити ще раз",
    "Check started": "Перевірку запущено",
    "Closed after your confirmation": "Закрито після вашого підтвердження",
    "Confirmed by you": "Підтверджено вами",
    "Closed by hand": "Закрито вручну",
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
    "Show cancelled": "Показати скасовані"
  },
  ru: {
    "Your check": "Ваша проверка",
    "A criterion is not done: fix it, then check again.": "Один из критериев не выполнен: исправьте и проверьте ещё раз.",
    "The reviewer could not check these. Check them yourself, then confirm or check again.": "Ревизор не смог проверить эти критерии. Проверьте их сами, затем подтвердите или проверьте ещё раз.",
    "Confirm: the criteria are done": "Подтвердить: критерии выполнены",
    "Check again": "Проверить ещё раз",
    "Check started": "Проверка запущена",
    "Closed after your confirmation": "Закрыто после вашего подтверждения",
    "Confirmed by you": "Подтверждено вами",
    "Closed by hand": "Закрыто вручную",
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
    "Show cancelled": "Показать отменённые"
  }
};
function Et(r, t, a) {
  const o = r === "en" ? void 0 : ln[r];
  let h = (o == null ? void 0 : o[t]) ?? t;
  if (a) for (const [d, p] of Object.entries(a)) h = h.split(`{${d}}`).join(String(p));
  return h;
}
const Ge = Pt({ lang: "en", t: (r, t) => Et("en", r, t) });
function fe() {
  return Je(Ge).t;
}
const on = {
  uk: {
    Draft: "Чернетка",
    Planning: "Планування",
    "Ready to run": "Готовий до запуску",
    Running: "Виконується",
    "Waiting for approval": "Очікує підтвердження",
    Done: "Виконано",
    Failed: "Помилка",
    Interrupted: "Перервано",
    Stopped: "Зупинено",
    Pending: "Очікує",
    Skipped: "Пропущено",
    "home folder": "домашня папка",
    "just now": "щойно",
    "Plan created, planner started": "План створено, планувальник запущено",
    "Draft created": "Чернетку створено",
    "Step added": "Крок додано",
    "Step saved": "Крок збережено",
    "Step deleted": "Крок видалено",
    "Pipeline restarted from the selected step": "Конвеєр перезапущено з вибраного кроку",
    "Pipeline restarted": "Конвеєр запущено знову",
    "Plan description updated": "Опис плану оновлено",
    "Results path copied": "Шлях до результатів скопійовано",
    "Back to plans": "Повернутися до планів",
    "Settings and prompts": "Налаштування та промпти",
    "New plan": "Новий план",
    "Settings sections": "Розділи налаштувань",
    "All sections": "Усі розділи",
    "Run settings": "Параметри запуску",
    "Planner prompt": "Промпт планувальника",
    "Step prompt": "Промпт кроку",
    "Analysis prompt": "Промпт аналізу",
    changed: "змінено",
    "← Back to plans": "← Повернутися до планів",
    "Search plan or folder…": "Пошук плану або папки…",
    "Clear search": "Очистити пошук",
    All: "Усі",
    "In progress": "У роботі",
    Finished: "Завершено",
    Problems: "Збої",
    "No plans yet. Press «New plan» to create the first pipeline.": "Планів ще немає. Натисніть «Новий план», щоб створити перший конвеєр.",
    "Nothing matches the filter.": "За фільтром нічого не знайдено.",
    cr: "кр",
    "Pick a plan on the left or start a new pipeline": "Оберіть план ліворуч або запустіть новий конвеєр",
    "Flowline splits a complex task into independent stages, runs them in parallel in Kiro sessions and builds a verifiable report.": "Flowline розбиває складне завдання на незалежні етапи, виконує їх паралельно в сесіях Kiro і збирає перевірюваний звіт.",
    "Create a new plan": "Створити новий план",
    "Active sessions:": "Активних сесій:",
    "Edit the title, goal or project folder": "Змінити назву, ціль або папку проєкту",
    Edit: "Змінити",
    "Obsidian connected": "Obsidian підключено",
    "No Obsidian": "Без Obsidian",
    "Total cr.": "Усього кр.",
    Plan: "План",
    Steps: "Кроки",
    "Artifacts and report.md:": "Артефакти і report.md:",
    Copied: "Скопійовано",
    "Copy path": "Копіювати шлях",
    "Planner started": "Планувальник запущено",
    "Build plan": "Скласти план",
    "Run resumed": "Виконання продовжено",
    "Pipeline started": "Конвеєр запущено",
    "Resume unfinished": "Продовжити незавершені",
    "Run pipeline": "Запустити конвеєр",
    "Run again": "Запустити знову",
    "Restart from scratch": "Перезапустити з нуля",
    "Planner restarted": "Планувальник перезапущено",
    "Rebuild plan": "Перебудувати план",
    "Pipeline stopped": "Конвеєр зупинено",
    "Stop run": "Зупинити виконання",
    "Open a persistent chat session with the report.md path and the criteria of all steps": "Відкрити постійну сесію чату зі шляхом до report.md і критеріями всіх кроків",
    "Analysis in chat": "Аналіз у чаті",
    Delete: "Видалити",
    "Delete plan?": "Видалити план?",
    Cancel: "Скасувати",
    "Plan deleted": "План видалено",
    "Delete plan": "Видалити план",
    "will be removed from the Flowline list. Persistent sessions created in Kiro Crew are kept.": "буде видалено зі списку Flowline. Створені постійні сесії в Kiro Crew збережуться.",
    "Run all steps from the start?": "Запустити всі кроки з початку?",
    "Reset and run": "Скинути й запустити",
    "Plan settings": "Параметри плану",
    Save: "Зберегти",
    "Plan name": "Назва плану",
    "Goal / request": "Ціль / запит",
    "Project working folder": "Робоча папка проєкту",
    "Empty means the home folder (~)": "Порожньо — домашня папка (~)",
    "Credit limit (0 — no limit)": "Ліміт кредитів (0 — без ліміту)",
    "Use Obsidian notes when planning": "Враховувати нотатки Obsidian під час планування",
    "New pipeline": "Новий конвеєр",
    "What task should be broken down and carried out?": "Яку задачу треба розібрати й виконати?",
    "Describe the goal and the context. The Kiro planner will build a parallel graph of steps with acceptance criteria.": "Опишіть ціль і контекст. Планувальник Kiro збере паралельний граф кроків із критеріями готовності.",
    "Goal and request details": "Ціль і деталі запиту",
    "For example: find out why the lambdas process requests slowly in prod, check the pollers, memory and cold starts, and put together a report with numbers": "Наприклад: з’ясувати, чому лямбди повільно обробляють заявки в проді, перевірити поллери, пам’ять, холодні старти та скласти звіт із цифрами",
    "Tip: press": "Порада: натисніть",
    "to create and start the planner right away.": "щоб одразу створити й запустити планувальник.",
    "Short name (optional)": "Коротка назва (необов’язково)",
    "Filled in from the first line of the goal": "Підставиться з першого рядка цілі",
    "Recent folders:": "Нещодавні папки:",
    "Connect the Obsidian knowledge base and MCP knowledge": "Підключити базу знань Obsidian і MCP-знання",
    "The planner will first find relevant notes and take the architecture and runbooks into account.": "Планувальник заздалегідь знайде релевантні нотатки й врахує архітектуру та ранбуки.",
    "Create and plan": "Створити й скласти план",
    "Save as draft": "Зберегти як чернетку",
    "Builds the step DAG as JSON. The JSON response schema must not be changed.": "Формує DAG кроків у форматі JSON. Схему JSON-відповіді змінювати не можна.",
    "Step executor prompt": "Промпт виконавця кроку",
    "Runs in a separate Kiro session for each ready step.": "Запускається в окремій сесії Kiro для кожного готового кроку.",
    "Final analysis prompt in chat": "Промпт фінального аналізу в чаті",
    "First message when the interactive review of results opens.": "Перше повідомлення під час відкриття інтерактивного розбору результатів.",
    "Run settings saved": "Параметри виконання збережено",
    "Default prompt restored": "Повернуто стандартний промпт",
    "Prompt saved": "Промпт збережено",
    "Pipeline run settings": "Параметри виконання конвеєра",
    "Applied to all new runs and next steps without restarting Kiro Crew.": "Застосовуються до всіх нових запусків і наступних кроків без перезапуску Kiro Crew.",
    "Parallel steps (1–8)": "Паралельних кроків (1–8)",
    "Retries of a failed step (0–3)": "Повторів кроку, що впав (0–3)",
    "Step reply timeout, sec (60–7200)": "Таймаут відповіді кроку, с (60–7200)",
    "Obsidian vault path": "Шлях до сховища Obsidian",
    "Temporary sessions (auto-clean the chat sidebar)": "Тимчасові сесії (автоочищення бічної панелі чатів)",
    "Delete the planner and step technical sessions right after the report is saved. The credit log is kept in full.": "Видаляти технічні сесії планувальника й кроків одразу після збереження звіту. Облік кредитів у журналі повністю зберігається.",
    "The planner runs with trust": "Планувальник працює з trust",
    "Save settings": "Зберегти налаштування",
    default: "стандартний",
    custom: "власний",
    "Placeholders (click to copy):": "Плейсхолдери (клік копіює):",
    "Save prompt": "Зберегти промпт",
    "Discard changes": "Скасувати зміни",
    "Reset to default": "Скинути до стандартного",
    "Restore the default prompt?": "Повернути стандартний промпт?",
    "Reset prompt": "Скинути промпт",
    "The custom prompt file will be deleted, and Flowline will return to the built-in default template.": "Власний файл промпта буде видалено, і Flowline повернеться до вбудованого шаблону за замовчуванням.",
    "Pipeline by stage": "Конвеєр за етапами",
    "Steps within one stage are independent and run in parallel. Click a card to highlight its links and open the report.": "Кроки в межах одного етапу незалежні й виконуються паралельно. Натисніть картку, щоб підсвітити зв’язки й відкрити звіт.",
    Step: "Крок",
    "Display mode": "Режим відображення",
    Graph: "Граф",
    List: "Список",
    "No plan steps yet": "Кроків плану ще немає",
    "Start the planner so the AI breaks the goal into independent parallel stages, or add steps by hand.": "Запустіть планувальник, щоб ШІ розклав ціль на незалежні паралельні етапи, або додайте кроки вручну.",
    "Add step by hand": "Додати крок вручну",
    Stage: "Етап",
    parallel: "паралельно",
    "← input": "← вхідний",
    "→ waits for it": "→ чекає на нього",
    start: "старт",
    "Input steps (what the selected step depends on)": "Вхідні кроки (від чого залежить обраний)",
    "Next steps (what waits for the selected step)": "Наступні кроки (що чекає на обраний)",
    "Clear selection (Esc)": "Зняти виділення (Esc)",
    "independent start": "незалежний старт",
    "✓ criterion set": "✓ критерій задано",
    "Step report copied": "Звіт кроку скопійовано",
    "Attempts:": "Спроб:",
    Overview: "Огляд",
    "Session ●": "Сесія ●",
    Session: "Сесія",
    Editing: "Редагування",
    "Restart this step and all steps that depend on it": "Перезапустити цей крок і всі кроки, що від нього залежать",
    "Restart step": "Перезапустити крок",
    "Close panel (Esc)": "Закрити панель (Esc)",
    "Waits for:": "Чекає на:",
    "nothing (starts in stage 1)": "нічого (стартує на 1-му етапі)",
    "Unlocks:": "Відкриває:",
    "final step of the branch": "фінальний крок гілки",
    "Step task": "Завдання кроку",
    "Acceptance criterion": "Критерій готовності",
    "The session needs attention": "Сесія потребує уваги",
    "Open session": "Відкрити сесію",
    "Execution error": "Помилка виконання",
    "Agent report": "Звіт агента",
    Copy: "Копіювати",
    "Wide view": "Широкий вигляд",
    "The step is running now. Open the «Session ●» tab to watch the progress in real time.": "Крок зараз виконує агент. Відкрийте вкладку «Сесія ●», щоб стежити за ходом роботи в реальному часі.",
    "The report is still empty: the step has not run yet.": "Звіт поки порожній — крок ще не виконувався.",
    "Open in the Chats section": "Відкрити в розділі Чати",
    "Note: if «Temporary sessions» is enabled in the settings, the session is deleted automatically after the reply is received (the final report is kept in the «Overview» tab).": "Примітка: якщо в налаштуваннях увімкнено «Тимчасові сесії», сесія автоматично видаляється після отримання відповіді (підсумковий звіт зберігається у вкладці «Огляд»).",
    "Step name": "Назва кроку",
    "Short, clear action": "Коротка зрозуміла дія",
    "Detailed task for the agent": "Докладне завдання для агента",
    "What exactly to do, and which files, services or commands to check": "Що саме зробити, які файли, сервіси чи команди перевірити",
    "Check criterion (Definition of Done)": "Критерій перевірки (Definition of Done)",
    "How the agent and the reviewer will know the step is done well and without gaps": "Як агент і рев’ювер зрозуміють, що крок виконано якісно й без пропусків",
    "Input dependencies (which steps the result is needed from)": "Вхідні залежності (від яких кроків потрібен результат)",
    "The plan has no other steps yet": "У плані поки немає інших кроків",
    "trust: no permission prompts": "trust: без запитів дозволів",
    "Save changes": "Зберегти зміни",
    "Delete step": "Видалити крок",
    "Copy Markdown": "Копіювати Markdown",
    Close: "Закрити",
    "will be removed from the plan, and links to it in the dependencies of other steps will be cleared automatically.": "буде видалено з плану, а посилання на нього в залежностях інших кроків буде очищено автоматично.",
    "The status of the next steps will be reset to «Pending», and the other completed steps keep their results:": "Статус наступних кроків буде скинуто на «Очікує», а решта виконаних кроків збережуть свої результати:",
    "Variable {token} copied": "Змінну {token} скопійовано",
    "Attempts: {n}": "Спроб: {n}",
    "Attempt {n}": "Спроба {n}",
    "Delete step №{id}?": "Видалити крок №{id}?",
    "Restart from step №{id}?": "Перезапустити з кроку №{id}?",
    "New step {n}": "Новий крок {n}",
    "Finished {done} of {total}": "Завершено {done} з {total}",
    "All {n} plan steps will go to the «Pending» status and the pipeline will run them again from the first stage.": "Усі кроки плану ({n}) перейдуть у статус «Очікує», а конвеєр виконає їх знову з першого етапу.",
    "{n} min ago": "{n} хв тому",
    "{n} h ago": "{n} год тому",
    "Stages: {n}": "Етапи: {n}",
    "Steps: {n}": "Кроки: {n}"
  },
  ru: {
    Draft: "Черновик",
    Planning: "Планирование",
    "Ready to run": "Готов к запуску",
    Running: "Выполняется",
    "Waiting for approval": "Ждёт подтверждения",
    Done: "Выполнено",
    Failed: "Ошибка",
    Interrupted: "Прервано",
    Stopped: "Остановлено",
    Pending: "Ожидает",
    Skipped: "Пропущен",
    "home folder": "домашняя папка",
    "just now": "только что",
    "Plan created, planner started": "План создан, планировщик запущен",
    "Draft created": "Черновик создан",
    "Step added": "Шаг добавлен",
    "Step saved": "Шаг сохранён",
    "Step deleted": "Шаг удалён",
    "Pipeline restarted from the selected step": "Конвейер перезапущен с выбранного шага",
    "Pipeline restarted": "Конвейер запущен заново",
    "Plan description updated": "Описание плана обновлено",
    "Results path copied": "Путь к результатам скопирован",
    "Back to plans": "Вернуться к планам",
    "Settings and prompts": "Настройки и промпты",
    "New plan": "Новый план",
    "Settings sections": "Разделы настроек",
    "All sections": "Все разделы",
    "Run settings": "Параметры запуска",
    "Planner prompt": "Промпт планировщика",
    "Step prompt": "Промпт шага",
    "Analysis prompt": "Промпт анализа",
    changed: "изменён",
    "← Back to plans": "← Вернуться к планам",
    "Search plan or folder…": "Поиск плана или папки…",
    "Clear search": "Очистить поиск",
    All: "Все",
    "In progress": "В работе",
    Finished: "Готово",
    Problems: "Сбои",
    "No plans yet. Press «New plan» to create the first pipeline.": "Планов пока нет. Нажми «Новый план», чтобы создать первый конвейер.",
    "Nothing matches the filter.": "По фильтру ничего не найдено.",
    cr: "кр",
    "Pick a plan on the left or start a new pipeline": "Выбери план слева или запусти новый конвейер",
    "Flowline splits a complex task into independent stages, runs them in parallel in Kiro sessions and builds a verifiable report.": "Flowline разбивает сложную задачу на независимые этапы, выполняет их параллельно в сессиях Kiro и собирает проверяемый отчёт.",
    "Create a new plan": "Создать новый план",
    "Active sessions:": "активно сессий:",
    "Edit the title, goal or project folder": "Изменить название, цель или папку проекта",
    Edit: "Изменить",
    "Obsidian connected": "Obsidian подключён",
    "No Obsidian": "Без Obsidian",
    "Total cr.": "Всего кр.",
    Plan: "План",
    Steps: "Шаги",
    "Artifacts and report.md:": "Артефакты и report.md:",
    Copied: "Скопировано",
    "Copy path": "Копировать путь",
    "Planner started": "Планировщик запущен",
    "Build plan": "Составить план",
    "Run resumed": "Выполнение продолжено",
    "Pipeline started": "Конвейер запущен",
    "Resume unfinished": "Продолжить незавершённые",
    "Run pipeline": "Запустить конвейер",
    "Run again": "Запустить заново",
    "Restart from scratch": "Перезапустить с нуля",
    "Planner restarted": "Планировщик перезапущен",
    "Rebuild plan": "Пересобрать план",
    "Pipeline stopped": "Конвейер остановлен",
    "Stop run": "Остановить выполнение",
    "Open a persistent chat session with the report.md path and the criteria of all steps": "Открыть постоянную сессию чата с путём к report.md и критериями всех шагов",
    "Analysis in chat": "Анализ в чате",
    Delete: "Удалить",
    "Delete plan?": "Удалить план?",
    Cancel: "Отмена",
    "Plan deleted": "План удалён",
    "Delete plan": "Удалить план",
    "will be removed from the Flowline list. Persistent sessions created in Kiro Crew are kept.": "будет удалён из списка Flowline. Созданные постоянные сессии в Kiro Crew сохранятся.",
    "Run all steps from the start?": "Запустить все шаги с начала?",
    "Reset and run": "Сбросить и запустить",
    "Plan settings": "Параметры плана",
    Save: "Сохранить",
    "Plan name": "Название плана",
    "Goal / request": "Цель / запрос",
    "Project working folder": "Рабочая папка проекта",
    "Empty means the home folder (~)": "Пусто — домашняя папка (~)",
    "Credit limit (0 — no limit)": "Лимит кредитов (0 — без лимита)",
    "Use Obsidian notes when planning": "Учитывать заметки Obsidian при планировании",
    "New pipeline": "Новый конвейер",
    "What task should be broken down and carried out?": "Какую задачу нужно разобрать и выполнить?",
    "Describe the goal and the context. The Kiro planner will build a parallel graph of steps with acceptance criteria.": "Опиши цель и контекст. Планировщик Kiro соберёт параллельный граф шагов с критериями готовности.",
    "Goal and request details": "Цель и детали запроса",
    "For example: find out why the lambdas process requests slowly in prod, check the pollers, memory and cold starts, and put together a report with numbers": "Например: проанализировать, почему лямбды долго обрабатывают заявки в проде, проверить поллеры, память, холодные старты и свести отчёт с цифрами",
    "Tip: press": "Совет: нажми",
    "to create and start the planner right away.": "чтобы сразу создать и запустить планировщик.",
    "Short name (optional)": "Короткое название (необязательно)",
    "Filled in from the first line of the goal": "Подставится из первой строки цели",
    "Recent folders:": "Недавние папки:",
    "Connect the Obsidian knowledge base and MCP knowledge": "Подключить базу знаний Obsidian и MCP-знания",
    "The planner will first find relevant notes and take the architecture and runbooks into account.": "Планировщик предварительно найдёт релевантные заметки и учтёт архитектуру и ранбуки.",
    "Create and plan": "Создать и составить план",
    "Save as draft": "Сохранить как черновик",
    "Builds the step DAG as JSON. The JSON response schema must not be changed.": "Формирует DAG шагов в формате JSON. Схему JSON-ответа менять нельзя.",
    "Step executor prompt": "Промпт исполнителя шага",
    "Runs in a separate Kiro session for each ready step.": "Запускается в отдельной сессии Kiro для каждого готового шага.",
    "Final analysis prompt in chat": "Промпт финального анализа в чате",
    "First message when the interactive review of results opens.": "Первое сообщение при открытии интерактивного разбора результатов.",
    "Run settings saved": "Параметры выполнения сохранены",
    "Default prompt restored": "Возвращён стандартный промпт",
    "Prompt saved": "Промпт сохранён",
    "Pipeline run settings": "Параметры выполнения конвейера",
    "Applied to all new runs and next steps without restarting Kiro Crew.": "Применяются ко всем новым запускам и следующим шагам без перезапуска Kiro Crew.",
    "Parallel steps (1–8)": "Параллельных шагов (1–8)",
    "Retries of a failed step (0–3)": "Повторов упавшего шага (0–3)",
    "Step reply timeout, sec (60–7200)": "Таймаут ответа шага, сек (60–7200)",
    "Obsidian vault path": "Путь к хранилищу Obsidian",
    "Temporary sessions (auto-clean the chat sidebar)": "Временные сессии (автоочистка сайдбара чатов)",
    "Delete the planner and step technical sessions right after the report is saved. The credit log is kept in full.": "Удалять технические сессии планировщика и шагов сразу после сохранения отчёта. Учёт кредитов в журнале полностью сохраняется.",
    "The planner runs with trust": "Планировщик работает с trust",
    "Save settings": "Сохранить настройки",
    default: "стандартный",
    custom: "кастомный",
    "Placeholders (click to copy):": "Плейсхолдеры (клик копирует):",
    "Save prompt": "Сохранить промпт",
    "Discard changes": "Отменить правки",
    "Reset to default": "Сбросить к стандартному",
    "Restore the default prompt?": "Вернуть стандартный промпт?",
    "Reset prompt": "Сбросить промпт",
    "The custom prompt file will be deleted, and Flowline will return to the built-in default template.": "Пользовательский файл промпта будет удалён, и Flowline вернётся к встроенному шаблону по умолчанию.",
    "Pipeline by stage": "Конвейер по этапам",
    "Steps within one stage are independent and run in parallel. Click a card to highlight its links and open the report.": "Шаги внутри одного этапа независимы и выполняются параллельно. Нажми на карточку, чтобы подсветить связи и открыть отчёт.",
    Step: "Шаг",
    "Display mode": "Режим отображения",
    Graph: "Граф",
    List: "Список",
    "No plan steps yet": "Шаги плана ещё не созданы",
    "Start the planner so the AI breaks the goal into independent parallel stages, or add steps by hand.": "Запусти планировщик, чтобы ИИ декомпозировал цель на независимые параллельные этапы, или добавь шаги вручную.",
    "Add step by hand": "Добавить шаг вручную",
    Stage: "Этап",
    parallel: "паралл.",
    "← input": "← входной",
    "→ waits for it": "→ ждёт его",
    start: "старт",
    "Input steps (what the selected step depends on)": "Входные шаги (от чего зависит выбранный)",
    "Next steps (what waits for the selected step)": "Следующие шаги (что ждёт выбранный)",
    "Clear selection (Esc)": "Снять выделение (Esc)",
    "independent start": "независимый старт",
    "✓ criterion set": "✓ критерий задан",
    "Step report copied": "Отчёт шага скопирован",
    "Attempts:": "попыток:",
    Overview: "Обзор",
    "Session ●": "Сессия ●",
    Session: "Сессия",
    Editing: "Правка",
    "Restart this step and all steps that depend on it": "Перезапустить этот шаг и все шаги, зависящие от него",
    "Restart step": "Перезапустить шаг",
    "Close panel (Esc)": "Закрыть панель (Esc)",
    "Waits for:": "Ждёт:",
    "nothing (starts in stage 1)": "ничего (стартует на 1-м этапе)",
    "Unlocks:": "Открывает:",
    "final step of the branch": "финальный шаг ветки",
    "Step task": "Задание шага",
    "Acceptance criterion": "Критерий готовности",
    "The session needs attention": "Требуется внимание в сессии",
    "Open session": "Открыть сессию",
    "Execution error": "Ошибка выполнения",
    "Agent report": "Отчёт агента",
    Copy: "Копировать",
    "Wide view": "Широкое окно",
    "The step is running now. Open the «Session ●» tab to watch the progress in real time.": "Шаг сейчас выполняется агентом. Открой вкладку «Сессия ●», чтобы наблюдать за ходом работы в реальном времени.",
    "The report is still empty: the step has not run yet.": "Отчёт пока пуст — шаг ещё не выполнялся.",
    "Open in the Chats section": "Открыть в разделе Чаты",
    "Note: if «Temporary sessions» is enabled in the settings, the session is deleted automatically after the reply is received (the final report is kept in the «Overview» tab).": "Примечание: если в настройках включены «Временные сессии», сессия автоматически удаляется после получения ответа (итоговый отчёт сохранён во вкладке «Обзор»).",
    "Step name": "Название шага",
    "Short, clear action": "Короткое понятное действие",
    "Detailed task for the agent": "Подробное задание для агента",
    "What exactly to do, and which files, services or commands to check": "Что именно сделать, какие файлы, сервисы или команды проверить",
    "Check criterion (Definition of Done)": "Критерий проверки (Definition of Done)",
    "How the agent and the reviewer will know the step is done well and without gaps": "Как агент и ревьюер поймут, что шаг выполнен качественно и без пропусков",
    "Input dependencies (which steps the result is needed from)": "Входные зависимости (от каких шагов нужен результат)",
    "The plan has no other steps yet": "В плане пока нет других шагов",
    "trust: no permission prompts": "trust: без запросов разрешений",
    "Save changes": "Сохранить изменения",
    "Delete step": "Удалить шаг",
    "Copy Markdown": "Копировать Markdown",
    Close: "Закрыть",
    "will be removed from the plan, and links to it in the dependencies of other steps will be cleared automatically.": "будет удалён из плана, а ссылки на него в зависимостях других шагов очистятся автоматически.",
    "The status of the next steps will be reset to «Pending», and the other completed steps keep their results:": "Статус следующих шагов будет сброшен в «Ожидает», остальные выполненные шаги сохранят свои результаты:",
    "Variable {token} copied": "Переменная {token} скопирована",
    "Attempts: {n}": "Попыток: {n}",
    "Attempt {n}": "Попытка {n}",
    "Delete step №{id}?": "Удалить шаг №{id}?",
    "Restart from step №{id}?": "Перезапустить с шага №{id}?",
    "New step {n}": "Новый шаг {n}",
    "Finished {done} of {total}": "Готово {done} из {total}",
    "All {n} plan steps will go to the «Pending» status and the pipeline will run them again from the first stage.": "Все {n} шагов плана перейдут в статус «Ожидает» и конвейер выполнит их заново с первого этапа.",
    "{n} min ago": "{n} мин назад",
    "{n} h ago": "{n} ч назад",
    "Stages: {n}": "Этапы: {n}",
    "Steps: {n}": "Шаги: {n}"
  }
}, dn = { en: "en-US", uk: "uk-UA", ru: "ru-RU" };
function _e() {
  const { lang: r } = Je(Ge), t = r === "en" ? void 0 : on[r];
  return (a, o) => {
    let h = (t == null ? void 0 : t[a]) ?? a;
    if (o) for (const [d, p] of Object.entries(o)) h = h.split(`{${d}}`).join(String(p));
    return h;
  };
}
function cn() {
  return dn[Je(Ge).lang];
}
const ae = "/api/apps/task-dashboard/plan", ue = O, gt = {
  draft: { label: "Draft", color: "var(--fl-muted)", tone: "neutral" },
  planning: { label: "Planning", color: "var(--fl-info)", tone: "info" },
  ready: { label: "Ready to run", color: "var(--fl-ready)", tone: "ready" },
  running: { label: "Running", color: "var(--fl-info)", tone: "info" },
  waiting_approval: { label: "Waiting for approval", color: "var(--fl-warn)", tone: "warn" },
  done: { label: "Done", color: "var(--fl-ok)", tone: "ok" },
  failed: { label: "Failed", color: "var(--fl-danger)", tone: "danger" },
  interrupted: { label: "Interrupted", color: "var(--fl-warn)", tone: "warn" },
  cancelled: { label: "Stopped", color: "var(--fl-warn)", tone: "warn" },
  pending: { label: "Pending", color: "var(--fl-slate)", tone: "neutral" },
  skipped: { label: "Skipped", color: "var(--fl-slate)", tone: "neutral" }
}, we = ["planning", "running", "waiting_approval"], Xe = ["interrupted", "failed", "cancelled"], bt = ["failed", "interrupted"];
function $e(r) {
  return gt[r] ?? gt.pending;
}
function Ce(r) {
  return (Math.round((r || 0) * 1e3) / 1e3).toLocaleString("ru-RU", {
    minimumFractionDigits: r > 0 && r < 0.01 ? 3 : 0,
    maximumFractionDigits: 3
  });
}
function Wt(r) {
  const t = Number(r);
  return Number.isFinite(t) && t > 0 ? t : 0;
}
function at(r, t) {
  if (!r) return t;
  const a = r.replace(/\/+$/, ""), o = a.match(/^\/(?:home|Users)\/[^/]+(.*)$/), h = o ? `~${o[1] || ""}` : a, d = h.split("/").filter(Boolean);
  return d.length <= 3 ? h : `${d[0]}/…/${d.slice(-2).join("/")}`;
}
function pn(r, t, a) {
  if (!r) return "";
  const o = Math.max(0, Math.floor(Date.now() / 1e3 - r));
  return o < 45 ? t("just now") : o < 3600 ? t("{n} min ago", { n: Math.floor(o / 60) }) : o < 86400 ? t("{n} h ago", { n: Math.floor(o / 3600) }) : new Date(r * 1e3).toLocaleDateString(a, { day: "2-digit", month: "short" });
}
function hn(r, t) {
  const a = /* @__PURE__ */ new Set([t]);
  let o = !0;
  for (; o; ) {
    o = !1;
    for (const h of r)
      !a.has(h.id) && h.depends_on.some((d) => a.has(d)) && (a.add(h.id), o = !0);
  }
  return a;
}
function un({
  recentProjects: r,
  submitting: t,
  onCreate: a,
  onCancel: o
}) {
  const h = _e(), [d, p] = c({
    title: "",
    request: "",
    project: "",
    use_obsidian: !0,
    max_credits: 0
  }), v = !t && (!!d.request.trim() || !!d.title.trim()), m = (w) => {
    (w.metaKey || w.ctrlKey) && w.key === "Enter" && v && (w.preventDefault(), a(d, !0));
  };
  return /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
    /* @__PURE__ */ e("div", { className: "eyebrow", children: h("New pipeline") }),
    /* @__PURE__ */ e("h1", { style: { margin: "6px 0 4px" }, children: h("What task should be broken down and carried out?") }),
    /* @__PURE__ */ e("div", { className: "pl-muted", children: h("Describe the goal and the context. The Kiro planner will build a parallel graph of steps with acceptance criteria.") }),
    /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 16 }, children: h("Goal and request details") }),
    /* @__PURE__ */ e(
      "textarea",
      {
        rows: 6,
        autoFocus: !0,
        value: d.request,
        onChange: (w) => p({ ...d, request: w.target.value }),
        onKeyDown: m,
        placeholder: h("For example: find out why the lambdas process requests slowly in prod, check the pollers, memory and cold starts, and put together a report with numbers")
      }
    ),
    /* @__PURE__ */ n("div", { className: "pl-muted", style: { fontSize: 11.5, marginTop: 4 }, children: [
      h("Tip: press"),
      " ",
      /* @__PURE__ */ e("code", { children: "Ctrl + Enter" }),
      ", ",
      h("to create and start the planner right away.")
    ] }),
    /* @__PURE__ */ n("div", { className: "fl-grid2", style: { marginTop: 6 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: h("Short name (optional)") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.title,
            onChange: (w) => p({ ...d, title: w.target.value }),
            placeholder: h("Filled in from the first line of the goal")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: h("Project working folder") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.project,
            onChange: (w) => p({ ...d, project: w.target.value }),
            placeholder: h("Empty means the home folder (~)")
          }
        )
      ] })
    ] }),
    r.length > 0 && /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 8 }, children: [
      /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 11.5 }, children: h("Recent folders:") }),
      r.map((w) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: `fl-filter-chip${d.project === w ? " on" : ""}`,
          title: w,
          onClick: () => p({ ...d, project: d.project === w ? "" : w }),
          children: [
            /* @__PURE__ */ e(nt, { size: 11 }),
            /* @__PURE__ */ e("span", { children: at(w, h("home folder")) })
          ]
        },
        w
      ))
    ] }),
    /* @__PURE__ */ n("div", { style: { marginTop: 12, maxWidth: 260 }, children: [
      /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: h("Credit limit (0 — no limit)") }),
      /* @__PURE__ */ e(
        "input",
        {
          type: "number",
          min: 0,
          step: "any",
          value: d.max_credits,
          onChange: (w) => p({ ...d, max_credits: Wt(w.target.value) })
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
              onChange: (w) => p({ ...d, use_obsidian: w.target.checked })
            }
          ),
          /* @__PURE__ */ e(_t, { size: 16, style: { color: "var(--fl-accent)", flexShrink: 0 } }),
          /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: h("Connect the Obsidian knowledge base and MCP knowledge") }),
            /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: h("The planner will first find relevant notes and take the architecture and runbooks into account.") })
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
          disabled: !v,
          onClick: () => a(d, !0),
          children: [
            /* @__PURE__ */ e(Re, { size: 15 }),
            /* @__PURE__ */ e("span", { children: h("Create and plan") })
          ]
        }
      ),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn subtle",
          disabled: !v,
          onClick: () => a(d, !1),
          children: [
            /* @__PURE__ */ e(Ie, { size: 15 }),
            /* @__PURE__ */ e("span", { children: h("Save as draft") })
          ]
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: o, children: h("Cancel") })
    ] })
  ] });
}
const fn = {
  planner: {
    title: "Planner prompt",
    subtitle: "Builds the step DAG as JSON. The JSON response schema must not be changed.",
    vars: ["{request}", "{project}", "{sources}"]
  },
  step: {
    title: "Step executor prompt",
    subtitle: "Runs in a separate Kiro session for each ready step.",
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
    title: "Final analysis prompt in chat",
    subtitle: "First message when the interactive review of results opens.",
    vars: ["{title}", "{goal}", "{results_dir}", "{checks}"]
  }
};
function mn({
  api: r,
  cfg: t,
  activeSection: a,
  setCfg: o,
  notify: h
}) {
  const d = _e(), [p, v] = c(t.settings), [m, w] = c({
    planner: t.prompts.planner.text,
    step: t.prompts.step.text,
    analysis: t.prompts.analysis.text
  }), [u, P] = c(null);
  L(() => {
    v(t.settings), w({
      planner: t.prompts.planner.text,
      step: t.prompts.step.text,
      analysis: t.prompts.analysis.text
    });
  }, [t]);
  const D = async () => {
    try {
      const b = await r.put(`${ae}/settings`, p);
      o(b), h(d("Run settings saved"), { type: "success" });
    } catch (b) {
      h(String(b), { type: "error" });
    }
  }, z = async (b, s = !1) => {
    try {
      const x = await r.put(
        `${ae}/prompts/${b}`,
        s ? { reset: !0 } : { text: m[b] }
      );
      o(x), h(d(s ? "Default prompt restored" : "Prompt saved"), { type: "success" });
    } catch (x) {
      h(String(x), { type: "error" });
    }
  }, g = (b) => {
    var s;
    (s = navigator.clipboard) == null || s.writeText(b), h(d("Variable {token} copied", { token: b }), { type: "info" });
  }, _ = a === "all" || a === "execution", y = ["planner", "step", "analysis"].filter(
    (b) => a === "all" || a === b
  );
  return /* @__PURE__ */ n("div", { className: "stack", children: [
    _ && /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8, marginBottom: 4 }, children: [
        /* @__PURE__ */ e(Dt, { size: 16, style: { color: "var(--fl-accent)" } }),
        /* @__PURE__ */ e("h2", { children: d("Pipeline run settings") })
      ] }),
      /* @__PURE__ */ e("div", { className: "pl-muted", children: d("Applied to all new runs and next steps without restarting Kiro Crew.") }),
      /* @__PURE__ */ n("div", { className: "fl-grid2", style: { marginTop: 12 }, children: [
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: d("Parallel steps (1–8)") }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 1,
              max: 8,
              value: p.max_parallel,
              onChange: (b) => v({ ...p, max_parallel: Number(b.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: d("Retries of a failed step (0–3)") }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              max: 3,
              value: p.retries,
              onChange: (b) => v({ ...p, retries: Number(b.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: d("Step reply timeout, sec (60–7200)") }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 60,
              max: 7200,
              value: p.step_timeout_s,
              onChange: (b) => v({ ...p, step_timeout_s: Number(b.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: d("Obsidian vault path") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: p.obsidian_path,
              onChange: (b) => v({ ...p, obsidian_path: b.target.value })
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
                checked: p.temporary_sessions,
                onChange: (b) => v({ ...p, temporary_sessions: b.target.checked })
              }
            ),
            /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: 1 }, children: [
              /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: d("Temporary sessions (auto-clean the chat sidebar)") }),
              /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: d("Delete the planner and step technical sessions right after the report is saved. The credit log is kept in full.") })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ n("label", { className: "fl-box pl-row", style: { marginTop: 10, cursor: "pointer", gap: 10, padding: "10px 13px" }, children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: p.planner_trust,
            onChange: (b) => v({ ...p, planner_trust: b.target.checked })
          }
        ),
        /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: d("The planner runs with trust") })
      ] }),
      /* @__PURE__ */ e("div", { className: "pl-row", style: { marginTop: 16 }, children: /* @__PURE__ */ e("button", { type: "button", className: "fl-btn primary", onClick: D, children: d("Save settings") }) })
    ] }),
    y.map((b) => {
      const s = fn[b], x = t.prompts[b].default, k = m[b] !== t.prompts[b].text;
      return /* @__PURE__ */ n("section", { className: "fl-card", children: [
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { gap: 10 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("h2", { children: d(s.title) }),
            /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: d(s.subtitle) })
          ] }),
          /* @__PURE__ */ e(
            "span",
            {
              className: "fl-pill",
              style: {
                "--st-c": x ? "var(--fl-slate)" : "var(--fl-accent)"
              },
              children: d(x ? "default" : "custom")
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, margin: "12px 0 10px" }, children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 12 }, children: d("Placeholders (click to copy):") }),
          s.vars.map((A) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-var-chip",
              onClick: () => g(A),
              children: A
            },
            A
          ))
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            className: "mono",
            rows: 14,
            value: m[b],
            onChange: (A) => w({ ...m, [b]: A.target.value })
          }
        ),
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 12 }, children: [
          /* @__PURE__ */ n("div", { className: "pl-row", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn primary",
                disabled: !m[b].trim() || !k,
                onClick: () => z(b),
                children: d("Save prompt")
              }
            ),
            k && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn ghost",
                onClick: () => w({ ...m, [b]: t.prompts[b].text }),
                children: d("Discard changes")
              }
            )
          ] }),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "fl-btn subtle",
              disabled: x,
              onClick: () => P(b),
              children: [
                /* @__PURE__ */ e(qe, { size: 13 }),
                /* @__PURE__ */ e("span", { children: d("Reset to default") })
              ]
            }
          )
        ] })
      ] }, b);
    }),
    /* @__PURE__ */ e(
      Se,
      {
        open: u !== null,
        onClose: () => P(null),
        title: d("Restore the default prompt?"),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => P(null), children: d("Cancel") }),
          /* @__PURE__ */ e(
            ue,
            {
              danger: !0,
              onClick: async () => {
                const b = u;
                P(null), b && await z(b, !0);
              },
              children: d("Reset prompt")
            }
          )
        ] }),
        children: /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: d("The custom prompt file will be deleted, and Flowline will return to the built-in default template.") })
      }
    )
  ] });
}
function It({ status: r, size: t = 13 }) {
  const a = $e(r).color;
  return we.includes(r) ? /* @__PURE__ */ e(Gt, { size: t, className: "fl-spin", style: { color: a, flexShrink: 0 } }) : r === "done" ? /* @__PURE__ */ e(jt, { size: t, style: { color: a, flexShrink: 0 } }) : r === "ready" ? /* @__PURE__ */ e(Re, { size: t, style: { color: a, flexShrink: 0 } }) : r === "failed" || r === "interrupted" ? /* @__PURE__ */ e(Ue, { size: t, style: { color: a, flexShrink: 0 } }) : r === "skipped" || r === "cancelled" ? /* @__PURE__ */ e(Vt, { size: t, style: { color: a, flexShrink: 0 } }) : /* @__PURE__ */ e(Yt, { size: t, style: { color: a, flexShrink: 0 } });
}
function He({ status: r }) {
  const t = _e(), a = $e(r);
  return /* @__PURE__ */ n("span", { className: "fl-pill", style: { "--st-c": a.color }, children: [
    /* @__PURE__ */ e(It, { status: r, size: 12 }),
    /* @__PURE__ */ e("span", { children: t(a.label) })
  ] });
}
function gn({
  steps: r,
  large: t = !1,
  focusId: a,
  onSelectStep: o
}) {
  const h = _e(), d = r.length || 1;
  return /* @__PURE__ */ e("div", { className: `fl-bar${t ? " lg" : ""}`, children: r.map((p) => {
    const v = $e(p.status), m = p.status === "pending", w = a === p.id;
    return /* @__PURE__ */ e(
      "span",
      {
        className: `fl-bar-seg${o ? " clickable" : ""}`,
        title: `№${p.id} · ${p.title} (${h(v.label)})`,
        onClick: o ? () => o(p.id) : void 0,
        style: {
          width: `${100 / d}%`,
          background: v.color,
          opacity: m ? 0.24 : w ? 1 : 0.88,
          outline: w ? "1.5px solid var(--fl-text-strong)" : void 0
        }
      },
      p.id
    );
  }) });
}
function bn({
  steps: r,
  stages: t,
  focusId: a,
  upIds: o,
  downIds: h,
  editable: d,
  busy: p,
  onFocus: v,
  onAddStep: m,
  onStartPlanning: w
}) {
  const u = _e(), [P, D] = c("board"), z = (g) => {
    g.target === g.currentTarget && a && v("");
  };
  return /* @__PURE__ */ n("section", { className: "fl-card", children: [
    /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
          /* @__PURE__ */ e("h2", { children: u("Pipeline by stage") }),
          r.length > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
            u("Stages: {n}", { n: t.length }),
            " · ",
            u("Steps: {n}", { n: r.length })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: u("Steps within one stage are independent and run in parallel. Click a card to highlight its links and open the report.") })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
        d && /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: m, children: [
          /* @__PURE__ */ e(Ie, { size: 14 }),
          /* @__PURE__ */ e("span", { children: u("Step") })
        ] }),
        r.length > 0 && /* @__PURE__ */ n("div", { className: "fl-seg", role: "tablist", "aria-label": u("Display mode"), children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: P === "board" ? "on" : "",
              onClick: () => D("board"),
              children: [
                /* @__PURE__ */ e(Qt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: u("Graph") })
              ]
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: P === "list" ? "on" : "",
              onClick: () => D("list"),
              children: [
                /* @__PURE__ */ e(Xt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: u("List") })
              ]
            }
          )
        ] })
      ] })
    ] }),
    r.length === 0 ? /* @__PURE__ */ n("div", { className: "fl-empty", style: { padding: "40px 20px" }, children: [
      /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(Re, { size: 20 }) }),
      /* @__PURE__ */ e("b", { children: u("No plan steps yet") }),
      /* @__PURE__ */ e("div", { style: { maxWidth: 440 }, children: u("Start the planner so the AI breaks the goal into independent parallel stages, or add steps by hand.") }),
      !p && /* @__PURE__ */ n("div", { className: "pl-row", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn primary", onClick: w, children: [
          /* @__PURE__ */ e(Re, { size: 15 }),
          /* @__PURE__ */ e("span", { children: u("Build plan") })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn subtle", onClick: m, children: [
          /* @__PURE__ */ e(Ie, { size: 15 }),
          /* @__PURE__ */ e("span", { children: u("Add step by hand") })
        ] })
      ] })
    ] }) : P === "board" ? /* @__PURE__ */ n(ne, { children: [
      /* @__PURE__ */ e("div", { className: "fl-board-scroll", onClick: z, children: /* @__PURE__ */ e("div", { className: "fl-board", onClick: z, children: t.map(([g, _], y) => {
        const b = _.filter((x) => x.status === "done").length, s = b === _.length && _.length > 0;
        return /* @__PURE__ */ n("div", { className: "fl-stage-wrap", children: [
          y > 0 && /* @__PURE__ */ e("div", { className: "fl-stage-arrow", "aria-hidden": "true", children: /* @__PURE__ */ e(Zt, { size: 18 }) }),
          /* @__PURE__ */ n("div", { className: "fl-lane", onClick: z, children: [
            /* @__PURE__ */ n("div", { className: "fl-lane-head", children: [
              /* @__PURE__ */ n("span", { className: "fl-lane-title", children: [
                s && /* @__PURE__ */ e(jt, { size: 13, style: { color: "var(--fl-ok)" } }),
                /* @__PURE__ */ n("span", { children: [
                  u("Stage"),
                  " ",
                  g
                ] })
              ] }),
              /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                b,
                "/",
                _.length,
                _.length > 1 ? ` · ${u("parallel")}` : ""
              ] })
            ] }),
            _.map((x) => {
              const k = x.id === a, A = !!a && !k && o.has(x.id), V = !!a && !k && h.has(x.id), F = !!a && !k && !A && !V, W = we.includes(x.status), M = $e(x.status), U = [
                "fl-node",
                W ? "running" : "",
                k ? "sel" : "",
                A ? "up" : "",
                V ? "down" : "",
                F ? "dim" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ n(
                "div",
                {
                  className: U,
                  style: { "--st-c": M.color },
                  onClick: () => v(k ? "" : x.id),
                  children: [
                    /* @__PURE__ */ n("div", { className: "fl-node-top", children: [
                      /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                        "№",
                        x.id
                      ] }),
                      A ? /* @__PURE__ */ e("span", { className: "fl-rel-tag up", children: u("← input") }) : V ? /* @__PURE__ */ e("span", { className: "fl-rel-tag down", children: u("→ waits for it") }) : /* @__PURE__ */ n("span", { className: "row-nowrap", style: { gap: 5 }, children: [
                        /* @__PURE__ */ e(It, { status: x.status, size: 12 }),
                        /* @__PURE__ */ e("span", { children: u(M.label) })
                      ] })
                    ] }),
                    /* @__PURE__ */ e("div", { className: "fl-node-title", children: x.title }),
                    x.note && /* @__PURE__ */ n(
                      "div",
                      {
                        className: "fl-chip retry",
                        style: { marginBottom: 7, display: "inline-block", maxWidth: "100%", whiteSpace: "normal" },
                        children: [
                          "⚠ ",
                          x.note
                        ]
                      }
                    ),
                    /* @__PURE__ */ n("div", { className: "fl-node-foot", children: [
                      x.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: u("start") }) : x.depends_on.map((Y) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                        "← №",
                        Y
                      ] }, Y)),
                      x.attempts > 1 && /* @__PURE__ */ n("span", { className: "fl-chip retry", title: u("Attempts: {n}", { n: x.attempts }), children: [
                        "↻ ×",
                        x.attempts
                      ] }),
                      x.credits > 0 && /* @__PURE__ */ n("span", { className: "fl-node-cr", children: [
                        Ce(x.credits),
                        " ",
                        u("cr")
                      ] })
                    ] })
                  ]
                },
                x.id
              );
            })
          ] })
        ] }, g);
      }) }) }),
      /* @__PURE__ */ n("div", { className: "fl-legend", children: [
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch up" }),
          /* @__PURE__ */ e("span", { children: u("Input steps (what the selected step depends on)") })
        ] }),
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch down" }),
          /* @__PURE__ */ e("span", { children: u("Next steps (what waits for the selected step)") })
        ] }),
        a && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm ghost",
            style: { marginLeft: "auto" },
            onClick: () => v(""),
            children: [
              /* @__PURE__ */ e(ct, { size: 13 }),
              /* @__PURE__ */ e("span", { children: u("Clear selection (Esc)") })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ e("div", { className: "fl-list-group", children: t.map(
      ([g, _]) => _.map((y) => {
        const b = y.id === a;
        return /* @__PURE__ */ n(
          "div",
          {
            className: `fl-list-row${b ? " sel" : ""}`,
            onClick: () => v(b ? "" : y.id),
            children: [
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-start" }, children: [
                /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                  "№",
                  y.id
                ] }),
                /* @__PURE__ */ n("span", { className: "pl-muted", style: { fontSize: 11 }, children: [
                  u("Stage"),
                  " ",
                  g
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, color: "var(--fl-text-strong)", marginBottom: 4 }, children: y.title }),
                y.description && /* @__PURE__ */ e(
                  "div",
                  {
                    className: "pl-muted",
                    style: {
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    },
                    children: y.description
                  }
                ),
                /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 7 }, children: [
                  y.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: u("independent start") }) : y.depends_on.map((s) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                    "← №",
                    s
                  ] }, s)),
                  y.check && /* @__PURE__ */ e("span", { className: "fl-chip", title: y.check, children: u("✓ criterion set") })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }, children: [
                /* @__PURE__ */ e(He, { status: y.status }),
                /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                  y.attempts > 0 ? `${u("Attempts: {n}", { n: y.attempts })} · ` : "",
                  Ce(y.credits),
                  " ",
                  u("cr")
                ] })
              ] })
            ]
          },
          y.id
        );
      })
    ) })
  ] });
}
function vn({
  plan: r,
  step: t,
  byId: a,
  downIds: o,
  editable: h,
  startInEdit: d,
  onClearEditFlag: p,
  onSelectStep: v,
  onClose: m,
  onSaveStep: w,
  onDeleteStep: u,
  onRerunFromStep: P,
  onOpenChat: D,
  notify: z
}) {
  const g = _e(), _ = t.slot_keys ?? [], y = h && t.status !== "pending" && t.depends_on.every((i) => {
    var T;
    return ((T = a.get(i)) == null ? void 0 : T.status) === "done";
  }), b = _.length > 0, s = we.includes(t.status), [x, k] = c("overview"), [A, V] = c(""), [F, W] = c(!1), [M, U] = c(!1), [Y, Q] = c(!1), [X, J] = c(!1), [re, se] = c(t.title), [K, ie] = c(t.description), [Z, de] = c(t.check ?? ""), [ee, E] = c(t.depends_on), [H, le] = c(t.trust ?? !0);
  L(() => {
    se(t.title), ie(t.description), de(t.check ?? ""), E(t.depends_on), le(t.trust ?? !0);
  }, [t.id, r.version, t.title, t.description, t.check, t.depends_on, t.trust]), L(() => {
    const i = _[_.length - 1] ?? "";
    V(i);
  }, [t.id, _.length]), L(() => {
    if (d && h) {
      k("edit"), p();
      return;
    }
    k((i) => i === "edit" && !h || i === "session" && !b || i === "edit" ? "overview" : i);
  }, [t.id]);
  const N = xe(
    () => [...hn(r.steps, t.id)],
    [r.steps, t.id]
  ), I = () => {
    var i;
    t.result && ((i = navigator.clipboard) == null || i.writeText(t.result), W(!0), z(g("Step report copied"), { type: "success" }), setTimeout(() => W(!1), 1800));
  }, G = (i) => {
    E((T) => T.includes(i) ? T.filter((C) => C !== i) : [...T, i]);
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
            g("Stage"),
            " ",
            t.stage
          ] }),
          /* @__PURE__ */ e(He, { status: t.status }),
          /* @__PURE__ */ n("span", { className: "pl-muted tabular", children: [
            g("Attempts:"),
            " ",
            t.attempts,
            " · ",
            Ce(t.credits),
            " ",
            g("cr")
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
              className: x === "overview" ? "on" : "",
              onClick: () => k("overview"),
              children: [
                /* @__PURE__ */ e(en, { size: 13 }),
                /* @__PURE__ */ e("span", { children: g("Overview") })
              ]
            }
          ),
          b && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: x === "session" ? "on" : "",
              onClick: () => k("session"),
              children: [
                /* @__PURE__ */ e(Rt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: g(s ? "Session ●" : "Session") })
              ]
            }
          ),
          h && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: x === "edit" ? "on" : "",
              onClick: () => k("edit"),
              children: [
                /* @__PURE__ */ e($t, { size: 13 }),
                /* @__PURE__ */ e("span", { children: g("Editing") })
              ]
            }
          )
        ] }),
        y && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            title: g("Restart this step and all steps that depend on it"),
            onClick: () => J(!0),
            children: [
              /* @__PURE__ */ e(qe, { size: 13 }),
              /* @__PURE__ */ e("span", { children: g("Restart step") })
            ]
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: "fl-btn sm ghost", onClick: m, title: g("Close panel (Esc)"), children: /* @__PURE__ */ e(ct, { size: 15 }) })
      ] })
    ] }),
    x === "overview" && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 16, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: g("Waits for:") }),
          t.depends_on.length > 0 ? t.depends_on.map((i) => {
            var T;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill up",
                onClick: () => v(i),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "← №",
                    i
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((T = a.get(i)) == null ? void 0 : T.title) ?? i })
                ]
              },
              i
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: g("nothing (starts in stage 1)") })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: g("Unlocks:") }),
          o.size > 0 ? [...o].map((i) => {
            var T;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill down",
                onClick: () => v(i),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "→ №",
                    i
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((T = a.get(i)) == null ? void 0 : T.title) ?? i })
                ]
              },
              i
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: g("final step of the branch") })
        ] })
      ] }),
      t.description && /* @__PURE__ */ n("div", { className: "fl-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 5 }, children: g("Step task") }),
        /* @__PURE__ */ e("div", { className: "fl-desc", children: t.description })
      ] }),
      t.check && /* @__PURE__ */ n("div", { className: "fl-box check-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 4 }, children: g("Acceptance criterion") }),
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
              /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: g("The session needs attention") }),
              /* @__PURE__ */ e("span", { children: t.note })
            ] }),
            b && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => k("session"),
                children: g("Open session")
              }
            )
          ]
        }
      ),
      t.error && /* @__PURE__ */ n("div", { className: "fl-alert", style: { marginTop: 0 }, children: [
        /* @__PURE__ */ e(Ue, { size: 16, style: { flexShrink: 0, marginTop: 2 } }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: g("Execution error") }),
          /* @__PURE__ */ e("span", { children: t.error })
        ] })
      ] }),
      t.result ? /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ e("span", { className: "eyebrow", children: g("Agent report") }),
          /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
            /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: I, children: [
              F ? /* @__PURE__ */ e(Ot, { size: 13 }) : /* @__PURE__ */ e(At, { size: 13 }),
              /* @__PURE__ */ e("span", { children: g(F ? "Copied" : "Copy") })
            ] }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => U(!0),
                children: [
                  /* @__PURE__ */ e(mt, { size: 13 }),
                  /* @__PURE__ */ e("span", { children: g("Wide view") })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "fl-md-wrap", children: /* @__PURE__ */ e(Ke, { content: t.result }) })
      ] }) : !t.error && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "6px 2px" }, children: g(s ? "The step is running now. Open the «Session ●» tab to watch the progress in real time." : "The report is still empty: the step has not run yet.") })
    ] }),
    x === "session" && b && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 10 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
          /* @__PURE__ */ n("span", { className: "pl-muted", children: [
            g("Session"),
            ":"
          ] }),
          _.map((i, T) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${A === i ? " on" : ""}`,
              onClick: () => V(i),
              children: _.length > 1 ? g("Attempt {n}", { n: T + 1 }) : i
            },
            i
          ))
        ] }),
        A && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            onClick: () => D(A),
            children: [
              /* @__PURE__ */ e(mt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: g("Open in the Chats section") })
            ]
          }
        )
      ] }),
      !s && /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: g("Note: if «Temporary sessions» is enabled in the settings, the session is deleted automatically after the reply is received (the final report is kept in the «Overview» tab).") }),
      A && /* @__PURE__ */ e("div", { className: "fl-embed-box", children: /* @__PURE__ */ e(kt, { slotKey: A, frameless: !0, startAtBottom: !0 }, A) })
    ] }),
    x === "edit" && h && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: g("Step name") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: re,
            onChange: (i) => se(i.target.value),
            placeholder: g("Short, clear action")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: g("Detailed task for the agent") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 5,
            value: K,
            onChange: (i) => ie(i.target.value),
            placeholder: g("What exactly to do, and which files, services or commands to check")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: g("Check criterion (Definition of Done)") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 2,
            value: Z,
            onChange: (i) => de(i.target.value),
            placeholder: g("How the agent and the reviewer will know the step is done well and without gaps")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: g("Input dependencies (which steps the result is needed from)") }),
        /* @__PURE__ */ n("div", { className: "fl-deps-grid", children: [
          r.steps.filter((i) => i.id !== t.id).map((i) => {
            const T = ee.includes(i.id);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: `fl-dep-tog${T ? " on" : ""}`,
                onClick: () => G(i.id),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "№",
                    i.id
                  ] }),
                  /* @__PURE__ */ e("span", { children: i.title })
                ]
              },
              i.id
            );
          }),
          r.steps.length < 2 && /* @__PURE__ */ e("span", { className: "pl-muted", children: g("The plan has no other steps yet") })
        ] })
      ] }),
      /* @__PURE__ */ n("label", { className: "pl-row", style: { cursor: "pointer", gap: 8 }, children: [
        /* @__PURE__ */ e("input", { type: "checkbox", checked: H, onChange: (i) => le(i.target.checked) }),
        /* @__PURE__ */ e("span", { children: g("trust: no permission prompts") })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 4, paddingTop: 12, borderTop: "1px solid var(--fl-border)" }, children: [
        /* @__PURE__ */ n("div", { className: "pl-row", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-btn primary",
              disabled: !re.trim(),
              onClick: async () => {
                await w(t.id, {
                  title: re.trim(),
                  description: K,
                  check: Z,
                  depends_on: ee,
                  trust: H
                }), k("overview");
              },
              children: g("Save changes")
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: () => k("overview"), children: g("Cancel") })
        ] }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn pl-danger",
            onClick: () => Q(!0),
            children: [
              /* @__PURE__ */ e(zt, { size: 14 }),
              /* @__PURE__ */ e("span", { children: g("Delete step") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      Se,
      {
        open: M,
        onClose: () => U(!1),
        title: `№${t.id} · ${t.title}`,
        maxWidth: 960,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: I, children: g(F ? "Copied" : "Copy Markdown") }),
          /* @__PURE__ */ e(ue, { primary: !0, onClick: () => U(!1), children: g("Close") })
        ] }),
        children: /* @__PURE__ */ e("div", { className: "fl-portal fl-md-wrap expanded", style: { border: "none", padding: "4px 2px" }, children: /* @__PURE__ */ e(Ke, { content: t.result }) })
      }
    ),
    /* @__PURE__ */ e(
      Se,
      {
        open: Y,
        onClose: () => Q(!1),
        title: g("Delete step №{id}?", { id: t.id }),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => Q(!1), children: g("Cancel") }),
          /* @__PURE__ */ e(
            ue,
            {
              danger: !0,
              onClick: async () => {
                Q(!1), await u(t.id);
              },
              children: g("Delete step")
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          g("Step"),
          " ",
          /* @__PURE__ */ n("b", { children: [
            "«",
            t.title,
            "»"
          ] }),
          " ",
          g("will be removed from the plan, and links to it in the dependencies of other steps will be cleared automatically.")
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Se,
      {
        open: X,
        onClose: () => J(!1),
        title: g("Restart from step №{id}?", { id: t.id }),
        maxWidth: 480,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => J(!1), children: g("Cancel") }),
          /* @__PURE__ */ e(
            ue,
            {
              primary: !0,
              onClick: async () => {
                J(!1), await P(t.id);
              },
              children: g("Reset and run")
            }
          )
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", style: { fontSize: 13.5, lineHeight: 1.55 }, children: [
          /* @__PURE__ */ e("p", { style: { margin: "0 0 8px" }, children: g("The status of the next steps will be reset to «Pending», and the other completed steps keep their results:") }),
          /* @__PURE__ */ e("div", { className: "pl-row", style: { gap: 6 }, children: N.map((i) => {
            var T;
            return /* @__PURE__ */ n("span", { className: "fl-pill", children: [
              "№",
              i,
              " · ",
              ((T = a.get(i)) == null ? void 0 : T.title) ?? i
            ] }, i);
          }) })
        ] })
      }
    )
  ] });
}
const yn = `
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
function xn() {
  const r = _e(), t = cn(), a = Nt(), o = ot(), h = Ct(), d = St(), [p, v] = c("plans"), [m, w] = c("all"), [u, P] = c([]), [D, z] = c(""), [g, _] = c("all"), [y, b] = c(""), [s, x] = c(null), [k, A] = c(""), [V, F] = c(!1), [W, M] = c(!1), [U, Y] = c(!1), [Q, X] = c(null), [J, re] = c(!1), [se, K] = c(!1), [ie, Z] = c(!1), [de, ee] = c(!1), [E, H] = c({ title: "", request: "", project: "", use_obsidian: !0, max_credits: 0 }), le = dt(null), N = Te(async () => {
    try {
      const l = await a.get(`${ae}/plans`);
      P(l.plans);
    } catch (l) {
      o(String(l), { type: "error" });
    }
  }, [a, o]), I = Te(
    async (l) => {
      if (!l) {
        x(null);
        return;
      }
      try {
        x(await a.get(`${ae}/plans/${l}`));
      } catch (R) {
        o(String(R), { type: "error" });
      }
    },
    [a, o]
  );
  L(() => {
    N();
  }, [N]), L(() => {
    !y && !W && u.length > 0 && b(u[0].id);
  }, [u, y, W]), L(() => {
    I(y);
  }, [y, I]), L(() => {
    A(""), F(!1);
  }, [y]), L(() => {
    if (!k) return;
    const l = (R) => {
      R.key === "Escape" && A("");
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [k]);
  const G = xe(
    () => u.filter((l) => we.includes(l.status)).length,
    [u]
  );
  L(() => {
    try {
      d(G);
    } catch {
    }
  }, [G, d]);
  const i = G > 0 || !!(s != null && s.busy) || we.includes((s == null ? void 0 : s.status) ?? "");
  L(() => {
    if (!i) return;
    const l = setInterval(() => {
      N(), y && I(y);
    }, 2200);
    return () => clearInterval(l);
  }, [i, y, I, N]), L(() => {
    p === "settings" && a.get(`${ae}/settings`).then(X).catch((l) => o(String(l), { type: "error" }));
  }, [p, a, o]);
  const T = async (l, R) => {
    try {
      await l(), R && o(R, { type: "success" }), await N(), y && await I(y);
    } catch (B) {
      o(String(B), { type: "error" }), y && await I(y);
    }
  }, C = xe(() => {
    const l = /* @__PURE__ */ new Set();
    for (const R of u)
      if (R.project && !l.has(R.project) && l.add(R.project), l.size >= 5) break;
    return [...l];
  }, [u]), $ = xe(() => {
    const l = D.trim().toLowerCase();
    return u.filter((R) => !(g === "active" && !we.includes(R.status) || g === "done" && R.status !== "done" || g === "issues" && !bt.includes(R.status) || l && !R.title.toLowerCase().includes(l) && !(R.project ?? "").toLowerCase().includes(l)));
  }, [u, D, g]), te = (l) => {
    A(l), l && requestAnimationFrame(() => {
      var R;
      (R = le.current) == null || R.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }, S = async (l, R) => {
    Y(!0);
    try {
      const B = await a.post(`${ae}/plans`, l);
      R ? (await a.post(`${ae}/plans/${B.id}/plan`), o(r("Plan created, planner started"), { type: "success" })) : o(r("Draft created"), { type: "success" }), M(!1), b(B.id), await N(), await I(B.id);
    } catch (B) {
      o(String(B), { type: "error" });
    } finally {
      Y(!1);
    }
  }, ce = async () => {
    if (!s) return;
    const l = new Set(s.steps.map((f) => f.id));
    let R = s.steps.length + 1;
    for (; l.has(`s${R}`); ) R++;
    const B = `s${R}`, be = {
      id: B,
      title: r("New step {n}", { n: R }),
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
    await T(async () => {
      await a.put(`${ae}/plans/${s.id}`, {
        version: s.version,
        steps: [...s.steps, be]
      }), F(!0), A(B);
    }, r("Step added"));
  }, ge = async (l, R) => {
    s && await T(async () => {
      const B = s.steps.map((be) => be.id === l ? { ...be, ...R } : be);
      await a.put(`${ae}/plans/${s.id}`, {
        version: s.version,
        steps: B
      });
    }, r("Step saved"));
  }, ve = async (l) => {
    s && await T(async () => {
      const R = s.steps.filter((B) => B.id !== l).map((B) => ({ ...B, depends_on: B.depends_on.filter((be) => be !== l) }));
      await a.put(`${ae}/plans/${s.id}`, {
        version: s.version,
        steps: R
      }), A("");
    }, r("Step deleted"));
  }, q = async (l) => {
    s && await T(async () => {
      await a.post(`${ae}/plans/${s.id}/steps/${l}/retry`);
    }, r("Pipeline restarted from the selected step"));
  }, ye = async () => {
    s && await T(async () => {
      const l = s.steps.map((R) => ({ ...R, status: "pending", error: "" }));
      await a.put(`${ae}/plans/${s.id}`, {
        version: s.version,
        steps: l
      }), await a.post(`${ae}/plans/${s.id}/run`);
    }, r("Pipeline restarted"));
  }, Ae = () => {
    s && (H({
      title: s.title,
      request: s.request,
      project: s.project,
      use_obsidian: s.use_obsidian,
      max_credits: s.max_credits
    }), ee(!0));
  }, Ve = async () => {
    !s || !E.title.trim() || await T(async () => {
      await a.put(`${ae}/plans/${s.id}`, {
        version: s.version,
        title: E.title.trim(),
        request: E.request,
        project: E.project,
        use_obsidian: E.use_obsidian,
        max_credits: E.max_credits
      }), ee(!1);
    }, r("Plan description updated"));
  }, ze = !!s && !s.busy && !we.includes(s.status), Ye = xe(() => {
    const l = /* @__PURE__ */ new Map();
    for (const R of (s == null ? void 0 : s.steps) ?? []) {
      const B = R.stage ?? 1;
      l.set(B, [...l.get(B) ?? [], R]);
    }
    return [...l.entries()].sort((R, B) => R[0] - B[0]);
  }, [s]), Be = xe(
    () => new Map(((s == null ? void 0 : s.steps) ?? []).map((l) => [l.id, l])),
    [s]
  ), ke = k ? Be.get(k) : void 0, Qe = xe(() => new Set((ke == null ? void 0 : ke.depends_on) ?? []), [ke]), me = xe(
    () => new Set(
      ((s == null ? void 0 : s.steps) ?? []).filter((l) => k && l.depends_on.includes(k)).map((l) => l.id)
    ),
    [s, k]
  ), Ee = (s == null ? void 0 : s.steps.filter((l) => l.status === "done").length) ?? 0, De = (s == null ? void 0 : s.steps.filter((l) => we.includes(l.status)).length) ?? 0, Me = () => {
    var l;
    s != null && s.results_dir && ((l = navigator.clipboard) == null || l.writeText(s.results_dir), re(!0), o(r("Results path copied"), { type: "success" }), setTimeout(() => re(!1), 1800));
  };
  return /* @__PURE__ */ n("div", { className: "fl", children: [
    /* @__PURE__ */ e("style", { children: yn }),
    /* @__PURE__ */ n("aside", { className: "fl-sidebar", children: [
      /* @__PURE__ */ e("div", { className: "fl-brand", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: `fl-btn icon-only subtle${p === "settings" ? " on" : ""}`,
          title: r(p === "settings" ? "Back to plans" : "Settings and prompts"),
          onClick: () => v(p === "settings" ? "plans" : "settings"),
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
            M(!0), b(""), v("plans");
          },
          children: [
            /* @__PURE__ */ e(Ie, { size: 16 }),
            /* @__PURE__ */ e("span", { children: r("New plan") })
          ]
        }
      ),
      p === "settings" ? /* @__PURE__ */ n("div", { className: "stack", style: { gap: 6, marginTop: 4 }, children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { padding: "0 4px 2px" }, children: r("Settings sections") }),
        [
          ["all", r("All sections")],
          ["execution", r("Run settings")],
          ["planner", r("Planner prompt")],
          ["step", r("Step prompt")],
          ["analysis", r("Analysis prompt")]
        ].map(([l, R]) => /* @__PURE__ */ e(
          "div",
          {
            className: `fl-plan-item${m === l ? " sel" : ""}`,
            onClick: () => w(l),
            children: /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
              /* @__PURE__ */ e("span", { style: { fontWeight: 550, color: "var(--fl-text-strong)" }, children: R }),
              l !== "all" && l !== "execution" && Q && !Q.prompts[l].default && /* @__PURE__ */ e("span", { className: "fl-chip", style: { color: "var(--fl-accent)" }, children: r("changed") })
            ] })
          },
          l
        )),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "fl-btn subtle",
            style: { marginTop: 8, width: "100%" },
            onClick: () => v("plans"),
            children: r("← Back to plans")
          }
        )
      ] }) : /* @__PURE__ */ n(ne, { children: [
        u.length > 0 && /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ n("div", { className: "fl-search", children: [
            /* @__PURE__ */ e(tn, { size: 14, className: "ic" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: D,
                onChange: (l) => z(l.target.value),
                placeholder: r("Search plan or folder…")
              }
            ),
            D && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn fl-search-clear",
                onClick: () => z(""),
                title: r("Clear search"),
                children: /* @__PURE__ */ e(ct, { size: 13 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "fl-filters", children: [
            ["all", r("All"), u.length],
            ["active", r("In progress"), G],
            ["done", r("Finished"), u.filter((l) => l.status === "done").length],
            [
              "issues",
              r("Problems"),
              u.filter((l) => bt.includes(l.status)).length
            ]
          ].map(([l, R, B]) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${g === l ? " on" : ""}`,
              onClick: () => _(l),
              children: [
                /* @__PURE__ */ e("span", { children: R }),
                B > 0 && /* @__PURE__ */ e("span", { className: "cnt", children: B })
              ]
            },
            l
          )) })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-plan-list", children: [
          u.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: r("No plans yet. Press «New plan» to create the first pipeline.") }),
          u.length > 0 && $.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: r("Nothing matches the filter.") }),
          $.map((l) => {
            const R = l.steps_total ? Math.round(l.steps_done / l.steps_total * 100) : 0, B = $e(l.status);
            return /* @__PURE__ */ n(
              "div",
              {
                className: `fl-plan-item${!W && l.id === y ? " sel" : ""}`,
                onClick: () => {
                  M(!1), b(l.id);
                },
                children: [
                  /* @__PURE__ */ e("div", { className: "fl-plan-title", children: l.title }),
                  /* @__PURE__ */ n("div", { className: "fl-plan-sub", children: [
                    /* @__PURE__ */ e("span", { className: "truncate", title: l.project || r("home folder"), children: l.project ? at(l.project, r("home folder")) : "~" }),
                    /* @__PURE__ */ e("span", { children: pn(l.updated_at, r, t) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 7, gap: 6 }, children: [
                    /* @__PURE__ */ e(He, { status: l.status }),
                    /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                      l.steps_done,
                      "/",
                      l.steps_total,
                      " · ",
                      Ce(l.credits),
                      " ",
                      r("cr")
                    ] })
                  ] }),
                  /* @__PURE__ */ e("div", { className: "fl-bar", children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: "fl-bar-seg",
                      style: {
                        width: `${R}%`,
                        background: B.color
                      }
                    }
                  ) })
                ]
              },
              l.id
            );
          })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("main", { className: "fl-main", children: /* @__PURE__ */ n("div", { className: "fl-main-inner", children: [
      p === "settings" && Q && /* @__PURE__ */ e(
        mn,
        {
          api: a,
          cfg: Q,
          activeSection: m,
          setCfg: X,
          notify: o
        }
      ),
      p === "plans" && W && /* @__PURE__ */ e(
        un,
        {
          recentProjects: C,
          submitting: U,
          onCreate: S,
          onCancel: () => {
            M(!1), !y && u.length > 0 && b(u[0].id);
          }
        }
      ),
      p === "plans" && !W && !s && /* @__PURE__ */ n("div", { className: "fl-empty", children: [
        /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(nn, { size: 22 }) }),
        /* @__PURE__ */ e("b", { children: r("Pick a plan on the left or start a new pipeline") }),
        /* @__PURE__ */ e("div", { style: { maxWidth: 420 }, children: r("Flowline splits a complex task into independent stages, runs them in parallel in Kiro sessions and builds a verifiable report.") }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn primary",
            style: { marginTop: 6 },
            onClick: () => M(!0),
            children: [
              /* @__PURE__ */ e(Ie, { size: 16 }),
              /* @__PURE__ */ e("span", { children: r("Create a new plan") })
            ]
          }
        )
      ] }),
      p === "plans" && !W && s && /* @__PURE__ */ n(ne, { children: [
        /* @__PURE__ */ n(
          "section",
          {
            className: "fl-card hero-card",
            style: {
              "--hero-accent": $e(s.status).color
            },
            children: [
              /* @__PURE__ */ n("div", { className: "fl-hero", children: [
                /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                  /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
                    /* @__PURE__ */ e(He, { status: s.status }),
                    De > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                      r("Active sessions:"),
                      " ",
                      De
                    ] }),
                    ze && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        className: "fl-btn sm ghost",
                        onClick: Ae,
                        title: r("Edit the title, goal or project folder"),
                        children: [
                          /* @__PURE__ */ e($t, { size: 12 }),
                          /* @__PURE__ */ e("span", { children: r("Edit") })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e("h1", { style: { marginTop: 9, overflowWrap: "anywhere" }, children: s.title }),
                  s.request && s.request.trim() !== s.title.trim() && /* @__PURE__ */ e(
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
                      title: s.request,
                      children: s.request
                    }
                  ),
                  /* @__PURE__ */ n("div", { className: "fl-meta-row", children: [
                    /* @__PURE__ */ n("span", { className: "fl-meta-tag", title: s.project || r("home folder"), children: [
                      /* @__PURE__ */ e(nt, { size: 13 }),
                      /* @__PURE__ */ e("span", { children: at(s.project, r("home folder")) })
                    ] }),
                    /* @__PURE__ */ n("span", { className: "fl-meta-tag", children: [
                      /* @__PURE__ */ e(
                        _t,
                        {
                          size: 13,
                          style: { color: s.use_obsidian ? "var(--fl-accent)" : void 0 }
                        }
                      ),
                      /* @__PURE__ */ e("span", { children: s.use_obsidian ? r("Obsidian connected") : r("No Obsidian") })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "fl-meta-tag tabular", children: /* @__PURE__ */ e("span", { children: r("Finished {done} of {total}", { done: Ee, total: s.steps.length }) }) })
                  ] })
                ] }),
                /* @__PURE__ */ n("div", { className: "fl-stats", children: [
                  /* @__PURE__ */ n("div", { className: "fl-stat total", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Total cr.") }),
                    /* @__PURE__ */ e("b", { children: Ce(s.credits.total) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Plan") }),
                    /* @__PURE__ */ e("b", { children: Ce(s.credits.planning) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Steps") }),
                    /* @__PURE__ */ e("b", { children: Ce(s.credits.steps) })
                  ] })
                ] })
              ] }),
              s.steps.length > 0 && /* @__PURE__ */ e("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ e(
                gn,
                {
                  steps: s.steps,
                  large: !0,
                  focusId: k,
                  onSelectStep: (l) => te(k === l ? "" : l)
                }
              ) }),
              s.error && /* @__PURE__ */ n("div", { className: "fl-alert", children: [
                /* @__PURE__ */ e(Ue, { size: 16, style: { flexShrink: 0, marginTop: 1 } }),
                /* @__PURE__ */ e("span", { children: s.error })
              ] }),
              s.results_dir && s.steps.length > 0 && /* @__PURE__ */ n("div", { className: "fl-results-strip", children: [
                /* @__PURE__ */ e(nt, { size: 14, style: { color: "var(--fl-muted)", flexShrink: 0 } }),
                /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Artifacts and report.md:") }),
                /* @__PURE__ */ e("code", { children: s.results_dir }),
                /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: Me, children: [
                  J ? /* @__PURE__ */ e(Ot, { size: 12 }) : /* @__PURE__ */ e(At, { size: 12 }),
                  /* @__PURE__ */ e("span", { children: r(J ? "Copied" : "Copy path") })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { className: "fl-actions-bar", children: [
                !s.busy && s.steps.length === 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => T(
                      () => a.post(`${ae}/plans/${s.id}/plan`),
                      r("Planner started")
                    ),
                    children: [
                      /* @__PURE__ */ e(Re, { size: 15 }),
                      /* @__PURE__ */ e("span", { children: r("Build plan") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && s.status !== "done" && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => T(
                      () => a.post(`${ae}/plans/${s.id}/run`),
                      Xe.includes(s.status) ? r("Run resumed") : r("Pipeline started")
                    ),
                    children: [
                      /* @__PURE__ */ e(an, { size: 15 }),
                      /* @__PURE__ */ e("span", { children: Xe.includes(s.status) ? r("Resume unfinished") : r("Run pipeline") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && s.status === "done" && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => Z(!0),
                    children: [
                      /* @__PURE__ */ e(qe, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Run again") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && Xe.includes(s.status) && Ee > 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => Z(!0),
                    children: [
                      /* @__PURE__ */ e(qe, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Restart from scratch") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && (s.status === "draft" || s.status === "ready") && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => T(
                      () => a.post(`${ae}/plans/${s.id}/plan`),
                      r("Planner restarted")
                    ),
                    children: [
                      /* @__PURE__ */ e(Re, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Rebuild plan") })
                    ]
                  }
                ),
                s.busy && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn pl-danger",
                    onClick: () => T(
                      () => a.post(`${ae}/plans/${s.id}/cancel`),
                      r("Pipeline stopped")
                    ),
                    children: [
                      /* @__PURE__ */ e(rn, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Stop run") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    title: r("Open a persistent chat session with the report.md path and the criteria of all steps"),
                    onClick: async () => {
                      try {
                        const l = await a.post(
                          `${ae}/plans/${s.id}/analyze`
                        );
                        h(l.url);
                      } catch (l) {
                        o(String(l), { type: "error" });
                      }
                    },
                    children: [
                      /* @__PURE__ */ e(Rt, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Analysis in chat") }),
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
                    disabled: s.busy,
                    onClick: () => K(!0),
                    children: [
                      /* @__PURE__ */ e(zt, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Delete") })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          bn,
          {
            steps: s.steps,
            stages: Ye,
            focusId: k,
            upIds: Qe,
            downIds: me,
            editable: ze,
            busy: s.busy || we.includes(s.status),
            onFocus: te,
            onAddStep: ce,
            onStartPlanning: () => void T(
              () => a.post(`${ae}/plans/${s.id}/plan`),
              r("Planner started")
            )
          }
        ),
        /* @__PURE__ */ e("div", { ref: le, children: ke && /* @__PURE__ */ e(
          vn,
          {
            plan: s,
            step: ke,
            byId: Be,
            downIds: me,
            editable: ze,
            startInEdit: V,
            onClearEditFlag: () => F(!1),
            onSelectStep: te,
            onClose: () => A(""),
            onSaveStep: ge,
            onDeleteStep: ve,
            onRerunFromStep: q,
            onOpenChat: (l) => h(`/chat?sid=${l}`),
            notify: o
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ e(
      Se,
      {
        open: se,
        onClose: () => K(!1),
        title: r("Delete plan?"),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => K(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(
            ue,
            {
              danger: !0,
              onClick: async () => {
                if (!s) return;
                const l = s.id;
                K(!1), await T(
                  () => a.del(`${ae}/plans/${l}`),
                  r("Plan deleted")
                ), b("");
              },
              children: r("Delete plan")
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          r("Plan"),
          " ",
          /* @__PURE__ */ n("b", { children: [
            "«",
            s == null ? void 0 : s.title,
            "»"
          ] }),
          " ",
          r("will be removed from the Flowline list. Persistent sessions created in Kiro Crew are kept.")
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Se,
      {
        open: ie,
        onClose: () => Z(!1),
        title: r("Run all steps from the start?"),
        maxWidth: 460,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => Z(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(
            ue,
            {
              primary: !0,
              onClick: async () => {
                Z(!1), await ye();
              },
              children: r("Reset and run")
            }
          )
        ] }),
        children: /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: r("All {n} plan steps will go to the «Pending» status and the pipeline will run them again from the first stage.", { n: (s == null ? void 0 : s.steps.length) ?? 0 }) })
      }
    ),
    /* @__PURE__ */ e(
      Se,
      {
        open: de,
        onClose: () => ee(!1),
        title: r("Plan settings"),
        maxWidth: 560,
        footer: /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e(ue, { onClick: () => ee(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(ue, { primary: !0, disabled: !E.title.trim(), onClick: Ve, children: r("Save") })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: r("Plan name") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: E.title,
              onChange: (l) => H({ ...E, title: l.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: r("Goal / request") }),
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 5,
              value: E.request,
              onChange: (l) => H({ ...E, request: l.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: r("Project working folder") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: E.project,
              onChange: (l) => H({ ...E, project: l.target.value }),
              placeholder: r("Empty means the home folder (~)")
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: r("Credit limit (0 — no limit)") }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              step: "any",
              value: E.max_credits,
              onChange: (l) => H({ ...E, max_credits: Wt(l.target.value) })
            }
          ),
          /* @__PURE__ */ n("label", { className: "pl-row", style: { marginTop: 14, cursor: "pointer", gap: 8 }, children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: E.use_obsidian,
                onChange: (l) => H({ ...E, use_obsidian: l.target.checked })
              }
            ),
            /* @__PURE__ */ e("span", { children: r("Use Obsidian notes when planning") })
          ] })
        ] })
      }
    )
  ] });
}
const j = "/api/apps/task-dashboard", oe = "", ht = ["open", "running", "verifying", "done", "blocked", "cancelled"], Le = {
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
}, rt = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing",
  stalled: "Stalled: no new output"
}, Fe = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c", stalled: "#f0a04b" }, Ze = 4e3, vt = (r) => r.split(`
`).map((t) => t.trim()).filter(Boolean), st = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], it = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], et = "tdb.lastProject", je = "not_delivered", tt = "tdb.summaryPanel", Lt = Pt(() => {
});
function Ft(r, t) {
  L(() => {
    const a = r.current;
    if (!a) return;
    const o = a.closest(".tdb"), h = () => o == null ? void 0 : o.style.setProperty(t, `${a.offsetHeight}px`);
    h();
    const d = new ResizeObserver(h);
    return d.observe(a), () => d.disconnect();
  }, [r, t]);
}
const wn = `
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
.tdb { color-scheme: dark; }
.tdb select { background: #181b22; color: #e8e8ea; border: 1px solid #3a3f4b; border-radius: 8px; padding: 6px 8px; font: inherit; max-width: 100%; }
.tdb select:focus { outline: none; border-color: #6fcf97; }
.tdb select option, .tdb select optgroup { background: #181b22; color: #e8e8ea; }
.tdb .chip {
  background: transparent; color: #aab0bb; border: 1px solid #3a3f4b; border-radius: 999px;
  padding: 3px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.tdb .chip:hover:not(:disabled) { border-color: #6f7581; color: #fff; }
.tdb .chip.on { color: #101217; background: #6fcf97; border-color: transparent; font-weight: 600; }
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
`, kn = 14 * 24 * 3600;
function yt(r, t) {
  return r.status === "cancelled" && (r.updated_at ?? 0) < t - kn;
}
function Bt(r) {
  return (r.status === "done" || r.status === "blocked") && (!r.seen_at || (r.updated_at ?? 0) > r.seen_at);
}
function Mt(r) {
  return r.status === "blocked" || !!r.live && r.live !== "working" || Bt(r) || !!r.description && !!r.draft_description;
}
function Ne(r) {
  return r instanceof Error ? r.message : String(r);
}
function Pe(r, t) {
  return r ? t && r === t ? "~" : t && r.startsWith(t + "/") ? "~" + r.slice(t.length) : r : "";
}
function he(r) {
  const t = r.on ? { background: r.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${r.on ? " on" : ""}`, style: t, disabled: r.disabled, onClick: r.onClick, children: [
    r.label,
    r.count !== void 0 ? ` ${r.count}` : ""
  ] });
}
function ut({ todo: r }) {
  const t = fe(), a = Fe[r.live ?? "idle"];
  return /* @__PURE__ */ n("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: Oe[r.status], borderColor: Oe[r.status] }, children: t(Le[r.status]) }),
    r.live && /* @__PURE__ */ n("span", { className: "pill", title: t("Session state:"), style: { color: a, borderColor: a }, children: [
      "● ",
      t(rt[r.live])
    ] })
  ] });
}
function xt(r) {
  if (r.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(r.sessions ?? []).map((a) => a.at));
  return Math.max(r.updated_at ?? 0, t);
}
function Kt({ todos: r }) {
  const t = fe(), a = r.length, o = r.filter((d) => d.status === "done").length, h = a ? Math.round(o / a * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${h}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: o, total: a }) })
  ] });
}
function Nn({ todos: r }) {
  const t = fe(), a = ht.map((o) => ({ s: o, n: r.filter((h) => h.status === o).length })).filter((o) => o.n > 0);
  return a.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: a.map(({ s: o, n: h }) => /* @__PURE__ */ n("span", { style: { color: Oe[o] }, children: [
    "● ",
    h,
    " ",
    t(Le[o]).toLowerCase()
  ] }, o)) });
}
const Cn = { pass: "#6fcf97", fail: "#ec6f6f", unknown: "#e0b84f" }, Sn = { pass: "✓", fail: "✗", unknown: "?" };
function Tn(r) {
  const t = fe(), a = r.verdict;
  return a.mode === "forced" ? /* @__PURE__ */ e("span", { className: "muted", children: t("Closed without the check: {reason}", { reason: a.reason }) }) : a.mode === "manual" ? /* @__PURE__ */ e("span", { className: "muted", children: t("Closed by hand") }) : /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, fontSize: 13 }, children: [
    /* @__PURE__ */ n("span", { className: "muted", children: [
      t(a.mode === "human" ? "Confirmed by you" : "Last check"),
      ": ",
      new Date(a.at * 1e3).toLocaleString(),
      " · ",
      t(a.status === "done" ? "Passed" : "Not passed")
    ] }),
    a.error && /* @__PURE__ */ e("span", { className: "danger", children: a.error }),
    a.items.map((o) => /* @__PURE__ */ n("div", { style: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { color: Cn[o.verdict], fontWeight: 600 }, children: Sn[o.verdict] }),
      /* @__PURE__ */ n("span", { style: { overflowWrap: "anywhere" }, children: [
        o.text,
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("span", { className: "muted", children: o.evidence })
      ] })
    ] }, o.id))
  ] });
}
const ft = {
  no_branch: "#8b919c",
  dirty: "#ec6f6f",
  unpushed: "#e0b84f",
  pushed_no_mr: "#e0b84f",
  mr_open: "#6c9fff",
  in_develop: "#6fcf97",
  in_main: "#4fd1c5"
}, Pn = {
  no_branch: "No branch",
  dirty: "Not committed",
  unpushed: "Not pushed",
  pushed_no_mr: "Pushed, no MR",
  mr_open: "MR open",
  in_develop: "Delivered",
  in_main: "In release"
}, _n = {
  no_branch: "No branch with this Jira key was found in the project folder.",
  dirty: "The branch has uncommitted changes.",
  unpushed: "Some commits are not on origin yet.",
  pushed_no_mr: "Pushed to origin, no merge request yet.",
  mr_open: "The merge request is open and not merged yet.",
  in_develop: "Merged into develop: ready for the release.",
  in_main: "Merged into main: in the current release."
}, Dn = {
  dirty: "Uncommitted changes",
  unpushed: "Commits not on origin",
  jira_done_not_delivered: "Jira says Done, but the code is not in develop",
  not_a_repo: "The project folder is not a git repository"
}, jn = ["готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"];
function Rn(r) {
  return !!r.jira_status && jn.includes(r.jira_status.trim().toLowerCase());
}
function lt(r) {
  const t = r.delivery;
  return !t || r.status === "cancelled" || t.warnings.includes("not_a_repo") || t.stage === "in_develop" || t.stage === "in_main" || t.stage === "no_branch" && !t.key ? !1 : r.status === "done" || Rn(t);
}
const $n = ["open", "merged", "closed", "unknown"];
function wt(r) {
  const t = fe(), [a, o] = c(!1), { todo: h, api: d, interactive: p } = r, v = h.delivery;
  if (!v || v.stage === "no_branch" && !v.key && h.status !== "done") return null;
  const m = ft[v.stage], w = [t(_n[v.stage]), ...v.warnings.map((P) => t(Dn[P] ?? P))].join(`
`), u = `⎇ ${t(Pn[v.stage])}${v.warnings.length ? " ⚠" : ""}`;
  return p ? /* @__PURE__ */ n("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: w,
        "aria-expanded": a,
        onClick: () => o((P) => !P),
        style: { color: m, borderColor: m, background: "transparent", cursor: "pointer" },
        children: u
      }
    ),
    a && /* @__PURE__ */ e(On, { todoId: h.id, api: d })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: w, style: { color: m, borderColor: m }, children: u });
}
function On(r) {
  const t = fe(), { todoId: a, api: o } = r, [h, d] = c(null), [p, v] = c("");
  if (L(() => {
    let w = !0, u;
    const P = () => {
      o.get(`${j}/todos/${a}/delivery`).then((D) => {
        w && (d(D), v(""), D.refreshing && (u = setTimeout(P, 3e3)));
      }).catch((D) => {
        w && v(Ne(D));
      });
    };
    return P(), () => {
      w = !1, u && clearTimeout(u);
    };
  }, [o, a]), p) return /* @__PURE__ */ e("span", { className: "danger", children: p });
  if (!h) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const m = h.repos.flatMap((w) => w.branches.map((u) => ({ repo: w.name, b: u })));
  return /* @__PURE__ */ n("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    m.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: h.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    m.map(({ repo: w, b: u }) => {
      const P = [
        u.dirty ? t("uncommitted changes") : "",
        u.unpushed ? t("{n} commits not on origin", { n: u.unpushed }) : "",
        u.in_main ? t("in main") : u.in_develop ? t("in develop") : ""
      ].filter(Boolean).join(" · ");
      return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 2 }, children: [
        /* @__PURE__ */ n("span", { children: [
          "⎇ ",
          /* @__PURE__ */ e("b", { children: u.branch }),
          " ",
          /* @__PURE__ */ e("span", { className: "muted", children: w })
        ] }),
        P && /* @__PURE__ */ e("span", { className: "muted", children: P }),
        u.mr.state !== "none" && /* @__PURE__ */ n("span", { children: [
          t("Merge request"),
          ": ",
          t($n.includes(u.mr.state) ? u.mr.state : "unknown"),
          u.mr.target ? ` → ${u.mr.target}` : "",
          " ",
          u.mr.url && /* @__PURE__ */ e("a", { href: u.mr.url, target: "_blank", rel: "noreferrer", children: t("Open link") }),
          u.mr.error && /* @__PURE__ */ n("span", { className: "muted", children: [
            " · ",
            u.mr.error
          ] })
        ] })
      ] }, `${w}:${u.branch}`);
    }),
    h.jira && /* @__PURE__ */ n("span", { className: "muted", children: [
      "Jira: ",
      h.jira.status ?? t("unknown"),
      h.jira.error ? ` · ${h.jira.error}` : ""
    ] }),
    h.stale && /* @__PURE__ */ e("span", { className: "muted", children: t("Data is older than its check interval; it is being refreshed.") })
  ] });
}
function Jn() {
  var T;
  const [r, t] = c("en"), a = (C, $) => Et(r, C, $), o = Nt(), h = ot(), d = Ct(), [p, v] = c([]), [m, w] = c([]), [u, P] = c(""), [D, z] = c({ updated_at: null, running: !1, projects: {} }), [g, _] = c(null), [y, b] = c(() => {
    try {
      return localStorage.getItem(et);
    } catch {
      return null;
    }
  }), [s, x] = c(!1), [k, A] = c("tasks"), [V, F] = c("ok"), [W, M] = c(null), U = Te((C) => {
    b(C);
    try {
      C === null ? localStorage.removeItem(et) : localStorage.setItem(et, C);
    } catch {
    }
  }, []);
  L(() => {
    s && y && y !== oe && !m.some((C) => C.path === y) && U(null);
  }, [s, y, m, U]);
  const [Y, Q] = c(null), [X, J] = c(!1), [re, se] = c(!1), [K, ie] = c(() => {
    try {
      return localStorage.getItem(tt) === "1";
    } catch {
      return !1;
    }
  }), [Z, de] = c(null), ee = dt(null);
  Ft(ee, "--tdb-top-h");
  const E = Te((C) => {
    de(C), ie(!0);
    try {
      localStorage.setItem(tt, "1");
    } catch {
    }
  }, []), H = () => {
    const C = !K;
    ie(C);
    try {
      localStorage.setItem(tt, C ? "1" : "0");
    } catch {
    }
  }, le = Te(async () => {
    try {
      const C = await o.get(`${j}/todos`);
      v(C.todos), w(C.projects), P(C.home), z(C.delivery), Q(null), x(!0), F(C.gateway ?? "ok"), C.language && t(C.language);
    } catch (C) {
      Q(Ne(C));
    }
  }, [o]), N = Jt().active !== !1;
  L(() => {
    if (!N) return;
    le();
    const C = setInterval(() => void le(), 5e3);
    return () => clearInterval(C);
  }, [le, N]);
  const I = St(), G = p.filter(Mt).length;
  L(() => {
    I(G);
  }, [G, I]);
  const i = async (C, $) => {
    J(!0);
    try {
      await C(), $ && h($, { type: "success" }), await le();
    } catch (te) {
      h(Ne(te), { type: "error" });
    } finally {
      J(!1);
    }
  };
  return /* @__PURE__ */ e(Ge.Provider, { value: { lang: r, t: a }, children: /* @__PURE__ */ e(Lt.Provider, { value: E, children: /* @__PURE__ */ n("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: wn }),
    /* @__PURE__ */ n("div", { ref: ee, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ n("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ n("span", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${k === "tasks" ? " on" : ""}`,
              "aria-pressed": k === "tasks",
              onClick: () => A("tasks"),
              children: a("Tasks")
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${k === "plan" ? " on" : ""}`,
              "aria-pressed": k === "plan",
              onClick: () => A("plan"),
              children: a("Plan")
            }
          )
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: a("Language") }),
        /* @__PURE__ */ e("select", { value: r, onChange: (C) => {
          const $ = C.target.value;
          t($), i(() => o.put(`${j}/settings`, { language: $ }));
        }, children: pt.map((C) => /* @__PURE__ */ e("option", { value: C.code, children: C.label }, C.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            onClick: H,
            "aria-pressed": K,
            title: a(K ? "Hide summary files" : "Show summary files"),
            "aria-label": a(K ? "Hide summary files" : "Show summary files"),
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
            onClick: () => se(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    re && /* @__PURE__ */ e(
      En,
      {
        api: o,
        run: i,
        home: u,
        lang: r,
        onClose: () => se(!1),
        onSaved: (C) => {
          t(C), se(!1);
        }
      }
    ),
    k === "plan" ? /* @__PURE__ */ e(xn, {}) : /* @__PURE__ */ n("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ n("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        Y && /* @__PURE__ */ e("div", { className: "danger", children: a("Could not load data: {error}", { error: Y }) }),
        V === "unresponsive" && /* @__PURE__ */ e("div", { className: "danger", children: a("KiroCrew gateway does not respond: session states are not updated.") }),
        y === null ? /* @__PURE__ */ e(
          zn,
          {
            todos: p,
            projects: m,
            home: u,
            busy: X,
            run: i,
            api: o,
            delivery: D,
            onOpen: (C, $) => {
              _($ ?? null), U(C);
            },
            onOpenTask: (C, $) => {
              M({ key: C, id: $ }), _(null), U(C);
            }
          }
        ) : /* @__PURE__ */ e(
          Fn,
          {
            projectKey: y,
            todos: p.filter((C) => C.project === y),
            projects: m,
            home: u,
            busy: X,
            run: i,
            onPathChange: U,
            api: o,
            navigate: d,
            onBack: () => {
              M(null), _(null), U(null);
            },
            initialTaskId: W && W.key === y ? W.id : null,
            initialFilter: g,
            notRepo: !!((T = D.projects[y]) != null && T.not_repo)
          },
          y
        )
      ] }),
      K && /* @__PURE__ */ e(An, { api: o, onClose: H, filePath: Z, onFilePath: de })
    ] })
  ] }) }) });
}
function An(r) {
  const { api: t, onClose: a, filePath: o, onFilePath: h } = r, d = fe(), [p, v] = c(null), [m, w] = c(null), [u, P] = c(""), [D, z] = c(""), g = Te(async () => {
    try {
      v(await t.get(`${j}/summaries`)), P("");
    } catch (y) {
      P(Ne(y));
    }
  }, [t]);
  L(() => {
    g();
    const y = setInterval(() => void g(), 1e4);
    return () => clearInterval(y);
  }, [g]), L(() => {
    if (w(null), z(""), o === null) return;
    let y = !0;
    return t.get(`${j}/file?path=${encodeURIComponent(o)}`).then((b) => {
      y && w(b);
    }).catch((b) => {
      y && z(Ne(b));
    }), () => {
      y = !1;
    };
  }, [t, o]);
  const _ = (y) => new Date(y * 1e3).toLocaleString();
  return /* @__PURE__ */ n("aside", { "aria-label": d("Summary files"), style: {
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
      /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: d("Summary files") }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          onClick: a,
          title: d("Hide summary files"),
          "aria-label": d("Hide summary files"),
          style: { fontSize: 18, lineHeight: 1 },
          children: "×"
        }
      )
    ] }),
    u && /* @__PURE__ */ e("div", { className: "danger", children: u }),
    o !== null ? /* @__PURE__ */ n(ne, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => h(null), children: [
        "← ",
        d("Back to the list")
      ] }) }),
      D && /* @__PURE__ */ e("div", { className: "danger", children: d("Could not open the file: {error}", { error: D }) }),
      m && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: m.path }),
      m && m.truncated && /* @__PURE__ */ e("div", { className: "muted", children: d("Only the first part is shown: the file is larger than 512 KB.") }),
      m && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(Ke, { content: m.content }) })
    ] }) : p && p.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: d("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((p == null ? void 0 : p.files) ?? []).map((y) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => h(`${(p == null ? void 0 : p.dir) ?? ""}/${y.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "#e8e8ea",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: y.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: _(y.modified) })
    ] }) }, y.name)) }),
    p && o === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: d("Folder: {dir}", { dir: p.dir }) })
  ] });
}
function qt(r) {
  const t = fe(), { api: a, onPick: o, initial: h } = r, [d, p] = c(null), [v, m] = c(""), w = Te(async (P) => {
    try {
      const D = await a.get(`${j}/dirs${P ? `?path=${encodeURIComponent(P)}` : ""}`);
      p(D), m("");
    } catch (D) {
      m(Ne(D));
    }
  }, [a]);
  if (L(() => {
    w(h || void 0);
  }, [w, h]), !d) return /* @__PURE__ */ e("div", { className: "muted", children: v || t("Opening folders…") });
  const u = d.path.replace(d.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void w(d.home), children: t("home") }),
      u.map((P, D) => {
        const z = d.home + "/" + u.slice(0, D + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void w(z), children: P })
        ] }, z);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      d.parent && /* @__PURE__ */ e(he, { label: t("↑ up"), onClick: () => void w(d.parent) }),
      d.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      d.dirs.map((P) => /* @__PURE__ */ e(he, { label: `📁 ${P}`, onClick: () => void w(d.path + "/" + P) }, P))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(O, { primary: !0, onClick: () => o(d.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: Pe(d.path, d.home) })
    ] }),
    v && /* @__PURE__ */ e("div", { className: "danger", children: v })
  ] });
}
function zn(r) {
  const t = fe(), { todos: a, projects: o, home: h, busy: d, run: p, api: v, delivery: m, onOpen: w, onOpenTask: u } = r, [P, D] = c(null), [z, g] = c(null), [_, y] = c(!1), [b, s] = c(""), x = (i, T) => {
    const C = o.map((S) => S.path), $ = C.indexOf(i), te = C.indexOf(T);
    $ < 0 || te < 0 || $ === te || (C.splice($, 1), C.splice(te, 0, i), p(() => v.put(`${j}/projects/order`, { paths: C })));
  }, [k, A] = c("none"), [V, F] = c(""), [W, M] = c(""), [U, Y] = c(!1), [Q, X] = c(st[0]), [J, re] = c(it[0]), [se, K] = c(""), [ie, Z] = c(""), [de, ee] = c(""), [E, H] = c(oe), le = xe(() => [
    { key: oe, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: a.filter((i) => i.project === oe) },
    ...o.map((i) => ({ key: i.path, name: i.name, path: i.path, color: i.color, icon: i.icon, todos: a.filter((T) => T.project === i.path) }))
  ], [a, o, t]), N = (i) => {
    i.preventDefault(), !(!W || d) && p(async () => {
      await v.post(`${j}/projects`, { name: V, path: W, color: Q, icon: J }), F(""), M(""), A("none");
    }, t("Project created"));
  }, I = (i) => {
    i.preventDefault(), !(!se.trim() || d) && p(async () => {
      await v.post(`${j}/todos`, { title: se, description: ie, project: E, jira_key: de }), K(""), Z(""), ee(""), A("none");
    }, t("Task created"));
  }, G = le.filter((i) => {
    const T = b.trim().toLowerCase();
    return !T || i.name.toLowerCase().includes(T) || i.path.toLowerCase().includes(T);
  });
  return /* @__PURE__ */ n(ne, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(O, { primary: !0, onClick: () => {
        Y(!1), A(k === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(O, { onClick: () => A(k === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: b,
          onChange: (i) => s(i.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const i = (q) => {
        var ye;
        return q === oe ? t("Standalone tasks") : ((ye = o.find((Ae) => Ae.path === q)) == null ? void 0 : ye.name) ?? q;
      }, T = Bt, C = a.filter(Mt), $ = Date.now() / 1e3 - 7 * 24 * 3600, te = a.filter((q) => (q.status === "done" || q.status === "cancelled") && (q.updated_at ?? 0) >= $).sort((q, ye) => (ye.updated_at ?? 0) - (q.updated_at ?? 0)).slice(0, 15), S = a.filter(T).length, ce = b.trim().toLowerCase(), ge = ce ? a.filter((q) => `${q.title} ${q.jira_key} ${q.description}`.toLowerCase().includes(ce)) : [], ve = (q) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            p(() => v.post(`${j}/todos/${q.id}/seen`, {})), u(q.project, q.id);
          },
          children: [
            /* @__PURE__ */ e(ut, { todo: q }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: q.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: i(q.project) })
          ]
        },
        q.id
      );
      return /* @__PURE__ */ n(ne, { children: [
        C.length > 0 && !ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ n("span", { children: [
              t("Needs attention"),
              " · ",
              C.length
            ] }),
            S > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void p(() => v.post(`${j}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          C.map(ve)
        ] }),
        te.length > 0 && !ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": _,
              style: { textAlign: "left", padding: 0 },
              onClick: () => y((q) => !q),
              children: /* @__PURE__ */ n("span", { className: "label", children: [
                _ ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                te.length
              ] })
            }
          ),
          _ && te.map(ve)
        ] }),
        ce && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ge.length
          ] }),
          ge.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ge.map(ve)
        ] })
      ] });
    })(),
    k === "project" && /* @__PURE__ */ n("form", { onSubmit: N, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: V, onChange: (i) => F(i.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          st.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => X(i),
              "aria-label": i,
              style: { width: 22, height: 22, borderRadius: 11, background: i, border: Q === i ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            i
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          it.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => re(i),
              style: { fontSize: 18, background: J === i ? "#262a33" : "transparent", border: "1px solid " + (J === i ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: i
            },
            i
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        W && !U ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: Pe(W, h) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Y(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(qt, { api: v, initial: h, onPick: (i) => {
          M(i), Y(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !W || d, children: t("Create project") }) })
    ] }),
    k === "task" && /* @__PURE__ */ n("form", { onSubmit: I, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: se, onChange: (i) => K(i.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(he, { label: t("Standalone tasks"), on: E === oe, onClick: () => H(oe) }),
          o.map((i) => /* @__PURE__ */ e(he, { label: i.name, on: E === i.path, onClick: () => H(i.path) }, i.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ie, onChange: (i) => Z(i.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: de, onChange: (i) => ee(i.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !se.trim() || d, children: t("Create task") }) })
    ] }),
    le.length === 0 && /* @__PURE__ */ e(Tt, { title: t("No projects yet") }),
    /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ n("span", { children: [
        t("Delivery check"),
        ": ",
        m.updated_at ? t("updated {time}", { time: new Date(m.updated_at * 1e3).toLocaleString() }) : t("not checked yet")
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          disabled: d || m.running,
          onClick: () => void p(() => v.post(`${j}/delivery/refresh`, {})),
          children: m.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    o.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: G.map((i) => {
      var C;
      const T = i.key !== oe;
      return /* @__PURE__ */ n(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: T,
          className: `card glow${i.key === oe ? " dashed" : ""}${P === i.key ? " dragging" : ""}${z === i.key && P && P !== i.key ? " drop" : ""}`,
          style: { "--c": i.color || "#6f7581" },
          onDragStart: T ? ($) => {
            D(i.key), $.dataTransfer.effectAllowed = "move", $.dataTransfer.setData("text/plain", i.key);
          } : void 0,
          onDragOver: T && P ? ($) => {
            $.preventDefault(), g(i.key);
          } : void 0,
          onDragLeave: () => g(($) => $ === i.key ? null : $),
          onDrop: T && P ? ($) => {
            $.preventDefault();
            const te = P;
            D(null), g(null), x(te, i.key);
          } : void 0,
          onDragEnd: () => {
            D(null), g(null);
          },
          onClick: () => w(i.key),
          onKeyDown: ($) => {
            $.key === "Enter" && w(i.key);
          },
          children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: i.color || void 0 }, children: [
                i.icon ? `${i.icon} ` : "",
                i.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i.path ? Pe(i.path, h) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Kt, { todos: i.todos }),
            /* @__PURE__ */ e(Nn, { todos: i.todos }),
            i.key !== oe && ((C = m.projects[i.key]) == null ? void 0 : C.not_repo) && /* @__PURE__ */ n("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const $ = i.todos.filter(lt).length;
              return $ > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: ft.unpushed },
                  onClick: (te) => {
                    te.stopPropagation(), w(i.key, je);
                  },
                  onKeyDown: (te) => te.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: $ })
                }
              ) : null;
            })()
          ]
        },
        i.key || "standalone"
      );
    }) })
  ] });
}
function En(r) {
  const t = fe(), { api: a, run: o, home: h, lang: d, onClose: p, onSaved: v } = r, [m, w] = c(null), [u, P] = c(null), [D, z] = c(d), [g, _] = c(""), [y, b] = c(null);
  return L(() => {
    const x = (k) => {
      k.key === "Escape" && !y && p();
    };
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, [p, y]), L(() => {
    a.get(`${j}/settings`).then((x) => {
      w(x), _(x.summary_dir_is_default ? "" : x.summary_dir);
    }).catch((x) => P(Ne(x)));
  }, []), /* @__PURE__ */ n("div", { onClick: p, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ n(
      "form",
      {
        onClick: (x) => x.stopPropagation(),
        onSubmit: (x) => {
          x.preventDefault(), o(async () => {
            const k = await a.put(`${j}/settings`, { language: D, summary_dir: g.trim() });
            w(k), _(k.summary_dir_is_default ? "" : k.summary_dir), v(D);
          }, t("Settings saved"));
        },
        className: "panel",
        style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
        children: [
          /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Application settings") }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: p, children: t("Close (Esc)") })
          ] }),
          u && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: u }) }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Language") }),
            /* @__PURE__ */ e("select", { value: D, onChange: (x) => z(x.target.value), children: pt.map((x) => /* @__PURE__ */ e("option", { value: x.code, children: x.label }, x.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: g,
                onChange: (x) => _(x.target.value),
                disabled: !m,
                placeholder: (m == null ? void 0 : m.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ n("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              m && Pe(m.summary_dir_default, h)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { type: "button", onClick: () => _(""), disabled: !m, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            Wn.map((x) => /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ut[x]) }),
              /* @__PURE__ */ e(O, { type: "button", onClick: () => b(x), children: t("Edit") })
            ] }, x))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: m ? Pe(m.data_dir, h) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(O, { type: "button", onClick: p, children: t("Cancel") }),
            /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !m, children: t("Save") })
          ] })
        ]
      }
    ),
    y && /* @__PURE__ */ e(In, { api: a, run: o, kind: y, lang: d, onClose: () => b(null) })
  ] });
}
const Wn = ["launch", "draft"], Ut = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function In(r) {
  const t = fe(), { api: a, run: o, kind: h, onClose: d } = r, [p, v] = c(r.lang), [m, w] = c(null), [u, P] = c(""), [D, z] = c(null);
  L(() => {
    const b = (s) => {
      s.key === "Escape" && d();
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [d]), L(() => {
    w(null), z(null), a.get(`${j}/prompts/${h}/${p}`).then((b) => {
      w(b), P(b.text);
    }).catch((b) => z(Ne(b)));
  }, [h, p]);
  const g = (b, s) => {
    o(async () => {
      const x = await a.put(`${j}/prompts/${h}/${p}`, b);
      w(x), P(x.text);
    }, s);
  }, _ = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && g({ text: "" }, t("Prompt reset"));
  }, y = m !== null && u !== m.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (b) => {
        b.stopPropagation(), d();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ n(
        "form",
        {
          onClick: (b) => b.stopPropagation(),
          onSubmit: (b) => {
            b.preventDefault(), y && g({ text: u }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ut[h]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: d, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: p, onChange: (b) => v(b.target.value), children: pt.map((b) => /* @__PURE__ */ e("option", { value: b.code, children: b.label }, b.code)) }),
              m && /* @__PURE__ */ e("span", { className: "muted", children: m.custom ? t("Customised") : t("Built-in default") })
            ] }),
            D && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: D }) }),
            /* @__PURE__ */ n("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              m && /* @__PURE__ */ n(ne, { children: [
                t("Placeholders:"),
                " ",
                m.placeholders.map((b) => `{${b}}`).join(" "),
                ". "
              ] }),
              m && m.required.length > 0 && /* @__PURE__ */ n(ne, { children: [
                t("Must stay in the text:"),
                " ",
                m.required.map((b) => `{${b}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: u,
                onChange: (b) => P(b.target.value),
                disabled: !m,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(O, { type: "button", onClick: _, disabled: !m || !m.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(O, { type: "button", onClick: d, children: t("Cancel") }),
                /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !y, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Ln(r) {
  const t = fe(), { api: a, run: o, project: h, home: d, taskCount: p, onClose: v, onMoved: m, onDeleted: w } = r, [u, P] = c(h.name), [D, z] = c(h.color), [g, _] = c(h.icon), [y, b] = c(h.path), [s, x] = c(!1), k = h.playbook, [A, V] = c(((k == null ? void 0 : k.standards) ?? []).join(`
`)), [F, W] = c((k == null ? void 0 : k.output_template) ?? ""), [M, U] = c((k == null ? void 0 : k.default_trust) == null ? "task" : k.default_trust ? "on" : "off"), [Y, Q] = c(((k == null ? void 0 : k.mcp_allowed) ?? []).join(`
`)), [X, J] = c(null), [re, se] = c([]), K = vt(A), ie = vt(Y), Z = F.length + K.reduce((N, I) => N + I.length + 3, 0) > Ze, de = () => {
    const N = F.trim();
    return !K.length && !N && M === "task" && !ie.length ? null : { standards: K, output_template: F, default_trust: M === "task" ? null : M === "on", mcp_allowed: ie };
  }, ee = (N) => N.code === "missing_path" ? t("Not found in the vault: {path}", { path: N.path ?? "" }) : N.code === "no_vault" ? t("The vault folder does not exist: {path}", { path: N.path ?? "" }) : t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.");
  L(() => {
    const N = (I) => {
      I.key === "Escape" && v();
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [v]);
  const E = (N) => {
    if (N.preventDefault(), !u.trim()) return;
    const I = { name: u.trim(), color: D, icon: g, playbook: de() }, G = y !== h.path;
    G && (I.path = y), o(async () => {
      const i = await a.patch(`${j}/projects?path=${encodeURIComponent(h.path)}`, I), T = (i == null ? void 0 : i.warnings) ?? [];
      G && m(y), T.length ? se(T) : v();
    }, t("Settings saved"));
  }, H = () => {
    o(async () => {
      J(await a.post(`${j}/projects/playbook/check`, { standards: K }));
    });
  }, le = () => {
    p > 0 || !window.confirm(t("Delete project “{name}”?", { name: h.name })) || o(async () => {
      await a.del(`${j}/projects?path=${encodeURIComponent(h.path)}`), v(), w();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: v, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ n(
    "form",
    {
      onClick: (N) => N.stopPropagation(),
      onSubmit: E,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: v, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: u, onChange: (N) => P(N.target.value) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            st.map((N) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => z(N),
                "aria-label": N,
                style: { width: 22, height: 22, borderRadius: 11, background: N, border: D === N ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              N
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            it.map((N) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => _(N),
                style: { fontSize: 18, background: g === N ? "#262a33" : "transparent", border: "1px solid " + (g === N ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: N
              },
              N
            ))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ n("div", { className: "muted", style: { wordBreak: "break-all", color: y !== h.path ? "#e0b84f" : void 0 }, children: [
            Pe(y, d),
            y !== h.path && "  " + t("(will be changed)")
          ] }),
          s ? /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(qt, { api: a, initial: y || d, onPick: (N) => {
              b(N), x(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { onClick: () => x(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { onClick: () => x(!0), children: t("Change folder") }) }),
          y !== h.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10, borderTop: "1px solid #262a33", paddingTop: 12 }, children: [
          /* @__PURE__ */ e("div", { style: { fontSize: 14, fontWeight: 600 }, children: t("Playbook") }),
          /* @__PURE__ */ e("div", { className: "muted", children: t("Standards and the response format go into the first message of each new session. Running sessions are not changed.") }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Standards: note paths in the Obsidian vault, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 4, value: A, onChange: (N) => {
              V(N.target.value), J(null);
            } }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }, children: [
              /* @__PURE__ */ e(O, { onClick: H, children: t("Check paths") }),
              X && /* @__PURE__ */ e("span", { className: "muted", children: X.vault_ok ? t("Vault: {path}", { path: X.vault }) : t("The vault folder does not exist: {path}", { path: X.vault }) })
            ] }),
            X == null ? void 0 : X.paths.map((N) => /* @__PURE__ */ n("div", { className: "muted", style: { color: N.exists ? void 0 : "#e0b84f" }, children: [
              N.path,
              " - ",
              N.exists ? t("Found") : t("Not found")
            ] }, N.path))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Response format") }),
            /* @__PURE__ */ e("textarea", { rows: 6, maxLength: Ze, value: F, onChange: (N) => W(N.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("{count} of {max} characters", { count: F.length, max: Ze }) }),
            Z && /* @__PURE__ */ e("div", { style: { color: "#e0b84f" }, children: t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Default trust for the tasks") }),
            /* @__PURE__ */ n("select", { value: M, onChange: (N) => U(N.target.value), children: [
              /* @__PURE__ */ e("option", { value: "task", children: t("Each task decides") }),
              /* @__PURE__ */ e("option", { value: "on", children: t("On") }),
              /* @__PURE__ */ e("option", { value: "off", children: t("Off") })
            ] }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Used when a task has no trust setting of its own.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("MCP servers the project needs, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 2, value: Y, onChange: (N) => Q(N.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Allow them in KiroCrew at the first launch.") })
          ] }),
          re.length > 0 && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, color: "#e0b84f" }, children: [
            /* @__PURE__ */ e("div", { children: t("Saved. Check the warnings below.") }),
            re.map((N, I) => /* @__PURE__ */ e("div", { children: ee(N) }, I))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !u.trim(), children: t("Save") }),
          /* @__PURE__ */ e(O, { onClick: v, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          p === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: le, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: p }) })
        ] })
      ]
    }
  ) });
}
function Fn(r) {
  const t = fe(), { projectKey: a, todos: o, projects: h, home: d, busy: p, run: v, api: m, navigate: w, onBack: u, onPathChange: P, initialTaskId: D, initialFilter: z, notRepo: g } = r, _ = h.find((S) => S.path === a), [y, b] = c(!1), s = a === oe ? t("Standalone tasks") : (_ == null ? void 0 : _.name) ?? a, x = (_ == null ? void 0 : _.color) || void 0, [k, A] = c(
    z === je ? je : "all"
  ), [V, F] = c("all"), [W, M] = c(!1), [U, Y] = c(""), [Q, X] = c(""), [J, re] = c(""), [se, K] = c(D ?? null), ie = dt(null);
  Ft(ie, "--pp-head-h"), L(() => {
    if (a === oe) return;
    let S = !0;
    const ce = () => m.get(`${j}/projects/usage?path=${encodeURIComponent(a)}`).then((ve) => {
      S && de(ve);
    }).catch(() => {
    });
    ce();
    const ge = setInterval(() => void ce(), 3e4);
    return () => {
      S = !1, clearInterval(ge);
    };
  }, [m, a]);
  const [Z, de] = c(null), [ee, E] = c(""), [H, le] = c(!1), N = Date.now() / 1e3, I = o.filter((S) => yt(S, N)).length, G = H ? o : o.filter((S) => !yt(S, N)), i = k === "all" ? G : k === je ? G.filter(lt) : G.filter((S) => S.status === k), C = (k !== "running" || V === "all" ? i : V === "working" ? i.filter((S) => S.live === "working") : i.filter((S) => !!S.live && S.live !== "working")).filter((S) => !ee.trim() || S.title.toLowerCase().includes(ee.trim().toLowerCase())).sort((S, ce) => xt(ce) - xt(S)), $ = C.find((S) => S.id === se) ?? C[0] ?? null, te = (S) => {
    S.preventDefault(), !(!U.trim() || p) && v(async () => {
      await m.post(`${j}/todos`, { title: U, description: Q, jira_key: J, project: a }), Y(""), X(""), re(""), M(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ n(ne, { children: [
    y && _ && /* @__PURE__ */ e(
      Ln,
      {
        api: m,
        run: v,
        project: _,
        home: d,
        taskCount: o.length,
        onClose: () => b(!1),
        onMoved: P,
        onDeleted: u
      }
    ),
    /* @__PURE__ */ n("div", { ref: ie, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: u, children: t("← All projects") }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: x }, children: [
        _ != null && _.icon ? `${_.icon} ` : "",
        s
      ] }),
      a !== oe && /* @__PURE__ */ e("span", { className: "muted", children: Pe(a, d) }),
      g && /* @__PURE__ */ n("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      a !== oe && Z && Z.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: Z.credits.toFixed(2), sessions: Z.sessions }) }),
      a !== oe && _ && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => b(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ n("div", { className: "pp-layout", children: [
      /* @__PURE__ */ n("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Kt, { todos: o }),
        /* @__PURE__ */ e("input", { className: "search", value: ee, onChange: (S) => E(S.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(he, { label: t("All"), count: G.length, on: k === "all", color: "#e8e8ea", onClick: () => {
            A("all"), F("all");
          } }),
          ht.map((S) => /* @__PURE__ */ e(
            he,
            {
              label: t(Le[S]),
              count: G.filter((ce) => ce.status === S).length,
              on: k === S,
              color: Oe[S],
              onClick: () => {
                A(S), F("all");
              }
            },
            S
          )),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Not delivered"),
              count: G.filter(lt).length,
              color: ft.unpushed,
              on: k === je,
              onClick: () => {
                A(je), F("all");
              }
            }
          ),
          (I > 0 || H) && /* @__PURE__ */ e(
            he,
            {
              label: t("Show cancelled"),
              count: I,
              color: Oe.cancelled,
              on: H,
              onClick: () => le(!H)
            }
          )
        ] }),
        k === "running" && /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(he, { label: t("All"), count: i.length, on: V === "all", color: "#e8e8ea", onClick: () => F("all") }),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Thinking"),
              count: i.filter((S) => S.live === "working").length,
              on: V === "working",
              color: Fe.working,
              onClick: () => F("working")
            }
          ),
          /* @__PURE__ */ e(
            he,
            {
              label: t("Waiting for you"),
              count: i.filter((S) => !!S.live && S.live !== "working").length,
              on: V === "attention",
              color: Fe.idle,
              onClick: () => F("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(O, { primary: !0, onClick: () => M(!W), children: t(W ? "Close" : "New task") }),
        W && /* @__PURE__ */ n("form", { onSubmit: te, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: U, onChange: (S) => Y(S.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: Q, onChange: (S) => X(S.target.value) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: J, onChange: (S) => re(S.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !U.trim() || p, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ n("div", { className: "tlist", children: [
          C.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: o.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          C.map((S) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `tcard${($ == null ? void 0 : $.id) === S.id ? " sel" : ""}`,
              style: { "--accent": x || "#6c9fff" },
              onClick: () => K(S.id),
              children: [
                /* @__PURE__ */ n("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(ut, { todo: S }),
                  S.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: S.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: S.title })
              ]
            },
            S.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: $ ? /* @__PURE__ */ e(Bn, { todo: $, open: !0, detail: !0, onToggle: () => {
      }, projects: h, busy: p, run: v, api: m, navigate: w, siblings: o }, $.id) : /* @__PURE__ */ e(Tt, { title: o.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Bn(r) {
  var B, be;
  const t = fe(), { todo: a, open: o, onToggle: h, projects: d, busy: p, run: v, api: m, navigate: w, detail: u, siblings: P } = r, [D, z] = c(""), [g, _] = c(null), y = a.worktree_path ?? "";
  L(() => {
    if (!u || !y) {
      _(null);
      return;
    }
    let f = !0;
    return m.get(`${j}/todos/${a.id}/worktree`).then((pe) => {
      f && _(pe);
    }).catch(() => {
    }), () => {
      f = !1;
    };
  }, [u, a.id, y, a.status, a.version, m]);
  const b = ot(), [s, x] = c(!1), [k, A] = c(a.blocked_reason), [V, F] = c(!1), [W, M] = c(a.title), [U, Y] = c(a.description), [Q, X] = c(a.jira_key), [J, re] = c(a.draft_description || a.description), [se, K] = c(!1), [ie, Z] = c((a.draft_acceptance ?? []).join(`
`)), [de, ee] = c(!1), [E, H] = c(""), [le, N] = c(!1), [I, G] = c(""), [i, T] = c(""), [C, $] = c(""), [te, S] = c(!1), ce = Je(Lt);
  L(() => {
    re(a.draft_description || a.description);
  }, [a.draft_description, a.description]), L(() => {
    Z((a.draft_acceptance ?? []).join(`
`));
  }, [a.draft_acceptance]), L(() => {
    const f = (a.status === "done" || a.status === "blocked") && (!a.seen_at || (a.updated_at ?? 0) > a.seen_at);
    u && f && m.post(`${j}/todos/${a.id}/seen`, {}).catch(() => {
    });
  }, [u, a.id, a.status, a.updated_at, a.seen_at, m]);
  const ge = (f, pe = {}) => v(() => m.post(`${j}/todos/${a.id}/status`, { version: a.version, status: f, ...pe }), t("Status updated")), ve = (f) => {
    if (f === "blocked") {
      x(!0);
      return;
    }
    x(!1), ge(f, f === "done" ? { by_hand: !0 } : {});
  }, q = (f) => {
    f.preventDefault(), k.trim() && (x(!1), ge("blocked", { reason: k }));
  }, ye = (f) => {
    S(!1), f !== a.project && v(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, project: f }), t("Task moved"));
  }, Ae = (f) => {
    f.preventDefault(), !(!W.trim() || p) && v(async () => {
      await m.patch(`${j}/todos/${a.id}`, { version: a.version, title: W, description: U, jira_key: Q }), F(!1);
    }, t("Saved"));
  }, Ve = (f) => {
    f.preventDefault(), !(!i.trim() || p) && v(async () => {
      await m.post(`${j}/todos/${a.id}/notes`, { text: i }), T("");
    }, t("Note added"));
  }, ze = (f) => {
    f.preventDefault(), !(!D.trim() || p) && v(async () => {
      await m.post(`${j}/todos/${a.id}/reply`, { version: a.version, text: D }), z("");
    }, t("Reply sent"));
  }, Ye = () => {
    const f = J.trim();
    if (!f || p) return;
    const pe = ie.split(`
`).map((We) => We.trim()).filter(Boolean);
    v(() => m.post(`${j}/todos/${a.id}/approve`, { description: f, acceptance: pe }), t("Description approved")), K(!1);
  }, Be = (f) => {
    f.preventDefault();
    const pe = E.split(`
`).map((We) => We.trim()).filter(Boolean);
    v(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, acceptance: pe }), t("Saved")), ee(!1);
  }, ke = (f) => {
    f.preventDefault(), I.trim() && (N(!1), v(() => m.post(`${j}/todos/${a.id}/force-done`, { version: a.version, reason: I }), t("Closed without the check")), G(""));
  }, Qe = !!a.description && a.status !== "running", [me, Ee] = c(null);
  L(() => {
    if (!o || !a.launched_session_id) return;
    let f = !0;
    return m.get(`${j}/todos/${a.id}/usage`).then((pe) => {
      f && Ee(pe);
    }).catch(() => {
      f && Ee({ available: !1 });
    }), () => {
      f = !1;
    };
  }, [o, a.id, a.launched_session_id]);
  const [De, Me] = c(null);
  L(() => {
    if (u || !o || !a.launched_session_id) return;
    let f = !0;
    const pe = () => m.get(`${j}/todos/${a.id}/session`).then((Ht) => {
      f && Me(Ht.turns ?? []);
    }).catch(() => {
      f && Me([]);
    });
    pe();
    const We = setInterval(() => void pe(), 1e4);
    return () => {
      f = !1, clearInterval(We);
    };
  }, [o, u, a.id, a.launched_session_id, a.live, m]);
  const l = d.find((f) => f.path === a.project), R = (l == null ? void 0 : l.name) ?? (a.project ? a.project : t("Standalone"));
  return /* @__PURE__ */ n("div", { className: "row", children: [
    !u && /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: h, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(ut, { todo: a }) }),
      /* @__PURE__ */ e(wt, { todo: a, api: m }),
      /* @__PURE__ */ e("span", { className: "title", onClick: h, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: h,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: a.summary ? t("Summary: {summary}", { summary: a.summary }) : a.description ? a.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (l == null ? void 0 : l.color) || "#aab0bb", borderColor: (l == null ? void 0 : l.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        l != null && l.icon ? `${l.icon} ` : "",
        R
      ] }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => w(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t(o ? "collapse" : "details") })
    ] }),
    u && /* @__PURE__ */ n("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: a.title }),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ e(wt, { todo: a, api: m, interactive: !0 }),
      a.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => w(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (o || u) && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        a.live && /* @__PURE__ */ n("div", { style: { color: Fe[a.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(rt[a.live])
        ] }),
        a.live === "stalled" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "sessbtn",
            title: t("Stops the turn that runs in the session. The task keeps its status."),
            onClick: () => void v(() => m.post(`${j}/todos/${a.id}/stop`, {}), t("Turn stopped")),
            children: t("Stop turn")
          }
        ),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ht.filter((f) => f !== "verifying" || a.status === "verifying").map((f) => /* @__PURE__ */ e(
          he,
          {
            label: t(Le[f]),
            on: a.status === f,
            color: Oe[f],
            disabled: p,
            onClick: () => ve(f)
          },
          f
        )) }),
        a.status === "verifying" && /* @__PURE__ */ n("div", { className: "muted", children: [
          /* @__PURE__ */ e("span", { style: { display: "inline-block", animation: "tdb-spin 1s linear infinite" }, children: "◌" }),
          " ",
          t("Checking the acceptance criteria…")
        ] }),
        a.status !== "done" && a.status !== "cancelled" && (le ? /* @__PURE__ */ n("form", { onSubmit: ke, style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1, minWidth: 200 },
              value: I,
              onChange: (f) => G(f.target.value),
              placeholder: t("Why it is closed without the check")
            }
          ),
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !I.trim() || p, children: t("Close without the check") }),
          /* @__PURE__ */ e(O, { onClick: () => N(!1), children: t("Cancel") })
        ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => N(!0), children: t("Close by force") }) })),
        s && /* @__PURE__ */ n("form", { onSubmit: q, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: k,
              onChange: (f) => A(f.target.value)
            }
          ),
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !k.trim() || p, children: t("Block") }),
          /* @__PURE__ */ e(O, { onClick: () => x(!1), children: t("Cancel") })
        ] }),
        a.blocked_reason && a.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: a.blocked_reason }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(he, { label: t("Standalone tasks"), on: a.project === oe, disabled: p, onClick: () => ye(oe) }),
          d.map((f) => /* @__PURE__ */ e(he, { label: f.name, on: a.project === f.path, disabled: p, onClick: () => ye(f.path) }, f.path)),
          !te && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => S(!0), children: t("move…") })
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
            onFocus: (f) => f.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { onClick: () => {
          var f;
          (f = navigator.clipboard) == null || f.writeText(a.summary), b(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        V ? /* @__PURE__ */ n("form", { onSubmit: Ae, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (f) => M(f.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: U, onChange: (f) => Y(f.target.value) }),
          /* @__PURE__ */ e("input", { value: Q, onChange: (f) => X(f.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !W.trim() || p, children: t("Save") }),
            /* @__PURE__ */ e(O, { onClick: () => F(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(ne, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: a.description ? /* @__PURE__ */ e(Ke, { content: a.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            M(a.title), Y(a.description), X(a.jira_key), F(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria") }),
        de ? /* @__PURE__ */ n("form", { onSubmit: Be, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("textarea", { rows: 4, value: E, onChange: (f) => H(f.target.value), placeholder: t("One criterion per line") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: p, children: t("Save") }),
            /* @__PURE__ */ e(O, { onClick: () => ee(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(ne, { children: [
          (a.acceptance ?? []).length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No criteria yet: done needs them, or close the task by force.") }) : /* @__PURE__ */ e("ol", { style: { margin: 0, paddingLeft: 20, display: "grid", gap: 3 }, children: (a.acceptance ?? []).map((f, pe) => /* @__PURE__ */ e("li", { style: { overflowWrap: "anywhere" }, children: f }, pe)) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            H((a.acceptance ?? []).join(`
`)), ee(!0);
          }, children: t("edit") }) })
        ] }),
        a.verdict && /* @__PURE__ */ e(Tn, { verdict: a.verdict }),
        a.status === "blocked" && ((B = a.verdict) == null ? void 0 : B.mode) === "verifier" && // The reviewer checks what it can; what it could not check waits here for the person, one click.
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 8, padding: 10, border: "1px solid #e0b84f", borderRadius: 8 }, children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Your check") }),
          a.verdict.items.some((f) => f.verdict === "fail") ? /* @__PURE__ */ n(ne, { children: [
            /* @__PURE__ */ e("span", { className: "danger", children: t("A criterion is not done: fix it, then check again.") }),
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e(O, { primary: !0, onClick: () => void v(() => m.post(`${j}/todos/${a.id}/recheck`, { version: a.version }), t("Check started")), disabled: p, children: t("Check again") }) })
          ] }) : /* @__PURE__ */ n(ne, { children: [
            /* @__PURE__ */ e("span", { className: "muted", children: t("The reviewer could not check these. Check them yourself, then confirm or check again.") }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(O, { primary: !0, onClick: () => void v(() => m.post(`${j}/todos/${a.id}/confirm`, { version: a.version }), t("Closed after your confirmation")), disabled: p, children: t("Confirm: the criteria are done") }),
              /* @__PURE__ */ e(O, { onClick: () => void v(() => m.post(`${j}/todos/${a.id}/recheck`, { version: a.version }), t("Check started")), disabled: p, children: t("Check again") })
            ] })
          ] })
        ] })
      ] }),
      !a.description || se || a.draft_description ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: J, onChange: (f) => re(f.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria (one per line)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ie, onChange: (f) => Z(f.target.value), placeholder: t("One criterion per line") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(O, { onClick: () => void v(() => m.post(`${j}/todos/${a.id}/generate`, {}), t("Draft ready")), disabled: p, children: t("Generate") }),
          /* @__PURE__ */ e(O, { primary: !0, onClick: Ye, disabled: p || !J.trim(), children: t("Approve description") }),
          se && /* @__PURE__ */ e(O, { onClick: () => K(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        re(a.description), K(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (a.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (a.notes ?? []).map((f) => /* @__PURE__ */ n("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ n("span", { className: "muted", children: [
            new Date(f.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: f.text })
        ] }, f.at)),
        /* @__PURE__ */ n("form", { onSubmit: Ve, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: i, onChange: (f) => T(f.target.value) }),
          /* @__PURE__ */ e(O, { type: "submit", disabled: !i.trim() || p, children: t("Add") })
        ] })
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          a.live ? /* @__PURE__ */ n("span", { style: { color: Fe[a.live] }, children: [
            "● ",
            t(rt[a.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(Le[a.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => w(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`), children: t("Open session →") })
        ] }),
        a.status === "blocked" && /* @__PURE__ */ n("form", { onSubmit: ze, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: D, onChange: (f) => z(f.target.value) }),
          /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !D.trim() || p, children: t("Reply to the agent →") })
        ] }),
        u && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(kt, { slotKey: a.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (f) => ce(f) }) }),
        (a.sessions ?? []).length > 1 && /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (a.sessions ?? []).slice(0, -1).reverse().map((f) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => w(`/chat?sid=${encodeURIComponent(f.key)}`),
              children: new Date(f.at * 1e3).toLocaleString()
            },
            f.key
          ))
        ] }),
        !u && De && De.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !u && (De ?? []).slice(-3).map((f, pe) => /* @__PURE__ */ n("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: f.time ? new Date(f.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: f.prompt }),
          f.reply && /* @__PURE__ */ e("div", { className: "ta", children: f.reply })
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
            O,
            {
              primary: !0,
              disabled: p || !Qe,
              onClick: () => void v(() => m.post(`${j}/todos/${a.id}/launch`, {}), t("Session launched")),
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
              checked: (a.trust ?? ((be = l == null ? void 0 : l.playbook) == null ? void 0 : be.default_trust) ?? !0) !== !1,
              disabled: p,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (f) => void v(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, trust: f.target.checked }), t("Saved"))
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
              disabled: p || !a.project,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (f) => void v(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, worktree: f.target.checked }), t("Saved"))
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
            g && (g.exists ? /* @__PURE__ */ n("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: g.ahead ?? 0 }),
              " · ",
              g.dirty ? t("uncommitted changes") : t("clean")
            ] }) : /* @__PURE__ */ n("span", { className: "muted", children: [
              " · ",
              t("folder removed")
            ] }))
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e(
              O,
              {
                primary: !0,
                disabled: p || a.status !== "done" || !(g != null && g.exists) || !!(g != null && g.dirty),
                onClick: () => void v(() => m.post(`${j}/todos/${a.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              O,
              {
                disabled: p || a.status === "running" || !(g != null && g.exists),
                onClick: () => void v(() => m.post(`${j}/todos/${a.id}/worktree/remove`, {}), t("Worktree removed")),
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
              disabled: p,
              onChange: (f) => void v(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, after: f.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (P ?? []).filter((f) => f.project === a.project && f.id !== a.id).map((f) => /* @__PURE__ */ e("option", { value: f.id, children: f.title }, f.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: C, onChange: (f) => $(f.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            O,
            {
              disabled: p || !C,
              onClick: () => void v(() => m.post(`${j}/todos/${a.id}/schedule`, { at: C || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          a.scheduled_at && /* @__PURE__ */ n(ne, { children: [
            /* @__PURE__ */ e("span", { children: new Date(a.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v(() => m.post(`${j}/todos/${a.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void v(() => m.del(`${j}/todos/${a.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Jn as default
};
