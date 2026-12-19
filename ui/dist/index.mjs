import { jsx as e, jsxs as o, Fragment as re } from "react/jsx-runtime";
import { useAppApi as je, useNotify as ve, useNavigate as De } from "@kirocrew/app-sdk";
import { Btn as N, EmptyState as ye } from "@kirocrew/app-sdk/ui";
import { createContext as Te, useContext as Pe, useState as i, useCallback as ue, useEffect as X, useMemo as Ie } from "react";
const $e = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], We = {
  uk: {
    "Spent: {credits} credits in {sessions} sessions": "Витрата: {credits} credits у {sessions} сесіях",
    "Earlier launches:": "Попередні запуски:",
    Tasks: "Завдання",
    "Tasks waiting for you": "Завдання, що чекають на вас",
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
    "Tasks waiting for you": "Задачи, которые ждут вас",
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
function ke(l, t, n) {
  const r = l === "en" ? void 0 : We[l];
  let c = (r == null ? void 0 : r[t]) ?? t;
  if (n) for (const [u, g] of Object.entries(n)) c = c.split(`{${u}}`).join(String(g));
  return c;
}
const xe = Te({ lang: "en", t: (l, t) => ke("en", l, t) });
function te() {
  return Pe(xe).t;
}
const C = "/api/apps/task-dashboard", E = "", be = ["open", "running", "done", "blocked", "cancelled"], ee = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, pe = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ie = {
  working: "Thinking",
  approval: "Waiting for approval",
  question: "Agent asked a question",
  idle: "Waiting for you"
}, le = { working: "#6c9fff", approval: "#b58cff", question: "#e0b84f", idle: "#4fd1c5" }, me = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], ge = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], he = "tdb.lastProject", _e = `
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
function oe(l) {
  return l.live ? le[l.live] : pe[l.status];
}
function fe(l) {
  return l instanceof Error ? l.message : String(l);
}
function de(l, t) {
  return l ? t && l === t ? "~" : t && l.startsWith(t + "/") ? "~" + l.slice(t.length) : l : "";
}
function z(l) {
  const t = l.on ? { background: l.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ o("button", { type: "button", className: `chip${l.on ? " on" : ""}`, style: t, disabled: l.disabled, onClick: l.onClick, children: [
    l.label,
    l.count !== void 0 ? ` ${l.count}` : ""
  ] });
}
function we({ todos: l }) {
  const t = te(), n = l.length, r = l.filter((u) => u.status === "done").length, c = n ? Math.round(r / n * 100) : 0;
  return /* @__PURE__ */ o("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${c}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: r, total: n }) })
  ] });
}
function Le({ todos: l }) {
  const t = te(), n = be.map((r) => ({ s: r, n: l.filter((c) => c.status === r).length })).filter((r) => r.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: r, n: c }) => /* @__PURE__ */ o("span", { style: { color: pe[r] }, children: [
    "● ",
    c,
    " ",
    t(ee[r]).toLowerCase()
  ] }, r)) });
}
function Ue() {
  const [l, t] = i("en"), n = (d, W) => ke(l, d, W), r = je(), c = ve(), u = De(), [g, m] = i([]), [f, j] = i([]), [k, S] = i(""), [w, v] = i(() => {
    try {
      return localStorage.getItem(he);
    } catch {
      return null;
    }
  }), [I, K] = i(!1), [P, _] = i(null), x = ue((d) => {
    v(d);
    try {
      d === null ? localStorage.removeItem(he) : localStorage.setItem(he, d);
    } catch {
    }
  }, []);
  X(() => {
    I && w && w !== E && !f.some((d) => d.path === w) && x(null);
  }, [I, w, f, x]);
  const [O, L] = i(null), [D, p] = i(!1), $ = ue(async () => {
    try {
      const d = await r.get(`${C}/todos`);
      m(d.todos), j(d.projects), S(d.home), L(null), K(!0), d.language && t(d.language);
    } catch (d) {
      L(fe(d));
    }
  }, [r]);
  X(() => {
    $();
    const d = setInterval(() => void $(), 5e3);
    return () => clearInterval(d);
  }, [$]);
  const T = async (d, W) => {
    p(!0);
    try {
      await d(), W && c(W, { type: "success" }), await $();
    } catch (R) {
      c(fe(R), { type: "error" });
    } finally {
      p(!1);
    }
  };
  return /* @__PURE__ */ e(xe.Provider, { value: { lang: l, t: n }, children: /* @__PURE__ */ o("div", { className: "tdb", style: { padding: "4px 24px 24px", display: "grid", gap: 16, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: _e }),
    /* @__PURE__ */ o("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ e("span", { style: { fontSize: 22, fontWeight: 650, letterSpacing: "-0.01em" }, children: "Task Dashboard" }),
      /* @__PURE__ */ o("span", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
        /* @__PURE__ */ e("select", { value: l, onChange: (d) => {
          const W = d.target.value;
          t(W), T(() => r.put(`${C}/settings`, { language: W }));
        }, children: $e.map((d) => /* @__PURE__ */ e("option", { value: d.code, children: d.label }, d.code)) })
      ] })
    ] }),
    O && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: O }) }),
    w === null ? /* @__PURE__ */ e(
      Ee,
      {
        todos: g,
        projects: f,
        home: k,
        busy: D,
        run: T,
        api: r,
        onOpen: x,
        onOpenTask: (d, W) => {
          _({ key: d, id: W }), x(d);
        }
      }
    ) : /* @__PURE__ */ e(
      Ae,
      {
        projectKey: w,
        todos: g.filter((d) => d.project === w),
        projects: f,
        home: k,
        busy: D,
        run: T,
        onPathChange: x,
        api: r,
        navigate: u,
        onBack: () => {
          _(null), x(null);
        },
        initialTaskId: P && P.key === w ? P.id : null
      },
      w
    )
  ] }) });
}
function Ce(l) {
  const t = te(), { api: n, onPick: r, initial: c } = l, [u, g] = i(null), [m, f] = i(""), j = ue(async (S) => {
    try {
      const w = await n.get(`${C}/dirs${S ? `?path=${encodeURIComponent(S)}` : ""}`);
      g(w), f("");
    } catch (w) {
      f(fe(w));
    }
  }, [n]);
  if (X(() => {
    j(c || void 0);
  }, [j, c]), !u) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const k = u.path.replace(u.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ o("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(u.home), children: t("home") }),
      k.map((S, w) => {
        const v = u.home + "/" + k.slice(0, w + 1).join("/");
        return /* @__PURE__ */ o("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void j(v), children: S })
        ] }, v);
      })
    ] }),
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      u.parent && /* @__PURE__ */ e(z, { label: t("↑ up"), onClick: () => void j(u.parent) }),
      u.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      u.dirs.map((S) => /* @__PURE__ */ e(z, { label: `📁 ${S}`, onClick: () => void j(u.path + "/" + S) }, S))
    ] }),
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => r(u.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: de(u.path, u.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function Ee(l) {
  const t = te(), { todos: n, projects: r, home: c, busy: u, run: g, api: m, onOpen: f, onOpenTask: j } = l, [k, S] = i(null), [w, v] = i(null), [I, K] = i(""), P = (a, b) => {
    const y = r.map((h) => h.path), A = y.indexOf(a), Y = y.indexOf(b);
    A < 0 || Y < 0 || A === Y || (y.splice(A, 1), y.splice(Y, 0, a), g(() => m.put(`${C}/projects/order`, { paths: y })));
  }, [_, x] = i("none"), [O, L] = i(""), [D, p] = i(""), [$, T] = i(!1), [d, W] = i(me[0]), [R, q] = i(ge[0]), [B, G] = i(""), [ne, J] = i(""), [Z, H] = i(""), [M, F] = i(E), ae = Ie(() => [
    { key: E, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((a) => a.project === E) },
    ...r.map((a) => ({ key: a.path, name: a.name, path: a.path, color: a.color, icon: a.icon, todos: n.filter((b) => b.project === a.path) }))
  ], [n, r, t]), Q = (a) => {
    a.preventDefault(), !(!D || u) && g(async () => {
      await m.post(`${C}/projects`, { name: O, path: D, color: d, icon: R }), L(""), p(""), x("none");
    }, t("Project created"));
  }, U = (a) => {
    a.preventDefault(), !(!B.trim() || u) && g(async () => {
      await m.post(`${C}/todos`, { title: B, description: ne, project: M, jira_key: Z }), G(""), J(""), H(""), x("none");
    }, t("Task created"));
  }, se = ae.filter((a) => {
    const b = I.trim().toLowerCase();
    return !b || a.name.toLowerCase().includes(b) || a.path.toLowerCase().includes(b);
  });
  return /* @__PURE__ */ o(re, { children: [
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(N, { primary: !0, onClick: () => {
        T(!1), x(_ === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(N, { onClick: () => x(_ === "task" ? "none" : "task"), children: t("New task") }),
      /* @__PURE__ */ e(
        "input",
        {
          className: "search",
          style: { marginLeft: "auto", maxWidth: 320 },
          value: I,
          onChange: (a) => K(a.target.value),
          placeholder: t("Search projects…")
        }
      )
    ] }),
    (() => {
      const a = (h) => {
        var ce;
        return h === E ? t("Standalone tasks") : ((ce = r.find((s) => s.path === h)) == null ? void 0 : ce.name) ?? h;
      }, b = n.filter((h) => !!h.live && h.live !== "working"), y = I.trim().toLowerCase(), A = y ? n.filter((h) => h.title.toLowerCase().includes(y)) : [], Y = (h) => /* @__PURE__ */ o("button", { type: "button", className: "taskline", onClick: () => j(h.project, h.id), children: [
        /* @__PURE__ */ e("span", { className: "pill", style: { color: oe(h), borderColor: oe(h) }, children: h.live ? t(ie[h.live]) : t(ee[h.status]) }),
        /* @__PURE__ */ e("span", { className: "tl-title", children: h.title }),
        /* @__PURE__ */ e("span", { className: "muted", children: a(h.project) })
      ] }, h.id);
      return /* @__PURE__ */ o(re, { children: [
        b.length > 0 && !y && /* @__PURE__ */ o("div", { className: "panel waiting", children: [
          /* @__PURE__ */ o("div", { className: "label", children: [
            t("Tasks waiting for you"),
            " · ",
            b.length
          ] }),
          b.map(Y)
        ] }),
        y && /* @__PURE__ */ o("div", { className: "panel waiting", children: [
          /* @__PURE__ */ o("div", { className: "label", children: [
            t("Tasks"),
            " · ",
            A.length
          ] }),
          A.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("No tasks with this status") }) : A.map(Y)
        ] })
      ] });
    })(),
    _ === "project" && /* @__PURE__ */ o("form", { onSubmit: Q, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: O, onChange: (a) => L(a.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          me.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => W(a),
              "aria-label": a,
              style: { width: 22, height: 22, borderRadius: 11, background: a, border: d === a ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            a
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          ge.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => q(a),
              style: { fontSize: 18, background: R === a ? "#262a33" : "transparent", border: "1px solid " + (R === a ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: a
            },
            a
          ))
        ] })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        D && !$ ? /* @__PURE__ */ o("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: de(D, c) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => T(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(Ce, { api: m, initial: c, onPick: (a) => {
          p(a), T(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !D || u, children: t("Create project") }) })
    ] }),
    _ === "task" && /* @__PURE__ */ o("form", { onSubmit: U, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: B, onChange: (a) => G(a.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(z, { label: t("Standalone tasks"), on: M === E, onClick: () => F(E) }),
          r.map((a) => /* @__PURE__ */ e(z, { label: a.name, on: M === a.path, onClick: () => F(a.path) }, a.path))
        ] })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: ne, onChange: (a) => J(a.target.value) })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: Z, onChange: (a) => H(a.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !B.trim() || u, children: t("Create task") }) })
    ] }),
    ae.length === 0 && /* @__PURE__ */ e(ye, { title: t("No projects yet") }),
    r.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: se.map((a) => {
      const b = a.key !== E;
      return /* @__PURE__ */ o(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: b,
          className: `card glow${a.key === E ? " dashed" : ""}${k === a.key ? " dragging" : ""}${w === a.key && k && k !== a.key ? " drop" : ""}`,
          style: { "--c": a.color || "#6f7581" },
          onDragStart: b ? (y) => {
            S(a.key), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", a.key);
          } : void 0,
          onDragOver: b && k ? (y) => {
            y.preventDefault(), v(a.key);
          } : void 0,
          onDragLeave: () => v((y) => y === a.key ? null : y),
          onDrop: b && k ? (y) => {
            y.preventDefault();
            const A = k;
            S(null), v(null), P(A, a.key);
          } : void 0,
          onDragEnd: () => {
            S(null), v(null);
          },
          onClick: () => f(a.key),
          onKeyDown: (y) => {
            y.key === "Enter" && f(a.key);
          },
          children: [
            /* @__PURE__ */ o("div", { children: [
              /* @__PURE__ */ o("div", { style: { fontSize: 16, fontWeight: 600, color: a.color || void 0 }, children: [
                a.icon ? `${a.icon} ` : "",
                a.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: a.path ? de(a.path, c) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(we, { todos: a.todos }),
            /* @__PURE__ */ e(Le, { todos: a.todos })
          ]
        },
        a.key || "standalone"
      );
    }) })
  ] });
}
function Oe(l) {
  const t = te(), { api: n, run: r, project: c, home: u, taskCount: g, onClose: m, onMoved: f, onDeleted: j } = l, [k, S] = i(c.name), [w, v] = i(c.color), [I, K] = i(c.icon), [P, _] = i(c.path), [x, O] = i(!1);
  X(() => {
    const p = ($) => {
      $.key === "Escape" && m();
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [m]);
  const L = (p) => {
    if (p.preventDefault(), !k.trim()) return;
    const $ = { name: k.trim(), color: w, icon: I }, T = P !== c.path;
    T && ($.path = P), r(async () => {
      await n.patch(`${C}/projects?path=${encodeURIComponent(c.path)}`, $), m(), T && f(P);
    }, t("Settings saved"));
  }, D = () => {
    g > 0 || !window.confirm(t("Delete project “{name}”?", { name: c.name })) || r(async () => {
      await n.del(`${C}/projects?path=${encodeURIComponent(c.path)}`), m(), j();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ o(
    "form",
    {
      onClick: (p) => p.stopPropagation(),
      onSubmit: L,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ o("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: k, onChange: (p) => S(p.target.value) })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            me.map((p) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => v(p),
                "aria-label": p,
                style: { width: 22, height: 22, borderRadius: 11, background: p, border: w === p ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              p
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            ge.map((p) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => K(p),
                style: { fontSize: 18, background: I === p ? "#262a33" : "transparent", border: "1px solid " + (I === p ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: p
              },
              p
            ))
          ] })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ o("div", { className: "muted", style: { wordBreak: "break-all", color: P !== c.path ? "#e0b84f" : void 0 }, children: [
            de(P, u),
            P !== c.path && "  " + t("(will be changed)")
          ] }),
          x ? /* @__PURE__ */ o("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(Ce, { api: n, initial: P || u, onPick: (p) => {
              _(p), O(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => O(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(N, { onClick: () => O(!0), children: t("Change folder") }) }),
          P !== c.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !k.trim(), children: t("Save") }),
          /* @__PURE__ */ e(N, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          g === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: D, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: g }) })
        ] })
      ]
    }
  ) });
}
function Ae(l) {
  const t = te(), { projectKey: n, todos: r, projects: c, home: u, busy: g, run: m, api: f, navigate: j, onBack: k, onPathChange: S, initialTaskId: w } = l, v = c.find((a) => a.path === n), [I, K] = i(!1), P = n === E ? t("Standalone tasks") : (v == null ? void 0 : v.name) ?? n, _ = (v == null ? void 0 : v.color) || void 0, [x, O] = i("all"), [L, D] = i("all"), [p, $] = i(!1), [T, d] = i(""), [W, R] = i(""), [q, B] = i(""), [G, ne] = i(w ?? null);
  X(() => {
    if (n === E) return;
    let a = !0;
    const b = () => f.get(`${C}/projects/usage?path=${encodeURIComponent(n)}`).then((A) => {
      a && Z(A);
    }).catch(() => {
    });
    b();
    const y = setInterval(() => void b(), 3e4);
    return () => {
      a = !1, clearInterval(y);
    };
  }, [f, n]);
  const [J, Z] = i(null), [H, M] = i(""), F = x === "all" ? r : r.filter((a) => a.status === x), Q = (x !== "running" || L === "all" ? F : L === "working" ? F.filter((a) => a.live === "working") : F.filter((a) => !!a.live && a.live !== "working")).filter((a) => !H.trim() || a.title.toLowerCase().includes(H.trim().toLowerCase())), U = Q.find((a) => a.id === G) ?? Q[0] ?? null, se = (a) => {
    a.preventDefault(), !(!T.trim() || g) && m(async () => {
      await f.post(`${C}/todos`, { title: T, description: W, jira_key: q, project: n }), d(""), R(""), B(""), $(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ o(re, { children: [
    I && v && /* @__PURE__ */ e(
      Oe,
      {
        api: f,
        run: m,
        project: v,
        home: u,
        taskCount: r.length,
        onClose: () => K(!1),
        onMoved: S,
        onDeleted: k
      }
    ),
    /* @__PURE__ */ o("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: k, children: t("← All projects") }),
      /* @__PURE__ */ o("span", { style: { fontSize: 20, fontWeight: 600, color: _ }, children: [
        v != null && v.icon ? `${v.icon} ` : "",
        P
      ] }),
      n !== E && /* @__PURE__ */ e("span", { className: "muted", children: de(n, u) }),
      n !== E && J && J.sessions > 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("Spent: {credits} credits in {sessions} sessions", { credits: J.credits.toFixed(2), sessions: J.sessions }) }),
      n !== E && v && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => K(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ o("div", { className: "pp-layout", children: [
      /* @__PURE__ */ o("aside", { className: "pp-side", children: [
        /* @__PURE__ */ e(we, { todos: r }),
        /* @__PURE__ */ e("input", { className: "search", value: H, onChange: (a) => M(a.target.value), placeholder: t("Search tasks…") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(z, { label: t("All"), count: r.length, on: x === "all", color: "#e8e8ea", onClick: () => {
            O("all"), D("all");
          } }),
          be.map((a) => /* @__PURE__ */ e(
            z,
            {
              label: t(ee[a]),
              count: r.filter((b) => b.status === a).length,
              on: x === a,
              color: pe[a],
              onClick: () => {
                O(a), D("all");
              }
            },
            a
          ))
        ] }),
        x === "running" && /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("Session state:") }),
          /* @__PURE__ */ e(z, { label: t("All"), count: F.length, on: L === "all", color: "#e8e8ea", onClick: () => D("all") }),
          /* @__PURE__ */ e(
            z,
            {
              label: t("Thinking"),
              count: F.filter((a) => a.live === "working").length,
              on: L === "working",
              color: le.working,
              onClick: () => D("working")
            }
          ),
          /* @__PURE__ */ e(
            z,
            {
              label: t("Waiting for you"),
              count: F.filter((a) => !!a.live && a.live !== "working").length,
              on: L === "attention",
              color: le.idle,
              onClick: () => D("attention")
            }
          )
        ] }),
        /* @__PURE__ */ e(N, { primary: !0, onClick: () => $(!p), children: t(p ? "Close" : "New task") }),
        p && /* @__PURE__ */ o("form", { onSubmit: se, className: "panel", style: { display: "grid", gap: 12 }, children: [
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
            /* @__PURE__ */ e("input", { autoFocus: !0, value: T, onChange: (a) => d(a.target.value), placeholder: t("What needs to be done") })
          ] }),
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
            /* @__PURE__ */ e("textarea", { rows: 3, value: W, onChange: (a) => R(a.target.value) })
          ] }),
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
            /* @__PURE__ */ e("input", { value: q, onChange: (a) => B(a.target.value), placeholder: t("IDA-1234 (optional)") })
          ] }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !T.trim() || g, children: t("Create task") }) })
        ] }),
        /* @__PURE__ */ o("div", { className: "tlist", children: [
          Q.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: r.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
          Q.map((a) => /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              className: `tcard${(U == null ? void 0 : U.id) === a.id ? " sel" : ""}`,
              style: { "--accent": _ || "#6c9fff" },
              onClick: () => ne(a.id),
              children: [
                /* @__PURE__ */ o("span", { className: "tc-top", children: [
                  /* @__PURE__ */ e("span", { className: "pill", style: { color: oe(a), borderColor: oe(a) }, children: a.live ? t(ie[a.live]) : t(ee[a.status]) }),
                  a.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: a.jira_key })
                ] }),
                /* @__PURE__ */ e("span", { className: "tc-title", children: a.title })
              ]
            },
            a.id
          ))
        ] })
      ] }),
      /* @__PURE__ */ e("section", { className: "pp-main", children: U ? /* @__PURE__ */ e(Re, { todo: U, open: !0, detail: !0, onToggle: () => {
      }, projects: c, busy: g, run: m, api: f, navigate: j }, U.id) : /* @__PURE__ */ e(ye, { title: r.length === 0 ? t("No tasks yet") : t("No tasks with this status") }) })
    ] })
  ] });
}
function Re(l) {
  const t = te(), { todo: n, open: r, onToggle: c, projects: u, busy: g, run: m, api: f, navigate: j, detail: k } = l, S = ve(), [w, v] = i(!1), [I, K] = i(n.blocked_reason), [P, _] = i(!1), [x, O] = i(n.title), [L, D] = i(n.description), [p, $] = i(n.jira_key), [T, d] = i(n.draft_description || n.description), [W, R] = i(!1), [q, B] = i(""), [G, ne] = i(""), [J, Z] = i(!1);
  X(() => {
    d(n.draft_description || n.description);
  }, [n.draft_description, n.description]);
  const H = (s, V = {}) => m(() => f.post(`${C}/todos/${n.id}/status`, { version: n.version, status: s, ...V }), t("Status updated")), M = (s) => {
    if (s === "blocked") {
      v(!0);
      return;
    }
    v(!1), H(s);
  }, F = (s) => {
    s.preventDefault(), I.trim() && (v(!1), H("blocked", { reason: I }));
  }, ae = (s) => {
    Z(!1), s !== n.project && m(() => f.patch(`${C}/todos/${n.id}`, { version: n.version, project: s }), t("Task moved"));
  }, Q = (s) => {
    s.preventDefault(), !(!x.trim() || g) && m(async () => {
      await f.patch(`${C}/todos/${n.id}`, { version: n.version, title: x, description: L, jira_key: p }), _(!1);
    }, t("Saved"));
  }, U = (s) => {
    s.preventDefault(), !(!q.trim() || g) && m(async () => {
      await f.post(`${C}/todos/${n.id}/notes`, { text: q }), B("");
    }, t("Note added"));
  }, se = () => {
    const s = T.trim();
    !s || g || (m(() => f.post(`${C}/todos/${n.id}/approve`, { description: s }), t("Description approved")), R(!1));
  }, a = !!n.description && n.status !== "running", [b, y] = i(null);
  X(() => {
    if (!r || !n.launched_session_id) return;
    let s = !0;
    return f.get(`${C}/todos/${n.id}/usage`).then((V) => {
      s && y(V);
    }).catch(() => {
      s && y({ available: !1 });
    }), () => {
      s = !1;
    };
  }, [r, n.id, n.launched_session_id]);
  const [A, Y] = i(null);
  X(() => {
    if (!(r || k) || !n.launched_session_id) return;
    let s = !0;
    const V = () => f.get(`${C}/todos/${n.id}/session`).then((Se) => {
      s && Y(Se.turns ?? []);
    }).catch(() => {
      s && Y([]);
    });
    V();
    const Ne = setInterval(() => void V(), 1e4);
    return () => {
      s = !1, clearInterval(Ne);
    };
  }, [r, k, n.id, n.launched_session_id, n.live, f]);
  const h = u.find((s) => s.path === n.project), ce = (h == null ? void 0 : h.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ o("div", { className: "row", children: [
    !k && /* @__PURE__ */ o("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: c,
          style: { color: oe(n), borderColor: oe(n), background: "transparent", cursor: "pointer" },
          children: n.live ? t(ie[n.live]) : t(ee[n.status])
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
      /* @__PURE__ */ o("span", { className: "pill", style: { color: (h == null ? void 0 : h.color) || "#aab0bb", borderColor: (h == null ? void 0 : h.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        h != null && h.icon ? `${h.icon} ` : "",
        ce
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
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: c, children: t(r ? "collapse" : "details") })
    ] }),
    k && /* @__PURE__ */ o("div", { className: "detail-head", children: [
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
    (r || k) && /* @__PURE__ */ o("div", { className: "fold", children: [
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        n.live && /* @__PURE__ */ o("div", { style: { color: le[n.live], fontSize: 13 }, children: [
          t("Session:"),
          " ",
          t(ie[n.live])
        ] }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: be.map((s) => /* @__PURE__ */ e(
          z,
          {
            label: t(ee[s]),
            on: n.status === s,
            color: pe[s],
            disabled: g,
            onClick: () => M(s)
          },
          s
        )) }),
        w && /* @__PURE__ */ o("form", { onSubmit: F, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: I,
              onChange: (s) => K(s.target.value)
            }
          ),
          /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !I.trim() || g, children: t("Block") }),
          /* @__PURE__ */ e(N, { onClick: () => v(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(z, { label: t("Standalone tasks"), on: n.project === E, disabled: g, onClick: () => ae(E) }),
          u.map((s) => /* @__PURE__ */ e(z, { label: s.name, on: n.project === s.path, disabled: g, onClick: () => ae(s.path) }, s.path)),
          !J && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => Z(!0), children: t("move…") })
        ] })
      ] }),
      n.summary && /* @__PURE__ */ o("div", { className: "section", children: [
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
          (s = navigator.clipboard) == null || s.writeText(n.summary), S(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        P ? /* @__PURE__ */ o("form", { onSubmit: Q, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: x, onChange: (s) => O(s.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: L, onChange: (s) => D(s.target.value) }),
          /* @__PURE__ */ e("input", { value: p, onChange: (s) => $(s.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(N, { primary: !0, type: "submit", disabled: !x.trim() || g, children: t("Save") }),
            /* @__PURE__ */ e(N, { onClick: () => _(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ o(re, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description || t("Not approved yet") }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            O(n.title), D(n.description), $(n.jira_key), _(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || W ? /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: T, onChange: (s) => d(s.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(N, { onClick: () => void m(() => f.post(`${C}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: g, children: t("Generate") }),
          /* @__PURE__ */ e(N, { primary: !0, onClick: se, disabled: g || !T.trim(), children: t("Approve description") }),
          W && /* @__PURE__ */ e(N, { onClick: () => R(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        d(n.description), R(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (n.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (n.notes ?? []).map((s) => /* @__PURE__ */ o("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ o("span", { className: "muted", children: [
            new Date(s.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: s.text })
        ] }, s.at)),
        /* @__PURE__ */ o("form", { onSubmit: U, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: q, onChange: (s) => B(s.target.value) }),
          /* @__PURE__ */ e(N, { type: "submit", disabled: !q.trim() || g, children: t("Add") })
        ] })
      ] }),
      n.launched_session_id && /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Session") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          n.live ? /* @__PURE__ */ o("span", { style: { color: le[n.live] }, children: [
            "● ",
            t(ie[n.live])
          ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(ee[n.status]) }),
          /* @__PURE__ */ e("button", { type: "button", className: "sessbtn", onClick: () => j(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`), children: t("Open session →") })
        ] }),
        (n.sessions ?? []).length > 1 && /* @__PURE__ */ o("div", { className: "muted", style: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }, children: [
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
        A && A.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no transcript yet") }),
        (A ?? []).slice(-3).map((s, V) => /* @__PURE__ */ o("div", { className: "turn", children: [
          /* @__PURE__ */ e("div", { className: "muted", children: s.time ? new Date(s.time * 1e3).toLocaleString() : "" }),
          /* @__PURE__ */ e("div", { className: "tq", children: s.prompt }),
          s.reply && /* @__PURE__ */ e("div", { className: "ta", children: s.reply })
        ] }, V))
      ] }),
      n.launched_session_id && /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Usage") }),
        b != null && b.available ? /* @__PURE__ */ o("div", { className: "muted", style: { lineHeight: 1.6 }, children: [
          t("{credits} credits · {turns} turns · {steps} steps · {minutes} min", {
            credits: (b.credits ?? 0).toFixed(2),
            turns: b.turns ?? 0,
            steps: b.steps ?? 0,
            minutes: Math.round((b.duration_ms ?? 0) / 6e4)
          }),
          /* @__PURE__ */ e("div", { children: t("context ≈ {tokens} tokens (estimate)", { tokens: (b.context_tokens ?? 0).toLocaleString() }) }),
          /* @__PURE__ */ e("div", { children: t("Credits are KiroCrew units, not tokens.") })
        ] }) : /* @__PURE__ */ e("span", { className: "muted", children: t(b ? "no usage data for this session" : "loading…") })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            N,
            {
              primary: !0,
              disabled: g || !a,
              onClick: () => void m(() => f.post(`${C}/todos/${n.id}/launch`, {}), t("Session launched")),
              children: t("Launch in a new session")
            }
          ),
          !n.description && /* @__PURE__ */ e("span", { className: "muted", children: t("approve the description first") })
        ] }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: G, onChange: (s) => ne(s.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            N,
            {
              disabled: g || !G,
              onClick: () => void m(() => f.post(`${C}/todos/${n.id}/schedule`, { at: G || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ o(re, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => f.post(`${C}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => f.del(`${C}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  Ue as default
};
