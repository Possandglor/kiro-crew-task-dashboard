import { jsx as e, jsxs as a, Fragment as pe } from "react/jsx-runtime";
import { useAppApi as Pe, useNotify as we, useNavigate as _e } from "@kirocrew/app-sdk";
import { Btn as N, EmptyState as Ce } from "@kirocrew/app-sdk/ui";
import { createContext as Ie, useContext as $e, useState as r, useCallback as be, useEffect as X, useMemo as We } from "react";
const Le = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], Oe = {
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
function Ne(d, t, n) {
  const l = d === "en" ? void 0 : Oe[d];
  let c = (l == null ? void 0 : l[t]) ?? t;
  if (n) for (const [b, g] of Object.entries(n)) c = c.split(`{${b}}`).join(String(g));
  return c;
}
const Se = Ie({ lang: "en", t: (d, t) => Ne("en", d, t) });
function se() {
  return $e(Se).t;
}
const k = "/api/apps/task-dashboard", R = "", xe = ["open", "running", "done", "blocked", "cancelled"], ae = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, ge = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ce = {
  working: "Thinking",
  approval: "Waiting for approval",
  question: "Agent asked a question",
  idle: "Waiting for you"
}, he = { working: "#6c9fff", approval: "#b58cff", question: "#e0b84f", idle: "#4fd1c5" }, ve = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], ye = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], fe = "tdb.lastProject", Ee = `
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
.tdb .pp-side { display: grid; gap: 14px; min-width: 0; position: sticky; top: 12px; }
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
function ie(d) {
  return d.live ? he[d.live] : ge[d.status];
}
function ke(d) {
  return d instanceof Error ? d.message : String(d);
}
function ue(d, t) {
  return d ? t && d === t ? "~" : t && d.startsWith(t + "/") ? "~" + d.slice(t.length) : d : "";
}
function K(d) {
  const t = d.on ? { background: d.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${d.on ? " on" : ""}`, style: t, disabled: d.disabled, onClick: d.onClick, children: [
    d.label,
    d.count !== void 0 ? ` ${d.count}` : ""
  ] });
}
function je({ todos: d }) {
  const t = se(), n = d.length, l = d.filter((b) => b.status === "done").length, c = n ? Math.round(l / n * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${c}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: l, total: n }) })
  ] });
}
function Ae({ todos: d }) {
  const t = se(), n = xe.map((l) => ({ s: l, n: d.filter((c) => c.status === l).length })).filter((l) => l.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: l, n: c }) => /* @__PURE__ */ a("span", { style: { color: ge[l] }, children: [
    "● ",
    c,
    " ",
    t(ae[l]).toLowerCase()
  ] }, l)) });
}
function He() {
  const [d, t] = r("en"), n = (p, I) => Ne(d, p, I), l = Pe(), c = we(), b = _e(), [g, h] = r([]), [f, _] = r([]), [y, T] = r(""), [x, v] = r(() => {
    try {
      return localStorage.getItem(fe);
    } catch {
      return null;
    }
  }), [L, J] = r(!1), [P, F] = r(null), C = be((p) => {
    v(p);
    try {
      p === null ? localStorage.removeItem(fe) : localStorage.setItem(fe, p);
    } catch {
    }
  }, []);
  X(() => {
    L && x && x !== R && !f.some((p) => p.path === x) && C(null);
  }, [L, x, f, C]);
  const [O, $] = r(null), [E, u] = r(!1), S = be(async () => {
    try {
      const p = await l.get(`${k}/todos`);
      h(p.todos), _(p.projects), T(p.home), $(null), J(!0), p.language && t(p.language);
    } catch (p) {
      $(ke(p));
    }
  }, [l]);
  X(() => {
    S();
    const p = setInterval(() => void S(), 5e3);
    return () => clearInterval(p);
  }, [S]);
  const W = async (p, I) => {
    u(!0);
    try {
      await p(), I && c(I, { type: "success" }), await S();
    } catch (B) {
      c(ke(B), { type: "error" });
    } finally {
      u(!1);
    }
  };
  return /* @__PURE__ */ e(Se.Provider, { value: { lang: d, t: n }, children: /* @__PURE__ */ a("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Ee }),
    /* @__PURE__ */ a("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: d, onChange: (p) => {
          const I = p.target.value;
          t(I), W(() => l.put(`${k}/settings`, { language: I }));
        }, children: Le.map((p) => /* @__PURE__ */ e("option", { value: p.code, children: p.label }, p.code)) })
      ] })
    ] }),
    O && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: O }) }),
    x === null ? /* @__PURE__ */ e(
      Re,
      {
        todos: g,
        projects: f,
        home: y,
        busy: E,
        run: W,
        api: l,
        onOpen: C,
        onOpenTask: (p, I) => {
          F({ key: p, id: I }), C(p);
        }
      }
    ) : /* @__PURE__ */ e(
      Fe,
      {
        projectKey: x,
        todos: g.filter((p) => p.project === x),
        projects: f,
        home: y,
        busy: E,
        run: W,
        onPathChange: C,
        api: l,
        navigate: b,
        onBack: () => {
          F(null), C(null);
        },
        initialTaskId: P && P.key === x ? P.id : null
      },
      x
    )
  ] }) });
}
function De(d) {
  const t = se(), { api: n, onPick: l, initial: c } = d, [b, g] = r(null), [h, f] = r(""), _ = be(async (T) => {
    try {
      const x = await n.get(`${k}/dirs${T ? `?path=${encodeURIComponent(T)}` : ""}`);
      g(x), f("");
    } catch (x) {
      f(ke(x));
    }
  }, [n]);
  if (X(() => {
    _(c || void 0);
  }, [_, c]), !b) return /* @__PURE__ */ e("div", { className: "muted", children: h || t("Opening folders…") });
  const y = b.path.replace(b.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void _(b.home), children: t("home") }),
      y.map((T, x) => {
        const v = b.home + "/" + y.slice(0, x + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void _(v), children: T })
        ] }, v);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      b.parent && /* @__PURE__ */ e(K, { label: t("↑ up"), onClick: () => void _(b.parent) }),
      b.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      b.dirs.map((T) => /* @__PURE__ */ e(K, { label: `📁 ${T}`, onClick: () => void _(b.path + "/" + T) }, T))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => l(b.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: ue(b.path, b.home) })
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h })
  ] });
}
function Re(d) {
  const t = se(), { todos: n, projects: l, home: c, busy: b, run: g, api: h, onOpen: f, onOpenTask: _ } = d, [y, T] = r(null), [x, v] = r(null), [L, J] = r(!1), [P, F] = r(""), C = (s, j) => {
    const w = l.map((o) => o.path), D = w.indexOf(s), V = w.indexOf(j);
    D < 0 || V < 0 || D === V || (w.splice(D, 1), w.splice(V, 0, s), g(() => h.put(`${k}/projects/order`, { paths: w })));
  }, [O, $] = r("none"), [E, u] = r(""), [S, W] = r(""), [p, I] = r(!1), [B, H] = r(ve[0]), [Y, ee] = r(ye[0]), [Z, G] = r(""), [te, M] = r(""), [oe, U] = r(""), [ne, Q] = r(R), q = We(() => [
    { key: R, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((s) => s.project === R) },
    ...l.map((s) => ({ key: s.path, name: s.name, path: s.path, color: s.color, icon: s.icon, todos: n.filter((j) => j.project === s.path) }))
  ], [n, l, t]), re = (s) => {
    s.preventDefault(), !(!S || b) && g(async () => {
      await h.post(`${k}/projects`, { name: E, path: S, color: B, icon: Y }), u(""), W(""), $("none");
    }, t("Project created"));
  }, i = (s) => {
    s.preventDefault(), !(!Z.trim() || b) && g(async () => {
      await h.post(`${k}/todos`, { title: Z, description: te, project: ne, jira_key: oe }), G(""), M(""), U(""), $("none");
    }, t("Task created"));
  }, A = q.filter((s) => {
    const j = P.trim().toLowerCase();
    return !j || s.name.toLowerCase().includes(j) || s.path.toLowerCase().includes(j);
  });
  return /* @__PURE__ */ a(pe, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => {
        I(!1), $(O === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(N, { onClick: () => $(O === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: P,
          onChange: (s) => F(s.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const s = (m) => {
        var me;
        return m === R ? t("Standalone tasks") : ((me = l.find((Te) => Te.path === m)) == null ? void 0 : me.name) ?? m;
      }, j = (m) => (m.status === "done" || m.status === "blocked") && (!m.seen_at || (m.updated_at ?? 0) > m.seen_at), w = n.filter((m) => !!m.live && m.live !== "working" || j(m)), D = Date.now() / 1e3 - 7 * 24 * 3600, V = n.filter((m) => (m.status === "done" || m.status === "cancelled") && (m.updated_at ?? 0) >= D).sort((m, me) => (me.updated_at ?? 0) - (m.updated_at ?? 0)).slice(0, 15), o = n.filter(j).length, z = P.trim().toLowerCase(), le = z ? n.filter((m) => m.title.toLowerCase().includes(z)) : [], de = (m) => /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "taskline",
          onClick: () => {
            g(() => h.post(`${k}/todos/${m.id}/seen`, {})), _(m.project, m.id);
          },
          children: [
            /* @__PURE__ */ e("span", { className: "pill", style: { color: ie(m), borderColor: ie(m) }, children: m.live ? t(ce[m.live]) : t(ae[m.status]) }),
            /* @__PURE__ */ e("span", { className: "tl-title", children: m.title }),
            /* @__PURE__ */ e("span", { className: "muted", children: s(m.project) })
          ]
        },
        m.id
      );
      return /* @__PURE__ */ a(pe, { children: [
        w.length > 0 && !z && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ a("span", { children: [
              t("Needs attention"),
              " · ",
              w.length
            ] }),
            o > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "link",
                style: { marginLeft: "auto" },
                onClick: () => void g(() => h.post(`${k}/todos/seen-all`, {})),
                children: t("Mark all seen")
              }
            )
          ] }),
          w.map(de)
        ] }),
        V.length > 0 && !z && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              "aria-expanded": L,
              style: { textAlign: "left", padding: 0 },
              onClick: () => J((m) => !m),
              children: /* @__PURE__ */ a("span", { className: "label", children: [
                L ? "▾" : "▸",
                " ",
                t("Recently finished"),
                " · ",
                V.length
              ] })
            }
          ),
          L && V.map(de)
        ] }),
        z && /* @__PURE__ */ a("div", { className: "panel waiting", children: [
          /* @__PURE__ */ a("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            le.length
          ] }),
          le.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks with this status") }) : le.map(de)
        ] })
      ] });
    })(),
    O === "project" && /* @__PURE__ */ a("form", { onSubmit: re, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: E, onChange: (s) => u(s.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          ve.map((s) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => H(s),
              "aria-label": s,
              style: { width: 22, height: 22, borderRadius: 11, background: s, border: B === s ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            s
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          ye.map((s) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => ee(s),
              style: { fontSize: 18, background: Y === s ? "#262a33" : "transparent", border: "1px solid " + (Y === s ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: s
            },
            s
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        S && !p ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: ue(S, c) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => I(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(De, { api: h, initial: c, onPick: (s) => {
          W(s), I(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !S || b, children: t("Create project") }) })
    ] }),
    O === "task" && /* @__PURE__ */ a("form", { onSubmit: i, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: Z, onChange: (s) => G(s.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: ne === R, onClick: () => Q(R) }),
          l.map((s) => /* @__PURE__ */ e(K, { label: s.name, on: ne === s.path, onClick: () => Q(s.path) }, s.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: te, onChange: (s) => M(s.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: oe, onChange: (s) => U(s.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !Z.trim() || b, children: t("Create task") }) })
    ] }),
    q.length === 0 && /* @__PURE__ */ e(Ce, { title: t("No projects yet") }),
    l.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: A.map((s) => {
      const j = s.key !== R;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: j,
          className: `card glow${s.key === R ? " dashed" : ""}${y === s.key ? " dragging" : ""}${x === s.key && y && y !== s.key ? " drop" : ""}`,
          style: { "--c": s.color || "#6f7581" },
          onDragStart: j ? (w) => {
            T(s.key), w.dataTransfer.effectAllowed = "move", w.dataTransfer.setData("text/plain", s.key);
          } : void 0,
          onDragOver: j && y ? (w) => {
            w.preventDefault(), v(s.key);
          } : void 0,
          onDragLeave: () => v((w) => w === s.key ? null : w),
          onDrop: j && y ? (w) => {
            w.preventDefault();
            const D = y;
            T(null), v(null), C(D, s.key);
          } : void 0,
          onDragEnd: () => {
            T(null), v(null);
          },
          onClick: () => f(s.key),
          onKeyDown: (w) => {
            w.key === "Enter" && f(s.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: s.color || void 0 }, children: [
                s.icon ? `${s.icon} ` : "",
                s.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: s.path ? ue(s.path, c) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(je, { todos: s.todos }),
            /* @__PURE__ */ e(Ae, { todos: s.todos })
          ]
        },
        s.key || "standalone"
      );
    }) })
  ] });
}
function ze(d) {
  const t = se(), { api: n, run: l, project: c, home: b, taskCount: g, onClose: h, onMoved: f, onDeleted: _ } = d, [y, T] = r(c.name), [x, v] = r(c.color), [L, J] = r(c.icon), [P, F] = r(c.path), [C, O] = r(!1);
  X(() => {
    const u = (S) => {
      S.key === "Escape" && h();
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [h]);
  const $ = (u) => {
    if (u.preventDefault(), !y.trim()) return;
    const S = { name: y.trim(), color: x, icon: L }, W = P !== c.path;
    W && (S.path = P), l(async () => {
      await n.patch(`${k}/projects?path=${encodeURIComponent(c.path)}`, S), h(), W && f(P);
    }, t("Settings saved"));
  }, E = () => {
    g > 0 || !window.confirm(t("Delete project “{name}”?", { name: c.name })) || l(async () => {
      await n.del(`${k}/projects?path=${encodeURIComponent(c.path)}`), h(), _();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: h, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ a(
    "form",
    {
      onClick: (u) => u.stopPropagation(),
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
          /* @__PURE__ */ e("input", { autoFocus: !0, value: y, onChange: (u) => T(u.target.value) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            ve.map((u) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => v(u),
                "aria-label": u,
                style: { width: 22, height: 22, borderRadius: 11, background: u, border: x === u ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              u
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            ye.map((u) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => J(u),
                style: { fontSize: 18, background: L === u ? "#262a33" : "transparent", border: "1px solid " + (L === u ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: u
              },
              u
            ))
          ] })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ a("div", { className: "muted", style: { wordBreak: "break-all", color: P !== c.path ? "#e0b84f" : void 0 }, children: [
            ue(P, b),
            P !== c.path && "  " + t("(will be changed)")
          ] }),
          C ? /* @__PURE__ */ a("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(De, { api: n, initial: P || b, onPick: (u) => {
              F(u), O(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => O(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => O(!0), children: t("Change folder") }) }),
          P !== c.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !y.trim(), children: t("Save") }),
          /* @__PURE__ */ e(N, { onClick: h, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          g === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: E, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: g }) })
        ] })
      ]
    }
  ) });
}
function Fe(d) {
  const t = se(), { projectKey: n, todos: l, projects: c, home: b, busy: g, run: h, api: f, navigate: _, onBack: y, onPathChange: T, initialTaskId: x } = d, v = c.find((i) => i.path === n), [L, J] = r(!1), P = n === R ? t("Standalone tasks") : (v == null ? void 0 : v.name) ?? n, F = (v == null ? void 0 : v.color) || void 0, [C, O] = r("all"), [$, E] = r("all"), [u, S] = r(!1), [W, p] = r(""), [I, B] = r(""), [H, Y] = r(""), [ee, Z] = r(x ?? null);
  X(() => {
    if (n === R) return;
    let i = !0;
    const A = () => f.get(`${k}/projects/usage?path=${encodeURIComponent(n)}`).then((j) => {
      i && te(j);
    }).catch(() => {
    });
    A();
    const s = setInterval(() => void A(), 3e4);
    return () => {
      i = !1, clearInterval(s);
    };
  }, [f, n]);
  const [G, te] = r(null), [M, oe] = r(""), U = C === "all" ? l : l.filter((i) => i.status === C), Q = (C !== "running" || $ === "all" ? U : $ === "working" ? U.filter((i) => i.live === "working") : U.filter((i) => !!i.live && i.live !== "working")).filter((i) => !M.trim() || i.title.toLowerCase().includes(M.trim().toLowerCase())), q = Q.find((i) => i.id === ee) ?? Q[0] ?? null, re = (i) => {
    i.preventDefault(), !(!W.trim() || g) && h(async () => {
      await f.post(`${k}/todos`, { title: W, description: I, jira_key: H, project: n }), p(""), B(""), Y(""), S(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ a(pe, { children: [
    L && v && /* @__PURE__ */ e(
      ze,
      {
        api: f,
        run: h,
        project: v,
        home: b,
        taskCount: l.length,
        onClose: () => J(!1),
        onMoved: T,
        onDeleted: y
      }
    ),
    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: y, children: t("← All projects") }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: F }, children: [
        v != null && v.icon ? `${v.icon} ` : "",
        P
      ] }),
      n !== R && /* @__PURE__ */ e("span", { className: "muted", children: ue(n, b) }),
      n !== R && G && G.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: G.credits.toFixed(2), sessions: G.sessions }) }),
      n !== R && v && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => J(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ a("div", { className: "pp-layout", children: [
      /* @__PURE__ */ a("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(je, { todos: l }),
        /* @__PURE__ */ e("input", { className: "search", value: M, onChange: (i) => oe(i.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("All"), count: l.length, on: C === "all", color: "#e8e8ea", onClick: () => {
            O("all"), E("all");
          } }),
          xe.map((i) => /* @__PURE__ */ e(
            K,
            {
              label: t(ae[i]),
              count: l.filter((A) => A.status === i).length,
              on: C === i,
              color: ge[i],
              onClick: () => {
                O(i), E("all");
              }
            },
            i
          ))
        ] }),
        C === "running" && /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(K, { label: t("All"), count: U.length, on: $ === "all", color: "#e8e8ea", onClick: () => E("all") }),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Thinking"),
              count: U.filter((i) => i.live === "working").length,
              on: $ === "working",
              color: he.working,
              onClick: () => E("working")
            }
          ),
          /* @__PURE__ */ e(
            K,
            {
              label: t("Waiting for you"),
              count: U.filter((i) => !!i.live && i.live !== "working").length,
              on: $ === "attention",
              color: he.idle,
              onClick: () => E("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(N, { primary: !0, onClick: () => S(!u), children: t(u ? "Close" : "New task") }),
        u && /* @__PURE__ */ a("form", { onSubmit: re, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (i) => p(i.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: I, onChange: (i) => B(i.target.value) })
          ] }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: H, onChange: (i) => Y(i.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !W.trim() || g, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ a("div", { className: "tlist", children: [
          Q.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: l.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          Q.map((i) => /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `tcard${(q == null ? void 0 : q.id) === i.id ? " sel" : ""}`,
              style: { "--accent": F || "#6c9fff" },
              onClick: () => Z(i.id),
              children: [
                /* @__PURE__ */ a("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e("span", { className: "pill", style: { color: ie(i), borderColor: ie(i) }, children: i.live ? t(ce[i.live]) : t(ae[i.status]) }),
                  i.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: i.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: i.title })
              ]
            },
            i.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: q ? /* @__PURE__ */ e(Ke, { todo: q, open: !0, detail: !0, onToggle: () => {
      }, projects: c, busy: g, run: h, api: f, navigate: _ }, q.id) : /* @__PURE__ */ e(Ce, { title: l.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Ke(d) {
  const t = se(), { todo: n, open: l, onToggle: c, projects: b, busy: g, run: h, api: f, navigate: _, detail: y } = d, T = we(), [x, v] = r(!1), [L, J] = r(n.blocked_reason), [P, F] = r(!1), [C, O] = r(n.title), [$, E] = r(n.description), [u, S] = r(n.jira_key), [W, p] = r(n.draft_description || n.description), [I, B] = r(!1), [H, Y] = r(""), [ee, Z] = r(""), [G, te] = r(!1);
  X(() => {
    p(n.draft_description || n.description);
  }, [n.draft_description, n.description]), X(() => {
    const o = (n.status === "done" || n.status === "blocked") && (!n.seen_at || (n.updated_at ?? 0) > n.seen_at);
    y && o && f.post(`${k}/todos/${n.id}/seen`, {}).catch(() => {
    });
  }, [y, n.id, n.status, n.updated_at, n.seen_at, f]);
  const M = (o, z = {}) => h(() => f.post(`${k}/todos/${n.id}/status`, { version: n.version, status: o, ...z }), t("Status updated")), oe = (o) => {
    if (o === "blocked") {
      v(!0);
      return;
    }
    v(!1), M(o);
  }, U = (o) => {
    o.preventDefault(), L.trim() && (v(!1), M("blocked", { reason: L }));
  }, ne = (o) => {
    te(!1), o !== n.project && h(() => f.patch(`${k}/todos/${n.id}`, { version: n.version, project: o }), t("Task moved"));
  }, Q = (o) => {
    o.preventDefault(), !(!C.trim() || g) && h(async () => {
      await f.patch(`${k}/todos/${n.id}`, { version: n.version, title: C, description: $, jira_key: u }), F(!1);
    }, t("Saved"));
  }, q = (o) => {
    o.preventDefault(), !(!H.trim() || g) && h(async () => {
      await f.post(`${k}/todos/${n.id}/notes`, { text: H }), Y("");
    }, t("Note added"));
  }, re = () => {
    const o = W.trim();
    !o || g || (h(() => f.post(`${k}/todos/${n.id}/approve`, { description: o }), t("Description approved")), B(!1));
  }, i = !!n.description && n.status !== "running", [A, s] = r(null);
  X(() => {
    if (!l || !n.launched_session_id) return;
    let o = !0;
    return f.get(`${k}/todos/${n.id}/usage`).then((z) => {
      o && s(z);
    }).catch(() => {
      o && s({ available: !1 });
    }), () => {
      o = !1;
    };
  }, [l, n.id, n.launched_session_id]);
  const [j, w] = r(null);
  X(() => {
    if (!(l || y) || !n.launched_session_id) return;
    let o = !0;
    const z = () => f.get(`${k}/todos/${n.id}/session`).then((de) => {
      o && w(de.turns ?? []);
    }).catch(() => {
      o && w([]);
    });
    z();
    const le = setInterval(() => void z(), 1e4);
    return () => {
      o = !1, clearInterval(le);
    };
  }, [l, y, n.id, n.launched_session_id, n.live, f]);
  const D = b.find((o) => o.path === n.project), V = (D == null ? void 0 : D.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ a("div", { className: "row", children: [
    !y && /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: c,
          style: { color: ie(n), borderColor: ie(n), background: "transparent", cursor: "pointer" },
          children: n.live ? t(ce[n.live]) : t(ae[n.status])
        }
      ),
      /* @__PURE__ */ e("span", { className: "title", onClick: c, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: n.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: c,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: n.summary ? t("Summary: {summary}", { summary: n.summary }) : n.description ? n.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (D == null ? void 0 : D.color) || "#aab0bb", borderColor: (D == null ? void 0 : D.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        D != null && D.icon ? `${D.icon} ` : "",
        V
      ] }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => _(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: c, children: t(l ? "collapse" : "details") })
    ] }),
    y && /* @__PURE__ */ a("div", { className: "detail-head", children: [
      /* @__PURE__ */ e("span", { children: n.title }),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          style: { marginLeft: "auto" },
          onClick: () => _(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      )
    ] }),
    (l || y) && /* @__PURE__ */ a("div", { className: "fold", children: [
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        n.live && /* @__PURE__ */ a("div", { style: { color: he[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(ce[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: xe.map((o) => /* @__PURE__ */ e(
          K,
          {
            label: t(ae[o]),
            on: n.status === o,
            color: ge[o],
            disabled: g,
            onClick: () => oe(o)
          },
          o
        )) }),
        x && /* @__PURE__ */ a("form", { onSubmit: U, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: L,
              onChange: (o) => J(o.target.value)
            }
          ),
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !L.trim() || g, children: t("Block") }),
          /* @__PURE__ */ e(N, { onClick: () => v(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(K, { label: t("Standalone tasks"), on: n.project === R, disabled: g, onClick: () => ne(R) }),
          b.map((o) => /* @__PURE__ */ e(K, { label: o.name, on: n.project === o.path, disabled: g, onClick: () => ne(o.path) }, o.path)),
          !G && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => te(!0), children: t("move…") })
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
            onFocus: (o) => o.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { onClick: () => {
          var o;
          (o = navigator.clipboard) == null || o.writeText(n.summary), T(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        P ? /* @__PURE__ */ a("form", { onSubmit: Q, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: C, onChange: (o) => O(o.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: $, onChange: (o) => E(o.target.value) }),
          /* @__PURE__ */ e("input", { value: u, onChange: (o) => S(o.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !C.trim() || g, children: t("Save") }),
            /* @__PURE__ */ e(N, { onClick: () => F(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ a(pe, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description || t("Not approved yet") }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            O(n.title), E(n.description), S(n.jira_key), F(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || I ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: W, onChange: (o) => p(o.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { onClick: () => void h(() => f.post(`${k}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: g, children: t("Generate") }),
          /* @__PURE__ */ e(N, { primary: !0, onClick: re, disabled: g || !W.trim(), children: t("Approve description") }),
          I && /* @__PURE__ */ e(N, { onClick: () => B(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        p(n.description), B(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (n.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (n.notes ?? []).map((o) => /* @__PURE__ */ a("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ a("span", { className: "muted", children: [
            new Date(o.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: o.text })
        ] }, o.at)),
        /* @__PURE__ */ a("form", { onSubmit: q, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: H, onChange: (o) => Y(o.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", disabled: !H.trim() || g, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ a("span", { style: { color: he[n.live] }, children: [
            "● ",
            t(ce[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ae[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => _(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ a("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { children: t("Earlier launches:") }),
          (n.sessions ?? []).slice(0, -1).reverse().map((o) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "link",
              onClick: () => _(`/chat?sid=${encodeURIComponent(o.key)}`),
              children: new Date(o.at * 1e3).toLocaleString()
            },
            o.key
          ))
        ] }),
        j && j.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        (j ?? []).slice(-3).map((o, z) => /* @__PURE__ */ a("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: o.time ? new Date(o.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: o.prompt }),
          o.reply && /* @__PURE__ */ e("div", { className: "ta", children: o.reply })
        ] }, z))
      ] }),
      n.launched_session_id && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        A != null && A.available ? /* @__PURE__ */ a("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (A.credits ?? 0).toFixed(2),
            turns: A.turns ?? 0,
            steps: A.steps ?? 0,
            minutes: Math.round((A.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (A.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(A ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            N,
            {
              primary: !0,
              disabled: g || !i,
              onClick: () => void h(() => f.post(`${k}/todos/${n.id}/launch`, {}), t("Session launched")),
              children: t("Launch in a new session")
            }
          ),
          !n.description && /* @__PURE__ */ e("span", { className: "muted", children: t("approve the description first") })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: ee, onChange: (o) => Z(o.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            N,
            {
              disabled: g || !ee,
              onClick: () => void h(() => f.post(`${k}/todos/${n.id}/schedule`, { at: ee || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ a(pe, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void h(() => f.post(`${k}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void h(() => f.del(`${k}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  He as default
};
