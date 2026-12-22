import { jsx as e, jsxs as a, Fragment as de } from "react/jsx-runtime";
import { useAppApi as Ve, useNotify as Ee, useNavigate as Qe, useAppInfo as Xe, useNavBadge as Ze, ChatEmbed as et } from "@kirocrew/app-sdk";
import { Btn as j, EmptyState as Re, MarkdownRenderer as We } from "@kirocrew/app-sdk/ui";
import { createContext as Le, useContext as Oe, useState as l, useCallback as fe, useEffect as R, useRef as Ae, useMemo as tt } from "react";
const _e = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], nt = {
  uk: {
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
function ze(o, t, n) {
  const d = o === "en" ? void 0 : nt[o];
  let p = (d == null ? void 0 : d[t]) ?? t;
  if (n) for (const [u, c] of Object.entries(n)) p = p.split(`{${u}}`).join(String(c));
  return p;
}
const Me = Le({ lang: "en", t: (o, t) => ze("en", o, t) });
function G() {
  return Oe(Me).t;
}
const x = "/api/apps/task-dashboard", O = "", De = ["open", "running", "done", "blocked", "cancelled"], ye = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, ve = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, Ne = {
  working: "Thinking",
  approval: "Blocked: needs approval",
  question: "Agent asked a question",
  idle: "Waiting for you",
  gone: "Session missing"
}, be = { working: "#6c9fff", approval: "#ec6f6f", question: "#e0b84f", idle: "#4fd1c5", gone: "#8b919c" }, Ce = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], Se = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], we = "tdb.lastProject", me = "not_delivered", xe = "tdb.summaryPanel", qe = Le(() => {
});
function Be(o, t) {
  R(() => {
    const n = o.current;
    if (!n) return;
    const d = n.closest(".tdb"), p = () => d == null ? void 0 : d.style.setProperty(t, `${n.offsetHeight}px`);
    p();
    const u = new ResizeObserver(p);
    return u.observe(n), () => u.disconnect();
  }, [o, t]);
}
const at = `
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
function Fe(o) {
  return (o.status === "done" || o.status === "blocked") && (!o.seen_at || (o.updated_at ?? 0) > o.seen_at);
}
function He(o) {
  return o.status === "blocked" || !!o.live && o.live !== "working" || Fe(o) || !!o.description && !!o.draft_description;
}
function ce(o) {
  return o instanceof Error ? o.message : String(o);
}
function he(o, t) {
  return o ? t && o === t ? "~" : t && o.startsWith(t + "/") ? "~" + o.slice(t.length) : o : "";
}
function Y(o) {
  const t = o.on ? { background: o.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${o.on ? " on" : ""}`, style: t, disabled: o.disabled, onClick: o.onClick, children: [
    o.label,
    o.count !== void 0 ? ` ${o.count}` : ""
  ] });
}
function Pe({ todo: o }) {
  const t = G(), n = be[o.live ?? "idle"];
  return /* @__PURE__ */ a("span", { style: { display: "inline-flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
    /* @__PURE__ */ e("span", { className: "pill", style: { color: ve[o.status], borderColor: ve[o.status] }, children: t(ye[o.status]) }),
    o.live && /* @__PURE__ */ a("span", { className: "pill", title: t("Session state:"), style: { color: n, borderColor: n }, children: [
      "● ",
      t(Ne[o.live])
    ] })
  ] });
}
function $e(o) {
  if (o.live === "working") return Date.now() / 1e3;
  const t = Math.max(0, ...(o.sessions ?? []).map((n) => n.at));
  return Math.max(o.updated_at ?? 0, t);
}
function Je({ todos: o }) {
  const t = G(), n = o.length, d = o.filter((u) => u.status === "done").length, p = n ? Math.round(d / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${p}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: d, total: n }) })
  ] });
}
function it({ todos: o }) {
  const t = G(), n = De.map((d) => ({ s: d, n: o.filter((p) => p.status === d).length })).filter((d) => d.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: d, n: p }) => /* @__PURE__ */ a("span", { style: { color: ve[d] }, children: [
    "● ",
    p,
    " ",
    t(ye[d]).toLowerCase()
  ] }, d)) });
}
const Te = {
  no_branch: "#8b919c",
  dirty: "#ec6f6f",
  unpushed: "#e0b84f",
  pushed_no_mr: "#e0b84f",
  mr_open: "#6c9fff",
  in_develop: "#6fcf97",
  in_main: "#4fd1c5"
}, st = {
  no_branch: "No branch",
  dirty: "Not committed",
  unpushed: "Not pushed",
  pushed_no_mr: "Pushed, no MR",
  mr_open: "MR open",
  in_develop: "Delivered",
  in_main: "In release"
}, ot = {
  no_branch: "No branch with this Jira key was found in the project folder.",
  dirty: "The branch has uncommitted changes.",
  unpushed: "Some commits are not on origin yet.",
  pushed_no_mr: "Pushed to origin, no merge request yet.",
  mr_open: "The merge request is open and not merged yet.",
  in_develop: "Merged into develop: ready for the release.",
  in_main: "Merged into main: in the current release."
}, rt = {
  dirty: "Uncommitted changes",
  unpushed: "Commits not on origin",
  jira_done_not_delivered: "Jira says Done, but the code is not in develop",
  not_a_repo: "The project folder is not a git repository"
}, lt = ["готово", "done", "closed", "resolved", "выполнено", "закрито", "закрыто"];
function dt(o) {
  return !!o.jira_status && lt.includes(o.jira_status.trim().toLowerCase());
}
function je(o) {
  const t = o.delivery;
  return !t || o.status === "cancelled" || t.warnings.includes("not_a_repo") || t.stage === "in_develop" || t.stage === "in_main" || t.stage === "no_branch" && !t.key ? !1 : o.status === "done" || dt(t);
}
const ct = ["open", "merged", "closed", "unknown"];
function Ie(o) {
  const t = G(), [n, d] = l(!1), { todo: p, api: u, interactive: c } = o, m = p.delivery;
  if (!m || m.stage === "no_branch" && !m.key && p.status !== "done") return null;
  const r = Te[m.stage], v = [t(ot[m.stage]), ...m.warnings.map((b) => t(rt[b] ?? b))].join(`
`), h = `⎇ ${t(st[m.stage])}${m.warnings.length ? " ⚠" : ""}`;
  return c ? /* @__PURE__ */ a("span", { style: { display: "inline-flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "pill",
        title: v,
        "aria-expanded": n,
        onClick: () => d((b) => !b),
        style: { color: r, borderColor: r, background: "transparent", cursor: "pointer" },
        children: h
      }
    ),
    n && /* @__PURE__ */ e(pt, { todoId: p.id, api: u })
  ] }) : /* @__PURE__ */ e("span", { className: "pill", title: v, style: { color: r, borderColor: r }, children: h });
}
function pt(o) {
  const t = G(), { todoId: n, api: d } = o, [p, u] = l(null), [c, m] = l("");
  if (R(() => {
    let v = !0, h;
    const b = () => {
      d.get(`${x}/todos/${n}/delivery`).then((N) => {
        v && (u(N), m(""), N.refreshing && (h = setTimeout(b, 3e3)));
      }).catch((N) => {
        v && m(ce(N));
      });
    };
    return b(), () => {
      v = !1, h && clearTimeout(h);
    };
  }, [d, n]), c) return /* @__PURE__ */ e("span", { className: "danger", children: c });
  if (!p) return /* @__PURE__ */ e("span", { className: "muted", children: t("Checking…") });
  const r = p.repos.flatMap((v) => v.branches.map((h) => ({ repo: v.name, b: h })));
  return /* @__PURE__ */ a("div", { className: "panel", style: { display: "grid", gap: 8, fontSize: 13, minWidth: 280 }, children: [
    r.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: p.not_repo ? t("The project folder is not a git repository.") : t("No branch with this Jira key was found.") }),
    r.map(({ repo: v, b: h }) => {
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
          t(ct.includes(h.mr.state) ? h.mr.state : "unknown"),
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
function Ct() {
  var ee;
  const [o, t] = l("en"), n = (g, L) => ze(o, g, L), d = Ve(), p = Ee(), u = Qe(), [c, m] = l([]), [r, v] = l([]), [h, b] = l(""), [N, $] = l({ updated_at: null, running: !1, projects: {} }), [C, S] = l(null), [f, y] = l(() => {
    try {
      return localStorage.getItem(we);
    } catch {
      return null;
    }
  }), [z, k] = l(!1), [_, M] = l(null), w = fe((g) => {
    y(g);
    try {
      g === null ? localStorage.removeItem(we) : localStorage.setItem(we, g);
    } catch {
    }
  }, []);
  R(() => {
    z && f && f !== O && !r.some((g) => g.path === f) && w(null);
  }, [z, f, r, w]);
  const [I, E] = l(null), [te, V] = l(!1), [ne, Q] = l(!1), [H, J] = l(() => {
    try {
      return localStorage.getItem(xe) === "1";
    } catch {
      return !1;
    }
  }), [se, X] = l(null), ae = Ae(null);
  Be(ae, "--tdb-top-h");
  const Z = fe((g) => {
    X(g), J(!0);
    try {
      localStorage.setItem(xe, "1");
    } catch {
    }
  }, []), K = () => {
    const g = !H;
    J(g);
    try {
      localStorage.setItem(xe, g ? "1" : "0");
    } catch {
    }
  }, U = fe(async () => {
    try {
      const g = await d.get(`${x}/todos`);
      m(g.todos), v(g.projects), b(g.home), $(g.delivery), E(null), k(!0), g.language && t(g.language);
    } catch (g) {
      E(ce(g));
    }
  }, [d]), ie = Xe().active !== !1;
  R(() => {
    if (!ie) return;
    U();
    const g = setInterval(() => void U(), 5e3);
    return () => clearInterval(g);
  }, [U, ie]);
  const oe = Ze(), q = c.filter(He).length;
  R(() => {
    oe(q);
  }, [q, oe]);
  const re = async (g, L) => {
    V(!0);
    try {
      await g(), L && p(L, { type: "success" }), await U();
    } catch (i) {
      p(ce(i), { type: "error" });
    } finally {
      V(!1);
    }
  };
  return /* @__PURE__ */ e(Me.Provider, { value: { lang: o, t: n }, children: /* @__PURE__ */ e(qe.Provider, { value: Z, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: at }),
    /* @__PURE__ */ a("div", { ref: ae, className: "tdb-top", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: o, onChange: (g) => {
          const L = g.target.value;
          t(L), re(() => d.put(`${x}/settings`, { language: L }));
        }, children: _e.map((g) => /* @__PURE__ */ e("option", { value: g.code, children: g.label }, g.code)) }),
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
            onClick: () => Q(!0),
            style: { fontSize: 18, lineHeight: 1 },
            children: "⚙"
          }
        )
      ] })
    ] }),
    ne && /* @__PURE__ */ e(
      mt,
      {
        api: d,
        run: re,
        home: h,
        lang: o,
        onClose: () => Q(!1),
        onSaved: (g) => {
          t(g), Q(!1);
        }
      }
    ),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", minWidth: 0 }, children: [
      /* @__PURE__ */ a("div", { style: { flex: 1, minWidth: 0, display: "grid", gap: 16 }, children: [
        I && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: I }) }),
        f === null ? /* @__PURE__ */ e(
          ut,
          {
            todos: c,
            projects: r,
            home: h,
            busy: te,
            run: re,
            api: d,
            delivery: N,
            onOpen: (g, L) => {
              S(L ?? null), w(g);
            },
            onOpenTask: (g, L) => {
              M({ key: g, id: L }), S(null), w(g);
            }
          }
        ) : /* @__PURE__ */ e(
          vt,
          {
            projectKey: f,
            todos: c.filter((g) => g.project === f),
            projects: r,
            home: h,
            busy: te,
            run: re,
            onPathChange: w,
            api: d,
            navigate: u,
            onBack: () => {
              M(null), S(null), w(null);
            },
            initialTaskId: _ && _.key === f ? _.id : null,
            initialFilter: C,
            notRepo: !!((ee = N.projects[f]) != null && ee.not_repo)
          },
          f
        )
      ] }),
      H && /* @__PURE__ */ e(ht, { api: d, onClose: K, filePath: se, onFilePath: X })
    ] })
  ] }) }) });
}
function ht(o) {
  const { api: t, onClose: n, filePath: d, onFilePath: p } = o, u = G(), [c, m] = l(null), [r, v] = l(null), [h, b] = l(""), [N, $] = l(""), C = fe(async () => {
    try {
      m(await t.get(`${x}/summaries`)), b("");
    } catch (f) {
      b(ce(f));
    }
  }, [t]);
  R(() => {
    C();
    const f = setInterval(() => void C(), 1e4);
    return () => clearInterval(f);
  }, [C]), R(() => {
    if (v(null), $(""), d === null) return;
    let f = !0;
    return t.get(`${x}/file?path=${encodeURIComponent(d)}`).then((y) => {
      f && v(y);
    }).catch((y) => {
      f && $(ce(y));
    }), () => {
      f = !1;
    };
  }, [t, d]);
  const S = (f) => new Date(f * 1e3).toLocaleString();
  return /* @__PURE__ */ a("aside", { "aria-label": u("Summary files"), style: {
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
      /* @__PURE__ */ e("span", { style: { fontWeight: 600 }, children: u("Summary files") }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          onClick: n,
          title: u("Hide summary files"),
          "aria-label": u("Hide summary files"),
          style: { fontSize: 18, lineHeight: 1 },
          children: "×"
        }
      )
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h }),
    d !== null ? /* @__PURE__ */ a(de, { children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => p(null), children: [
        "← ",
        u("Back to the list")
      ] }) }),
      N && /* @__PURE__ */ e("div", { className: "danger", children: u("Could not open the file: {error}", { error: N }) }),
      r && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: r.path }),
      r && r.truncated && /* @__PURE__ */ e("div", { className: "muted", children: u("Only the first part is shown: the file is larger than 512 KB.") }),
      r && /* @__PURE__ */ e("div", { style: { overflowY: "auto", minHeight: 0, lineHeight: 1.55, overflowWrap: "anywhere" }, children: /* @__PURE__ */ e(We, { content: r.content }) })
    ] }) : c && c.files.length === 0 ? /* @__PURE__ */ e("div", { className: "muted", children: u("No summary files yet. They appear here when a session finishes.") }) : /* @__PURE__ */ e("ul", { style: { listStyle: "none", margin: 0, padding: 0, overflowY: "auto", minHeight: 0, display: "grid", gap: 4 }, children: ((c == null ? void 0 : c.files) ?? []).map((f) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ a("button", { type: "button", className: "link", onClick: () => p(`${(c == null ? void 0 : c.dir) ?? ""}/${f.name}`), style: {
      display: "block",
      width: "100%",
      textAlign: "left",
      padding: "6px 8px",
      borderRadius: 6,
      color: "#e8e8ea",
      overflowWrap: "anywhere"
    }, children: [
      /* @__PURE__ */ e("div", { children: f.name }),
      /* @__PURE__ */ e("div", { className: "muted", children: S(f.modified) })
    ] }) }, f.name)) }),
    c && d === null && /* @__PURE__ */ e("div", { className: "muted", style: { fontSize: 11, overflowWrap: "anywhere" }, children: u("Folder: {dir}", { dir: c.dir }) })
  ] });
}
function Ke(o) {
  const t = G(), { api: n, onPick: d, initial: p } = o, [u, c] = l(null), [m, r] = l(""), v = fe(async (b) => {
    try {
      const N = await n.get(`${x}/dirs${b ? `?path=${encodeURIComponent(b)}` : ""}`);
      c(N), r("");
    } catch (N) {
      r(ce(N));
    }
  }, [n]);
  if (R(() => {
    v(p || void 0);
  }, [v, p]), !u) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const h = u.path.replace(u.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v(u.home), children: t("home") }),
      h.map((b, N) => {
        const $ = u.home + "/" + h.slice(0, N + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v($), children: b })
        ] }, $);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      u.parent && /* @__PURE__ */ e(Y, { label: t("↑ up"), onClick: () => void v(u.parent) }),
      u.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      u.dirs.map((b) => /* @__PURE__ */ e(Y, { label: `📁 ${b}`, onClick: () => void v(u.path + "/" + b) }, b))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(j, { primary: !0, onClick: () => d(u.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: he(u.path, u.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function ut(o) {
  const t = G(), { todos: n, projects: d, home: p, busy: u, run: c, api: m, delivery: r, onOpen: v, onOpenTask: h } = o, [b, N] = l(null), [$, C] = l(null), [S, f] = l(!1), [y, z] = l(""), k = (i, T) => {
    const A = d.map((ge) => ge.path), P = A.indexOf(i), B = A.indexOf(T);
    P < 0 || B < 0 || P === B || (A.splice(P, 1), A.splice(B, 0, i), c(() => m.put(`${x}/projects/order`, { paths: A })));
  }, [_, M] = l("none"), [w, I] = l(""), [E, te] = l(""), [V, ne] = l(!1), [Q, H] = l(Ce[0]), [J, se] = l(Se[0]), [X, ae] = l(""), [Z, K] = l(""), [U, ie] = l(""), [oe, q] = l(O), re = tt(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((i) => i.project === O) },
    ...d.map((i) => ({ key: i.path, name: i.name, path: i.path, color: i.color, icon: i.icon, todos: n.filter((T) => T.project === i.path) }))
  ], [n, d, t]), ee = (i) => {
    i.preventDefault(), !(!E || u) && c(async () => {
      await m.post(`${x}/projects`, { name: w, path: E, color: Q, icon: J }), I(""), te(""), M("none");
    }, t("Project created"));
  }, g = (i) => {
    i.preventDefault(), !(!X.trim() || u) && c(async () => {
      await m.post(`${x}/todos`, { title: X, description: Z, project: oe, jira_key: U }), ae(""), K(""), ie(""), M("none");
    }, t("Task created"));
  }, L = re.filter((i) => {
    const T = y.trim().toLowerCase();
    return !T || i.name.toLowerCase().includes(T) || i.path.toLowerCase().includes(T);
  });
  return /* @__PURE__ */ a(de, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(j, { primary: !0, onClick: () => {
        ne(!1), M(_ === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(j, { onClick: () => M(_ === "task" ? "none" : "task"), children: t("New task") }),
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
        var W;
        return D === O ? t("Standalone tasks") : ((W = d.find((ke) => ke.path === D)) == null ? void 0 : W.name) ?? D;
      }, T = Fe, A = n.filter(He), P = Date.now() / 1e3 - 7 * 24 * 3600, B = n.filter((D) => (D.status === "done" || D.status === "cancelled") && (D.updated_at ?? 0) >= P).sort((D, W) => (W.updated_at ?? 0) - (D.updated_at ?? 0)).slice(0, 15), ge = n.filter(T).length, F = y.trim().toLowerCase(), ue = F ? n.filter((D) => `${D.title} ${D.jira_key} ${D.description}`.toLowerCase().includes(F)) : [], pe = (D) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            c(() => m.post(`${x}/todos/${D.id}/seen`, {})), h(D.project, D.id);
          },
          children: [
            /* @__PURE__ */ e(Pe, { todo: D }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: D.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: i(D.project) })
          ]
        },
        D.id
      );
      return /* @__PURE__ */ a(de, { children: [
        A.length > 0 && !F && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              A.length
            ] }),
            ge > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void c(() => m.post(`${x}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          A.map(pe)
        ] }),
        B.length > 0 && !F && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": S,
              style: { textAlign: "left", padding: 0 },
              onClick: () => f((D) => !D),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                S ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                B.length
              ] })
            }
          ),
          S && B.map(pe)
        ] }),
        F && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            ue.length
          ] }),
          ue.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks match the search") }) : ue.map(pe)
        ] })
      ] });
    })(),
    _ === "project" && /* @__PURE__ */ a("form", { onSubmit: ee, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: w, onChange: (i) => I(i.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          Ce.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => H(i),
              "aria-label": i,
              style: { width: 22, height: 22, borderRadius: 11, background: i, border: Q === i ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            i
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          Se.map((i) => /* @__PURE__ */ e(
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
        E && !V ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: he(E, p) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => ne(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Ke, { api: m, initial: p, onPick: (i) => {
          te(i), ne(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !E || u, children: t("Create project") }) })
    ] }),
    _ === "task" && /* @__PURE__ */ a("form", { onSubmit: g, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: X, onChange: (i) => ae(i.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(Y, { label: t("Standalone tasks"), on: oe === O, onClick: () => q(O) }),
          d.map((i) => /* @__PURE__ */ e(Y, { label: i.name, on: oe === i.path, onClick: () => q(i.path) }, i.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: Z, onChange: (i) => K(i.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: U, onChange: (i) => ie(i.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !X.trim() || u, children: t("Create task") }) })
    ] }),
    re.length === 0 && /* @__PURE__ */ e(Re, { title: t("No projects yet") }),
    /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ a("span", { children: [
        t("Delivery check"),
        ": ",
        r.updated_at ? t("updated {time}", { time: new Date(r.updated_at * 1e3).toLocaleString() }) : t("not checked yet")
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link",
          disabled: u || r.running,
          onClick: () => void c(() => m.post(`${x}/delivery/refresh`, {})),
          children: r.running ? t("Refreshing…") : t("Refresh")
        }
      )
    ] }),
    d.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: L.map((i) => {
      var A;
      const T = i.key !== O;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: T,
          className: `card glow${i.key === O ? " dashed" : ""}${b === i.key ? " dragging" : ""}${$ === i.key && b && b !== i.key ? " drop" : ""}`,
          style: { "--c": i.color || "#6f7581" },
          onDragStart: T ? (P) => {
            N(i.key), P.dataTransfer.effectAllowed = "move", P.dataTransfer.setData("text/plain", i.key);
          } : void 0,
          onDragOver: T && b ? (P) => {
            P.preventDefault(), C(i.key);
          } : void 0,
          onDragLeave: () => C((P) => P === i.key ? null : P),
          onDrop: T && b ? (P) => {
            P.preventDefault();
            const B = b;
            N(null), C(null), k(B, i.key);
          } : void 0,
          onDragEnd: () => {
            N(null), C(null);
          },
          onClick: () => v(i.key),
          onKeyDown: (P) => {
            P.key === "Enter" && v(i.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: i.color || void 0 }, children: [
                i.icon ? `${i.icon} ` : "",
                i.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i.path ? he(i.path, p) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(Je, { todos: i.todos }),
            /* @__PURE__ */ e(it, { todos: i.todos }),
            i.key !== O && ((A = r.projects[i.key]) == null ? void 0 : A.not_repo) && /* @__PURE__ */ a("span", { className: "muted", children: [
              "⚠ ",
              t("Not a git repository: delivery is not checked.")
            ] }),
            (() => {
              const P = i.todos.filter(je).length;
              return P > 0 ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "chip",
                  style: { justifySelf: "start", color: Te.unpushed },
                  onClick: (B) => {
                    B.stopPropagation(), v(i.key, me);
                  },
                  onKeyDown: (B) => B.stopPropagation(),
                  children: t("Done, not delivered: {n}", { n: P })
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
function mt(o) {
  const t = G(), { api: n, run: d, home: p, lang: u, onClose: c, onSaved: m } = o, [r, v] = l(null), [h, b] = l(null), [N, $] = l(u), [C, S] = l(""), [f, y] = l(null);
  return R(() => {
    const k = (_) => {
      _.key === "Escape" && !f && c();
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [c, f]), R(() => {
    n.get(`${x}/settings`).then((k) => {
      v(k), S(k.summary_dir_is_default ? "" : k.summary_dir);
    }).catch((k) => b(ce(k)));
  }, []), /* @__PURE__ */ a("div", { onClick: c, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: [
    /* @__PURE__ */ a(
      "form",
      {
        onClick: (k) => k.stopPropagation(),
        onSubmit: (k) => {
          k.preventDefault(), d(async () => {
            const _ = await n.put(`${x}/settings`, { language: N, summary_dir: C.trim() });
            v(_), S(_.summary_dir_is_default ? "" : _.summary_dir), m(N);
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
            /* @__PURE__ */ e("select", { value: N, onChange: (k) => $(k.target.value), children: _e.map((k) => /* @__PURE__ */ e("option", { value: k.code, children: k.label }, k.code)) }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Also used for the prompts sent to agent sessions.") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Summary folder") }),
            /* @__PURE__ */ e(
              "input",
              {
                value: C,
                onChange: (k) => S(k.target.value),
                disabled: !r,
                placeholder: (r == null ? void 0 : r.summary_dir_default) ?? "",
                style: { width: "100%", boxSizing: "border-box" }
              }
            ),
            /* @__PURE__ */ a("div", { className: "muted", style: { marginTop: 4, wordBreak: "break-all" }, children: [
              t("Where the end-of-session summary file is written. Empty means the default folder:"),
              " ",
              r && he(r.summary_dir_default, p)
            ] }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(j, { type: "button", onClick: () => S(""), disabled: !r, children: t("Reset to default") }) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Prompts") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginBottom: 4 }, children: t("Text sent to agent sessions. Each prompt opens in its own editor.") }),
            gt.map((k) => /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "6px 0", borderTop: "1px solid #262a33" }, children: [
              /* @__PURE__ */ e("span", { children: t(Ue[k]) }),
              /* @__PURE__ */ e(j, { type: "button", onClick: () => y(k), children: t("Edit") })
            ] }, k))
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Data folder") }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: r ? he(r.data_dir, p) : "…" }),
            /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 4 }, children: t("Read-only. Tasks and this file are stored here; do not share it.") })
          ] }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" }, children: [
            /* @__PURE__ */ e(j, { type: "button", onClick: c, children: t("Cancel") }),
            /* @__PURE__ */ e(j, { type: "submit", primary: !0, disabled: !r, children: t("Save") })
          ] })
        ]
      }
    ),
    f && /* @__PURE__ */ e(ft, { api: n, run: d, kind: f, lang: u, onClose: () => y(null) })
  ] });
}
const gt = ["launch", "draft"], Ue = {
  launch: "Session start message",
  draft: "Description generation prompt"
};
function ft(o) {
  const t = G(), { api: n, run: d, kind: p, onClose: u } = o, [c, m] = l(o.lang), [r, v] = l(null), [h, b] = l(""), [N, $] = l(null);
  R(() => {
    const y = (z) => {
      z.key === "Escape" && u();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [u]), R(() => {
    v(null), $(null), n.get(`${x}/prompts/${p}/${c}`).then((y) => {
      v(y), b(y.text);
    }).catch((y) => $(ce(y)));
  }, [p, c]);
  const C = (y, z) => {
    d(async () => {
      const k = await n.put(`${x}/prompts/${p}/${c}`, y);
      v(k), b(k.text);
    }, z);
  }, S = () => {
    window.confirm(t("Reset this prompt to the built-in text?")) && C({ text: "" }, t("Prompt reset"));
  }, f = r !== null && h !== r.text;
  return /* @__PURE__ */ e(
    "div",
    {
      onClick: (y) => {
        y.stopPropagation(), u();
      },
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: 16 },
      children: /* @__PURE__ */ a(
        "form",
        {
          onClick: (y) => y.stopPropagation(),
          onSubmit: (y) => {
            y.preventDefault(), f && C({ text: h }, t("Prompt saved"));
          },
          className: "panel",
          style: { display: "grid", gap: 12, width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto", background: "#161920" },
          children: [
            /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t(Ue[p]) }),
              /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: u, children: t("Close (Esc)") })
            ] }),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e("span", { className: "muted", children: t("Language") }),
              /* @__PURE__ */ e("select", { value: c, onChange: (y) => m(y.target.value), children: _e.map((y) => /* @__PURE__ */ e("option", { value: y.code, children: y.label }, y.code)) }),
              r && /* @__PURE__ */ e("span", { className: "muted", children: r.custom ? t("Customised") : t("Built-in default") })
            ] }),
            N && /* @__PURE__ */ e("div", { className: "danger", children: t("Could not load data: {error}", { error: N }) }),
            /* @__PURE__ */ a("div", { className: "muted", children: [
              t("Placeholders in {braces} are filled in when the prompt is sent."),
              " ",
              r && /* @__PURE__ */ a(de, { children: [
                t("Placeholders:"),
                " ",
                r.placeholders.map((y) => `{${y}}`).join(" "),
                ". "
              ] }),
              r && r.required.length > 0 && /* @__PURE__ */ a(de, { children: [
                t("Must stay in the text:"),
                " ",
                r.required.map((y) => `{${y}}`).join(" "),
                "."
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: h,
                onChange: (y) => b(y.target.value),
                disabled: !r,
                rows: 20,
                spellCheck: !1,
                style: { width: "100%", boxSizing: "border-box", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.5, resize: "vertical" }
              }
            ),
            /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ e(j, { type: "button", onClick: S, disabled: !r || !r.custom, children: t("Reset to built-in") }),
              /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
                /* @__PURE__ */ e(j, { type: "button", onClick: u, children: t("Cancel") }),
                /* @__PURE__ */ e(j, { type: "submit", primary: !0, disabled: !f, children: t("Save") })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function yt(o) {
  const t = G(), { api: n, run: d, project: p, home: u, taskCount: c, onClose: m, onMoved: r, onDeleted: v } = o, [h, b] = l(p.name), [N, $] = l(p.color), [C, S] = l(p.icon), [f, y] = l(p.path), [z, k] = l(!1);
  R(() => {
    const w = (I) => {
      I.key === "Escape" && m();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [m]);
  const _ = (w) => {
    if (w.preventDefault(), !h.trim()) return;
    const I = { name: h.trim(), color: N, icon: C }, E = f !== p.path;
    E && (I.path = f), d(async () => {
      await n.patch(`${x}/projects?path=${encodeURIComponent(p.path)}`, I), m(), E && r(f);
    }, t("Settings saved"));
  }, M = () => {
    c > 0 || !window.confirm(t("Delete project “{name}”?", { name: p.name })) || d(async () => {
      await n.del(`${x}/projects?path=${encodeURIComponent(p.path)}`), m(), v();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (w) => w.stopPropagation(),
      onSubmit: _,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: h, onChange: (w) => b(w.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            Ce.map((w) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => $(w),
                "aria-label": w,
                style: { width: 22, height: 22, borderRadius: 11, background: w, border: N === w ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              w
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            Se.map((w) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => S(w),
                style: { fontSize: 18, background: C === w ? "#262a33" : "transparent", border: "1px solid " + (C === w ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: w
              },
              w
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: f !== p.path ? "#e0b84f" : void 0 }, children: [
            he(f, u),
            f !== p.path && "  " + t("(will be changed)")
          ] }),
          z ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Ke, { api: n, initial: f || u, onPick: (w) => {
              y(w), k(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(j, { onClick: () => k(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(j, { onClick: () => k(!0), children: t("Change folder") }) }),
          f !== p.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !h.trim(), children: t("Save") }),
          /* @__PURE__ */ e(j, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          c === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: M, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: c }) })
        ] })
      ]
    }
  ) });
}
function vt(o) {
  const t = G(), { projectKey: n, todos: d, projects: p, home: u, busy: c, run: m, api: r, navigate: v, onBack: h, onPathChange: b, initialTaskId: N, initialFilter: $, notRepo: C } = o, S = p.find((i) => i.path === n), [f, y] = l(!1), z = n === O ? t("Standalone tasks") : (S == null ? void 0 : S.name) ?? n, k = (S == null ? void 0 : S.color) || void 0, [_, M] = l(
    $ === me ? me : "all"
  ), [w, I] = l("all"), [E, te] = l(!1), [V, ne] = l(""), [Q, H] = l(""), [J, se] = l(""), [X, ae] = l(N ?? null), Z = Ae(null);
  Be(Z, "--pp-head-h"), R(() => {
    if (n === O) return;
    let i = !0;
    const T = () => r.get(`${x}/projects/usage?path=${encodeURIComponent(n)}`).then((P) => {
      i && U(P);
    }).catch(() => {
    });
    T();
    const A = setInterval(() => void T(), 3e4);
    return () => {
      i = !1, clearInterval(A);
    };
  }, [r, n]);
  const [K, U] = l(null), [ie, oe] = l(""), q = _ === "all" ? d : _ === me ? d.filter(je) : d.filter((i) => i.status === _), ee = (_ !== "running" || w === "all" ? q : w === "working" ? q.filter((i) => i.live === "working") : q.filter((i) => !!i.live && i.live !== "working")).filter((i) => !ie.trim() || i.title.toLowerCase().includes(ie.trim().toLowerCase())).sort((i, T) => $e(T) - $e(i)), g = ee.find((i) => i.id === X) ?? ee[0] ?? null, L = (i) => {
    i.preventDefault(), !(!V.trim() || c) && m(async () => {
      await r.post(`${x}/todos`, { title: V, description: Q, jira_key: J, project: n }), ne(""), H(""), se(""), te(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(de, { children: [
    f && S && /* @__PURE__ */ e(
      yt,
      {
        api: r,
        run: m,
        project: S,
        home: u,
        taskCount: d.length,
        onClose: () => y(!1),
        onMoved: b,
        onDeleted: h
      }
    ),
    /* @__PURE__ */ a("div", { ref: Z, className: "pp-head", style: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "back-btn", onClick: h, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: k }, children: [
        S != null && S.icon ? `${S.icon} ` : "",
        z
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: he(n, u) }),
      C && /* @__PURE__ */ a("span", { className: "muted", children: [
        "⚠ ",
        t("Not a git repository: delivery is not checked.")
      ] }),
      n !== O && K && K.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: K.credits.toFixed(2), sessions: K.sessions }) }),
      n !== O && S && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => y(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(Je, { todos: d }),
        /* @__PURE__ */ e("input", { className: "search", value: ie, onChange: (i) => oe(i.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(Y, { label: t("All"), count: d.length, on: _ === "all", color: "#e8e8ea", onClick: () => {
            M("all"), I("all");
          } }),
          De.map((i) => /* @__PURE__ */ e(
            Y,
            {
              label: t(ye[i]),
              count: d.filter((T) => T.status === i).length,
              on: _ === i,
              color: ve[i],
              onClick: () => {
                M(i), I("all");
              }
            },
            i
          )),
          /* @__PURE__ */ e(
            Y,
            {
              label: t("Not delivered"),
              count: d.filter(je).length,
              color: Te.unpushed,
              on: _ === me,
              onClick: () => {
                M(me), I("all");
              }
            }
          )
        ] }),
        _ === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(Y, { label: t("All"), count: q.length, on: w === "all", color: "#e8e8ea", onClick: () => I("all") }),
          /* @__PURE__ */ e(
            Y,
            {
              label: t("Thinking"),
              count: q.filter((i) => i.live === "working").length,
              on: w === "working",
              color: be.working,
              onClick: () => I("working")
            }
          ),
          /* @__PURE__ */ e(
            Y,
            {
              label: t("Waiting for you"),
              count: q.filter((i) => !!i.live && i.live !== "working").length,
              on: w === "attention",
              color: be.idle,
              onClick: () => I("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(j, { primary: !0, onClick: () => te(!E), children: t(E ? "Close" : "New task") }),
        E && /* @__PURE__ */ a("form", { onSubmit: L, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: V, onChange: (i) => ne(i.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: Q, onChange: (i) => H(i.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: J, onChange: (i) => se(i.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !V.trim() || c, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "muted", children: t("Latest activity first") }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          ee.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          ee.map((i) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(g == null ? void 0 : g.id) === i.id ? " sel" : ""}`,
              style: { "--accent": k || "#6c9fff" },
              onClick: () => ae(i.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e(Pe, { todo: i }),
                  i.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: i.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: i.title })
              ]
            },
            i.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: g ? /* @__PURE__ */ e(bt, { todo: g, open: !0, detail: !0, onToggle: () => {
      }, projects: p, busy: c, run: m, api: r, navigate: v, siblings: d }, g.id) : /* @__PURE__ */ e(Re, { title: d.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function bt(o) {
  const t = G(), { todo: n, open: d, onToggle: p, projects: u, busy: c, run: m, api: r, navigate: v, detail: h, siblings: b } = o, [N, $] = l(""), [C, S] = l(null), f = n.worktree_path ?? "";
  R(() => {
    if (!h || !f) {
      S(null);
      return;
    }
    let s = !0;
    return r.get(`${x}/todos/${n.id}/worktree`).then((le) => {
      s && S(le);
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [h, n.id, f, n.status, n.version, r]);
  const y = Ee(), [z, k] = l(!1), [_, M] = l(n.blocked_reason), [w, I] = l(!1), [E, te] = l(n.title), [V, ne] = l(n.description), [Q, H] = l(n.jira_key), [J, se] = l(n.draft_description || n.description), [X, ae] = l(!1), [Z, K] = l(""), [U, ie] = l(""), [oe, q] = l(!1), re = Oe(qe);
  R(() => {
    se(n.draft_description || n.description);
  }, [n.draft_description, n.description]), R(() => {
    const s = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    h && s && r.post(`${x}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [h, n.id, n.status, n.updated_at, n.seen_at, r]);
  const ee = (s, le = {}) => m(() => r.post(`${x}/todos/${n.id}/status`, { version: n.version, status: s, ...le }), t("Status updated")), g = (s) => {
    if (s === "blocked") {
      k(!0);
      return;
    }
    k(!1), ee(s);
  }, L = (s) => {
    s.preventDefault(), _.trim() && (k(!1), ee("blocked", { reason: _ }));
  }, i = (s) => {
    q(!1), s !== n.project && m(() => r.patch(`${x}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, T = (s) => {
    s.preventDefault(), !(!E.trim() || c) && m(async () => {
      await r.patch(`${x}/todos/${n.id}`, { version: n.version, title: E, description: V, jira_key: Q }), I(!1);
    }, t("Saved"));
  }, A = (s) => {
    s.preventDefault(), !(!Z.trim() || c) && m(async () => {
      await r.post(`${x}/todos/${n.id}/notes`, { text: Z }), K("");
    }, t("Note added"));
  }, P = (s) => {
    s.preventDefault(), !(!N.trim() || c) && m(async () => {
      await r.post(`${x}/todos/${n.id}/reply`, { version: n.version, text: N }), $("");
    }, t("Reply sent"));
  }, B = () => {
    const s = J.trim();
    !s || c || (m(() => r.post(`${x}/todos/${n.id}/approve`, { description: s }), t("Description approved")), ae(!1));
  }, ge = !!n.description && n.status !== "running", [F, ue] = l(null);
  R(() => {
    if (!d || !n.launched_session_id) return;
    let s = !0;
    return r.get(`${x}/todos/${n.id}/usage`).then((le) => {
      s && ue(le);
    }).catch(() => {
      s && ue({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [d, n.id, n.launched_session_id]);
  const [pe, D] = l(null);
  R(() => {
    if (h || !d || !n.launched_session_id) return;
    let s = !0;
    const le = () => r.get(`${x}/todos/${n.id}/session`).then((Ge) => {
      s && D(Ge.turns ?? []);
    }).catch(() => {
      s && D([]);
    });
    le();
    const Ye = setInterval(() => void le(), 1e4);
    return () => {
      s = !1, clearInterval(Ye);
    };
  }, [d, h, n.id, n.launched_session_id, n.live, r]);
  const W = u.find((s) => s.path === n.project), ke = (W == null ? void 0 : W.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !h && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: p, style: { background: "transparent", border: "none", padding: 0, cursor: "pointer" }, children: /* @__PURE__ */ e(Pe, { todo: n }) }),
      /* @__PURE__ */ e(Ie, { todo: n, api: r }),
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
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (W == null ? void 0 : W.color) || "#aab0bb", borderColor: (W == null ? void 0 : W.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        W != null && W.icon ? `${W.icon} ` : "",
        ke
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
      /* @__PURE__ */ e(Ie, { todo: n, api: r, interactive: !0 }),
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
        n.live && /* @__PURE__ */ a("div", { style: { color: be[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(Ne[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: De.map((s) => /* @__PURE__ */ e(
          Y,
          {
            label: t(ye[s]),
            on: n.status === s,
            color: ve[s],
            disabled: c,
            onClick: () => g(s)
          },
          s
        )) }),
        z && /* @__PURE__ */ a("form", { onSubmit: L, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: _,
              onChange: (s) => M(s.target.value)
            }
          ),
          /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !_.trim() || c, children: t("Block") }),
          /* @__PURE__ */ e(j, { onClick: () => k(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(Y, { label: t("Standalone tasks"), on: n.project === O, disabled: c, onClick: () => i(O) }),
          u.map((s) => /* @__PURE__ */ e(Y, { label: s.name, on: n.project === s.path, disabled: c, onClick: () => i(s.path) }, s.path)),
          !oe && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => q(!0), children: t("move…") })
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
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(j, { onClick: () => {
          var s;
          (s = navigator.clipboard) == null || s.writeText(n.summary), y(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        w ? /* @__PURE__ */ a("form", { onSubmit: T, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: E, onChange: (s) => te(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: V, onChange: (s) => ne(s.target.value) }),
          /* @__PURE__ */ e("input", { value: Q, onChange: (s) => H(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(j, { primary: !0, type: "submit", disabled: !E.trim() || c, children: t("Save") }),
            /* @__PURE__ */ e(j, { onClick: () => I(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(de, { children: [
          /* @__PURE__ */ e("div", { style: { lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description ? /* @__PURE__ */ e(We, { content: n.description }) : /* @__PURE__ */ e("span", { className: "muted", children: t("Not approved yet") }) }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            te(n.title), ne(n.description), H(n.jira_key), I(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || X || n.draft_description ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: J, onChange: (s) => se(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(j, { onClick: () => void m(() => r.post(`${x}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: c, children: t("Generate") }),
          /* @__PURE__ */ e(j, { primary: !0, onClick: B, disabled: c || !J.trim(), children: t("Approve description") }),
          X && /* @__PURE__ */ e(j, { onClick: () => ae(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        se(n.description), ae(!0);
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
        /* @__PURE__ */ a("form", { onSubmit: A, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: Z, onChange: (s) => K(s.target.value) }),
          /* @__PURE__ */ e(j, { type: "submit", disabled: !Z.trim() || c, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: be[n.live] }, children: [
            "● ",
            t(Ne[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ye[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => v(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        n.status === "blocked" && /* @__PURE__ */ a("form", { onSubmit: P, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Answer the agent (Enter)"), value: N, onChange: (s) => $(s.target.value) }),
          /* @__PURE__ */ e(j, { type: "submit", primary: !0, disabled: !N.trim() || c, children: t("Reply to the agent →") })
        ] }),
        h && /* @__PURE__ */ e("div", { style: { height: 420, display: "flex", flexDirection: "column", border: "1px solid #262a33", borderRadius: 8, overflow: "hidden" }, children: /* @__PURE__ */ e(et, { slotKey: n.launched_session_id, frameless: !0, startAtBottom: !0, onFileOpen: (s) => re(s) }) }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (n.sessions ?? []).slice(0, -1).reverse().map((s) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => v(`/chat?sid=${encodeURIComponent(s.key)}`),
              children: new Date(s.at * 1e3).toLocaleString()
            },
            s.key
          ))
        ] }),
        !h && pe && pe.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        !h && (pe ?? []).slice(-3).map((s, le) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, le))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        F != null && F.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (F.credits ?? 0).toFixed(2),
            turns: F.turns ?? 0,
            steps: F.steps ?? 0,
            minutes: Math.round((F.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (F.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(F ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            j,
            {
              primary: !0,
              disabled: c || !ge,
              onClick: () => void m(() => r.post(`${x}/todos/${n.id}/launch`, {}), t("Session launched")),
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
              onChange: (s) => void m(() => r.patch(`${x}/todos/${n.id}`, { version: n.version, trust: s.target.checked }), t("Saved"))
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
              onChange: (s) => void m(() => r.patch(`${x}/todos/${n.id}`, { version: n.version, worktree: s.target.checked }), t("Saved"))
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
              j,
              {
                primary: !0,
                disabled: c || n.status !== "done" || !(C != null && C.exists) || !!(C != null && C.dirty),
                onClick: () => void m(() => r.post(`${x}/todos/${n.id}/worktree/merge-request`, {}), t("Merge request opened")),
                children: t("Open merge request")
              }
            ),
            /* @__PURE__ */ e(
              j,
              {
                disabled: c || n.status === "running" || !(C != null && C.exists),
                onClick: () => void m(() => r.post(`${x}/todos/${n.id}/worktree/remove`, {}), t("Worktree removed")),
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
              onChange: (s) => void m(() => r.patch(`${x}/todos/${n.id}`, { version: n.version, after: s.target.value }), t("Saved")),
              children: [
                /* @__PURE__ */ e("option", { value: "", children: t("nothing: start by hand or by schedule") }),
                (b ?? []).filter((s) => s.project === n.project && s.id !== n.id).map((s) => /* @__PURE__ */ e("option", { value: s.id, children: s.title }, s.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: U, onChange: (s) => ie(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            j,
            {
              disabled: c || !U,
              onClick: () => void m(() => r.post(`${x}/todos/${n.id}/schedule`, { at: U || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(de, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => r.post(`${x}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => r.del(`${x}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Ct as default
};
