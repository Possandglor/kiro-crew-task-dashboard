import { jsx as e, jsxs as a, Fragment as de } from "react/jsx-runtime";
import { useAppApi as lt, useNotify as ze, useNavigate as dt, useAppInfo as ct, useNavBadge as pt, ChatEmbed as ht } from "@kirocrew/app-sdk";
import { Btn as S, EmptyState as Me, MarkdownRenderer as Be } from "@kirocrew/app-sdk/ui";
import { createContext as Fe, useContext as qe, useState as l, useCallback as be, useEffect as E, useRef as Ke, useMemo as ut } from "react";
const $e = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], mt = {
  uk: {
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
    "Task Dashboard": "Task Dashboard"
  },
  ru: {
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
    "Task Dashboard": "Task Dashboard"
  }
};
function He(s, t, n) {
  const d = s === "en" ? void 0 : mt[s];
  let p = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [m, c] of Object.entries(n)) p = p.split(`{${m}}`).join(String(c));
  return p;
}
const Je = Fe({ lang: "en", t: (s, t) => He("en", s, t) });
function q() {
  return qe(Je).t;
}
const w = "/api/apps/task-dashboard", O = "", Ie = ["open", "running", "verifying", "done", "blocked", "cancelled"], ke = {
  open: "Open",
  running: "In progress",
  verifying: "On review",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, we = {
  open: "#e0b84f",
  running: "#6c9fff",
  verifying: "#b58cff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, _e = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, xe = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, De = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], Pe = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], Se = "tdb.lastProject", fe = "not_delivered", je = "tdb.summaryPanel", Ue = Fe(() => {
});
function Ye(s, t) {
  E(() => {
    const n = s.current;
    if (!n) return;
    const d = n.closest(".tdb"), p = () => d == null ? void 0 : d.style.setProperty(t, `${n.offsetHeight}px`);
    p();
    const m = new ResizeObserver(p);
    return m.observe(n), () => m.disconnect();
  }, [s, t]);
}
const gt = `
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
function Ve(s) {
  return (s.status === "done" || s.status === "blocked") && (!s.seen_at || (s.updated_at ?? 0) > s.seen_at);
}
function Ge(s) {
  return s.status === "blocked" || !!s.live && s.live !== "working" || Ve(s) || !!s.description && !!s.draft_description;
}
function ce(s) {
  return s instanceof Error ? s.message : String(s);
}
function ue(s, t) {
  return s ? t && s === t ? "~" : t && s.startsWith(t + "/") ? "~" + s.slice(t.length) : s : "";
}
function G(s) {
  const t = s.on ? { background: s.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${s.on ? " on" : ""}`, style: t, disabled: s.disabled, onClick: s.onClick, children: [
    s.label,
    s.count !== void 0 ? ` ${s.count}` : ""
  ] });
}
function Re({ todo: s }) {
  const t = q(), n = xe[s.live ?? "idle"];
  return /* @__PURE__ */ a("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: we[s.status], borderColor: we[s.status] }, children: t(ke[s.status]) }),
    s.live && /* @__PURE__ */ a("span", { className: "pill", title: t("Session state:"), style: { color: n, borderColor: n }, children: [
      "● ",
      t(_e[s.live])
    ] })
  ] });
}
function Oe(s) {
  if (s.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(s.sessions ?? []).map((n) => n.at));
  return Math.max(s.updated_at ?? 0, t);
}
function Qe({ todos: s }) {
  const t = q(), n = s.length, d = s.filter((m) => m.status === "done").length, p = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${p}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function ft({ todos: s }) {
  const t = q(), n = Ie.map((d) => ({ s: d, n: s.filter((p) => p.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: p }) => /* @__PURE__ */ a("span", { style: { color: we[d] }, children: [
    "● ",
    p,
    " ",
    t(ke[d]).toLowerCase()
  ] }, d)) });
}
const yt = { pass: "#6fcf97", fail: "#ec6f6f", unknown: "#e0b84f" }, vt = { pass: "✓", fail: "✗", unknown: "?" };
function bt(s) {
  const t = q(), n = s.verdict;
  return n.mode === "forced" ? /* @__PURE__ */ e("span", { className: "muted", children: t("Closed without the check: {reason}", { reason: n.reason }) }) : /* @__PURE__ */ a("div", { style: { display: "grid", gap: 4, fontSize: 13 }, children: [
    /* @__PURE__ */ a("span", { className: "muted", children: [
      t("Last check"),
      ": ",
      new Date(n.at * 1e3).toLocaleString(),
      " · ",
      t(n.status === "done" ? "Passed" : "Not passed")
    ] }),
    n.error && /* @__PURE__ */ e("span", { className: "danger", children: n.error }),
    n.items.map((d) => /* @__PURE__ */ a("div", { style: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { style: { color: yt[d.verdict], fontWeight: 600 }, children: vt[d.verdict] }),
      /* @__PURE__ */ a("span", { style: { overflowWrap: "anywhere" }, children: [
        d.text,
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("span", { className: "muted", children: d.evidence })
      ] })
    ] }, d.id))
  ] });
}
const Ee = {
  no_branch: "#8b919c",
  dirty: "#ec6f6f",
  unpushed: "#e0b84f",
  pushed_no_mr: "#e0b84f",
  mr_open: "#6c9fff",
  in_develop: "#6fcf97",
  in_main: "#4fd1c5"
}, kt = {
  no_branch: "No branch",
  dirty: "Not committed",
  unpushed: "Not pushed",
  pushed_no_mr: "Pushed, no MR",
  mr_open: "MR open",
  in_develop: "Delivered",
  in_main: "In release"
}, wt = {
  no_branch: "No branch with this Jira key was found in the project folder.",
  dirty: "The branch has uncommitted changes.",
  unpushed: "Some commits are not on origin yet.",
  pushed_no_mr: "Pushed to origin, no merge request yet.",
  mr_open: "The merge request is open and not merged yet.",
  in_develop: "Merged into develop: ready for the release.",
  in_main: "Merged into main: in the current release."
}, xt = {
  dirty: "Uncommitted changes",
  unpushed: "Commits not on origin",
  jira_done_not_delivered: "Jira says Done, but the code is not in develop",
  not_a_repo: "The project folder is not a git repository"
}, Ct = ["готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"];
function Nt(s) {
  return !!s.jira_status && Ct.includes(s.jira_status.trim().toLowerCase());
}
function Te(s) {
  const t = s.delivery;
  return !t || s.status === "cancelled" || t.warnings.includes("not_a_repo") || t.stage === "in_develop" || t.stage === "in_main" || t.stage === "no_branch" && !t.key ? !1 : s.status === "done" || Nt(t);
}
const St = ["open", "merged", "closed", "unknown"];
function Ae(s) {
  const t = q(), [n, d] = l(!1), { todo: p, api: m, interactive: c } = s, u = p.delivery;
  if (!u || u.stage === "no_branch" && !u.key && p.status !== "done") return null;
  const o = Ee[u.stage], v = [t(wt[u.stage]), ...u.warnings.map((b) => t(xt[b] ?? b))].join(`
`), h = `⎇ ${t(kt[u.stage])}${u.warnings.length ? " ⚠" : ""}`;
  return c ? /* @__PURE__ */ a("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: v,
        "aria-expanded": n,
        onClick: () => d((b) => !b),
        style: { color: o, borderColor: o, background: "transparent", cursor: "pointer" },
        children: h
      }
    ),
    n && /* @__PURE__ */ e(jt, { todoId: p.id, api: m })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: v, style: { color: o, borderColor: o }, children: h });
}
function jt(s) {
  const t = q(), { todoId: n, api: d } = s, [p, m] = l(null), [c, u] = l("");
  if (E(() => {
    let v = !0, h;
    const b = () => {
      d.get(`${w}/todos/${n}/delivery`).then((C) => {
        v && (m(C), u(""), C.refreshing && (h = setTimeout(b, 3e3)));
      }).catch((C) => {
        v && u(ce(C));
      });
    };
    return b(), () => {
      v = !1, h && clearTimeout(h);
    };
  }, [d, n]), c) return /* @__PURE__ */ e("span", { className: "danger", children: c });
  if (!p) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const o = p.repos.flatMap((v) => v.branches.map((h) => ({ repo: v.name, b: h })));
  return /* @__PURE__ */ a("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    o.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: p.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    o.map(({ repo: v, b: h }) => {
      const b = [
        h.dirty ? t("uncommitted changes") : "",
        h.unpushed ? t("{n} commits not on origin", { n: h.unpushed }) : "",
        h.in_main ? t("in main") : h.in_develop ? t("in develop") : ""
      ].filter(Boolean).join(" · ");
      return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 2 }, children: [
        /* @__PURE__ */ a("span", { children: [
          "⎇ ",
          /* @__PURE__ */ e("b", { children: h.branch }),
          " ",
          /* @__PURE__ */ e("span", { className: "muted", children: v })
        ] }),
        b && /* @__PURE__ */ e("span", { className: "muted", children: b }),
        h.mr.state !== "none" && /* @__PURE__ */ a("span", { children: [
          t("Merge request"),
          ": ",
          t(St.includes(h.mr.state) ? h.mr.state : "unknown"),
          h.mr.target ? ` → ${h.mr.target}` : "",
          " ",
          h.mr.url && /* @__PURE__ */ e("a", { href: h.mr.url, target: "_blank", rel: "noreferrer", children: t("Open link") }),
          h.mr.error && /* @__PURE__ */ a("span", { className: "muted", children: [
            " · ",
            h.mr.error
          ] })
        ] })
      ] }, `${v}:${h.branch}`);
    }),
    p.jira && /* @__PURE__ */ a("span", { className: "muted", children: [
      "Jira: ",
      p.jira.status ?? t("unknown"),
      p.jira.error ? ` · ${p.jira.error}` : ""
    ] }),
    p.stale && /* @__PURE__ */ e("span", { className: "muted", children: t("Data is older than its check interval; it is being refreshed.") })
  ] });
}
function zt() {
  var Y;
  const [s, t] = l("en"), n = (g, W) => He(s, g, W), d = lt(), p = ze(), m = dt(), [c, u] = l([]), [o, v] = l([]), [h, b] = l(""), [C, $] = l({ updated_at: null, running: !1, projects: {} }), [N, j] = l(null), [f, y] = l(() => {
    try {
      return localStorage.getItem(Se);
    } catch {
      return null;
    }
  }), [z, k] = l(!1), [_, M] = l(null), x = be((g) => {
    y(g);
    try {
      g === null ? localStorage.removeItem(Se) : localStorage.setItem(Se, g);
    } catch {
    }
  }, []);
  E(() => {
    z && f && f !== O && !o.some((g) => g.path === f) && x(null);
  }, [z, f, o, x]);
  const [I, R] = l(null), [ee, Q] = l(!1), [te, X] = l(!1), [K, H] = l(() => {
    try {
      return localStorage.getItem(je) === "1";
    } catch {
      return !1;
    }
  }), [re, Z] = l(null), ne = Ke(null);
  Ye(ne, "--tdb-top-h");
  const se = be((g) => {
    Z(g), H(!0);
    try {
      localStorage.setItem(je, "1");
    } catch {
    }
  }, []), J = () => {
    const g = !K;
    H(g);
    try {
      localStorage.setItem(je, g ? "1" : "0");
    } catch {
    }
  }, ae = be(async () => {
    try {
      const g = await d.get(`${w}/todos`);
      u(g.todos), v(g.projects), b(g.home), $(g.delivery), R(null), k(!0), g.language && t(g.language);
    } catch (g) {
      R(ce(g));
    }
  }, [d]), U = ct().active !== !1;
  E(() => {
    if (!U) return;
    ae();
    const g = setInterval(() => void ae(), 5e3);
    return () => clearInterval(g);
  }, [ae, U]);
  const ie = pt(), B = c.filter(Ge).length;
  E(() => {
    ie(B);
  }, [B, ie]);
  const oe = async (g, W) => {
    Q(!0);
    try {
      await g(), W && p(W, { type: "success" }), await ae();
    } catch (i) {
      p(ce(i), { type: "error" });
    } finally {
      Q(!1);
    }
  };
  return /* @__PURE__ */ e(Je.Provider, { value: { lang: s, t: n }, children: /* @__PURE__ */ e(Ue.Provider, { value: se, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: gt }),
    /* @__PURE__ */ a("div", { ref: ne, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: s, onChange: (g) => {
          const W = g.target.value;
          t(W), oe(() => d.put(`${w}/settings`, { language: W }));
        }, children: $e.map((g) => /* @__PURE__ */ e("option", { value: g.code, children: g.label }, g.code)) }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "link",
            onClick: J,
            "aria-pressed": K,
            title: n(K ? "Hide summary files" : "Show summary files"),
            "aria-label": n(K ? "Hide summary files" : "Show summary files"),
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
            onClick: () => X(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    te && /* @__PURE__ */ e(
      Pt,
      {
        api: d,
        run: oe,
        home: h,
        lang: s,
        onClose: () => X(!1),
        onSaved: (g) => {
          t(g), X(!1);
        }
      }
    ),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ a("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        I && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: I }) }),
        f === null ? /* @__PURE__ */ e(
          Dt,
          {
            todos: c,
            projects: o,
            home: h,
            busy: ee,
            run: oe,
            api: d,
            delivery: C,
            onOpen: (g, W) => {
              j(W ?? null), x(g);
            },
            onOpenTask: (g, W) => {
              M({ key: g, id: W }), j(null), x(g);
            }
          }
        ) : /* @__PURE__ */ e(
          Rt,
          {
            projectKey: f,
            todos: c.filter((g) => g.project === f),
            projects: o,
            home: h,
            busy: ee,
            run: oe,
            onPathChange: x,
            api: d,
            navigate: m,
            onBack: () => {
              M(null), j(null), x(null);
            },
            initialTaskId: _ && _.key === f ? _.id : null,
            initialFilter: N,
            notRepo: !!((Y = C.projects[f]) != null && Y.not_repo)
          },
          f
        )
      ] }),
      K && /* @__PURE__ */ e(_t, { api: d, onClose: J, filePath: re, onFilePath: Z })
    ] })
  ] }) }) });
}
function _t(s) {
  const { api: t, onClose: n, filePath: d, onFilePath: p } = s, m = q(), [c, u] = l(null), [o, v] = l(null), [h, b] = l(""), [C, $] = l(""), N = be(async () => {
    try {
      u(await t.get(`${w}/summaries`)), b("");
    } catch (f) {
      b(ce(f));
    }
  }, [t]);
  E(() => {
    N();
    const f = setInterval(() => void N(), 1e4);
    return () => clearInterval(f);
  }, [N]), E(() => {
    if (v(null), $(""), d === null) return;
    let f = !0;
    return t.get(`${w}/file?path=${encodeURIComponent(d)}`).then((y) => {
      f && v(y);
    }).catch((y) => {
      f && $(ce(y));
    }), () => {
      f = !1;
    };
  }, [t, d]);
  const j = (f) => new Date(f * 1e3).toLocaleString();
  return /* @__PURE__ */ a("aside", { "aria-label": m("Summary files"), style: {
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
      /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: m("Summary files") }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          onClick: n,
          title: m("Hide summary files"),
          "aria-label": m("Hide summary files"),
          style: { fontSize: 18, lineHeight: 1 },
          children: "×"
        }
      )
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h }),
    d !== null ? /* @__PURE__ */ a(de, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => p(null), children: [
        "← ",
        m("Back to the list")
      ] }) }),
      C && /* @__PURE__ */ e("div", { className: "danger", children: m("Could not open the file: {error}", { error: C }) }),
      o && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: o.path }),
      o && o.truncated && /* @__PURE__ */ e("div", { className: "muted", children: m("Only the first part is shown: the file is larger than 512 KB.") }),
      o && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(Be, { content: o.content }) })
    ] }) : c && c.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: m("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((c == null ? void 0 : c.files) ?? []).map((f) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => p(`${(c == null ? void 0 : c.dir) ?? ""}/${f.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "#e8e8ea",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: f.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: j(f.modified) })
    ] }) }, f.name)) }),
    c && d === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: m("Folder: {dir}", { dir: c.dir }) })
  ] });
}
function Xe(s) {
  const t = q(), { api: n, onPick: d, initial: p } = s, [m, c] = l(null), [u, o] = l(""), v = be(async (b) => {
    try {
      const C = await n.get(`${w}/dirs${b ? `?path=${encodeURIComponent(b)}` : ""}`);
      c(C), o("");
    } catch (C) {
      o(ce(C));
    }
  }, [n]);
  if (E(() => {
    v(p || void 0);
  }, [v, p]), !m) return /* @__PURE__ */ e("div", { className: "muted", children: u || t("Opening folders…") });
  const h = m.path.replace(m.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v(m.home), children: t("home") }),
      h.map((b, C) => {
        const $ = m.home + "/" + h.slice(0, C + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v($), children: b })
        ] }, $);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      m.parent && /* @__PURE__ */ e(G, { label: t("↑ up"), onClick: () => void v(m.parent) }),
      m.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      m.dirs.map((b) => /* @__PURE__ */ e(G, { label: `📁 ${b}`, onClick: () => void v(m.path + "/" + b) }, b))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(S, { primary: !0, onClick: () => d(m.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: ue(m.path, m.home) })
    ] }),
    u && /* @__PURE__ */ e("div", { className: "danger", children: u })
  ] });
}
function Dt(s) {
  const t = q(), { todos: n, projects: d, home: p, busy: m, run: c, api: u, delivery: o, onOpen: v, onOpenTask: h } = s, [b, C] = l(null), [$, N] = l(null), [j, f] = l(!1), [y, z] = l(""), k = (i, P) => {
    const L = d.map((me) => me.path), T = L.indexOf(i), F = L.indexOf(P);
    T < 0 || F < 0 || T === F || (L.splice(T, 1), L.splice(F, 0, i), c(() => u.put(`${w}/projects/order`, { paths: L })));
  }, [_, M] = l("none"), [x, I] = l(""), [R, ee] = l(""), [Q, te] = l(!1), [X, K] = l(De[0]), [H, re] = l(Pe[0]), [Z, ne] = l(""), [se, J] = l(""), [ae, U] = l(""), [ie, B] = l(O), oe = ut(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((i) => i.project === O) },
    ...d.map((i) => ({ key: i.path, name: i.name, path: i.path, color: i.color, icon: i.icon, todos: n.filter((P) => P.project === i.path) }))
  ], [n, d, t]), Y = (i) => {
    i.preventDefault(), !(!R || m) && c(async () => {
      await u.post(`${w}/projects`, { name: x, path: R, color: X, icon: H }), I(""), ee(""), M("none");
    }, t("Project created"));
  }, g = (i) => {
    i.preventDefault(), !(!Z.trim() || m) && c(async () => {
      await u.post(`${w}/todos`, { title: Z, description: se, project: ie, jira_key: ae }), ne(""), J(""), U(""), M("none");
    }, t("Task created"));
  }, W = oe.filter((i) => {
    const P = y.trim().toLowerCase();
    return !P || i.name.toLowerCase().includes(P) || i.path.toLowerCase().includes(P);
  });
  return /* @__PURE__ */ a(de, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(S, { primary: !0, onClick: () => {
        te(!1), M(_ === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(S, { onClick: () => M(_ === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: y,
          onChange: (i) => z(i.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const i = (D) => {
        var he;
        return D === O ? t("Standalone tasks") : ((he = d.find((Ce) => Ce.path === D)) == null ? void 0 : he.name) ?? D;
      }, P = Ve, L = n.filter(Ge), T = Date.now() / 1e3 - 7 * 24 * 3600, F = n.filter((D) => (D.status === "done" || D.status === "cancelled") && (D.updated_at ?? 0) >= T).sort((D, he) => (he.updated_at ?? 0) - (D.updated_at ?? 0)).slice(0, 15), me = n.filter(P).length, pe = y.trim().toLowerCase(), ge = pe ? n.filter((D) => `${D.title} ${D.jira_key} ${D.description}`.toLowerCase().includes(pe)) : [], ye = (D) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => u.post(`${w}/todos/${D.id}/seen`, {})), h(D.project, D.id);
          },
          children: [
            /* @__PURE__ */ e(Re, { todo: D }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: D.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: i(D.project) })
          ]
        },
        D.id
      );
      return /* @__PURE__ */ a(de, { children: [
        L.length > 0 && !pe && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              L.length
            ] }),
            me > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void c(() => u.post(`${w}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          L.map(ye)
        ] }),
        F.length > 0 && !pe && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": j,
              style: { textAlign: "left", padding: 0 },
              onClick: () => f((D) => !D),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                j ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                F.length
              ] })
            }
          ),
          j && F.map(ye)
        ] }),
        pe && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ge.length
          ] }),
          ge.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ge.map(ye)
        ] })
      ] });
    })(),
    _ === "project" && /* @__PURE__ */ a("form", { onSubmit: Y, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: x, onChange: (i) => I(i.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          De.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => K(i),
              "aria-label": i,
              style: { width: 22, height: 22, borderRadius: 11, background: i, border: X === i ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            i
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          Pe.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => re(i),
              style: { fontSize: 18, background: H === i ? "#262a33" : "transparent", border: "1px solid " + (H === i ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: i
            },
            i
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        R && !Q ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: ue(R, p) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => te(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Xe, { api: u, initial: p, onPick: (i) => {
          ee(i), te(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !R || m, children: t("Create project") }) })
    ] }),
    _ === "task" && /* @__PURE__ */ a("form", { onSubmit: g, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: Z, onChange: (i) => ne(i.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(G, { label: t("Standalone tasks"), on: ie === O, onClick: () => B(O) }),
          d.map((i) => /* @__PURE__ */ e(G, { label: i.name, on: ie === i.path, onClick: () => B(i.path) }, i.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: (i) => J(i.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: ae, onChange: (i) => U(i.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !Z.trim() || m, children: t("Create task") }) })
    ] }),
    oe.length === 0 && /* @__PURE__ */ e(Me, { title: t("No projects yet") }),
    /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ a("span", { children: [
        t("Delivery check"),
        ": ",
        o.updated_at ? t("updated {time}", { time: new Date(o.updated_at * 1e3).toLocaleString() }) : t("not checked yet")
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          disabled: m || o.running,
          onClick: () => void c(() => u.post(`${w}/delivery/refresh`, {})),
          children: o.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: W.map((i) => {
      var L;
      const P = i.key !== O;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: P,
          className: `card glow${i.key === O ? " dashed" : ""}${b === i.key ? " dragging" : ""}${$ === i.key && b && b !== i.key ? " drop" : ""}`,
          style: { "--c": i.color || "#6f7581" },
          onDragStart: P ? (T) => {
            C(i.key), T.dataTransfer.effectAllowed = "move", T.dataTransfer.setData("text/plain", i.key);
          } : void 0,
          onDragOver: P && b ? (T) => {
            T.preventDefault(), N(i.key);
          } : void 0,
          onDragLeave: () => N((T) => T === i.key ? null : T),
          onDrop: P && b ? (T) => {
            T.preventDefault();
            const F = b;
            C(null), N(null), k(F, i.key);
          } : void 0,
          onDragEnd: () => {
            C(null), N(null);
          },
          onClick: () => v(i.key),
          onKeyDown: (T) => {
            T.key === "Enter" && v(i.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: i.color || void 0 }, children: [
                i.icon ? `${i.icon} ` : "",
                i.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i.path ? ue(i.path, p) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Qe, { todos: i.todos }),
            /* @__PURE__ */ e(ft, { todos: i.todos }),
            i.key !== O && ((L = o.projects[i.key]) == null ? void 0 : L.not_repo) && /* @__PURE__ */ a("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const T = i.todos.filter(Te).length;
              return T > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: Ee.unpushed },
                  onClick: (F) => {
                    F.stopPropagation(), v(i.key, fe);
                  },
                  onKeyDown: (F) => F.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: T })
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
function Pt(s) {
  const t = q(), { api: n, run: d, home: p, lang: m, onClose: c, onSaved: u } = s, [o, v] = l(null), [h, b] = l(null), [C, $] = l(m), [N, j] = l(""), [f, y] = l(null);
  return E(() => {
    const k = (_) => {
      _.key === "Escape" && !f && c();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [c, f]), E(() => {
    n.get(`${w}/settings`).then((k) => {
      v(k), j(k.summary_dir_is_default ? "" : k.summary_dir);
    }).catch((k) => b(ce(k)));
  }, []), /* @__PURE__ */ a("div", { onClick: c, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ a(
      "form",
      {
        onClick: (k) => k.stopPropagation(),
        onSubmit: (k) => {
          k.preventDefault(), d(async () => {
            const _ = await n.put(`${w}/settings`, { language: C, summary_dir: N.trim() });
            v(_), j(_.summary_dir_is_default ? "" : _.summary_dir), u(C);
          }, t("Settings saved"));
        },
        className: "panel",
        style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
        children: [
          /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
            /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Application settings") }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: c, children: t("Close (Esc)") })
          ] }),
          h && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: h }) }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Language") }),
            /* @__PURE__ */ e("select", { value: C, onChange: (k) => $(k.target.value), children: $e.map((k) => /* @__PURE__ */ e("option", { value: k.code, children: k.label }, k.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: N,
                onChange: (k) => j(k.target.value),
                disabled: !o,
                placeholder: (o == null ? void 0 : o.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ a("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              o && ue(o.summary_dir_default, p)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { type: "button", onClick: () => j(""), disabled: !o, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            Tt.map((k) => /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ze[k]) }),
              /* @__PURE__ */ e(S, { type: "button", onClick: () => y(k), children: t("Edit") })
            ] }, k))
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: o ? ue(o.data_dir, p) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(S, { type: "button", onClick: c, children: t("Cancel") }),
            /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !o, children: t("Save") })
          ] })
        ]
      }
    ),
    f && /* @__PURE__ */ e($t, { api: n, run: d, kind: f, lang: m, onClose: () => y(null) })
  ] });
}
const Tt = ["launch", "draft"], Ze = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function $t(s) {
  const t = q(), { api: n, run: d, kind: p, onClose: m } = s, [c, u] = l(s.lang), [o, v] = l(null), [h, b] = l(""), [C, $] = l(null);
  E(() => {
    const y = (z) => {
      z.key === "Escape" && m();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [m]), E(() => {
    v(null), $(null), n.get(`${w}/prompts/${p}/${c}`).then((y) => {
      v(y), b(y.text);
    }).catch((y) => $(ce(y)));
  }, [p, c]);
  const N = (y, z) => {
    d(async () => {
      const k = await n.put(`${w}/prompts/${p}/${c}`, y);
      v(k), b(k.text);
    }, z);
  }, j = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && N({ text: "" }, t("Prompt reset"));
  }, f = o !== null && h !== o.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (y) => {
        y.stopPropagation(), m();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ a(
        "form",
        {
          onClick: (y) => y.stopPropagation(),
          onSubmit: (y) => {
            y.preventDefault(), f && N({ text: h }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ze[p]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: c, onChange: (y) => u(y.target.value), children: $e.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
              o && /* @__PURE__ */ e("span", { className: "muted", children: o.custom ? t("Customised") : t("Built-in default") })
            ] }),
            C && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: C }) }),
            /* @__PURE__ */ a("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              o && /* @__PURE__ */ a(de, { children: [
                t("Placeholders:"),
                " ",
                o.placeholders.map((y) => `{${y}}`).join(" "),
                ". "
              ] }),
              o && o.required.length > 0 && /* @__PURE__ */ a(de, { children: [
                t("Must stay in the text:"),
                " ",
                o.required.map((y) => `{${y}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: h,
                onChange: (y) => b(y.target.value),
                disabled: !o,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(S, { type: "button", onClick: j, disabled: !o || !o.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(S, { type: "button", onClick: m, children: t("Cancel") }),
                /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !f, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function It(s) {
  const t = q(), { api: n, run: d, project: p, home: m, taskCount: c, onClose: u, onMoved: o, onDeleted: v } = s, [h, b] = l(p.name), [C, $] = l(p.color), [N, j] = l(p.icon), [f, y] = l(p.path), [z, k] = l(!1);
  E(() => {
    const x = (I) => {
      I.key === "Escape" && u();
    };
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, [u]);
  const _ = (x) => {
    if (x.preventDefault(), !h.trim()) return;
    const I = { name: h.trim(), color: C, icon: N }, R = f !== p.path;
    R && (I.path = f), d(async () => {
      await n.patch(`${w}/projects?path=${encodeURIComponent(p.path)}`, I), u(), R && o(f);
    }, t("Settings saved"));
  }, M = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: p.name })) || d(async () => {
      await n.del(`${w}/projects?path=${encodeURIComponent(p.path)}`), u(), v();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: u, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (x) => x.stopPropagation(),
      onSubmit: _,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: u, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: h, onChange: (x) => b(x.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            De.map((x) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => $(x),
                "aria-label": x,
                style: { width: 22, height: 22, borderRadius: 11, background: x, border: C === x ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              x
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            Pe.map((x) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => j(x),
                style: { fontSize: 18, background: N === x ? "#262a33" : "transparent", border: "1px solid " + (N === x ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: x
              },
              x
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: f !== p.path ? "#e0b84f" : void 0 }, children: [
            ue(f, m),
            f !== p.path && "  " + t("(will be changed)")
          ] }),
          z ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Xe, { api: n, initial: f || m, onPick: (x) => {
              y(x), k(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { onClick: () => k(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(S, { onClick: () => k(!0), children: t("Change folder") }) }),
          f !== p.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !h.trim(), children: t("Save") }),
          /* @__PURE__ */ e(S, { onClick: u, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: M, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function Rt(s) {
  const t = q(), { projectKey: n, todos: d, projects: p, home: m, busy: c, run: u, api: o, navigate: v, onBack: h, onPathChange: b, initialTaskId: C, initialFilter: $, notRepo: N } = s, j = p.find((i) => i.path === n), [f, y] = l(!1), z = n === O ? t("Standalone tasks") : (j == null ? void 0 : j.name) ?? n, k = (j == null ? void 0 : j.color) || void 0, [_, M] = l(
    $ === fe ? fe : "all"
  ), [x, I] = l("all"), [R, ee] = l(!1), [Q, te] = l(""), [X, K] = l(""), [H, re] = l(""), [Z, ne] = l(C ?? null), se = Ke(null);
  Ye(se, "--pp-head-h"), E(() => {
    if (n === O) return;
    let i = !0;
    const P = () => o.get(`${w}/projects/usage?path=${encodeURIComponent(n)}`).then((T) => {
      i && ae(T);
    }).catch(() => {
    });
    P();
    const L = setInterval(() => void P(), 3e4);
    return () => {
      i = !1, clearInterval(L);
    };
  }, [o, n]);
  const [J, ae] = l(null), [U, ie] = l(""), B = _ === "all" ? d : _ === fe ? d.filter(Te) : d.filter((i) => i.status === _), Y = (_ !== "running" || x === "all" ? B : x === "working" ? B.filter((i) => i.live === "working") : B.filter((i) => !!i.live && i.live !== "working")).filter((i) => !U.trim() || i.title.toLowerCase().includes(U.trim().toLowerCase())).sort((i, P) => Oe(P) - Oe(i)), g = Y.find((i) => i.id === Z) ?? Y[0] ?? null, W = (i) => {
    i.preventDefault(), !(!Q.trim() || c) && u(async () => {
      await o.post(`${w}/todos`, { title: Q, description: X, jira_key: H, project: n }), te(""), K(""), re(""), ee(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(de, { children: [
    f && j && /* @__PURE__ */ e(
      It,
      {
        api: o,
        run: u,
        project: j,
        home: m,
        taskCount: d.length,
        onClose: () => y(!1),
        onMoved: b,
        onDeleted: h
      }
    ),
    /* @__PURE__ */ a("div", { ref: se, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: h, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: k }, children: [
        j != null && j.icon ? `${j.icon} ` : "",
        z
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: ue(n, m) }),
      N && /* @__PURE__ */ a("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      n !== O && J && J.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: J.credits.toFixed(2), sessions: J.sessions }) }),
      n !== O && j && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => y(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Qe, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: U, onChange: (i) => ie(i.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(G, { label: t("All"), count: d.length, on: _ === "all", color: "#e8e8ea", onClick: () => {
            M("all"), I("all");
          } }),
          Ie.map((i) => /* @__PURE__ */ e(
            G,
            {
              label: t(ke[i]),
              count: d.filter((P) => P.status === i).length,
              on: _ === i,
              color: we[i],
              onClick: () => {
                M(i), I("all");
              }
            },
            i
          )),
          /* @__PURE__ */ e(
            G,
            {
              label: t("Not delivered"),
              count: d.filter(Te).length,
              color: Ee.unpushed,
              on: _ === fe,
              onClick: () => {
                M(fe), I("all");
              }
            }
          )
        ] }),
        _ === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(G, { label: t("All"), count: B.length, on: x === "all", color: "#e8e8ea", onClick: () => I("all") }),
          /* @__PURE__ */ e(
            G,
            {
              label: t("Thinking"),
              count: B.filter((i) => i.live === "working").length,
              on: x === "working",
              color: xe.working,
              onClick: () => I("working")
            }
          ),
          /* @__PURE__ */ e(
            G,
            {
              label: t("Waiting for you"),
              count: B.filter((i) => !!i.live && i.live !== "working").length,
              on: x === "attention",
              color: xe.idle,
              onClick: () => I("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(S, { primary: !0, onClick: () => ee(!R), children: t(R ? "Close" : "New task") }),
        R && /* @__PURE__ */ a("form", { onSubmit: W, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: Q, onChange: (i) => te(i.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: X, onChange: (i) => K(i.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: H, onChange: (i) => re(i.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !Q.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          Y.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          Y.map((i) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(g == null ? void 0 : g.id) === i.id ? " sel" : ""}`,
              style: { "--accent": k || "#6c9fff" },
              onClick: () => ne(i.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(Re, { todo: i }),
                  i.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: i.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: i.title })
              ]
            },
            i.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: g ? /* @__PURE__ */ e(Et, { todo: g, open: !0, detail: !0, onToggle: () => {
      }, projects: p, busy: c, run: u, api: o, navigate: v, siblings: d }, g.id) : /* @__PURE__ */ e(Me, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Et(s) {
  const t = q(), { todo: n, open: d, onToggle: p, projects: m, busy: c, run: u, api: o, navigate: v, detail: h, siblings: b } = s, [C, $] = l(""), [N, j] = l(null), f = n.worktree_path ?? "";
  E(() => {
    if (!h || !f) {
      j(null);
      return;
    }
    let r = !0;
    return o.get(`${w}/todos/${n.id}/worktree`).then((A) => {
      r && j(A);
    }).catch(() => {
    }), () => {
      r = !1;
    };
  }, [h, n.id, f, n.status, n.version, o]);
  const y = ze(), [z, k] = l(!1), [_, M] = l(n.blocked_reason), [x, I] = l(!1), [R, ee] = l(n.title), [Q, te] = l(n.description), [X, K] = l(n.jira_key), [H, re] = l(n.draft_description || n.description), [Z, ne] = l(!1), [se, J] = l((n.draft_acceptance ?? []).join(`
`)), [ae, U] = l(!1), [ie, B] = l(""), [oe, Y] = l(!1), [g, W] = l(""), [i, P] = l(""), [L, T] = l(""), [F, me] = l(!1), pe = qe(Ue);
  E(() => {
    re(n.draft_description || n.description);
  }, [n.draft_description, n.description]), E(() => {
    J((n.draft_acceptance ?? []).join(`
`));
  }, [n.draft_acceptance]), E(() => {
    const r = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    h && r && o.post(`${w}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [h, n.id, n.status, n.updated_at, n.seen_at, o]);
  const ge = (r, A = {}) => u(() => o.post(`${w}/todos/${n.id}/status`, { version: n.version, status: r, ...A }), t("Status updated")), ye = (r) => {
    if (r === "blocked") {
      k(!0);
      return;
    }
    k(!1), ge(r);
  }, D = (r) => {
    r.preventDefault(), _.trim() && (k(!1), ge("blocked", { reason: _ }));
  }, he = (r) => {
    me(!1), r !== n.project && u(() => o.patch(`${w}/todos/${n.id}`, { version: n.version, project: r }), t("Task moved"));
  }, Ce = (r) => {
    r.preventDefault(), !(!R.trim() || c) && u(async () => {
      await o.patch(`${w}/todos/${n.id}`, { version: n.version, title: R, description: Q, jira_key: X }), I(!1);
    }, t("Saved"));
  }, et = (r) => {
    r.preventDefault(), !(!i.trim() || c) && u(async () => {
      await o.post(`${w}/todos/${n.id}/notes`, { text: i }), P("");
    }, t("Note added"));
  }, tt = (r) => {
    r.preventDefault(), !(!C.trim() || c) && u(async () => {
      await o.post(`${w}/todos/${n.id}/reply`, { version: n.version, text: C }), $("");
    }, t("Reply sent"));
  }, nt = () => {
    const r = H.trim();
    if (!r || c) return;
    const A = se.split(`
`).map((ve) => ve.trim()).filter(Boolean);
    u(() => o.post(`${w}/todos/${n.id}/approve`, { description: r, acceptance: A }), t("Description approved")), ne(!1);
  }, at = (r) => {
    r.preventDefault();
    const A = ie.split(`
`).map((ve) => ve.trim()).filter(Boolean);
    u(() => o.patch(`${w}/todos/${n.id}`, { version: n.version, acceptance: A }), t("Saved")), U(!1);
  }, it = (r) => {
    r.preventDefault(), g.trim() && (Y(!1), u(() => o.post(`${w}/todos/${n.id}/force-done`, { version: n.version, reason: g }), t("Closed without the check")), W(""));
  }, rt = !!n.description && n.status !== "running", [le, We] = l(null);
  E(() => {
    if (!d || !n.launched_session_id) return;
    let r = !0;
    return o.get(`${w}/todos/${n.id}/usage`).then((A) => {
      r && We(A);
    }).catch(() => {
      r && We({ available: !1 });
    }), () => {
      r = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [Ne, Le] = l(null);
  E(() => {
    if (h || !d || !n.launched_session_id) return;
    let r = !0;
    const A = () => o.get(`${w}/todos/${n.id}/session`).then((ot) => {
      r && Le(ot.turns ?? []);
    }).catch(() => {
      r && Le([]);
    });
    A();
    const ve = setInterval(() => void A(), 1e4);
    return () => {
      r = !1, clearInterval(ve);
    };
  }, [d, h, n.id, n.launched_session_id, n.live, o]);
  const V = m.find((r) => r.path === n.project), st = (V == null ? void 0 : V.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !h && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: p, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(Re, { todo: n }) }),
      /* @__PURE__ */ e(Ae, { todo: n, api: o }),
      /* @__PURE__ */ e("span", { className: "title", onClick: p, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: n.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: p,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: n.summary ? t("Summary: {summary}", { summary: n.summary }) : n.description ? n.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (V == null ? void 0 : V.color) || "#aab0bb", borderColor: (V == null ? void 0 : V.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        V != null && V.icon ? `${V.icon} ` : "",
        st
      ] }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => v(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: p, children: t(d ? "collapse" : "details") })
    ] }),
    h && /* @__PURE__ */ a("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: n.title }),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ e(Ae, { todo: n, api: o, interactive: !0 }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => v(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (d || h) && /* @__PURE__ */ a("div", { className: "fold", children: [
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        n.live && /* @__PURE__ */ a("div", { style: { color: xe[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(_e[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: Ie.filter((r) => r !== "verifying" || n.status === "verifying").map((r) => /* @__PURE__ */ e(
          G,
          {
            label: t(ke[r]),
            on: n.status === r,
            color: we[r],
            disabled: c,
            onClick: () => ye(r)
          },
          r
        )) }),
        n.status === "verifying" && /* @__PURE__ */ a("div", { className: "muted", children: [
          /* @__PURE__ */ e("span", { style: { display: "inline-block", animation: "tdb-spin 1s linear infinite" }, children: "◌" }),
          " ",
          t("Checking the acceptance criteria…")
        ] }),
        n.status !== "done" && n.status !== "cancelled" && (oe ? /* @__PURE__ */ a("form", { onSubmit: it, style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1, minWidth: 200 },
              value: g,
              onChange: (r) => W(r.target.value),
              placeholder: t("Why it is closed without the check")
            }
          ),
          /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !g.trim() || c, children: t("Close without the check") }),
          /* @__PURE__ */ e(S, { onClick: () => Y(!1), children: t("Cancel") })
        ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Y(!0), children: t("Close by force") }) })),
        z && /* @__PURE__ */ a("form", { onSubmit: D, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: _,
              onChange: (r) => M(r.target.value)
            }
          ),
          /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !_.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(S, { onClick: () => k(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(G, { label: t("Standalone tasks"), on: n.project === O, disabled: c, onClick: () => he(O) }),
          m.map((r) => /* @__PURE__ */ e(G, { label: r.name, on: n.project === r.path, disabled: c, onClick: () => he(r.path) }, r.path)),
          !F && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => me(!0), children: t("move…") })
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
            onFocus: (r) => r.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(S, { onClick: () => {
          var r;
          (r = navigator.clipboard) == null || r.writeText(n.summary), y(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        x ? /* @__PURE__ */ a("form", { onSubmit: Ce, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: R, onChange: (r) => ee(r.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: Q, onChange: (r) => te(r.target.value) }),
          /* @__PURE__ */ e("input", { value: X, onChange: (r) => K(r.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: !R.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(S, { onClick: () => I(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(de, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(Be, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            ee(n.title), te(n.description), K(n.jira_key), I(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria") }),
        ae ? /* @__PURE__ */ a("form", { onSubmit: at, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("textarea", { rows: 4, value: ie, onChange: (r) => B(r.target.value), placeholder: t("One criterion per line") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(S, { primary: !0, type: "submit", disabled: c, children: t("Save") }),
            /* @__PURE__ */ e(S, { onClick: () => U(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(de, { children: [
          (n.acceptance ?? []).length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No criteria yet: done needs them, or close the task by force.") }) : /* @__PURE__ */ e("ol", { style: { margin: 0, paddingLeft: 20, display: "grid", gap: 3 }, children: (n.acceptance ?? []).map((r, A) => /* @__PURE__ */ e("li", { style: { overflowWrap: "anywhere" }, children: r }, A)) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            B((n.acceptance ?? []).join(`
`)), U(!0);
          }, children: t("edit") }) })
        ] }),
        n.verdict && /* @__PURE__ */ e(bt, { verdict: n.verdict })
      ] }),
      !n.description || Z || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: H, onChange: (r) => re(r.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ e("div", { className: "label", children: t("Acceptance criteria (one per line)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: se, onChange: (r) => J(r.target.value), placeholder: t("One criterion per line") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(S, { onClick: () => void u(() => o.post(`${w}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(S, { primary: !0, onClick: nt, disabled: c || !H.trim(), children: t("Approve description") }),
          Z && /* @__PURE__ */ e(S, { onClick: () => ne(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        re(n.description), ne(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (n.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (n.notes ?? []).map((r) => /* @__PURE__ */ a("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ a("span", { className: "muted", children: [
            new Date(r.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: r.text })
        ] }, r.at)),
        /* @__PURE__ */ a("form", { onSubmit: et, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: i, onChange: (r) => P(r.target.value) }),
          /* @__PURE__ */ e(S, { type: "submit", disabled: !i.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: xe[n.live] }, children: [
            "● ",
            t(_e[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ke[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => v(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: tt, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: C, onChange: (r) => $(r.target.value) }),
          /* @__PURE__ */ e(S, { type: "submit", primary: !0, disabled: !C.trim() || c, children: t("Reply to the agent →") })
        ] }),
        h && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(ht, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (r) => pe(r) }) }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (n.sessions ?? []).slice(0, -1).reverse().map((r) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => v(`/chat?sid=${encodeURIComponent(r.key)}`),
              children: new Date(r.at * 1e3).toLocaleString()
            },
            r.key
          ))
        ] }),
        !h && Ne && Ne.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !h && (Ne ?? []).slice(-3).map((r, A) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: r.time ? new Date(r.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: r.prompt }),
          r.reply && /* @__PURE__ */ e("div", { className: "ta", children: r.reply })
        ] }, A))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        le != null && le.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (le.credits ?? 0).toFixed(2),
            turns: le.turns ?? 0,
            steps: le.steps ?? 0,
            minutes: Math.round((le.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (le.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(le ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            S,
            {
              primary: !0,
              disabled: c || !rt,
              onClick: () => void u(() => o.post(`${w}/todos/${n.id}/launch`, {}), t("Session launched")),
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
              onChange: (r) => void u(() => o.patch(`${w}/todos/${n.id}`, { version: n.version, trust: r.target.checked }), t("Saved"))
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
              onChange: (r) => void u(() => o.patch(`${w}/todos/${n.id}`, { version: n.version, worktree: r.target.checked }), t("Saved"))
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
            N && (N.exists ? /* @__PURE__ */ a("span", { className: "muted", children: [
              " · ",
              t("{n} commits past the base", { n: N.ahead ?? 0 }),
              " · ",
              N.dirty ? t("uncommitted changes") : t("clean")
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
                disabled: c || n.status !== "done" || !(N != null && N.exists) || !!(N != null && N.dirty),
                onClick: () => void u(() => o.post(`${w}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              S,
              {
                disabled: c || n.status === "running" || !(N != null && N.exists),
                onClick: () => void u(() => o.post(`${w}/todos/${n.id}/worktree/remove`, {}), t("Worktree removed")),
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
              onChange: (r) => void u(() => o.patch(`${w}/todos/${n.id}`, { version: n.version, after: r.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (b ?? []).filter((r) => r.project === n.project && r.id !== n.id).map((r) => /* @__PURE__ */ e("option", { value: r.id, children: r.title }, r.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: L, onChange: (r) => T(r.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            S,
            {
              disabled: c || !L,
              onClick: () => void u(() => o.post(`${w}/todos/${n.id}/schedule`, { at: L || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(de, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void u(() => o.post(`${w}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void u(() => o.del(`${w}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  zt as default
};
