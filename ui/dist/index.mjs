import { jsxs as n, jsx as e, Fragment as re } from "react/jsx-runtime";
import { ChatEmbed as kt, useAppApi as Nt, useNotify as ot, useNavigate as Ct, useNavBadge as St, useAppInfo as Jt } from "@kirocrew/app-sdk";
import { Btn as O, Modal as Ce, MarkdownRenderer as Me, EmptyState as Tt } from "@kirocrew/app-sdk/ui";
import { createContext as Pt, useContext as Ue, useState as c, useEffect as F, useMemo as ye, useRef as dt, useCallback as Se } from "react";
import { FolderOpen as nt, Brain as _t, Sparkles as je, Plus as We, Sliders as Dt, RotateCcw as Ke, Loader2 as Gt, CheckCircle2 as jt, AlertCircle as Ee, Ban as Vt, Clock as Yt, Layers as Qt, Terminal as Xt, ChevronRight as Zt, X as ct, Eye as en, MessageSquare as Rt, Pencil as $t, Check as Ot, Copy as zt, ExternalLink as mt, Trash2 as At, Search as tn, Workflow as nn, Play as an, Square as rn, ArrowRight as sn } from "lucide-react";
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
    "TASK-1234 (optional)": "TASK-1234 (необов'язково)",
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
    "TASK-1234 (optional)": "TASK-1234 (необязательно)",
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
  let f = (o == null ? void 0 : o[t]) ?? t;
  if (a) for (const [d, h] of Object.entries(a)) f = f.split(`{${d}}`).join(String(h));
  return f;
}
const He = Pt({ lang: "en", t: (r, t) => Et("en", r, t) });
function me() {
  return Ue(He).t;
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
    "Waiting for check": "Чекає перевірки",
    "Waiting for your check": "Потрібна ваша перевірка",
    "The reviewer could not check this step. Check the report yourself, then confirm it or check again. Nothing runs again by itself.": "Перевіряльник не зміг перевірити цей крок. Перевірте звіт самі, далі підтвердіть крок або перевірте ще раз. Сам крок знову не запускається.",
    "Confirm: the step is done": "Підтвердити: крок виконано",
    "Check again": "Перевірити ще раз",
    "Step confirmed": "Крок підтверджено",
    "Check again started": "Перевірку запущено",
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
    "Waiting for check": "Ждёт проверки",
    "Waiting for your check": "Нужна ваша проверка",
    "The reviewer could not check this step. Check the report yourself, then confirm it or check again. Nothing runs again by itself.": "Проверяющий не смог проверить этот шаг. Проверьте отчёт сами, затем подтвердите шаг или проверьте ещё раз. Сам шаг заново не запускается.",
    "Confirm: the step is done": "Подтвердить: шаг выполнен",
    "Check again": "Проверить ещё раз",
    "Step confirmed": "Шаг подтверждён",
    "Check again started": "Проверка запущена",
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
function Pe() {
  const { lang: r } = Ue(He), t = r === "en" ? void 0 : on[r];
  return (a, o) => {
    let f = (t == null ? void 0 : t[a]) ?? a;
    if (o) for (const [d, h] of Object.entries(o)) f = f.split(`{${d}}`).join(String(h));
    return f;
  };
}
function cn() {
  return dn[Ue(He).lang];
}
const te = "/api/apps/task-dashboard/plan", fe = O, gt = {
  draft: { label: "Draft", color: "var(--fl-muted)", tone: "neutral" },
  planning: { label: "Planning", color: "var(--fl-info)", tone: "info" },
  ready: { label: "Ready to run", color: "var(--fl-ready)", tone: "ready" },
  running: { label: "Running", color: "var(--fl-info)", tone: "info" },
  waiting_approval: { label: "Waiting for approval", color: "var(--fl-warn)", tone: "warn" },
  done: { label: "Done", color: "var(--fl-ok)", tone: "ok" },
  failed: { label: "Failed", color: "var(--fl-danger)", tone: "danger" },
  interrupted: { label: "Interrupted", color: "var(--fl-warn)", tone: "warn" },
  cancelled: { label: "Stopped", color: "var(--fl-warn)", tone: "warn" },
  review: { label: "Waiting for check", color: "var(--fl-warn)", tone: "warn" },
  pending: { label: "Pending", color: "var(--fl-slate)", tone: "neutral" },
  skipped: { label: "Skipped", color: "var(--fl-slate)", tone: "neutral" }
}, xe = ["planning", "running", "waiting_approval"], Xe = ["interrupted", "failed", "cancelled"], bt = ["failed", "interrupted", "review"];
function Re(r) {
  return gt[r] ?? gt.pending;
}
function Ne(r) {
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
  const a = r.replace(/\/+$/, ""), o = a.match(/^\/(?:home|Users)\/[^/]+(.*)$/), f = o ? `~${o[1] || ""}` : a, d = f.split("/").filter(Boolean);
  return d.length <= 3 ? f : `${d[0]}/…/${d.slice(-2).join("/")}`;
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
    for (const f of r)
      !a.has(f.id) && f.depends_on.some((d) => a.has(d)) && (a.add(f.id), o = !0);
  }
  return a;
}
function un({
  recentProjects: r,
  submitting: t,
  onCreate: a,
  onCancel: o
}) {
  const f = Pe(), [d, h] = c({
    title: "",
    request: "",
    project: "",
    use_obsidian: !0,
    max_credits: 0
  }), y = !t && (!!d.request.trim() || !!d.title.trim()), m = (w) => {
    (w.metaKey || w.ctrlKey) && w.key === "Enter" && y && (w.preventDefault(), a(d, !0));
  };
  return /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
    /* @__PURE__ */ e("div", { className: "eyebrow", children: f("New pipeline") }),
    /* @__PURE__ */ e("h1", { style: { margin: "6px 0 4px" }, children: f("What task should be broken down and carried out?") }),
    /* @__PURE__ */ e("div", { className: "pl-muted", children: f("Describe the goal and the context. The Kiro planner will build a parallel graph of steps with acceptance criteria.") }),
    /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 16 }, children: f("Goal and request details") }),
    /* @__PURE__ */ e(
      "textarea",
      {
        rows: 6,
        autoFocus: !0,
        value: d.request,
        onChange: (w) => h({ ...d, request: w.target.value }),
        onKeyDown: m,
        placeholder: f("For example: find out why the lambdas process requests slowly in prod, check the pollers, memory and cold starts, and put together a report with numbers")
      }
    ),
    /* @__PURE__ */ n("div", { className: "pl-muted", style: { fontSize: 11.5, marginTop: 4 }, children: [
      f("Tip: press"),
      " ",
      /* @__PURE__ */ e("code", { children: "Ctrl + Enter" }),
      ", ",
      f("to create and start the planner right away.")
    ] }),
    /* @__PURE__ */ n("div", { className: "fl-grid2", style: { marginTop: 6 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: f("Short name (optional)") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.title,
            onChange: (w) => h({ ...d, title: w.target.value }),
            placeholder: f("Filled in from the first line of the goal")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", children: f("Project working folder") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: d.project,
            onChange: (w) => h({ ...d, project: w.target.value }),
            placeholder: f("Empty means the home folder (~)")
          }
        )
      ] })
    ] }),
    r.length > 0 && /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 8 }, children: [
      /* @__PURE__ */ e("span", { className: "pl-muted", style: { fontSize: 11.5 }, children: f("Recent folders:") }),
      r.map((w) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: `fl-filter-chip${d.project === w ? " on" : ""}`,
          title: w,
          onClick: () => h({ ...d, project: d.project === w ? "" : w }),
          children: [
            /* @__PURE__ */ e(nt, { size: 11 }),
            /* @__PURE__ */ e("span", { children: at(w, f("home folder")) })
          ]
        },
        w
      ))
    ] }),
    /* @__PURE__ */ n("div", { style: { marginTop: 12, maxWidth: 260 }, children: [
      /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: f("Credit limit (0 — no limit)") }),
      /* @__PURE__ */ e(
        "input",
        {
          type: "number",
          min: 0,
          step: "any",
          value: d.max_credits,
          onChange: (w) => h({ ...d, max_credits: Wt(w.target.value) })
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
              onChange: (w) => h({ ...d, use_obsidian: w.target.checked })
            }
          ),
          /* @__PURE__ */ e(_t, { size: 16, style: { color: "var(--fl-accent)", flexShrink: 0 } }),
          /* @__PURE__ */ n("div", { style: { minWidth: 0, flex: 1 }, children: [
            /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: f("Connect the Obsidian knowledge base and MCP knowledge") }),
            /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: f("The planner will first find relevant notes and take the architecture and runbooks into account.") })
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
          disabled: !y,
          onClick: () => a(d, !0),
          children: [
            /* @__PURE__ */ e(je, { size: 15 }),
            /* @__PURE__ */ e("span", { children: f("Create and plan") })
          ]
        }
      ),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "fl-btn subtle",
          disabled: !y,
          onClick: () => a(d, !1),
          children: [
            /* @__PURE__ */ e(We, { size: 15 }),
            /* @__PURE__ */ e("span", { children: f("Save as draft") })
          ]
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: o, children: f("Cancel") })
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
  notify: f
}) {
  const d = Pe(), [h, y] = c(t.settings), [m, w] = c({
    planner: t.prompts.planner.text,
    step: t.prompts.step.text,
    analysis: t.prompts.analysis.text
  }), [b, k] = c(null);
  F(() => {
    y(t.settings), w({
      planner: t.prompts.planner.text,
      step: t.prompts.step.text,
      analysis: t.prompts.analysis.text
    });
  }, [t]);
  const _ = async () => {
    try {
      const g = await r.put(`${te}/settings`, h);
      o(g), f(d("Run settings saved"), { type: "success" });
    } catch (g) {
      f(String(g), { type: "error" });
    }
  }, A = async (g, s = !1) => {
    try {
      const x = await r.put(
        `${te}/prompts/${g}`,
        s ? { reset: !0 } : { text: m[g] }
      );
      o(x), f(d(s ? "Default prompt restored" : "Prompt saved"), { type: "success" });
    } catch (x) {
      f(String(x), { type: "error" });
    }
  }, P = (g) => {
    var s;
    (s = navigator.clipboard) == null || s.writeText(g), f(d("Variable {token} copied", { token: g }), { type: "info" });
  }, D = a === "all" || a === "execution", i = ["planner", "step", "analysis"].filter(
    (g) => a === "all" || a === g
  );
  return /* @__PURE__ */ n("div", { className: "stack", children: [
    D && /* @__PURE__ */ n("section", { className: "fl-card fl-narrow", children: [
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
              value: h.max_parallel,
              onChange: (g) => y({ ...h, max_parallel: Number(g.target.value) })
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
              value: h.retries,
              onChange: (g) => y({ ...h, retries: Number(g.target.value) })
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
              value: h.step_timeout_s,
              onChange: (g) => y({ ...h, step_timeout_s: Number(g.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: d("Obsidian vault path") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: h.obsidian_path,
              onChange: (g) => y({ ...h, obsidian_path: g.target.value })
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
                onChange: (g) => y({ ...h, temporary_sessions: g.target.checked })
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
            checked: h.planner_trust,
            onChange: (g) => y({ ...h, planner_trust: g.target.checked })
          }
        ),
        /* @__PURE__ */ e("div", { style: { fontWeight: 560, color: "var(--fl-text-strong)", fontSize: 13 }, children: d("The planner runs with trust") })
      ] }),
      /* @__PURE__ */ e("div", { className: "pl-row", style: { marginTop: 16 }, children: /* @__PURE__ */ e("button", { type: "button", className: "fl-btn primary", onClick: _, children: d("Save settings") }) })
    ] }),
    i.map((g) => {
      const s = fn[g], x = t.prompts[g].default, N = m[g] !== t.prompts[g].text;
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
          s.vars.map((z) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-var-chip",
              onClick: () => P(z),
              children: z
            },
            z
          ))
        ] }),
        /* @__PURE__ */ e(
          "textarea",
          {
            className: "mono",
            rows: 14,
            value: m[g],
            onChange: (z) => w({ ...m, [g]: z.target.value })
          }
        ),
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 12 }, children: [
          /* @__PURE__ */ n("div", { className: "pl-row", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn primary",
                disabled: !m[g].trim() || !N,
                onClick: () => A(g),
                children: d("Save prompt")
              }
            ),
            N && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn ghost",
                onClick: () => w({ ...m, [g]: t.prompts[g].text }),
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
              onClick: () => k(g),
              children: [
                /* @__PURE__ */ e(Ke, { size: 13 }),
                /* @__PURE__ */ e("span", { children: d("Reset to default") })
              ]
            }
          )
        ] })
      ] }, g);
    }),
    /* @__PURE__ */ e(
      Ce,
      {
        open: b !== null,
        onClose: () => k(null),
        title: d("Restore the default prompt?"),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => k(null), children: d("Cancel") }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                const g = b;
                k(null), g && await A(g, !0);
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
  const a = Re(r).color;
  return xe.includes(r) ? /* @__PURE__ */ e(Gt, { size: t, className: "fl-spin", style: { color: a, flexShrink: 0 } }) : r === "done" ? /* @__PURE__ */ e(jt, { size: t, style: { color: a, flexShrink: 0 } }) : r === "ready" ? /* @__PURE__ */ e(je, { size: t, style: { color: a, flexShrink: 0 } }) : r === "failed" || r === "interrupted" ? /* @__PURE__ */ e(Ee, { size: t, style: { color: a, flexShrink: 0 } }) : r === "skipped" || r === "cancelled" ? /* @__PURE__ */ e(Vt, { size: t, style: { color: a, flexShrink: 0 } }) : /* @__PURE__ */ e(Yt, { size: t, style: { color: a, flexShrink: 0 } });
}
function qe({ status: r }) {
  const t = Pe(), a = Re(r);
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
  const f = Pe(), d = r.length || 1;
  return /* @__PURE__ */ e("div", { className: `fl-bar${t ? " lg" : ""}`, children: r.map((h) => {
    const y = Re(h.status), m = h.status === "pending", w = a === h.id;
    return /* @__PURE__ */ e(
      "span",
      {
        className: `fl-bar-seg${o ? " clickable" : ""}`,
        title: `№${h.id} · ${h.title} (${f(y.label)})`,
        onClick: o ? () => o(h.id) : void 0,
        style: {
          width: `${100 / d}%`,
          background: y.color,
          opacity: m ? 0.24 : w ? 1 : 0.88,
          outline: w ? "1.5px solid var(--fl-text-strong)" : void 0
        }
      },
      h.id
    );
  }) });
}
function bn({
  steps: r,
  stages: t,
  focusId: a,
  upIds: o,
  downIds: f,
  editable: d,
  busy: h,
  onFocus: y,
  onAddStep: m,
  onStartPlanning: w
}) {
  const b = Pe(), [k, _] = c("board"), A = (P) => {
    P.target === P.currentTarget && a && y("");
  };
  return /* @__PURE__ */ n("section", { className: "fl-card", children: [
    /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
          /* @__PURE__ */ e("h2", { children: b("Pipeline by stage") }),
          r.length > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
            b("Stages: {n}", { n: t.length }),
            " · ",
            b("Steps: {n}", { n: r.length })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 2 }, children: b("Steps within one stage are independent and run in parallel. Click a card to highlight its links and open the report.") })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
        d && /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: m, children: [
          /* @__PURE__ */ e(We, { size: 14 }),
          /* @__PURE__ */ e("span", { children: b("Step") })
        ] }),
        r.length > 0 && /* @__PURE__ */ n("div", { className: "fl-seg", role: "tablist", "aria-label": b("Display mode"), children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: k === "board" ? "on" : "",
              onClick: () => _("board"),
              children: [
                /* @__PURE__ */ e(Qt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: b("Graph") })
              ]
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: k === "list" ? "on" : "",
              onClick: () => _("list"),
              children: [
                /* @__PURE__ */ e(Xt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: b("List") })
              ]
            }
          )
        ] })
      ] })
    ] }),
    r.length === 0 ? /* @__PURE__ */ n("div", { className: "fl-empty", style: { padding: "40px 20px" }, children: [
      /* @__PURE__ */ e("div", { className: "fl-empty-icon", children: /* @__PURE__ */ e(je, { size: 20 }) }),
      /* @__PURE__ */ e("b", { children: b("No plan steps yet") }),
      /* @__PURE__ */ e("div", { style: { maxWidth: 440 }, children: b("Start the planner so the AI breaks the goal into independent parallel stages, or add steps by hand.") }),
      !h && /* @__PURE__ */ n("div", { className: "pl-row", style: { marginTop: 6 }, children: [
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn primary", onClick: w, children: [
          /* @__PURE__ */ e(je, { size: 15 }),
          /* @__PURE__ */ e("span", { children: b("Build plan") })
        ] }),
        /* @__PURE__ */ n("button", { type: "button", className: "fl-btn subtle", onClick: m, children: [
          /* @__PURE__ */ e(We, { size: 15 }),
          /* @__PURE__ */ e("span", { children: b("Add step by hand") })
        ] })
      ] })
    ] }) : k === "board" ? /* @__PURE__ */ n(re, { children: [
      /* @__PURE__ */ e("div", { className: "fl-board-scroll", onClick: A, children: /* @__PURE__ */ e("div", { className: "fl-board", onClick: A, children: t.map(([P, D], i) => {
        const g = D.filter((x) => x.status === "done").length, s = g === D.length && D.length > 0;
        return /* @__PURE__ */ n("div", { className: "fl-stage-wrap", children: [
          i > 0 && /* @__PURE__ */ e("div", { className: "fl-stage-arrow", "aria-hidden": "true", children: /* @__PURE__ */ e(Zt, { size: 18 }) }),
          /* @__PURE__ */ n("div", { className: "fl-lane", onClick: A, children: [
            /* @__PURE__ */ n("div", { className: "fl-lane-head", children: [
              /* @__PURE__ */ n("span", { className: "fl-lane-title", children: [
                s && /* @__PURE__ */ e(jt, { size: 13, style: { color: "var(--fl-ok)" } }),
                /* @__PURE__ */ n("span", { children: [
                  b("Stage"),
                  " ",
                  P
                ] })
              ] }),
              /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                g,
                "/",
                D.length,
                D.length > 1 ? ` · ${b("parallel")}` : ""
              ] })
            ] }),
            D.map((x) => {
              const N = x.id === a, z = !!a && !N && o.has(x.id), B = !!a && !N && f.has(x.id), E = !!a && !N && !z && !B, I = xe.includes(x.status), M = Re(x.status), U = [
                "fl-node",
                I ? "running" : "",
                N ? "sel" : "",
                z ? "up" : "",
                B ? "down" : "",
                E ? "dim" : ""
              ].filter(Boolean).join(" ");
              return /* @__PURE__ */ n(
                "div",
                {
                  className: U,
                  style: { "--st-c": M.color },
                  onClick: () => y(N ? "" : x.id),
                  children: [
                    /* @__PURE__ */ n("div", { className: "fl-node-top", children: [
                      /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                        "№",
                        x.id
                      ] }),
                      z ? /* @__PURE__ */ e("span", { className: "fl-rel-tag up", children: b("← input") }) : B ? /* @__PURE__ */ e("span", { className: "fl-rel-tag down", children: b("→ waits for it") }) : /* @__PURE__ */ n("span", { className: "row-nowrap", style: { gap: 5 }, children: [
                        /* @__PURE__ */ e(It, { status: x.status, size: 12 }),
                        /* @__PURE__ */ e("span", { children: b(M.label) })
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
                      x.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: b("start") }) : x.depends_on.map((Q) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                        "← №",
                        Q
                      ] }, Q)),
                      x.attempts > 1 && /* @__PURE__ */ n("span", { className: "fl-chip retry", title: b("Attempts: {n}", { n: x.attempts }), children: [
                        "↻ ×",
                        x.attempts
                      ] }),
                      x.credits > 0 && /* @__PURE__ */ n("span", { className: "fl-node-cr", children: [
                        Ne(x.credits),
                        " ",
                        b("cr")
                      ] })
                    ] })
                  ]
                },
                x.id
              );
            })
          ] })
        ] }, P);
      }) }) }),
      /* @__PURE__ */ n("div", { className: "fl-legend", children: [
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch up" }),
          /* @__PURE__ */ e("span", { children: b("Input steps (what the selected step depends on)") })
        ] }),
        /* @__PURE__ */ n("span", { className: "fl-legend-item", children: [
          /* @__PURE__ */ e("i", { className: "fl-swatch down" }),
          /* @__PURE__ */ e("span", { children: b("Next steps (what waits for the selected step)") })
        ] }),
        a && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm ghost",
            style: { marginLeft: "auto" },
            onClick: () => y(""),
            children: [
              /* @__PURE__ */ e(ct, { size: 13 }),
              /* @__PURE__ */ e("span", { children: b("Clear selection (Esc)") })
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ e("div", { className: "fl-list-group", children: t.map(
      ([P, D]) => D.map((i) => {
        const g = i.id === a;
        return /* @__PURE__ */ n(
          "div",
          {
            className: `fl-list-row${g ? " sel" : ""}`,
            onClick: () => y(g ? "" : i.id),
            children: [
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-start" }, children: [
                /* @__PURE__ */ n("span", { className: "fl-node-id", children: [
                  "№",
                  i.id
                ] }),
                /* @__PURE__ */ n("span", { className: "pl-muted", style: { fontSize: 11 }, children: [
                  b("Stage"),
                  " ",
                  P
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                /* @__PURE__ */ e("div", { style: { fontWeight: 600, color: "var(--fl-text-strong)", marginBottom: 4 }, children: i.title }),
                i.description && /* @__PURE__ */ e(
                  "div",
                  {
                    className: "pl-muted",
                    style: {
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    },
                    children: i.description
                  }
                ),
                /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6, marginTop: 7 }, children: [
                  i.depends_on.length === 0 ? /* @__PURE__ */ e("span", { className: "fl-chip", children: b("independent start") }) : i.depends_on.map((s) => /* @__PURE__ */ n("span", { className: "fl-chip", children: [
                    "← №",
                    s
                  ] }, s)),
                  i.check && /* @__PURE__ */ e("span", { className: "fl-chip", title: i.check, children: b("✓ criterion set") })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }, children: [
                /* @__PURE__ */ e(qe, { status: i.status }),
                /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                  i.attempts > 0 ? `${b("Attempts: {n}", { n: i.attempts })} · ` : "",
                  Ne(i.credits),
                  " ",
                  b("cr")
                ] })
              ] })
            ]
          },
          i.id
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
  editable: f,
  startInEdit: d,
  onClearEditFlag: h,
  onSelectStep: y,
  onClose: m,
  onSaveStep: w,
  onDeleteStep: b,
  onRerunFromStep: k,
  onConfirmStep: _,
  onRecheckStep: A,
  onOpenChat: P,
  notify: D
}) {
  const i = Pe(), g = t.slot_keys ?? [], s = f && t.status !== "pending" && t.depends_on.every((u) => {
    var S;
    return ((S = a.get(u)) == null ? void 0 : S.status) === "done";
  }), x = g.length > 0, N = xe.includes(t.status), [z, B] = c("overview"), [E, I] = c(""), [M, U] = c(!1), [Q, ne] = c(!1), [X, G] = c(!1), [oe, ae] = c(!1), [K, se] = c(t.title), [Z, ce] = c(t.description), [ee, W] = c(t.check ?? ""), [H, ie] = c(t.depends_on), [C, L] = c(t.trust ?? !0);
  F(() => {
    se(t.title), ce(t.description), W(t.check ?? ""), ie(t.depends_on), L(t.trust ?? !0);
  }, [t.id, r.version, t.title, t.description, t.check, t.depends_on, t.trust]), F(() => {
    const u = g[g.length - 1] ?? "";
    I(u);
  }, [t.id, g.length]), F(() => {
    if (d && f) {
      B("edit"), h();
      return;
    }
    B((u) => u === "edit" && !f || u === "session" && !x || u === "edit" ? "overview" : u);
  }, [t.id]);
  const V = ye(
    () => [...hn(r.steps, t.id)],
    [r.steps, t.id]
  ), v = () => {
    var u;
    t.result && ((u = navigator.clipboard) == null || u.writeText(t.result), U(!0), D(i("Step report copied"), { type: "success" }), setTimeout(() => U(!1), 1800));
  }, $ = (u) => {
    ie((S) => S.includes(u) ? S.filter((J) => J !== u) : [...S, u]);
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
            i("Stage"),
            " ",
            t.stage
          ] }),
          /* @__PURE__ */ e(qe, { status: t.status }),
          /* @__PURE__ */ n("span", { className: "pl-muted tabular", children: [
            i("Attempts:"),
            " ",
            t.attempts,
            " · ",
            Ne(t.credits),
            " ",
            i("cr")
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
              className: z === "overview" ? "on" : "",
              onClick: () => B("overview"),
              children: [
                /* @__PURE__ */ e(en, { size: 13 }),
                /* @__PURE__ */ e("span", { children: i("Overview") })
              ]
            }
          ),
          x && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: z === "session" ? "on" : "",
              onClick: () => B("session"),
              children: [
                /* @__PURE__ */ e(Rt, { size: 13 }),
                /* @__PURE__ */ e("span", { children: i(N ? "Session ●" : "Session") })
              ]
            }
          ),
          f && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: z === "edit" ? "on" : "",
              onClick: () => B("edit"),
              children: [
                /* @__PURE__ */ e($t, { size: 13 }),
                /* @__PURE__ */ e("span", { children: i("Editing") })
              ]
            }
          )
        ] }),
        s && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            title: i("Restart this step and all steps that depend on it"),
            onClick: () => ae(!0),
            children: [
              /* @__PURE__ */ e(Ke, { size: 13 }),
              /* @__PURE__ */ e("span", { children: i("Restart step") })
            ]
          }
        ),
        /* @__PURE__ */ e("button", { type: "button", className: "fl-btn sm ghost", onClick: m, title: i("Close panel (Esc)"), children: /* @__PURE__ */ e(ct, { size: 15 }) })
      ] })
    ] }),
    z === "overview" && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 16, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: i("Waits for:") }),
          t.depends_on.length > 0 ? t.depends_on.map((u) => {
            var S;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill up",
                onClick: () => y(u),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "← №",
                    u
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((S = a.get(u)) == null ? void 0 : S.title) ?? u })
                ]
              },
              u
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: i("nothing (starts in stage 1)") })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-links-row", children: [
          /* @__PURE__ */ e("span", { className: "pl-muted", children: i("Unlocks:") }),
          o.size > 0 ? [...o].map((u) => {
            var S;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-link-pill down",
                onClick: () => y(u),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "→ №",
                    u
                  ] }),
                  /* @__PURE__ */ e("span", { children: ((S = a.get(u)) == null ? void 0 : S.title) ?? u })
                ]
              },
              u
            );
          }) : /* @__PURE__ */ e("span", { className: "pl-muted", children: i("final step of the branch") })
        ] })
      ] }),
      t.description && /* @__PURE__ */ n("div", { className: "fl-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 5 }, children: i("Step task") }),
        /* @__PURE__ */ e("div", { className: "fl-desc", children: t.description })
      ] }),
      t.check && /* @__PURE__ */ n("div", { className: "fl-box check-box", children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { marginBottom: 4 }, children: i("Acceptance criterion") }),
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
            /* @__PURE__ */ e(Ee, { size: 16, style: { color: "var(--fl-warn)", flexShrink: 0, marginTop: 2 } }),
            /* @__PURE__ */ n("div", { style: { flex: 1 }, children: [
              /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: i("The session needs attention") }),
              /* @__PURE__ */ e("span", { children: t.note })
            ] }),
            x && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => B("session"),
                children: i("Open session")
              }
            )
          ]
        }
      ),
      t.status === "review" && /* @__PURE__ */ n("div", { className: "fl-alert", style: { marginTop: 0 }, children: [
        /* @__PURE__ */ e(Ee, { size: 16, style: { flexShrink: 0, marginTop: 2 } }),
        /* @__PURE__ */ n("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: i("Waiting for your check") }),
          /* @__PURE__ */ e("span", { children: i("The reviewer could not check this step. Check the report yourself, then confirm it or check again. Nothing runs again by itself.") }),
          t.error && /* @__PURE__ */ e("div", { className: "pl-muted", style: { marginTop: 6, overflowWrap: "anywhere" }, children: t.error }),
          /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8, marginTop: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn sm primary",
                disabled: r.busy,
                onClick: () => void _(t.id),
                children: i("Confirm: the step is done")
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                disabled: r.busy,
                onClick: () => void A(t.id),
                children: i("Check again")
              }
            )
          ] })
        ] })
      ] }),
      t.error && t.status !== "review" && /* @__PURE__ */ n("div", { className: "fl-alert", style: { marginTop: 0 }, children: [
        /* @__PURE__ */ e(Ee, { size: 16, style: { flexShrink: 0, marginTop: 2 } }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("b", { style: { display: "block", marginBottom: 2 }, children: i("Execution error") }),
          /* @__PURE__ */ e("span", { children: t.error })
        ] })
      ] }),
      t.result ? /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ e("span", { className: "eyebrow", children: i("Agent report") }),
          /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
            /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: v, children: [
              M ? /* @__PURE__ */ e(Ot, { size: 13 }) : /* @__PURE__ */ e(zt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: i(M ? "Copied" : "Copy") })
            ] }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "fl-btn sm subtle",
                onClick: () => ne(!0),
                children: [
                  /* @__PURE__ */ e(mt, { size: 13 }),
                  /* @__PURE__ */ e("span", { children: i("Wide view") })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "fl-md-wrap", children: /* @__PURE__ */ e(Me, { content: t.result }) })
      ] }) : !t.error && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "6px 2px" }, children: i(N ? "The step is running now. Open the «Session ●» tab to watch the progress in real time." : "The report is still empty: the step has not run yet.") })
    ] }),
    z === "session" && x && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 10 }, children: [
      /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
        /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 6 }, children: [
          /* @__PURE__ */ n("span", { className: "pl-muted", children: [
            i("Session"),
            ":"
          ] }),
          g.map((u, S) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${E === u ? " on" : ""}`,
              onClick: () => I(u),
              children: g.length > 1 ? i("Attempt {n}", { n: S + 1 }) : u
            },
            u
          ))
        ] }),
        E && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn sm subtle",
            onClick: () => P(E),
            children: [
              /* @__PURE__ */ e(mt, { size: 13 }),
              /* @__PURE__ */ e("span", { children: i("Open in the Chats section") })
            ]
          }
        )
      ] }),
      !N && /* @__PURE__ */ e("div", { className: "pl-muted", style: { fontSize: 12 }, children: i("Note: if «Temporary sessions» is enabled in the settings, the session is deleted automatically after the reply is received (the final report is kept in the «Overview» tab).") }),
      E && /* @__PURE__ */ e("div", { className: "fl-embed-box", children: /* @__PURE__ */ e(kt, { slotKey: E, frameless: !0, startAtBottom: !0 }, E) })
    ] }),
    z === "edit" && f && /* @__PURE__ */ n("div", { className: "stack", style: { marginTop: 14, gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: i("Step name") }),
        /* @__PURE__ */ e(
          "input",
          {
            value: K,
            onChange: (u) => se(u.target.value),
            placeholder: i("Short, clear action")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: i("Detailed task for the agent") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 5,
            value: Z,
            onChange: (u) => ce(u.target.value),
            placeholder: i("What exactly to do, and which files, services or commands to check")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: i("Check criterion (Definition of Done)") }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 2,
            value: ee,
            onChange: (u) => W(u.target.value),
            placeholder: i("How the agent and the reviewer will know the step is done well and without gaps")
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: i("Input dependencies (which steps the result is needed from)") }),
        /* @__PURE__ */ n("div", { className: "fl-deps-grid", children: [
          r.steps.filter((u) => u.id !== t.id).map((u) => {
            const S = H.includes(u.id);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: `fl-dep-tog${S ? " on" : ""}`,
                onClick: () => $(u.id),
                children: [
                  /* @__PURE__ */ n("span", { children: [
                    "№",
                    u.id
                  ] }),
                  /* @__PURE__ */ e("span", { children: u.title })
                ]
              },
              u.id
            );
          }),
          r.steps.length < 2 && /* @__PURE__ */ e("span", { className: "pl-muted", children: i("The plan has no other steps yet") })
        ] })
      ] }),
      /* @__PURE__ */ n("label", { className: "pl-row", style: { cursor: "pointer", gap: 8 }, children: [
        /* @__PURE__ */ e("input", { type: "checkbox", checked: C, onChange: (u) => L(u.target.checked) }),
        /* @__PURE__ */ e("span", { children: i("trust: no permission prompts") })
      ] }),
      /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginTop: 4, paddingTop: 12, borderTop: "1px solid var(--fl-border)" }, children: [
        /* @__PURE__ */ n("div", { className: "pl-row", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "fl-btn primary",
              disabled: !K.trim(),
              onClick: async () => {
                await w(t.id, {
                  title: K.trim(),
                  description: Z,
                  check: ee,
                  depends_on: H,
                  trust: C
                }), B("overview");
              },
              children: i("Save changes")
            }
          ),
          /* @__PURE__ */ e("button", { type: "button", className: "fl-btn ghost", onClick: () => B("overview"), children: i("Cancel") })
        ] }),
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "fl-btn pl-danger",
            onClick: () => G(!0),
            children: [
              /* @__PURE__ */ e(At, { size: 14 }),
              /* @__PURE__ */ e("span", { children: i("Delete step") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      Ce,
      {
        open: Q,
        onClose: () => ne(!1),
        title: `№${t.id} · ${t.title}`,
        maxWidth: 960,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: v, children: i(M ? "Copied" : "Copy Markdown") }),
          /* @__PURE__ */ e(fe, { primary: !0, onClick: () => ne(!1), children: i("Close") })
        ] }),
        children: /* @__PURE__ */ e("div", { className: "fl-portal fl-md-wrap expanded", style: { border: "none", padding: "4px 2px" }, children: /* @__PURE__ */ e(Me, { content: t.result }) })
      }
    ),
    /* @__PURE__ */ e(
      Ce,
      {
        open: X,
        onClose: () => G(!1),
        title: i("Delete step №{id}?", { id: t.id }),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => G(!1), children: i("Cancel") }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                G(!1), await b(t.id);
              },
              children: i("Delete step")
            }
          )
        ] }),
        children: /* @__PURE__ */ n("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: [
          i("Step"),
          " ",
          /* @__PURE__ */ n("b", { children: [
            "«",
            t.title,
            "»"
          ] }),
          " ",
          i("will be removed from the plan, and links to it in the dependencies of other steps will be cleared automatically.")
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Ce,
      {
        open: oe,
        onClose: () => ae(!1),
        title: i("Restart from step №{id}?", { id: t.id }),
        maxWidth: 480,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => ae(!1), children: i("Cancel") }),
          /* @__PURE__ */ e(
            fe,
            {
              primary: !0,
              onClick: async () => {
                ae(!1), await k(t.id);
              },
              children: i("Reset and run")
            }
          )
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", style: { fontSize: 13.5, lineHeight: 1.55 }, children: [
          /* @__PURE__ */ e("p", { style: { margin: "0 0 8px" }, children: i("The status of the next steps will be reset to «Pending», and the other completed steps keep their results:") }),
          /* @__PURE__ */ e("div", { className: "pl-row", style: { gap: 6 }, children: V.map((u) => {
            var S;
            return /* @__PURE__ */ n("span", { className: "fl-pill", children: [
              "№",
              u,
              " · ",
              ((S = a.get(u)) == null ? void 0 : S.title) ?? u
            ] }, u);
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
  const r = Pe(), t = cn(), a = Nt(), o = ot(), f = Ct(), d = St(), [h, y] = c("plans"), [m, w] = c("all"), [b, k] = c([]), [_, A] = c(""), [P, D] = c("all"), [i, g] = c(""), [s, x] = c(null), [N, z] = c(""), [B, E] = c(!1), [I, M] = c(!1), [U, Q] = c(!1), [ne, X] = c(null), [G, oe] = c(!1), [ae, K] = c(!1), [se, Z] = c(!1), [ce, ee] = c(!1), [W, H] = c({ title: "", request: "", project: "", use_obsidian: !0, max_credits: 0 }), ie = dt(null), C = Se(async () => {
    try {
      const p = await a.get(`${te}/plans`);
      k(p.plans);
    } catch (p) {
      o(String(p), { type: "error" });
    }
  }, [a, o]), L = Se(
    async (p) => {
      if (!p) {
        x(null);
        return;
      }
      try {
        x(await a.get(`${te}/plans/${p}`));
      } catch (R) {
        o(String(R), { type: "error" });
      }
    },
    [a, o]
  );
  F(() => {
    C();
  }, [C]), F(() => {
    !i && !I && b.length > 0 && g(b[0].id);
  }, [b, i, I]), F(() => {
    L(i);
  }, [i, L]), F(() => {
    z(""), E(!1);
  }, [i]), F(() => {
    if (!N) return;
    const p = (R) => {
      R.key === "Escape" && z("");
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [N]);
  const V = ye(
    () => b.filter((p) => xe.includes(p.status)).length,
    [b]
  );
  F(() => {
    try {
      d(V);
    } catch {
    }
  }, [V, d]);
  const v = V > 0 || !!(s != null && s.busy) || xe.includes((s == null ? void 0 : s.status) ?? "");
  F(() => {
    if (!v) return;
    const p = setInterval(() => {
      C(), i && L(i);
    }, 2200);
    return () => clearInterval(p);
  }, [v, i, L, C]), F(() => {
    h === "settings" && a.get(`${te}/settings`).then(X).catch((p) => o(String(p), { type: "error" }));
  }, [h, a, o]);
  const $ = async (p, R) => {
    try {
      await p(), R && o(R, { type: "success" }), await C(), i && await L(i);
    } catch (l) {
      o(String(l), { type: "error" }), i && await L(i);
    }
  }, u = ye(() => {
    const p = /* @__PURE__ */ new Set();
    for (const R of b)
      if (R.project && !p.has(R.project) && p.add(R.project), p.size >= 5) break;
    return [...p];
  }, [b]), S = ye(() => {
    const p = _.trim().toLowerCase();
    return b.filter((R) => !(P === "active" && !xe.includes(R.status) || P === "done" && R.status !== "done" || P === "issues" && !bt.includes(R.status) || p && !R.title.toLowerCase().includes(p) && !(R.project ?? "").toLowerCase().includes(p)));
  }, [b, _, P]), J = (p) => {
    z(p), p && requestAnimationFrame(() => {
      var R;
      (R = ie.current) == null || R.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }, T = async (p, R) => {
    Q(!0);
    try {
      const l = await a.post(`${te}/plans`, p);
      R ? (await a.post(`${te}/plans/${l.id}/plan`), o(r("Plan created, planner started"), { type: "success" })) : o(r("Draft created"), { type: "success" }), M(!1), g(l.id), await C(), await L(l.id);
    } catch (l) {
      o(String(l), { type: "error" });
    } finally {
      Q(!1);
    }
  }, pe = async () => {
    if (!s) return;
    const p = new Set(s.steps.map((ke) => ke.id));
    let R = s.steps.length + 1;
    for (; p.has(`s${R}`); ) R++;
    const l = `s${R}`, Y = {
      id: l,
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
    await $(async () => {
      await a.put(`${te}/plans/${s.id}`, {
        version: s.version,
        steps: [...s.steps, Y]
      }), E(!0), z(l);
    }, r("Step added"));
  }, ge = async (p, R) => {
    s && await $(async () => {
      const l = s.steps.map((Y) => Y.id === p ? { ...Y, ...R } : Y);
      await a.put(`${te}/plans/${s.id}`, {
        version: s.version,
        steps: l
      });
    }, r("Step saved"));
  }, be = async (p) => {
    s && await $(async () => {
      const R = s.steps.filter((l) => l.id !== p).map((l) => ({ ...l, depends_on: l.depends_on.filter((Y) => Y !== p) }));
      await a.put(`${te}/plans/${s.id}`, {
        version: s.version,
        steps: R
      }), z("");
    }, r("Step deleted"));
  }, q = async (p) => {
    s && await $(async () => {
      await a.post(`${te}/plans/${s.id}/steps/${p}/retry`);
    }, r("Pipeline restarted from the selected step"));
  }, ve = async (p) => {
    s && await $(() => a.post(`${te}/plans/${s.id}/steps/${p}/confirm`), r("Step confirmed"));
  }, Oe = async (p) => {
    s && await $(() => a.post(`${te}/plans/${s.id}/steps/${p}/recheck`), r("Check again started"));
  }, Je = async () => {
    s && await $(async () => {
      const p = s.steps.map((R) => ({ ...R, status: "pending", error: "" }));
      await a.put(`${te}/plans/${s.id}`, {
        version: s.version,
        steps: p
      }), await a.post(`${te}/plans/${s.id}/run`);
    }, r("Pipeline restarted"));
  }, Ge = () => {
    s && (H({
      title: s.title,
      request: s.request,
      project: s.project,
      use_obsidian: s.use_obsidian,
      max_credits: s.max_credits
    }), ee(!0));
  }, Ve = async () => {
    !s || !W.title.trim() || await $(async () => {
      await a.put(`${te}/plans/${s.id}`, {
        version: s.version,
        title: W.title.trim(),
        request: W.request,
        project: W.project,
        use_obsidian: W.use_obsidian,
        max_credits: W.max_credits
      }), ee(!1);
    }, r("Plan description updated"));
  }, ze = !!s && !s.busy && !xe.includes(s.status), Ye = ye(() => {
    const p = /* @__PURE__ */ new Map();
    for (const R of (s == null ? void 0 : s.steps) ?? []) {
      const l = R.stage ?? 1;
      p.set(l, [...p.get(l) ?? [], R]);
    }
    return [...p.entries()].sort((R, l) => R[0] - l[0]);
  }, [s]), Fe = ye(
    () => new Map(((s == null ? void 0 : s.steps) ?? []).map((p) => [p.id, p])),
    [s]
  ), he = N ? Fe.get(N) : void 0, Be = ye(() => new Set((he == null ? void 0 : he.depends_on) ?? []), [he]), _e = ye(
    () => new Set(
      ((s == null ? void 0 : s.steps) ?? []).filter((p) => N && p.depends_on.includes(N)).map((p) => p.id)
    ),
    [s, N]
  ), Ae = (s == null ? void 0 : s.steps.filter((p) => p.status === "done").length) ?? 0, le = (s == null ? void 0 : s.steps.filter((p) => xe.includes(p.status)).length) ?? 0, Qe = () => {
    var p;
    s != null && s.results_dir && ((p = navigator.clipboard) == null || p.writeText(s.results_dir), oe(!0), o(r("Results path copied"), { type: "success" }), setTimeout(() => oe(!1), 1800));
  };
  return /* @__PURE__ */ n("div", { className: "fl", children: [
    /* @__PURE__ */ e("style", { children: yn }),
    /* @__PURE__ */ n("aside", { className: "fl-sidebar", children: [
      /* @__PURE__ */ e("div", { className: "fl-brand", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: `fl-btn icon-only subtle${h === "settings" ? " on" : ""}`,
          title: r(h === "settings" ? "Back to plans" : "Settings and prompts"),
          onClick: () => y(h === "settings" ? "plans" : "settings"),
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
            M(!0), g(""), y("plans");
          },
          children: [
            /* @__PURE__ */ e(We, { size: 16 }),
            /* @__PURE__ */ e("span", { children: r("New plan") })
          ]
        }
      ),
      h === "settings" ? /* @__PURE__ */ n("div", { className: "stack", style: { gap: 6, marginTop: 4 }, children: [
        /* @__PURE__ */ e("div", { className: "eyebrow", style: { padding: "0 4px 2px" }, children: r("Settings sections") }),
        [
          ["all", r("All sections")],
          ["execution", r("Run settings")],
          ["planner", r("Planner prompt")],
          ["step", r("Step prompt")],
          ["analysis", r("Analysis prompt")]
        ].map(([p, R]) => /* @__PURE__ */ e(
          "div",
          {
            className: `fl-plan-item${m === p ? " sel" : ""}`,
            onClick: () => w(p),
            children: /* @__PURE__ */ n("div", { className: "pl-row spread", children: [
              /* @__PURE__ */ e("span", { style: { fontWeight: 550, color: "var(--fl-text-strong)" }, children: R }),
              p !== "all" && p !== "execution" && ne && !ne.prompts[p].default && /* @__PURE__ */ e("span", { className: "fl-chip", style: { color: "var(--fl-accent)" }, children: r("changed") })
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
            onClick: () => y("plans"),
            children: r("← Back to plans")
          }
        )
      ] }) : /* @__PURE__ */ n(re, { children: [
        b.length > 0 && /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ n("div", { className: "fl-search", children: [
            /* @__PURE__ */ e(tn, { size: 14, className: "ic" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: _,
                onChange: (p) => A(p.target.value),
                placeholder: r("Search plan or folder…")
              }
            ),
            _ && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "fl-btn fl-search-clear",
                onClick: () => A(""),
                title: r("Clear search"),
                children: /* @__PURE__ */ e(ct, { size: 13 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "fl-filters", children: [
            ["all", r("All"), b.length],
            ["active", r("In progress"), V],
            ["done", r("Finished"), b.filter((p) => p.status === "done").length],
            [
              "issues",
              r("Problems"),
              b.filter((p) => bt.includes(p.status)).length
            ]
          ].map(([p, R, l]) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `fl-filter-chip${P === p ? " on" : ""}`,
              onClick: () => D(p),
              children: [
                /* @__PURE__ */ e("span", { children: R }),
                l > 0 && /* @__PURE__ */ e("span", { className: "cnt", children: l })
              ]
            },
            p
          )) })
        ] }),
        /* @__PURE__ */ n("div", { className: "fl-plan-list", children: [
          b.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: r("No plans yet. Press «New plan» to create the first pipeline.") }),
          b.length > 0 && S.length === 0 && /* @__PURE__ */ e("div", { className: "pl-muted", style: { padding: "12px 4px", textAlign: "center" }, children: r("Nothing matches the filter.") }),
          S.map((p) => {
            const R = p.steps_total ? Math.round(p.steps_done / p.steps_total * 100) : 0, l = Re(p.status);
            return /* @__PURE__ */ n(
              "div",
              {
                className: `fl-plan-item${!I && p.id === i ? " sel" : ""}`,
                onClick: () => {
                  M(!1), g(p.id);
                },
                children: [
                  /* @__PURE__ */ e("div", { className: "fl-plan-title", children: p.title }),
                  /* @__PURE__ */ n("div", { className: "fl-plan-sub", children: [
                    /* @__PURE__ */ e("span", { className: "truncate", title: p.project || r("home folder"), children: p.project ? at(p.project, r("home folder")) : "~" }),
                    /* @__PURE__ */ e("span", { children: pn(p.updated_at, r, t) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "pl-row spread", style: { marginBottom: 7, gap: 6 }, children: [
                    /* @__PURE__ */ e(qe, { status: p.status }),
                    /* @__PURE__ */ n("span", { className: "pl-muted tabular", style: { fontSize: 11.5 }, children: [
                      p.steps_done,
                      "/",
                      p.steps_total,
                      " · ",
                      Ne(p.credits),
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
                        background: l.color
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
      h === "settings" && ne && /* @__PURE__ */ e(
        mn,
        {
          api: a,
          cfg: ne,
          activeSection: m,
          setCfg: X,
          notify: o
        }
      ),
      h === "plans" && I && /* @__PURE__ */ e(
        un,
        {
          recentProjects: u,
          submitting: U,
          onCreate: T,
          onCancel: () => {
            M(!1), !i && b.length > 0 && g(b[0].id);
          }
        }
      ),
      h === "plans" && !I && !s && /* @__PURE__ */ n("div", { className: "fl-empty", children: [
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
              /* @__PURE__ */ e(We, { size: 16 }),
              /* @__PURE__ */ e("span", { children: r("Create a new plan") })
            ]
          }
        )
      ] }),
      h === "plans" && !I && s && /* @__PURE__ */ n(re, { children: [
        /* @__PURE__ */ n(
          "section",
          {
            className: "fl-card hero-card",
            style: {
              "--hero-accent": Re(s.status).color
            },
            children: [
              /* @__PURE__ */ n("div", { className: "fl-hero", children: [
                /* @__PURE__ */ n("div", { style: { minWidth: 0 }, children: [
                  /* @__PURE__ */ n("div", { className: "pl-row", style: { gap: 8 }, children: [
                    /* @__PURE__ */ e(qe, { status: s.status }),
                    le > 0 && /* @__PURE__ */ n("span", { className: "fl-lane-badge", children: [
                      r("Active sessions:"),
                      " ",
                      le
                    ] }),
                    ze && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        className: "fl-btn sm ghost",
                        onClick: Ge,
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
                    /* @__PURE__ */ e("span", { className: "fl-meta-tag tabular", children: /* @__PURE__ */ e("span", { children: r("Finished {done} of {total}", { done: Ae, total: s.steps.length }) }) })
                  ] })
                ] }),
                /* @__PURE__ */ n("div", { className: "fl-stats", children: [
                  /* @__PURE__ */ n("div", { className: "fl-stat total", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Total cr.") }),
                    /* @__PURE__ */ e("b", { children: Ne(s.credits.total) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Plan") }),
                    /* @__PURE__ */ e("b", { children: Ne(s.credits.planning) })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "fl-stat", children: [
                    /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Steps") }),
                    /* @__PURE__ */ e("b", { children: Ne(s.credits.steps) })
                  ] })
                ] })
              ] }),
              s.steps.length > 0 && /* @__PURE__ */ e("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ e(
                gn,
                {
                  steps: s.steps,
                  large: !0,
                  focusId: N,
                  onSelectStep: (p) => J(N === p ? "" : p)
                }
              ) }),
              s.error && /* @__PURE__ */ n("div", { className: "fl-alert", children: [
                /* @__PURE__ */ e(Ee, { size: 16, style: { flexShrink: 0, marginTop: 1 } }),
                /* @__PURE__ */ e("span", { children: s.error })
              ] }),
              s.results_dir && s.steps.length > 0 && /* @__PURE__ */ n("div", { className: "fl-results-strip", children: [
                /* @__PURE__ */ e(nt, { size: 14, style: { color: "var(--fl-muted)", flexShrink: 0 } }),
                /* @__PURE__ */ e("span", { className: "pl-muted", children: r("Artifacts and report.md:") }),
                /* @__PURE__ */ e("code", { children: s.results_dir }),
                /* @__PURE__ */ n("button", { type: "button", className: "fl-btn sm subtle", onClick: Qe, children: [
                  G ? /* @__PURE__ */ e(Ot, { size: 12 }) : /* @__PURE__ */ e(zt, { size: 12 }),
                  /* @__PURE__ */ e("span", { children: r(G ? "Copied" : "Copy path") })
                ] })
              ] }),
              /* @__PURE__ */ n("div", { className: "fl-actions-bar", children: [
                !s.busy && s.steps.length === 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => $(
                      () => a.post(`${te}/plans/${s.id}/plan`),
                      r("Planner started")
                    ),
                    children: [
                      /* @__PURE__ */ e(je, { size: 15 }),
                      /* @__PURE__ */ e("span", { children: r("Build plan") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && s.status !== "done" && s.status !== "review" && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn primary",
                    onClick: () => $(
                      () => a.post(`${te}/plans/${s.id}/run`),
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
                      /* @__PURE__ */ e(Ke, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Run again") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && Xe.includes(s.status) && Ae > 0 && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => Z(!0),
                    children: [
                      /* @__PURE__ */ e(Ke, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Restart from scratch") })
                    ]
                  }
                ),
                !s.busy && s.steps.length > 0 && (s.status === "draft" || s.status === "ready") && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn subtle",
                    onClick: () => $(
                      () => a.post(`${te}/plans/${s.id}/plan`),
                      r("Planner restarted")
                    ),
                    children: [
                      /* @__PURE__ */ e(je, { size: 14 }),
                      /* @__PURE__ */ e("span", { children: r("Rebuild plan") })
                    ]
                  }
                ),
                s.busy && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "fl-btn pl-danger",
                    onClick: () => $(
                      () => a.post(`${te}/plans/${s.id}/cancel`),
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
                        const p = await a.post(
                          `${te}/plans/${s.id}/analyze`
                        );
                        f(p.url);
                      } catch (p) {
                        o(String(p), { type: "error" });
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
                      /* @__PURE__ */ e(At, { size: 14 }),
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
            focusId: N,
            upIds: Be,
            downIds: _e,
            editable: ze,
            busy: s.busy || xe.includes(s.status),
            onFocus: J,
            onAddStep: pe,
            onStartPlanning: () => void $(
              () => a.post(`${te}/plans/${s.id}/plan`),
              r("Planner started")
            )
          }
        ),
        /* @__PURE__ */ e("div", { ref: ie, children: he && /* @__PURE__ */ e(
          vn,
          {
            plan: s,
            step: he,
            byId: Fe,
            downIds: _e,
            editable: ze,
            startInEdit: B,
            onClearEditFlag: () => E(!1),
            onSelectStep: J,
            onClose: () => z(""),
            onSaveStep: ge,
            onDeleteStep: be,
            onRerunFromStep: q,
            onConfirmStep: ve,
            onRecheckStep: Oe,
            onOpenChat: (p) => f(`/chat?sid=${p}`),
            notify: o
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ e(
      Ce,
      {
        open: ae,
        onClose: () => K(!1),
        title: r("Delete plan?"),
        maxWidth: 440,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => K(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(
            fe,
            {
              danger: !0,
              onClick: async () => {
                if (!s) return;
                const p = s.id;
                K(!1), await $(
                  () => a.del(`${te}/plans/${p}`),
                  r("Plan deleted")
                ), g("");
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
      Ce,
      {
        open: se,
        onClose: () => Z(!1),
        title: r("Run all steps from the start?"),
        maxWidth: 460,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => Z(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(
            fe,
            {
              primary: !0,
              onClick: async () => {
                Z(!1), await Je();
              },
              children: r("Reset and run")
            }
          )
        ] }),
        children: /* @__PURE__ */ e("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55 }, children: r("All {n} plan steps will go to the «Pending» status and the pipeline will run them again from the first stage.", { n: (s == null ? void 0 : s.steps.length) ?? 0 }) })
      }
    ),
    /* @__PURE__ */ e(
      Ce,
      {
        open: ce,
        onClose: () => ee(!1),
        title: r("Plan settings"),
        maxWidth: 560,
        footer: /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e(fe, { onClick: () => ee(!1), children: r("Cancel") }),
          /* @__PURE__ */ e(fe, { primary: !0, disabled: !W.title.trim(), onClick: Ve, children: r("Save") })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "fl-portal", children: [
          /* @__PURE__ */ e("label", { className: "fl-label", style: { marginTop: 0 }, children: r("Plan name") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: W.title,
              onChange: (p) => H({ ...W, title: p.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: r("Goal / request") }),
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 5,
              value: W.request,
              onChange: (p) => H({ ...W, request: p.target.value })
            }
          ),
          /* @__PURE__ */ e("label", { className: "fl-label", children: r("Project working folder") }),
          /* @__PURE__ */ e(
            "input",
            {
              value: W.project,
              onChange: (p) => H({ ...W, project: p.target.value }),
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
              value: W.max_credits,
              onChange: (p) => H({ ...W, max_credits: Wt(p.target.value) })
            }
          ),
          /* @__PURE__ */ n("label", { className: "pl-row", style: { marginTop: 14, cursor: "pointer", gap: 8 }, children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "checkbox",
                checked: W.use_obsidian,
                onChange: (p) => H({ ...W, use_obsidian: p.target.checked })
              }
            ),
            /* @__PURE__ */ e("span", { children: r("Use Obsidian notes when planning") })
          ] })
        ] })
      }
    )
  ] });
}
const j = "/api/apps/task-dashboard", de = "", ht = ["open", "running", "verifying", "done", "blocked", "cancelled"], Ie = {
  open: "Open",
  running: "In progress",
  verifying: "On review",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, $e = {
  open: "var(--warn, #e0b84f)",
  running: "var(--info, #6c9fff)",
  verifying: "var(--aim, #b58cff)",
  done: "var(--accent, #6fcf97)",
  blocked: "var(--danger, #ec6f6f)",
  cancelled: "var(--muted, #8b919c)"
}, rt = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing",
  stalled: "Stalled: no new output"
}, Le = { working: "var(--info, #6c9fff)", approval: "var(--danger, #ec6f6f)", question: "var(--warn, #e0b84f)", idle: "var(--accent, #4fd1c5)", gone: "var(--muted, #8b919c)", stalled: "var(--warn, #f0a04b)" }, Ze = 4e3, vt = (r) => r.split(`
`).map((t) => t.trim()).filter(Boolean), st = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], it = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], et = "tdb.lastProject", De = "not_delivered", tt = "tdb.summaryPanel", Lt = Pt(() => {
});
function Ft(r, t) {
  F(() => {
    const a = r.current;
    if (!a) return;
    const o = a.closest(".tdb"), f = () => o == null ? void 0 : o.style.setProperty(t, `${a.offsetHeight}px`);
    f();
    const d = new ResizeObserver(f);
    return d.observe(a), () => d.disconnect();
  }, [r, t]);
}
const wn = `
@keyframes tdb-spin { to { transform: rotate(360deg) } }
.tdb-credit { text-align: center; font-size: 11px; opacity: .4; padding-top: 8px; user-select: none; }
.tdb { color: var(--text, #e8e8ea); font-size: 14px; max-width: 100%; overflow-wrap: anywhere; }
.tdb .fold > *, .tdb .section, .tdb .panel { min-width: 0; max-width: 100%; }
.tdb [style*="display: grid"] { grid-template-columns: minmax(0, 1fr); min-width: 0; }
.tdb input, .tdb textarea { max-width: 100%; box-sizing: border-box; }
.tdb textarea.resizable { resize: vertical; min-height: 60px; max-height: 60vh; font-family: inherit; }
.tdb input, .tdb textarea {
  background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 8px;
  padding: 8px 10px; font: inherit; min-width: 0; width: 100%; box-sizing: border-box;
}
.tdb input::placeholder, .tdb textarea::placeholder { color: var(--muted, #6f7581); }
.tdb input:focus, .tdb textarea:focus { outline: none; border-color: var(--accent, #6fcf97); }
.tdb select { background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 8px; padding: 6px 8px; font: inherit; max-width: 100%; }
.tdb select:focus { outline: none; border-color: var(--accent, #6fcf97); }
.tdb select option, .tdb select optgroup { background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); }
.tdb .chip {
  background: transparent; color: var(--muted-strong, #aab0bb); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 999px;
  padding: 3px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.tdb .chip:hover:not(:disabled) { border-color: var(--muted, #6f7581); color: var(--text-strong, #fff); }
.tdb .chip.on { color: var(--accent-fg, #101217); background: var(--accent, #6fcf97); border-color: transparent; font-weight: 600; }
.tdb .chip:disabled { opacity: 0.4; cursor: default; }
.tdb .muted { color: var(--muted, #7d8390); font-size: 12.5px; }
.tdb .label { color: var(--muted, #7d8390); font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }
.tdb .panel { background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 12px; padding: 16px; }
.tdb .card { background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 12px; padding: 16px; cursor: pointer; display: grid; gap: 10px; }
.tdb .card:hover { border-color: var(--border-strong, #3d4350); background: var(--bg-hover, #1a1d25); }
.tdb .card.dashed { border-style: dashed; }
.tdb .card.dragging { opacity: 0.4; }
.tdb .card.drop { border-color: var(--accent, #6fcf97); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent, #6fcf97) 35%, transparent); }
.tdb .bar { height: 6px; background: var(--border, #262a33); border-radius: 3px; overflow: hidden; }
.tdb .bar > span { display: block; height: 100%; background: var(--accent, #6fcf97); }
.tdb .link { background: none; border: none; color: var(--muted, #8a909c); cursor: pointer; font: inherit; font-size: 12.5px; padding: 0; }
.tdb .link:hover { color: var(--text, #e8e8ea); }
.tdb .back-btn { background: var(--bg-elevated, #232834); color: var(--text-strong, #f2f4f8); border: 1px solid var(--border-strong, #4a5263); border-radius: 8px; padding: 6px 12px; font: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .back-btn:hover { background: var(--bg-hover, #2c3342); border-color: var(--info, #6c9fff); }
.tdb .pp-head { position: sticky; top: var(--tdb-top-h, 0px); z-index: 5; background: var(--bg, #16181e); padding: 10px 0; }
.tdb .detail-head { position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px)); z-index: 4; background: var(--card, #161920); }
.tdb .tdb-top { position: sticky; top: 0; z-index: 6; background: var(--bg, #16181e); margin: 0 -24px; padding: 10px 24px; }
.tdb .danger { color: var(--danger, #ec6f6f); }
.tdb .row { display: grid; gap: 0; background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 10px; }
.tdb .row:hover { border-color: var(--border-strong, #3d4350); }
.tdb .rowline { display: flex; align-items: center; gap: 12px; padding: 9px 14px; min-height: 42px; min-width: 0; }
.tdb .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; font-weight: 500; }
.tdb .pill { font-size: 11.5px; padding: 2px 9px; border-radius: 999px; white-space: nowrap; border: 1px solid; }
.tdb .section { display: grid; gap: 8px; }
.tdb .sessbtn { background: var(--accent, #6fcf97); color: var(--accent-fg, #101217); border: none; border-radius: 8px; padding: 5px 12px; font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .sessbtn:hover { filter: brightness(1.08); }
.tdb .fold { border-top: 1px solid var(--border, #262a33); padding: 14px; display: grid; gap: 18px; }
.tdb .search { width: 100%; box-sizing: border-box; }
.tdb .waiting { display: grid; gap: 8px; }
.tdb .taskline { display: flex; gap: 12px; align-items: center; text-align: left; background: none; border: none; color: inherit; font: inherit; padding: 6px 4px; border-radius: 8px; cursor: pointer; min-width: 0; }
.tdb .taskline:hover { background: var(--bg-hover, #1a1d25); }
.tdb .tl-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tdb .pp-layout { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 20px; align-items: start; }
@media (max-width: 900px) { .tdb .pp-layout { grid-template-columns: minmax(0, 1fr); } }
.tdb .pp-side { display: grid; gap: 14px; min-width: 0; position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px) + 12px); }
.tdb .pp-main { min-width: 0; }
.tdb .tlist { display: grid; gap: 8px; max-height: 60vh; overflow-y: auto; padding-right: 2px; }
.tdb .tcard { text-align: left; display: grid; gap: 6px; padding: 10px 12px; background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 10px; color: inherit; cursor: pointer; font: inherit; min-width: 0; }
.tdb .tcard:hover { border-color: var(--border-strong, #3d4350); }
.tdb .tcard.sel { border-color: var(--proj, var(--info, #6c9fff)); background: var(--bg-hover, #1a1d25); box-shadow: inset 3px 0 0 var(--proj, var(--info, #6c9fff)); }
.tdb .tc-top { display: flex; gap: 8px; align-items: center; min-width: 0; }
.tdb .tc-title { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; font-weight: 500; }
.tdb .detail-head { padding: 16px 16px 0; font-size: 18px; font-weight: 600; display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; overflow-wrap: anywhere; }
.tdb .turn { display: grid; gap: 4px; padding: 8px 10px; background: var(--bg, #11141a); border: 1px solid var(--border, #242833); border-radius: 8px; min-width: 0; }
.tdb .tq { color: var(--text, #c9ced8); white-space: pre-wrap; overflow-wrap: anywhere; }
.tdb .ta { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 9em; overflow: hidden; color: var(--muted-strong, #aab0bb); }
.tdb .card.glow { background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, var(--card, #14171f)) 0%, var(--card, #14171f) 75%); border-color: color-mix(in srgb, var(--c) 45%, var(--border, #262a33)); box-shadow: 0 0 28px -10px color-mix(in srgb, var(--c) 60%, transparent); }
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
function we(r) {
  return r instanceof Error ? r.message : String(r);
}
function Te(r, t) {
  return r ? t && r === t ? "~" : t && r.startsWith(t + "/") ? "~" + r.slice(t.length) : r : "";
}
function ue(r) {
  const t = r.on ? { background: r.color ?? "var(--text, #e8e8ea)" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${r.on ? " on" : ""}`, style: t, disabled: r.disabled, onClick: r.onClick, children: [
    r.label,
    r.count !== void 0 ? ` ${r.count}` : ""
  ] });
}
function ut({ todo: r }) {
  const t = me(), a = Le[r.live ?? "idle"];
  return /* @__PURE__ */ n("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: $e[r.status], borderColor: $e[r.status] }, children: t(Ie[r.status]) }),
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
  const t = me(), a = r.length, o = r.filter((d) => d.status === "done").length, f = a ? Math.round(o / a * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${f}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: o, total: a }) })
  ] });
}
function Nn({ todos: r }) {
  const t = me(), a = ht.map((o) => ({ s: o, n: r.filter((f) => f.status === o).length })).filter((o) => o.n > 0);
  return a.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: a.map(({ s: o, n: f }) => /* @__PURE__ */ n("span", { style: { color: $e[o] }, children: [
    "● ",
    f,
    " ",
    t(Ie[o]).toLowerCase()
  ] }, o)) });
}
const Cn = { pass: "var(--accent, #6fcf97)", fail: "var(--danger, #ec6f6f)", unknown: "var(--warn, #e0b84f)" }, Sn = { pass: "✓", fail: "✗", unknown: "?" };
function Tn(r) {
  const t = me(), a = r.verdict;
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
  no_branch: "var(--muted, #8b919c)",
  dirty: "var(--danger, #ec6f6f)",
  unpushed: "var(--warn, #e0b84f)",
  pushed_no_mr: "var(--warn, #e0b84f)",
  mr_open: "var(--info, #6c9fff)",
  in_develop: "var(--accent, #6fcf97)",
  in_main: "var(--accent, #4fd1c5)"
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
function wt(r) {
  const t = me(), [a, o] = c(!1), { todo: f, api: d, interactive: h } = r, y = f.delivery;
  if (!y || y.stage === "no_branch" && !y.key && f.status !== "done") return null;
  const m = ft[y.stage], w = [t(_n[y.stage]), ...y.warnings.map((k) => t(Dn[k] ?? k))].join(`
`), b = `⎇ ${t(Pn[y.stage])}${y.warnings.length ? " ⚠" : ""}`;
  return h ? /* @__PURE__ */ n("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: w,
        "aria-expanded": a,
        onClick: () => o((k) => !k),
        style: { color: m, borderColor: m, background: "transparent", cursor: "pointer" },
        children: b
      }
    ),
    a && /* @__PURE__ */ e($n, { todoId: f.id, api: d })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: w, style: { color: m, borderColor: m }, children: b });
}
function $n(r) {
  var w;
  const t = me(), { todoId: a, api: o } = r, [f, d] = c(null), [h, y] = c("");
  if (F(() => {
    let b = !0, k;
    const _ = () => {
      o.get(`${j}/todos/${a}/delivery`).then((A) => {
        b && (d(A), y(""), A.refreshing && (k = setTimeout(_, 3e3)));
      }).catch((A) => {
        b && y(we(A));
      });
    };
    return _(), () => {
      b = !1, k && clearTimeout(k);
    };
  }, [o, a]), h) return /* @__PURE__ */ e("span", { className: "danger", children: h });
  if (!f) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const m = f.repos.flatMap((b) => b.branches.map((k) => ({ repo: b.name, b: k })));
  return /* @__PURE__ */ n("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    m.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: f.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    m.map(({ repo: b, b: k }) => {
      const _ = [
        k.dirty ? t("uncommitted changes") : "",
        k.unpushed ? t("{n} commits not on origin", { n: k.unpushed }) : "",
        k.in_main ? t("in main") : k.in_develop ? t("in develop") : ""
      ].filter(Boolean).join(" · ");
      return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 2 }, children: [
        /* @__PURE__ */ n("span", { children: [
          "⎇ ",
          /* @__PURE__ */ e("b", { children: k.branch }),
          " ",
          /* @__PURE__ */ e("span", { className: "muted", children: b })
        ] }),
        _ && /* @__PURE__ */ e("span", { className: "muted", children: _ }),
        ["open", "merged", "closed"].includes(k.mr.state) && /* @__PURE__ */ n("span", { children: [
          t("Merge request"),
          ": ",
          t(k.mr.state),
          k.mr.target ? ` → ${k.mr.target}` : "",
          " ",
          k.mr.url && /* @__PURE__ */ e("a", { href: k.mr.url, target: "_blank", rel: "noreferrer", children: t("Open link") })
        ] })
      ] }, `${b}:${k.branch}`);
    }),
    ((w = f.jira) == null ? void 0 : w.status) && /* @__PURE__ */ n("span", { className: "muted", children: [
      "Jira: ",
      f.jira.status
    ] }),
    f.stale && /* @__PURE__ */ e("span", { className: "muted", children: t("Data is older than its check interval; it is being refreshed.") })
  ] });
}
function Hn() {
  var $;
  const [r, t] = c("en"), a = (u, S) => Et(r, u, S), o = Nt(), f = ot(), d = Ct(), [h, y] = c([]), [m, w] = c([]), [b, k] = c(""), [_, A] = c({ updated_at: null, running: !1, projects: {} }), [P, D] = c(null), [i, g] = c(() => {
    try {
      return localStorage.getItem(et);
    } catch {
      return null;
    }
  }), [s, x] = c(!1), [N, z] = c("tasks"), [B, E] = c("ok"), [I, M] = c(null), U = Se((u) => {
    g(u);
    try {
      u === null ? localStorage.removeItem(et) : localStorage.setItem(et, u);
    } catch {
    }
  }, []);
  F(() => {
    s && i && i !== de && !m.some((u) => u.path === i) && U(null);
  }, [s, i, m, U]);
  const [Q, ne] = c(null), [X, G] = c(!1), [oe, ae] = c(!1), [K, se] = c(() => {
    try {
      return localStorage.getItem(tt) === "1";
    } catch {
      return !1;
    }
  }), [Z, ce] = c(null), ee = dt(null);
  Ft(ee, "--tdb-top-h");
  const W = Se((u) => {
    ce(u), se(!0);
    try {
      localStorage.setItem(tt, "1");
    } catch {
    }
  }, []), H = () => {
    const u = !K;
    se(u);
    try {
      localStorage.setItem(tt, u ? "1" : "0");
    } catch {
    }
  }, ie = Se(async () => {
    try {
      const u = await o.get(`${j}/todos`);
      y(u.todos), w(u.projects), k(u.home), A(u.delivery), ne(null), x(!0), E(u.gateway ?? "ok"), u.language && t(u.language);
    } catch (u) {
      ne(we(u));
    }
  }, [o]), C = Jt().active !== !1;
  F(() => {
    if (!C) return;
    ie();
    const u = setInterval(() => void ie(), 5e3);
    return () => clearInterval(u);
  }, [ie, C]);
  const L = St(), V = h.filter(Mt).length;
  F(() => {
    L(V);
  }, [V, L]);
  const v = async (u, S) => {
    G(!0);
    try {
      await u(), S && f(S, { type: "success" }), await ie();
    } catch (J) {
      f(we(J), { type: "error" });
    } finally {
      G(!1);
    }
  };
  return /* @__PURE__ */ e(He.Provider, { value: { lang: r, t: a }, children: /* @__PURE__ */ e(Lt.Provider, { value: W, children: /* @__PURE__ */ n("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: wn }),
    /* @__PURE__ */ n("div", { ref: ee, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ n("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ n("span", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${N === "tasks" ? " on" : ""}`,
              "aria-pressed": N === "tasks",
              onClick: () => z("tasks"),
              children: a("Tasks")
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: `chip${N === "plan" ? " on" : ""}`,
              "aria-pressed": N === "plan",
              onClick: () => z("plan"),
              children: a("Plan")
            }
          )
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: a("Language") }),
        /* @__PURE__ */ e("select", { value: r, onChange: (u) => {
          const S = u.target.value;
          t(S), v(() => o.put(`${j}/settings`, { language: S }));
        }, children: pt.map((u) => /* @__PURE__ */ e("option", { value: u.code, children: u.label }, u.code)) }),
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
            onClick: () => ae(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    oe && /* @__PURE__ */ e(
      An,
      {
        api: o,
        run: v,
        home: b,
        lang: r,
        onClose: () => ae(!1),
        onSaved: (u) => {
          t(u), ae(!1);
        }
      }
    ),
    N === "plan" ? /* @__PURE__ */ e(xn, {}) : /* @__PURE__ */ n("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ n("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        Q && /* @__PURE__ */ e("div", { className: "danger", children: a("Could not load data: {error}", { error: Q }) }),
        B === "unresponsive" && /* @__PURE__ */ e("div", { className: "danger", children: a("KiroCrew gateway does not respond: session states are not updated.") }),
        i === null ? /* @__PURE__ */ e(
          zn,
          {
            todos: h,
            projects: m,
            home: b,
            busy: X,
            run: v,
            api: o,
            delivery: _,
            onOpen: (u, S) => {
              D(S ?? null), U(u);
            },
            onOpenTask: (u, S) => {
              M({ key: u, id: S }), D(null), U(u);
            }
          }
        ) : /* @__PURE__ */ e(
          Ln,
          {
            projectKey: i,
            todos: h.filter((u) => u.project === i),
            projects: m,
            home: b,
            busy: X,
            run: v,
            onPathChange: U,
            api: o,
            navigate: d,
            onBack: () => {
              M(null), D(null), U(null);
            },
            initialTaskId: I && I.key === i ? I.id : null,
            initialFilter: P,
            notRepo: !!(($ = _.projects[i]) != null && $.not_repo)
          },
          i
        )
      ] }),
      K && /* @__PURE__ */ e(On, { api: o, onClose: H, filePath: Z, onFilePath: ce })
    ] })
  ] }) }) });
}
function On(r) {
  const { api: t, onClose: a, filePath: o, onFilePath: f } = r, d = me(), [h, y] = c(null), [m, w] = c(null), [b, k] = c(""), [_, A] = c(""), P = Se(async () => {
    try {
      y(await t.get(`${j}/summaries`)), k("");
    } catch (i) {
      k(we(i));
    }
  }, [t]);
  F(() => {
    P();
    const i = setInterval(() => void P(), 1e4);
    return () => clearInterval(i);
  }, [P]), F(() => {
    if (w(null), A(""), o === null) return;
    let i = !0;
    return t.get(`${j}/file?path=${encodeURIComponent(o)}`).then((g) => {
      i && w(g);
    }).catch((g) => {
      i && A(we(g));
    }), () => {
      i = !1;
    };
  }, [t, o]);
  const D = (i) => new Date(i * 1e3).toLocaleString();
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
    border: "1px solid var(--border, #2a2e37)",
    borderRadius: 10,
    padding: 12,
    background: "var(--card, #1b1e25)"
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
    b && /* @__PURE__ */ e("div", { className: "danger", children: b }),
    o !== null ? /* @__PURE__ */ n(re, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => f(null), children: [
        "← ",
        d("Back to the list")
      ] }) }),
      _ && /* @__PURE__ */ e("div", { className: "danger", children: d("Could not open the file: {error}", { error: _ }) }),
      m && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: m.path }),
      m && m.truncated && /* @__PURE__ */ e("div", { className: "muted", children: d("Only the first part is shown: the file is larger than 512 KB.") }),
      m && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(Me, { content: m.content }) })
    ] }) : h && h.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: d("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((h == null ? void 0 : h.files) ?? []).map((i) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ n("button", { type: "button", className: "link", onClick: () => f(`${(h == null ? void 0 : h.dir) ?? ""}/${i.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "var(--text, #e8e8ea)",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: i.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: D(i.modified) })
    ] }) }, i.name)) }),
    h && o === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: d("Folder: {dir}", { dir: h.dir }) })
  ] });
}
function qt(r) {
  const t = me(), { api: a, onPick: o, initial: f } = r, [d, h] = c(null), [y, m] = c(""), w = Se(async (k) => {
    try {
      const _ = await a.get(`${j}/dirs${k ? `?path=${encodeURIComponent(k)}` : ""}`);
      h(_), m("");
    } catch (_) {
      m(we(_));
    }
  }, [a]);
  if (F(() => {
    w(f || void 0);
  }, [w, f]), !d) return /* @__PURE__ */ e("div", { className: "muted", children: y || t("Opening folders…") });
  const b = d.path.replace(d.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void w(d.home), children: t("home") }),
      b.map((k, _) => {
        const A = d.home + "/" + b.slice(0, _ + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void w(A), children: k })
        ] }, A);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      d.parent && /* @__PURE__ */ e(ue, { label: t("↑ up"), onClick: () => void w(d.parent) }),
      d.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      d.dirs.map((k) => /* @__PURE__ */ e(ue, { label: `📁 ${k}`, onClick: () => void w(d.path + "/" + k) }, k))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(O, { primary: !0, onClick: () => o(d.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: Te(d.path, d.home) })
    ] }),
    y && /* @__PURE__ */ e("div", { className: "danger", children: y })
  ] });
}
function zn(r) {
  const t = me(), { todos: a, projects: o, home: f, busy: d, run: h, api: y, delivery: m, onOpen: w, onOpenTask: b } = r, [k, _] = c(null), [A, P] = c(null), [D, i] = c(!1), [g, s] = c(""), x = (v, $) => {
    const u = o.map((T) => T.path), S = u.indexOf(v), J = u.indexOf($);
    S < 0 || J < 0 || S === J || (u.splice(S, 1), u.splice(J, 0, v), h(() => y.put(`${j}/projects/order`, { paths: u })));
  }, [N, z] = c("none"), [B, E] = c(""), [I, M] = c(""), [U, Q] = c(!1), [ne, X] = c(st[0]), [G, oe] = c(it[0]), [ae, K] = c(""), [se, Z] = c(""), [ce, ee] = c(""), [W, H] = c(de), ie = ye(() => [
    { key: de, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: a.filter((v) => v.project === de) },
    ...o.map((v) => ({ key: v.path, name: v.name, path: v.path, color: v.color, icon: v.icon, todos: a.filter(($) => $.project === v.path) }))
  ], [a, o, t]), C = (v) => {
    v.preventDefault(), !(!I || d) && h(async () => {
      await y.post(`${j}/projects`, { name: B, path: I, color: ne, icon: G }), E(""), M(""), z("none");
    }, t("Project created"));
  }, L = (v) => {
    v.preventDefault(), !(!ae.trim() || d) && h(async () => {
      await y.post(`${j}/todos`, { title: ae, description: se, project: W, jira_key: ce }), K(""), Z(""), ee(""), z("none");
    }, t("Task created"));
  }, V = ie.filter((v) => {
    const $ = g.trim().toLowerCase();
    return !$ || v.name.toLowerCase().includes($) || v.path.toLowerCase().includes($);
  });
  return /* @__PURE__ */ n(re, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(O, { primary: !0, onClick: () => {
        Q(!1), z(N === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(O, { onClick: () => z(N === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: g,
          onChange: (v) => s(v.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const v = (q) => {
        var ve;
        return q === de ? t("Standalone tasks") : ((ve = o.find((Oe) => Oe.path === q)) == null ? void 0 : ve.name) ?? q;
      }, $ = Bt, u = a.filter(Mt), S = Date.now() / 1e3 - 7 * 24 * 3600, J = a.filter((q) => (q.status === "done" || q.status === "cancelled") && (q.updated_at ?? 0) >= S).sort((q, ve) => (ve.updated_at ?? 0) - (q.updated_at ?? 0)).slice(0, 15), T = a.filter($).length, pe = g.trim().toLowerCase(), ge = pe ? a.filter((q) => `${q.title} ${q.jira_key} ${q.description}`.toLowerCase().includes(pe)) : [], be = (q) => /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            h(() => y.post(`${j}/todos/${q.id}/seen`, {})), b(q.project, q.id);
          },
          children: [
            /* @__PURE__ */ e(ut, { todo: q }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: q.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: v(q.project) })
          ]
        },
        q.id
      );
      return /* @__PURE__ */ n(re, { children: [
        u.length > 0 && !pe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ n("span", { children: [
              t("Needs attention"),
              " · ",
              u.length
            ] }),
            T > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void h(() => y.post(`${j}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          u.map(be)
        ] }),
        J.length > 0 && !pe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": D,
              style: { textAlign: "left", padding: 0 },
              onClick: () => i((q) => !q),
              children: /* @__PURE__ */ n("span", { className: "label", children: [
                D ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                J.length
              ] })
            }
          ),
          D && J.map(be)
        ] }),
        pe && /* @__PURE__ */ n("div", { className: "panel waiting", children: [
          /* @__PURE__ */ n("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ge.length
          ] }),
          ge.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ge.map(be)
        ] })
      ] });
    })(),
    N === "project" && /* @__PURE__ */ n("form", { onSubmit: C, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: B, onChange: (v) => E(v.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          st.map((v) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => X(v),
              "aria-label": v,
              style: { width: 22, height: 22, borderRadius: 11, background: v, border: ne === v ? "2px solid var(--text-strong, #fff)" : "2px solid transparent", cursor: "pointer" }
            },
            v
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          it.map((v) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => oe(v),
              style: { fontSize: 18, background: G === v ? "var(--border, #262a33)" : "transparent", border: "1px solid " + (G === v ? "var(--border-strong, #3d4350)" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: v
            },
            v
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        I && !U ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: Te(I, f) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Q(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(qt, { api: y, initial: f, onPick: (v) => {
          M(v), Q(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !I || d, children: t("Create project") }) })
    ] }),
    N === "task" && /* @__PURE__ */ n("form", { onSubmit: L, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: ae, onChange: (v) => K(v.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(ue, { label: t("Standalone tasks"), on: W === de, onClick: () => H(de) }),
          o.map((v) => /* @__PURE__ */ e(ue, { label: v.name, on: W === v.path, onClick: () => H(v.path) }, v.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: (v) => Z(v.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: ce, onChange: (v) => ee(v.target.value), placeholder: t("TASK-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !ae.trim() || d, children: t("Create task") }) })
    ] }),
    ie.length === 0 && /* @__PURE__ */ e(Tt, { title: t("No projects yet") }),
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
          onClick: () => void h(() => y.post(`${j}/delivery/refresh`, {})),
          children: m.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    o.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: V.map((v) => {
      var u;
      const $ = v.key !== de;
      return /* @__PURE__ */ n(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: $,
          className: `card glow${v.key === de ? " dashed" : ""}${k === v.key ? " dragging" : ""}${A === v.key && k && k !== v.key ? " drop" : ""}`,
          style: { "--c": v.color || "var(--muted, #6f7581)" },
          onDragStart: $ ? (S) => {
            _(v.key), S.dataTransfer.effectAllowed = "move", S.dataTransfer.setData("text/plain", v.key);
          } : void 0,
          onDragOver: $ && k ? (S) => {
            S.preventDefault(), P(v.key);
          } : void 0,
          onDragLeave: () => P((S) => S === v.key ? null : S),
          onDrop: $ && k ? (S) => {
            S.preventDefault();
            const J = k;
            _(null), P(null), x(J, v.key);
          } : void 0,
          onDragEnd: () => {
            _(null), P(null);
          },
          onClick: () => w(v.key),
          onKeyDown: (S) => {
            S.key === "Enter" && w(v.key);
          },
          children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: v.color || void 0 }, children: [
                v.icon ? `${v.icon} ` : "",
                v.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: v.path ? Te(v.path, f) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Kt, { todos: v.todos }),
            /* @__PURE__ */ e(Nn, { todos: v.todos }),
            v.key !== de && ((u = m.projects[v.key]) == null ? void 0 : u.not_repo) && /* @__PURE__ */ n("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const S = v.todos.filter(lt).length;
              return S > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: ft.unpushed },
                  onClick: (J) => {
                    J.stopPropagation(), w(v.key, De);
                  },
                  onKeyDown: (J) => J.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: S })
                }
              ) : null;
            })()
          ]
        },
        v.key || "standalone"
      );
    }) })
  ] });
}
function An(r) {
  const t = me(), { api: a, run: o, home: f, lang: d, onClose: h, onSaved: y } = r, [m, w] = c(null), [b, k] = c(null), [_, A] = c(d), [P, D] = c(""), [i, g] = c(null);
  return F(() => {
    const x = (N) => {
      N.key === "Escape" && !i && h();
    };
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, [h, i]), F(() => {
    a.get(`${j}/settings`).then((x) => {
      w(x), D(x.summary_dir_is_default ? "" : x.summary_dir);
    }).catch((x) => k(we(x)));
  }, []), /* @__PURE__ */ n("div", { onClick: h, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ n(
      "form",
      {
        onClick: (x) => x.stopPropagation(),
        onSubmit: (x) => {
          x.preventDefault(), o(async () => {
            const N = await a.put(`${j}/settings`, { language: _, summary_dir: P.trim() });
            w(N), D(N.summary_dir_is_default ? "" : N.summary_dir), y(_);
          }, t("Settings saved"));
        },
        className: "panel",
        style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "var(--card, #161920)" },
        children: [
          /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Application settings") }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: h, children: t("Close (Esc)") })
          ] }),
          b && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: b }) }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Language") }),
            /* @__PURE__ */ e("select", { value: _, onChange: (x) => A(x.target.value), children: pt.map((x) => /* @__PURE__ */ e("option", { value: x.code, children: x.label }, x.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: P,
                onChange: (x) => D(x.target.value),
                disabled: !m,
                placeholder: (m == null ? void 0 : m.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ n("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              m && Te(m.summary_dir_default, f)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { type: "button", onClick: () => D(""), disabled: !m, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            En.map((x) => /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid var(--border, #262a33)" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ut[x]) }),
              /* @__PURE__ */ e(O, { type: "button", onClick: () => g(x), children: t("Edit") })
            ] }, x))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: m ? Te(m.data_dir, f) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(O, { type: "button", onClick: h, children: t("Cancel") }),
            /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !m, children: t("Save") })
          ] })
        ]
      }
    ),
    i && /* @__PURE__ */ e(Wn, { api: a, run: o, kind: i, lang: d, onClose: () => g(null) })
  ] });
}
const En = ["launch", "draft"], Ut = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function Wn(r) {
  const t = me(), { api: a, run: o, kind: f, onClose: d } = r, [h, y] = c(r.lang), [m, w] = c(null), [b, k] = c(""), [_, A] = c(null);
  F(() => {
    const g = (s) => {
      s.key === "Escape" && d();
    };
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, [d]), F(() => {
    w(null), A(null), a.get(`${j}/prompts/${f}/${h}`).then((g) => {
      w(g), k(g.text);
    }).catch((g) => A(we(g)));
  }, [f, h]);
  const P = (g, s) => {
    o(async () => {
      const x = await a.put(`${j}/prompts/${f}/${h}`, g);
      w(x), k(x.text);
    }, s);
  }, D = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && P({ text: "" }, t("Prompt reset"));
  }, i = m !== null && b !== m.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (g) => {
        g.stopPropagation(), d();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ n(
        "form",
        {
          onClick: (g) => g.stopPropagation(),
          onSubmit: (g) => {
            g.preventDefault(), i && P({ text: b }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "var(--card, #161920)" },
          children: [
            /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ut[f]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: d, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: h, onChange: (g) => y(g.target.value), children: pt.map((g) => /* @__PURE__ */ e("option", { value: g.code, children: g.label }, g.code)) }),
              m && /* @__PURE__ */ e("span", { className: "muted", children: m.custom ? t("Customised") : t("Built-in default") })
            ] }),
            _ && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: _ }) }),
            /* @__PURE__ */ n("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              m && /* @__PURE__ */ n(re, { children: [
                t("Placeholders:"),
                " ",
                m.placeholders.map((g) => `{${g}}`).join(" "),
                ". "
              ] }),
              m && m.required.length > 0 && /* @__PURE__ */ n(re, { children: [
                t("Must stay in the text:"),
                " ",
                m.required.map((g) => `{${g}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: b,
                onChange: (g) => k(g.target.value),
                disabled: !m,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(O, { type: "button", onClick: D, disabled: !m || !m.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(O, { type: "button", onClick: d, children: t("Cancel") }),
                /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !i, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function In(r) {
  const t = me(), { api: a, run: o, project: f, home: d, taskCount: h, onClose: y, onMoved: m, onDeleted: w } = r, [b, k] = c(f.name), [_, A] = c(f.color), [P, D] = c(f.icon), [i, g] = c(f.path), [s, x] = c(!1), N = f.playbook, [z, B] = c(((N == null ? void 0 : N.standards) ?? []).join(`
`)), [E, I] = c((N == null ? void 0 : N.output_template) ?? ""), [M, U] = c((N == null ? void 0 : N.default_trust) == null ? "task" : N.default_trust ? "on" : "off"), [Q, ne] = c(((N == null ? void 0 : N.mcp_allowed) ?? []).join(`
`)), [X, G] = c(null), [oe, ae] = c([]), K = vt(z), se = vt(Q), Z = E.length + K.reduce((C, L) => C + L.length + 3, 0) > Ze, ce = () => {
    const C = E.trim();
    return !K.length && !C && M === "task" && !se.length ? null : { standards: K, output_template: E, default_trust: M === "task" ? null : M === "on", mcp_allowed: se };
  }, ee = (C) => C.code === "missing_path" ? t("Not found in the vault: {path}", { path: C.path ?? "" }) : C.code === "no_vault" ? t("The vault folder does not exist: {path}", { path: C.path ?? "" }) : t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.");
  F(() => {
    const C = (L) => {
      L.key === "Escape" && y();
    };
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, [y]);
  const W = (C) => {
    if (C.preventDefault(), !b.trim()) return;
    const L = { name: b.trim(), color: _, icon: P, playbook: ce() }, V = i !== f.path;
    V && (L.path = i), o(async () => {
      const v = await a.patch(`${j}/projects?path=${encodeURIComponent(f.path)}`, L), $ = (v == null ? void 0 : v.warnings) ?? [];
      V && m(i), $.length ? ae($) : y();
    }, t("Settings saved"));
  }, H = () => {
    o(async () => {
      G(await a.post(`${j}/projects/playbook/check`, { standards: K }));
    });
  }, ie = () => {
    h > 0 || !window.confirm(t("Delete project “{name}”?", { name: f.name })) || o(async () => {
      await a.del(`${j}/projects?path=${encodeURIComponent(f.path)}`), y(), w();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: y, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ n(
    "form",
    {
      onClick: (C) => C.stopPropagation(),
      onSubmit: W,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "var(--card, #161920)" },
      children: [
        /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: y, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: b, onChange: (C) => k(C.target.value) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            st.map((C) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => A(C),
                "aria-label": C,
                style: { width: 22, height: 22, borderRadius: 11, background: C, border: _ === C ? "2px solid var(--text-strong, #fff)" : "2px solid transparent", cursor: "pointer" }
              },
              C
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            it.map((C) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => D(C),
                style: { fontSize: 18, background: P === C ? "var(--border, #262a33)" : "transparent", border: "1px solid " + (P === C ? "var(--border-strong, #3d4350)" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: C
              },
              C
            ))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ n("div", { className: "muted", style: { wordBreak: "break-all", color: i !== f.path ? "var(--warn, #e0b84f)" : void 0 }, children: [
            Te(i, d),
            i !== f.path && "  " + t("(will be changed)")
          ] }),
          s ? /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(qt, { api: a, initial: i || d, onPick: (C) => {
              g(C), x(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { onClick: () => x(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(O, { onClick: () => x(!0), children: t("Change folder") }) }),
          i !== f.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10, borderTop: "1px solid var(--border, #262a33)", paddingTop: 12 }, children: [
          /* @__PURE__ */ e("div", { style: { fontSize: 14, fontWeight: 600 }, children: t("Playbook") }),
          /* @__PURE__ */ e("div", { className: "muted", children: t("Standards and the response format go into the first message of each new session. Running sessions are not changed.") }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Standards: note paths in the Obsidian vault, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 4, value: z, onChange: (C) => {
              B(C.target.value), G(null);
            } }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }, children: [
              /* @__PURE__ */ e(O, { onClick: H, children: t("Check paths") }),
              X && /* @__PURE__ */ e("span", { className: "muted", children: X.vault_ok ? t("Vault: {path}", { path: X.vault }) : t("The vault folder does not exist: {path}", { path: X.vault }) })
            ] }),
            X == null ? void 0 : X.paths.map((C) => /* @__PURE__ */ n("div", { className: "muted", style: { color: C.exists ? void 0 : "var(--warn, #e0b84f)" }, children: [
              C.path,
              " - ",
              C.exists ? t("Found") : t("Not found")
            ] }, C.path))
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Response format") }),
            /* @__PURE__ */ e("textarea", { rows: 6, maxLength: Ze, value: E, onChange: (C) => I(C.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("{count} of {max} characters", { count: E.length, max: Ze }) }),
            Z && /* @__PURE__ */ e("div", { style: { color: "var(--warn, #e0b84f)" }, children: t("The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Default trust for the tasks") }),
            /* @__PURE__ */ n("select", { value: M, onChange: (C) => U(C.target.value), children: [
              /* @__PURE__ */ e("option", { value: "task", children: t("Each task decides") }),
              /* @__PURE__ */ e("option", { value: "on", children: t("On") }),
              /* @__PURE__ */ e("option", { value: "off", children: t("Off") })
            ] }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Used when a task has no trust setting of its own.") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("MCP servers the project needs, one per line") }),
            /* @__PURE__ */ e("textarea", { rows: 2, value: Q, onChange: (C) => ne(C.target.value) }),
            /* @__PURE__ */ e("div", { className: "muted", children: t("Allow them in KiroCrew at the first launch.") })
          ] }),
          oe.length > 0 && /* @__PURE__ */ n("div", { style: { display: "grid", gap: 4, color: "var(--warn, #e0b84f)" }, children: [
            /* @__PURE__ */ e("div", { children: t("Saved. Check the warnings below.") }),
            oe.map((C, L) => /* @__PURE__ */ e("div", { children: ee(C) }, L))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !b.trim(), children: t("Save") }),
          /* @__PURE__ */ e(O, { onClick: y, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          h === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: ie, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: h }) })
        ] })
      ]
    }
  ) });
}
function Ln(r) {
  const t = me(), { projectKey: a, todos: o, projects: f, home: d, busy: h, run: y, api: m, navigate: w, onBack: b, onPathChange: k, initialTaskId: _, initialFilter: A, notRepo: P } = r, D = f.find((T) => T.path === a), [i, g] = c(!1), s = a === de ? t("Standalone tasks") : (D == null ? void 0 : D.name) ?? a, x = (D == null ? void 0 : D.color) || void 0, [N, z] = c(
    A === De ? De : "all"
  ), [B, E] = c("all"), [I, M] = c(!1), [U, Q] = c(""), [ne, X] = c(""), [G, oe] = c(""), [ae, K] = c(_ ?? null), se = dt(null);
  Ft(se, "--pp-head-h"), F(() => {
    if (a === de) return;
    let T = !0;
    const pe = () => m.get(`${j}/projects/usage?path=${encodeURIComponent(a)}`).then((be) => {
      T && ce(be);
    }).catch(() => {
    });
    pe();
    const ge = setInterval(() => void pe(), 3e4);
    return () => {
      T = !1, clearInterval(ge);
    };
  }, [m, a]);
  const [Z, ce] = c(null), [ee, W] = c(""), [H, ie] = c(!1), C = Date.now() / 1e3, L = o.filter((T) => yt(T, C)).length, V = H ? o : o.filter((T) => !yt(T, C)), v = N === "all" ? V : N === De ? V.filter(lt) : V.filter((T) => T.status === N), u = (N !== "running" || B === "all" ? v : B === "working" ? v.filter((T) => T.live === "working") : v.filter((T) => !!T.live && T.live !== "working")).filter((T) => !ee.trim() || T.title.toLowerCase().includes(ee.trim().toLowerCase())).sort((T, pe) => xt(pe) - xt(T)), S = u.find((T) => T.id === ae) ?? u[0] ?? null, J = (T) => {
    T.preventDefault(), !(!U.trim() || h) && y(async () => {
      await m.post(`${j}/todos`, { title: U, description: ne, jira_key: G, project: a }), Q(""), X(""), oe(""), M(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ n(re, { children: [
    i && D && /* @__PURE__ */ e(
      In,
      {
        api: m,
        run: y,
        project: D,
        home: d,
        taskCount: o.length,
        onClose: () => g(!1),
        onMoved: k,
        onDeleted: b
      }
    ),
    /* @__PURE__ */ n("div", { ref: se, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: b, children: t("← All projects") }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: x }, children: [
        D != null && D.icon ? `${D.icon} ` : "",
        s
      ] }),
      a !== de && /* @__PURE__ */ e("span", { className: "muted", children: Te(a, d) }),
      P && /* @__PURE__ */ n("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      a !== de && Z && Z.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: Z.credits.toFixed(2), sessions: Z.sessions }) }),
      a !== de && D && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => g(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ n("div", { className: "pp-layout", children: [
      /* @__PURE__ */ n("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Kt, { todos: o }),
        /* @__PURE__ */ e("input", { className: "search", value: ee, onChange: (T) => W(T.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(ue, { label: t("All"), count: V.length, on: N === "all", color: "var(--text, #e8e8ea)", onClick: () => {
            z("all"), E("all");
          } }),
          ht.map((T) => /* @__PURE__ */ e(
            ue,
            {
              label: t(Ie[T]),
              count: V.filter((pe) => pe.status === T).length,
              on: N === T,
              color: $e[T],
              onClick: () => {
                z(T), E("all");
              }
            },
            T
          )),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Not delivered"),
              count: V.filter(lt).length,
              color: ft.unpushed,
              on: N === De,
              onClick: () => {
                z(De), E("all");
              }
            }
          ),
          (L > 0 || H) && /* @__PURE__ */ e(
            ue,
            {
              label: t("Show cancelled"),
              count: L,
              color: $e.cancelled,
              on: H,
              onClick: () => ie(!H)
            }
          )
        ] }),
        N === "running" && /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(ue, { label: t("All"), count: v.length, on: B === "all", color: "var(--text, #e8e8ea)", onClick: () => E("all") }),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Thinking"),
              count: v.filter((T) => T.live === "working").length,
              on: B === "working",
              color: Le.working,
              onClick: () => E("working")
            }
          ),
          /* @__PURE__ */ e(
            ue,
            {
              label: t("Waiting for you"),
              count: v.filter((T) => !!T.live && T.live !== "working").length,
              on: B === "attention",
              color: Le.idle,
              onClick: () => E("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(O, { primary: !0, onClick: () => M(!I), children: t(I ? "Close" : "New task") }),
        I && /* @__PURE__ */ n("form", { onSubmit: J, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: U, onChange: (T) => Q(T.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: ne, onChange: (T) => X(T.target.value) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: G, onChange: (T) => oe(T.target.value), placeholder: t("TASK-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !U.trim() || h, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ n("div", { className: "tlist", children: [
          u.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: o.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          u.map((T) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: `tcard${(S == null ? void 0 : S.id) === T.id ? " sel" : ""}`,
              style: { "--proj": x || "var(--info, #6c9fff)" },
              onClick: () => K(T.id),
              children: [
                /* @__PURE__ */ n("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(ut, { todo: T }),
                  T.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: T.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: T.title })
              ]
            },
            T.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: S ? /* @__PURE__ */ e(Fn, { todo: S, open: !0, detail: !0, onToggle: () => {
      }, projects: f, busy: h, run: y, api: m, navigate: w, siblings: o }, S.id) : /* @__PURE__ */ e(Tt, { title: o.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Fn(r) {
  var p, R;
  const t = me(), { todo: a, open: o, onToggle: f, projects: d, busy: h, run: y, api: m, navigate: w, detail: b, siblings: k } = r, [_, A] = c(""), [P, D] = c(null), i = a.worktree_path ?? "";
  F(() => {
    if (!b || !i) {
      D(null);
      return;
    }
    let l = !0;
    return m.get(`${j}/todos/${a.id}/worktree`).then((Y) => {
      l && D(Y);
    }).catch(() => {
    }), () => {
      l = !1;
    };
  }, [b, a.id, i, a.status, a.version, m]);
  const g = ot(), [s, x] = c(!1), [N, z] = c(a.blocked_reason), [B, E] = c(!1), [I, M] = c(a.title), [U, Q] = c(a.description), [ne, X] = c(a.jira_key), [G, oe] = c(a.draft_description || a.description), [ae, K] = c(!1), [se, Z] = c((a.draft_acceptance ?? []).join(`
`)), [ce, ee] = c(!1), [W, H] = c(""), [ie, C] = c(!1), [L, V] = c(""), [v, $] = c(""), [u, S] = c(""), [J, T] = c(!1), pe = Ue(Lt);
  F(() => {
    oe(a.draft_description || a.description);
  }, [a.draft_description, a.description]), F(() => {
    Z((a.draft_acceptance ?? []).join(`
`));
  }, [a.draft_acceptance]), F(() => {
    const l = (a.status === "done" || a.status === "blocked") && (!a.seen_at || (a.updated_at ?? 0) > a.seen_at);
    b && l && m.post(`${j}/todos/${a.id}/seen`, {}).catch(() => {
    });
  }, [b, a.id, a.status, a.updated_at, a.seen_at, m]);
  const ge = (l, Y = {}) => y(() => m.post(`${j}/todos/${a.id}/status`, { version: a.version, status: l, ...Y }), t("Status updated")), be = (l) => {
    if (l === "blocked") {
      x(!0);
      return;
    }
    x(!1), ge(l, l === "done" ? { by_hand: !0 } : {});
  }, q = (l) => {
    l.preventDefault(), N.trim() && (x(!1), ge("blocked", { reason: N }));
  }, ve = (l) => {
    T(!1), l !== a.project && y(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, project: l }), t("Task moved"));
  }, Oe = (l) => {
    l.preventDefault(), !(!I.trim() || h) && y(async () => {
      await m.patch(`${j}/todos/${a.id}`, { version: a.version, title: I, description: U, jira_key: ne }), E(!1);
    }, t("Saved"));
  }, Je = (l) => {
    l.preventDefault(), !(!v.trim() || h) && y(async () => {
      await m.post(`${j}/todos/${a.id}/notes`, { text: v }), $("");
    }, t("Note added"));
  }, Ge = (l) => {
    l.preventDefault(), !(!_.trim() || h) && y(async () => {
      await m.post(`${j}/todos/${a.id}/reply`, { version: a.version, text: _ }), A("");
    }, t("Reply sent"));
  }, Ve = () => {
    const l = G.trim();
    if (!l || h) return;
    const Y = se.split(`
`).map((ke) => ke.trim()).filter(Boolean);
    y(() => m.post(`${j}/todos/${a.id}/approve`, { description: l, acceptance: Y }), t("Description approved")), K(!1);
  }, ze = (l) => {
    l.preventDefault();
    const Y = W.split(`
`).map((ke) => ke.trim()).filter(Boolean);
    y(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, acceptance: Y }), t("Saved")), ee(!1);
  }, Ye = (l) => {
    l.preventDefault(), L.trim() && (C(!1), y(() => m.post(`${j}/todos/${a.id}/force-done`, { version: a.version, reason: L }), t("Closed without the check")), V(""));
  }, Fe = !!a.description && a.status !== "running", [he, Be] = c(null);
  F(() => {
    if (!o || !a.launched_session_id) return;
    let l = !0;
    return m.get(`${j}/todos/${a.id}/usage`).then((Y) => {
      l && Be(Y);
    }).catch(() => {
      l && Be({ available: !1 });
    }), () => {
      l = !1;
    };
  }, [o, a.id, a.launched_session_id]);
  const [_e, Ae] = c(null);
  F(() => {
    if (b || !o || !a.launched_session_id) return;
    let l = !0;
    const Y = () => m.get(`${j}/todos/${a.id}/session`).then((Ht) => {
      l && Ae(Ht.turns ?? []);
    }).catch(() => {
      l && Ae([]);
    });
    Y();
    const ke = setInterval(() => void Y(), 1e4);
    return () => {
      l = !1, clearInterval(ke);
    };
  }, [o, b, a.id, a.launched_session_id, a.live, m]);
  const le = d.find((l) => l.path === a.project), Qe = (le == null ? void 0 : le.name) ?? (a.project ? a.project : t("Standalone"));
  return /* @__PURE__ */ n("div", { className: "row", children: [
    !b && /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: f, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(ut, { todo: a }) }),
      /* @__PURE__ */ e(wt, { todo: a, api: m }),
      /* @__PURE__ */ e("span", { className: "title", onClick: f, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: f,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: a.summary ? t("Summary: {summary}", { summary: a.summary }) : a.description ? a.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (le == null ? void 0 : le.color) || "var(--muted-strong, #aab0bb)", borderColor: (le == null ? void 0 : le.color) || "var(--border-strong, #3a3f4b)", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        le != null && le.icon ? `${le.icon} ` : "",
        Qe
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
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: f, children: t(o ? "collapse" : "details") })
    ] }),
    b && /* @__PURE__ */ n("div", { className: "detail-head", children: [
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
    (o || b) && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        a.live && /* @__PURE__ */ n("div", { style: { color: Le[a.live], fontSize: 13 }, children: [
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
            onClick: () => void y(() => m.post(`${j}/todos/${a.id}/stop`, {}), t("Turn stopped")),
            children: t("Stop turn")
          }
        ),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: ht.filter((l) => l !== "verifying" || a.status === "verifying").map((l) => /* @__PURE__ */ e(
          ue,
          {
            label: t(Ie[l]),
            on: a.status === l,
            color: $e[l],
            disabled: h,
            onClick: () => be(l)
          },
          l
        )) }),
        a.status === "verifying" && /* @__PURE__ */ n("div", { className: "muted", children: [
          /* @__PURE__ */ e("span", { style: { display: "inline-block", animation: "tdb-spin 1s linear infinite" }, children: "◌" }),
          " ",
          t("Checking the acceptance criteria…")
        ] }),
        a.status !== "done" && a.status !== "cancelled" && (ie ? /* @__PURE__ */ n("form", { onSubmit: Ye, style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1, minWidth: 200 },
              value: L,
              onChange: (l) => V(l.target.value),
              placeholder: t("Why it is closed without the check")
            }
          ),
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !L.trim() || h, children: t("Close without the check") }),
          /* @__PURE__ */ e(O, { onClick: () => C(!1), children: t("Cancel") })
        ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => C(!0), children: t("Close by force") }) })),
        s && /* @__PURE__ */ n("form", { onSubmit: q, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: N,
              onChange: (l) => z(l.target.value)
            }
          ),
          /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !N.trim() || h, children: t("Block") }),
          /* @__PURE__ */ e(O, { onClick: () => x(!1), children: t("Cancel") })
        ] }),
        a.blocked_reason && a.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: a.blocked_reason }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(ue, { label: t("Standalone tasks"), on: a.project === de, disabled: h, onClick: () => ve(de) }),
          d.map((l) => /* @__PURE__ */ e(ue, { label: l.name, on: a.project === l.path, disabled: h, onClick: () => ve(l.path) }, l.path)),
          !J && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => T(!0), children: t("move…") })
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
            onFocus: (l) => l.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(O, { onClick: () => {
          var l;
          (l = navigator.clipboard) == null || l.writeText(a.summary), g(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        B ? /* @__PURE__ */ n("form", { onSubmit: Oe, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: I, onChange: (l) => M(l.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: U, onChange: (l) => Q(l.target.value) }),
          /* @__PURE__ */ e("input", { value: ne, onChange: (l) => X(l.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: !I.trim() || h, children: t("Save") }),
            /* @__PURE__ */ e(O, { onClick: () => E(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(re, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: a.description ? /* @__PURE__ */ e(Me, { content: a.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            M(a.title), Q(a.description), X(a.jira_key), E(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria") }),
        ce ? /* @__PURE__ */ n("form", { onSubmit: ze, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("textarea", { rows: 4, value: W, onChange: (l) => H(l.target.value), placeholder: t("One criterion per line") }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(O, { primary: !0, type: "submit", disabled: h, children: t("Save") }),
            /* @__PURE__ */ e(O, { onClick: () => ee(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ n(re, { children: [
          (a.acceptance ?? []).length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No criteria yet: done needs them, or close the task by force.") }) : /* @__PURE__ */ e("ol", { style: { margin: 0, paddingLeft: 20, display: "grid", gap: 3 }, children: (a.acceptance ?? []).map((l, Y) => /* @__PURE__ */ e("li", { style: { overflowWrap: "anywhere" }, children: l }, Y)) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            H((a.acceptance ?? []).join(`
`)), ee(!0);
          }, children: t("edit") }) })
        ] }),
        a.verdict && /* @__PURE__ */ e(Tn, { verdict: a.verdict }),
        a.status === "blocked" && ((p = a.verdict) == null ? void 0 : p.mode) === "verifier" && // The reviewer checks what it can; what it could not check waits here for the person, one click.
        /* @__PURE__ */ n("div", { style: { display: "grid", gap: 8, padding: 10, border: "1px solid var(--warn, #e0b84f)", borderRadius: 8 }, children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Your check") }),
          a.verdict.items.some((l) => l.verdict === "fail") ? /* @__PURE__ */ n(re, { children: [
            /* @__PURE__ */ e("span", { className: "danger", children: t("A criterion is not done: fix it, then check again.") }),
            /* @__PURE__ */ e("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ e(O, { primary: !0, onClick: () => void y(() => m.post(`${j}/todos/${a.id}/recheck`, { version: a.version }), t("Check started")), disabled: h, children: t("Check again") }) })
          ] }) : /* @__PURE__ */ n(re, { children: [
            /* @__PURE__ */ e("span", { className: "muted", children: t("The reviewer could not check these. Check them yourself, then confirm or check again.") }),
            /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(O, { primary: !0, onClick: () => void y(() => m.post(`${j}/todos/${a.id}/confirm`, { version: a.version }), t("Closed after your confirmation")), disabled: h, children: t("Confirm: the criteria are done") }),
              /* @__PURE__ */ e(O, { onClick: () => void y(() => m.post(`${j}/todos/${a.id}/recheck`, { version: a.version }), t("Check started")), disabled: h, children: t("Check again") })
            ] })
          ] })
        ] })
      ] }),
      !a.description || ae || a.draft_description ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: G, onChange: (l) => oe(l.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria (one per line)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: (l) => Z(l.target.value), placeholder: t("One criterion per line") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(O, { onClick: () => void y(() => m.post(`${j}/todos/${a.id}/generate`, {}), t("Draft ready")), disabled: h, children: t("Generate") }),
          /* @__PURE__ */ e(O, { primary: !0, onClick: Ve, disabled: h || !G.trim(), children: t("Approve description") }),
          ae && /* @__PURE__ */ e(O, { onClick: () => K(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        oe(a.description), K(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (a.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (a.notes ?? []).map((l) => /* @__PURE__ */ n("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ n("span", { className: "muted", children: [
            new Date(l.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: l.text })
        ] }, l.at)),
        /* @__PURE__ */ n("form", { onSubmit: Je, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: v, onChange: (l) => $(l.target.value) }),
          /* @__PURE__ */ e(O, { type: "submit", disabled: !v.trim() || h, children: t("Add") })
        ] })
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          a.live ? /* @__PURE__ */ n("span", { style: { color: Le[a.live] }, children: [
            "● ",
            t(rt[a.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(Ie[a.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => w(`/chat?sid=${encodeURIComponent(a.launched_session_id)}`), children: t("Open session →") })
        ] }),
        a.status === "blocked" && /* @__PURE__ */ n("form", { onSubmit: Ge, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: _, onChange: (l) => A(l.target.value) }),
          /* @__PURE__ */ e(O, { type: "submit", primary: !0, disabled: !_.trim() || h, children: t("Reply to the agent →") })
        ] }),
        b && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid var(--border, #262a33)", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(kt, { slotKey: a.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (l) => pe(l) }) }),
        (a.sessions ?? []).length > 1 && /* @__PURE__ */ n("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (a.sessions ?? []).slice(0, -1).reverse().map((l) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => w(`/chat?sid=${encodeURIComponent(l.key)}`),
              children: new Date(l.at * 1e3).toLocaleString()
            },
            l.key
          ))
        ] }),
        !b && _e && _e.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !b && (_e ?? []).slice(-3).map((l, Y) => /* @__PURE__ */ n("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: l.time ? new Date(l.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: l.prompt }),
          l.reply && /* @__PURE__ */ e("div", { className: "ta", children: l.reply })
        ] }, Y))
      ] }),
      a.launched_session_id && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        he != null && he.available ? /* @__PURE__ */ n("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (he.credits ?? 0).toFixed(2),
            turns: he.turns ?? 0,
            steps: he.steps ?? 0,
            minutes: Math.round((he.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (he.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(he ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !a.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            O,
            {
              primary: !0,
              disabled: h || !Fe,
              onClick: () => void y(() => m.post(`${j}/todos/${a.id}/launch`, {}), t("Session launched")),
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
              checked: (a.trust ?? ((R = le == null ? void 0 : le.playbook) == null ? void 0 : R.default_trust) ?? !0) !== !1,
              disabled: h,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (l) => void y(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, trust: l.target.checked }), t("Saved"))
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
              disabled: h || !a.project,
              style: { width: "auto", margin: 0, flex: "0 0 auto" },
              onChange: (l) => void y(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, worktree: l.target.checked }), t("Saved"))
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
            P && (P.exists ? /* @__PURE__ */ n("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: P.ahead ?? 0 }),
              " · ",
              P.dirty ? t("uncommitted changes") : t("clean")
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
                disabled: h || a.status !== "done" || !(P != null && P.exists) || !!(P != null && P.dirty),
                onClick: () => void y(() => m.post(`${j}/todos/${a.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              O,
              {
                disabled: h || a.status === "running" || !(P != null && P.exists),
                onClick: () => void y(() => m.post(`${j}/todos/${a.id}/worktree/remove`, {}), t("Worktree removed")),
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
              disabled: h,
              onChange: (l) => void y(() => m.patch(`${j}/todos/${a.id}`, { version: a.version, after: l.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (k ?? []).filter((l) => l.project === a.project && l.id !== a.id).map((l) => /* @__PURE__ */ e("option", { value: l.id, children: l.title }, l.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: u, onChange: (l) => S(l.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            O,
            {
              disabled: h || !u,
              onClick: () => void y(() => m.post(`${j}/todos/${a.id}/schedule`, { at: u || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          a.scheduled_at && /* @__PURE__ */ n(re, { children: [
            /* @__PURE__ */ e("span", { children: new Date(a.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void y(() => m.post(`${j}/todos/${a.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void y(() => m.del(`${j}/todos/${a.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Hn as default
};
