import { jsx as e, jsxs as o, Fragment as M } from "react/jsx-runtime";
import { useAppApi as ge, useNotify as de, useNavigate as be } from "@kirocrew/app-sdk";
import { PageHeader as ye, Btn as v, EmptyState as ce } from "@kirocrew/app-sdk/ui";
import { createContext as ve, useContext as ke, useState as s, useCallback as oe, useEffect as Q, useMemo as xe } from "react";
const we = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "ru", label: "Русский" }
], Ce = {
  uk: {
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
    "Running in a session": "Виконується в сесії",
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
    Language: "Мова",
    "Task Dashboard": "Task Dashboard"
  },
  ru: {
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
    "Running in a session": "В работе в сессии",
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
    Language: "Язык",
    "Task Dashboard": "Task Dashboard"
  }
};
function pe(l, t, n) {
  const i = l === "en" ? void 0 : Ce[l];
  let p = (i == null ? void 0 : i[t]) ?? t;
  if (n) for (const [u, f] of Object.entries(n)) p = p.split(`{${u}}`).join(String(f));
  return p;
}
const he = ve({ lang: "en", t: (l, t) => pe("en", l, t) });
function H() {
  return ke(he).t;
}
const N = "/api/apps/task-dashboard", O = "", le = ["open", "running", "done", "blocked", "cancelled"], ee = {
  open: "Open",
  running: "In progress",
  done: "Done",
  blocked: "Blocked",
  cancelled: "Cancelled"
}, q = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, re = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], se = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], ae = "tdb.lastProject", Ne = `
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
`;
function ie(l) {
  return l instanceof Error ? l.message : String(l);
}
function V(l, t) {
  return l ? t && l === t ? "~" : t && l.startsWith(t + "/") ? "~" + l.slice(t.length) : l : "";
}
function F(l) {
  const t = l.on ? { background: l.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ o("button", { type: "button", className: `chip${l.on ? " on" : ""}`, style: t, disabled: l.disabled, onClick: l.onClick, children: [
    l.label,
    l.count !== void 0 ? ` ${l.count}` : ""
  ] });
}
function ue({ todos: l }) {
  const t = H(), n = l.length, i = l.filter((u) => u.status === "done").length, p = n ? Math.round(i / n * 100) : 0;
  return /* @__PURE__ */ o("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${p}%` } }) }),
    /* @__PURE__ */ e("div", { className: "muted", children: t("{done} of {total} done", { done: i, total: n }) })
  ] });
}
function Se({ todos: l }) {
  const t = H(), n = le.map((i) => ({ s: i, n: l.filter((p) => p.status === i).length })).filter((i) => i.n > 0);
  return n.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: t("no tasks") }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: n.map(({ s: i, n: p }) => /* @__PURE__ */ o("span", { style: { color: q[i] }, children: [
    "● ",
    p,
    " ",
    t(ee[i]).toLowerCase()
  ] }, i)) });
}
function We() {
  const [l, t] = s("en"), n = (c, x) => pe(l, c, x), i = ge(), p = de(), u = be(), [f, m] = s([]), [b, k] = s([]), [w, S] = s(""), [d, E] = s(() => {
    try {
      return localStorage.getItem(ae);
    } catch {
      return null;
    }
  }), [T, W] = s(!1), y = oe((c) => {
    E(c);
    try {
      c === null ? localStorage.removeItem(ae) : localStorage.setItem(ae, c);
    } catch {
    }
  }, []);
  Q(() => {
    T && d && d !== O && !b.some((c) => c.path === d) && y(null);
  }, [T, d, b, y]);
  const [D, $] = s(null), [I, A] = s(!1), j = oe(async () => {
    try {
      const c = await i.get(`${N}/todos`);
      m(c.todos), k(c.projects), S(c.home), $(null), W(!0), c.language && t(c.language);
    } catch (c) {
      $(ie(c));
    }
  }, [i]);
  Q(() => {
    j();
    const c = setInterval(() => void j(), 5e3);
    return () => clearInterval(c);
  }, [j]);
  const h = async (c, x) => {
    A(!0);
    try {
      await c(), x && p(x, { type: "success" }), await j();
    } catch (z) {
      p(ie(z), { type: "error" });
    } finally {
      A(!1);
    }
  };
  return /* @__PURE__ */ e(he.Provider, { value: { lang: l, t: n }, children: /* @__PURE__ */ o("div", { className: "tdb", style: { padding: 24, display: "grid", gap: 20, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: Ne }),
    /* @__PURE__ */ e(ye, { title: "Task Dashboard" }),
    /* @__PURE__ */ o("div", { style: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ e("span", { className: "muted", children: n("Language") }),
      /* @__PURE__ */ e("select", { value: l, onChange: (c) => {
        const x = c.target.value;
        t(x), h(() => i.put(`${N}/settings`, { language: x }));
      }, children: we.map((c) => /* @__PURE__ */ e("option", { value: c.code, children: c.label }, c.code)) })
    ] }),
    D && /* @__PURE__ */ e("div", { className: "danger", children: n("Could not load data: {error}", { error: D }) }),
    d === null ? /* @__PURE__ */ e(je, { todos: f, projects: b, home: w, busy: I, run: h, api: i, onOpen: y }) : /* @__PURE__ */ e(
      Pe,
      {
        projectKey: d,
        todos: f.filter((c) => c.project === d),
        projects: b,
        home: w,
        busy: I,
        run: h,
        onPathChange: y,
        api: i,
        navigate: u,
        onBack: () => y(null)
      },
      d
    ),
    /* @__PURE__ */ e("div", { className: "tdb-credit", children: "© Владислав Симоненко" })
  ] }) });
}
function me(l) {
  const t = H(), { api: n, onPick: i, initial: p } = l, [u, f] = s(null), [m, b] = s(""), k = oe(async (S) => {
    try {
      const d = await n.get(`${N}/dirs${S ? `?path=${encodeURIComponent(S)}` : ""}`);
      f(d), b("");
    } catch (d) {
      b(ie(d));
    }
  }, [n]);
  if (Q(() => {
    k(p || void 0);
  }, [k, p]), !u) return /* @__PURE__ */ e("div", { className: "muted", children: m || t("Opening folders…") });
  const w = u.path.replace(u.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ o("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void k(u.home), children: t("home") }),
      w.map((S, d) => {
        const E = u.home + "/" + w.slice(0, d + 1).join("/");
        return /* @__PURE__ */ o("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void k(E), children: S })
        ] }, E);
      })
    ] }),
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      u.parent && /* @__PURE__ */ e(F, { label: t("↑ up"), onClick: () => void k(u.parent) }),
      u.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no folders inside") }),
      u.dirs.map((S) => /* @__PURE__ */ e(F, { label: `📁 ${S}`, onClick: () => void k(u.path + "/" + S) }, S))
    ] }),
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(v, { primary: !0, onClick: () => i(u.path), children: t("Choose this folder") }),
      /* @__PURE__ */ e("span", { className: "muted", children: V(u.path, u.home) })
    ] }),
    m && /* @__PURE__ */ e("div", { className: "danger", children: m })
  ] });
}
function je(l) {
  const t = H(), { todos: n, projects: i, home: p, busy: u, run: f, api: m, onOpen: b } = l, [k, w] = s(null), [S, d] = s(null), E = (a, _) => {
    const C = i.map((ne) => ne.path), U = C.indexOf(a), P = C.indexOf(_);
    U < 0 || P < 0 || U === P || (C.splice(U, 1), C.splice(P, 0, a), f(() => m.put(`${N}/projects/order`, { paths: C })));
  }, [T, W] = s("none"), [y, D] = s(""), [$, I] = s(""), [A, j] = s(!1), [h, c] = s(re[0]), [x, z] = s(se[0]), [L, R] = s(""), [J, B] = s(""), [Y, g] = s(""), [K, G] = s(O), X = xe(() => [
    { key: O, name: t("Standalone tasks"), path: "", color: "", icon: "", todos: n.filter((a) => a.project === O) },
    ...i.map((a) => ({ key: a.path, name: a.name, path: a.path, color: a.color, icon: a.icon, todos: n.filter((_) => _.project === a.path) }))
  ], [n, i, t]), te = (a) => {
    a.preventDefault(), !(!$ || u) && f(async () => {
      await m.post(`${N}/projects`, { name: y, path: $, color: h, icon: x }), D(""), I(""), W("none");
    }, t("Project created"));
  }, Z = (a) => {
    a.preventDefault(), !(!L.trim() || u) && f(async () => {
      await m.post(`${N}/todos`, { title: L, description: J, project: K, jira_key: Y }), R(""), B(""), g(""), W("none");
    }, t("Task created"));
  };
  return /* @__PURE__ */ o(M, { children: [
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(v, { primary: !0, onClick: () => {
        j(!1), W(T === "project" ? "none" : "project");
      }, children: t("New project") }),
      /* @__PURE__ */ e(v, { onClick: () => W(T === "task" ? "none" : "task"), children: t("New task") })
    ] }),
    T === "project" && /* @__PURE__ */ o("form", { onSubmit: te, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: y, onChange: (a) => D(a.target.value), placeholder: t("For example, Payments") })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          re.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => c(a),
              "aria-label": a,
              style: { width: 22, height: 22, borderRadius: 11, background: a, border: h === a ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            a
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          se.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => z(a),
              style: { fontSize: 18, background: x === a ? "#262a33" : "transparent", border: "1px solid " + (x === a ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: a
            },
            a
          ))
        ] })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
        $ && !A ? /* @__PURE__ */ o("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: V($, p) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => j(!0), children: t("change") })
        ] }) : /* @__PURE__ */ e(me, { api: m, initial: p, onPick: (a) => {
          I(a), j(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !$ || u, children: t("Create project") }) })
    ] }),
    T === "task" && /* @__PURE__ */ o("form", { onSubmit: Z, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: L, onChange: (a) => R(a.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(F, { label: t("Standalone tasks"), on: K === O, onClick: () => G(O) }),
          i.map((a) => /* @__PURE__ */ e(F, { label: a.name, on: K === a.path, onClick: () => G(a.path) }, a.path))
        ] })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: J, onChange: (a) => B(a.target.value) })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: Y, onChange: (a) => g(a.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !L.trim() || u, children: t("Create task") }) })
    ] }),
    X.length === 0 && /* @__PURE__ */ e(ce, { title: t("No projects yet") }),
    i.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: t("Drag a project card onto another to change the order.") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: X.map((a) => {
      const _ = a.key !== O;
      return /* @__PURE__ */ o(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: _,
          className: `card${a.key === O ? " dashed" : ""}${k === a.key ? " dragging" : ""}${S === a.key && k && k !== a.key ? " drop" : ""}`,
          style: a.color ? { borderTop: `4px solid ${a.color}` } : void 0,
          onDragStart: _ ? (C) => {
            w(a.key), C.dataTransfer.effectAllowed = "move", C.dataTransfer.setData("text/plain", a.key);
          } : void 0,
          onDragOver: _ && k ? (C) => {
            C.preventDefault(), d(a.key);
          } : void 0,
          onDragLeave: () => d((C) => C === a.key ? null : C),
          onDrop: _ && k ? (C) => {
            C.preventDefault();
            const U = k;
            w(null), d(null), E(U, a.key);
          } : void 0,
          onDragEnd: () => {
            w(null), d(null);
          },
          onClick: () => b(a.key),
          onKeyDown: (C) => {
            C.key === "Enter" && b(a.key);
          },
          children: [
            /* @__PURE__ */ o("div", { children: [
              /* @__PURE__ */ o("div", { style: { fontSize: 16, fontWeight: 600, color: a.color || void 0 }, children: [
                a.icon ? `${a.icon} ` : "",
                a.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: a.path ? V(a.path, p) : t("no folder, launched in the home folder") })
            ] }),
            /* @__PURE__ */ e(ue, { todos: a.todos }),
            /* @__PURE__ */ e(Se, { todos: a.todos })
          ]
        },
        a.key || "standalone"
      );
    }) })
  ] });
}
function De(l) {
  const t = H(), { api: n, run: i, project: p, home: u, taskCount: f, onClose: m, onMoved: b, onDeleted: k } = l, [w, S] = s(p.name), [d, E] = s(p.color), [T, W] = s(p.icon), [y, D] = s(p.path), [$, I] = s(!1);
  Q(() => {
    const h = (c) => {
      c.key === "Escape" && m();
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [m]);
  const A = (h) => {
    if (h.preventDefault(), !w.trim()) return;
    const c = { name: w.trim(), color: d, icon: T }, x = y !== p.path;
    x && (c.path = y), i(async () => {
      await n.patch(`${N}/projects?path=${encodeURIComponent(p.path)}`, c), m(), x && b(y);
    }, t("Settings saved"));
  }, j = () => {
    f > 0 || !window.confirm(t("Delete project “{name}”?", { name: p.name })) || i(async () => {
      await n.del(`${N}/projects?path=${encodeURIComponent(p.path)}`), m(), k();
    }, t("Project deleted"));
  };
  return /* @__PURE__ */ e("div", { onClick: m, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ o(
    "form",
    {
      onClick: (h) => h.stopPropagation(),
      onSubmit: A,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ o("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: t("Project settings") }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: t("Close (Esc)") })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Name") }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: w, onChange: (h) => S(h.target.value) })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Colour and icon") }),
          /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            re.map((h) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => E(h),
                "aria-label": h,
                style: { width: 22, height: 22, borderRadius: 11, background: h, border: d === h ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              h
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            se.map((h) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => W(h),
                style: { fontSize: 18, background: T === h ? "#262a33" : "transparent", border: "1px solid " + (T === h ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: h
              },
              h
            ))
          ] })
        ] }),
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: t("Project folder") }),
          /* @__PURE__ */ o("div", { className: "muted", style: { wordBreak: "break-all", color: y !== p.path ? "#e0b84f" : void 0 }, children: [
            V(y, u),
            y !== p.path && "  " + t("(will be changed)")
          ] }),
          $ ? /* @__PURE__ */ o("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(me, { api: n, initial: y || u, onPick: (h) => {
              D(h), I(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(v, { onClick: () => I(!1), children: t("Cancel choice") }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(v, { onClick: () => I(!0), children: t("Change folder") }) }),
          y !== p.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: t("Project tasks will move to the new folder. Sessions already running stay in the old one.") })
        ] }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !w.trim(), children: t("Save") }),
          /* @__PURE__ */ e(v, { onClick: m, children: t("Cancel") }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          f === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: j, children: t("Delete project") }) : /* @__PURE__ */ e("span", { className: "muted", children: t("You can delete it once the project has no tasks ({count})", { count: f }) })
        ] })
      ]
    }
  ) });
}
function Pe(l) {
  const t = H(), { projectKey: n, todos: i, projects: p, home: u, busy: f, run: m, api: b, navigate: k, onBack: w, onPathChange: S } = l, d = p.find((g) => g.path === n), [E, T] = s(!1), W = n === O ? t("Standalone tasks") : (d == null ? void 0 : d.name) ?? n, y = (d == null ? void 0 : d.color) || void 0, [D, $] = s("all"), [I, A] = s(!1), [j, h] = s(""), [c, x] = s(""), [z, L] = s(""), [R, J] = s(null), B = D === "all" ? i : i.filter((g) => g.status === D), Y = (g) => {
    g.preventDefault(), !(!j.trim() || f) && m(async () => {
      await b.post(`${N}/todos`, { title: j, description: c, jira_key: z, project: n }), h(""), x(""), L(""), A(!1);
    }, t("Task created"));
  };
  return /* @__PURE__ */ o(M, { children: [
    E && d && /* @__PURE__ */ e(
      De,
      {
        api: b,
        run: m,
        project: d,
        home: u,
        taskCount: i.length,
        onClose: () => T(!1),
        onMoved: S,
        onDeleted: w
      }
    ),
    /* @__PURE__ */ o("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: w, children: t("← All projects") }),
      /* @__PURE__ */ o("span", { style: { fontSize: 20, fontWeight: 600, color: y }, children: [
        d != null && d.icon ? `${d.icon} ` : "",
        W
      ] }),
      n !== O && /* @__PURE__ */ e("span", { className: "muted", children: V(n, u) }),
      n !== O && d && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => T(!0), children: t("Project settings") })
    ] }),
    /* @__PURE__ */ e(ue, { todos: i }),
    /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(F, { label: t("All"), count: i.length, on: D === "all", color: "#e8e8ea", onClick: () => $("all") }),
      le.map((g) => /* @__PURE__ */ e(
        F,
        {
          label: t(ee[g]),
          count: i.filter((K) => K.status === g).length,
          on: D === g,
          color: q[g],
          onClick: () => $(g)
        },
        g
      )),
      /* @__PURE__ */ e("span", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ e(v, { primary: !0, onClick: () => A(!I), children: t(I ? "Close" : "New task") }) })
    ] }),
    I && /* @__PURE__ */ o("form", { onSubmit: Y, className: "panel", style: { display: "grid", gap: 12 }, children: [
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Title *") }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: j, onChange: (g) => h(g.target.value), placeholder: t("What needs to be done") })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Short text (the description can be generated from it)") }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: c, onChange: (g) => x(g.target.value) })
      ] }),
      /* @__PURE__ */ o("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: z, onChange: (g) => L(g.target.value), placeholder: t("IDA-1234 (optional)") })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !j.trim() || f, children: t("Create task") }) })
    ] }),
    B.length === 0 && /* @__PURE__ */ e(ce, { title: i.length === 0 ? t("No tasks yet") : t("No tasks with this status") }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 8 }, children: B.map((g) => /* @__PURE__ */ e(
      Te,
      {
        todo: g,
        open: R === g.id,
        onToggle: () => J(R === g.id ? null : g.id),
        projects: p,
        busy: f,
        run: m,
        api: b,
        navigate: k
      },
      g.id
    )) })
  ] });
}
function Te(l) {
  const t = H(), { todo: n, open: i, onToggle: p, projects: u, busy: f, run: m, api: b, navigate: k } = l, w = de(), [S, d] = s(!1), [E, T] = s(n.blocked_reason), [W, y] = s(!1), [D, $] = s(n.title), [I, A] = s(n.description), [j, h] = s(n.jira_key), [c, x] = s(n.draft_description || n.description), [z, L] = s(!1), [R, J] = s(""), [B, Y] = s(""), [g, K] = s(!1);
  Q(() => {
    x(n.draft_description || n.description);
  }, [n.draft_description, n.description]);
  const G = (r, fe = {}) => m(() => b.post(`${N}/todos/${n.id}/status`, { version: n.version, status: r, ...fe }), t("Status updated")), X = (r) => {
    if (r === "blocked") {
      d(!0);
      return;
    }
    d(!1), G(r);
  }, te = (r) => {
    r.preventDefault(), E.trim() && (d(!1), G("blocked", { reason: E }));
  }, Z = (r) => {
    K(!1), r !== n.project && m(() => b.patch(`${N}/todos/${n.id}`, { version: n.version, project: r }), t("Task moved"));
  }, a = (r) => {
    r.preventDefault(), !(!D.trim() || f) && m(async () => {
      await b.patch(`${N}/todos/${n.id}`, { version: n.version, title: D, description: I, jira_key: j }), y(!1);
    }, t("Saved"));
  }, _ = (r) => {
    r.preventDefault(), !(!R.trim() || f) && m(async () => {
      await b.post(`${N}/todos/${n.id}/notes`, { text: R }), J("");
    }, t("Note added"));
  }, C = () => {
    const r = c.trim();
    !r || f || (m(() => b.post(`${N}/todos/${n.id}/approve`, { description: r }), t("Description approved")), L(!1));
  }, U = !!n.description && n.status !== "running", P = u.find((r) => r.path === n.project), ne = (P == null ? void 0 : P.name) ?? (n.project ? n.project : t("Standalone"));
  return /* @__PURE__ */ o("div", { className: "row", children: [
    /* @__PURE__ */ o("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: p,
          style: { color: q[n.status], borderColor: q[n.status], background: "transparent", cursor: "pointer" },
          children: t(ee[n.status])
        }
      ),
      /* @__PURE__ */ e("span", { className: "title", onClick: p, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: n.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: p,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: n.status === "running" ? t("Running in a session") : n.summary ? t("Summary: {summary}", { summary: n.summary }) : n.description ? n.description.split(`
`)[0] : t("Description not approved")
        }
      ),
      n.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: n.jira_key }),
      /* @__PURE__ */ o("span", { className: "pill", style: { color: (P == null ? void 0 : P.color) || "#aab0bb", borderColor: (P == null ? void 0 : P.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        P != null && P.icon ? `${P.icon} ` : "",
        ne
      ] }),
      n.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: t("Open the session this task runs in"),
          onClick: () => k(`/chat?sid=${encodeURIComponent(n.launched_session_id)}`),
          children: t("Open session →")
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: p, children: t(i ? "collapse" : "details") })
    ] }),
    i && /* @__PURE__ */ o("div", { className: "fold", children: [
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Status") }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: le.map((r) => /* @__PURE__ */ e(
          F,
          {
            label: t(ee[r]),
            on: n.status === r,
            color: q[r],
            disabled: f,
            onClick: () => X(r)
          },
          r
        )) }),
        S && /* @__PURE__ */ o("form", { onSubmit: te, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: t("Reason for blocking (Enter to save)"),
              value: E,
              onChange: (r) => T(r.target.value)
            }
          ),
          /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !E.trim() || f, children: t("Block") }),
          /* @__PURE__ */ e(v, { onClick: () => d(!1), children: t("Cancel") })
        ] }),
        n.blocked_reason && n.status === "blocked" && /* @__PURE__ */ e("div", { className: "danger", children: t("Reason: {reason}", { reason: n.blocked_reason }) })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Project") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(F, { label: t("Standalone tasks"), on: n.project === O, disabled: f, onClick: () => Z(O) }),
          u.map((r) => /* @__PURE__ */ e(F, { label: r.name, on: n.project === r.path, disabled: f, onClick: () => Z(r.path) }, r.path)),
          !g && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => K(!0), children: t("move…") })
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
            onFocus: (r) => r.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(v, { onClick: () => {
          var r;
          (r = navigator.clipboard) == null || r.writeText(n.summary), w(t("Summary copied"), { type: "success" });
        }, children: t("Copy summary") }) })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Description") }),
        W ? /* @__PURE__ */ o("form", { onSubmit: a, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: D, onChange: (r) => $(r.target.value), placeholder: t("Name") }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: I, onChange: (r) => A(r.target.value) }),
          /* @__PURE__ */ e("input", { value: j, onChange: (r) => h(r.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(v, { primary: !0, type: "submit", disabled: !D.trim() || f, children: t("Save") }),
            /* @__PURE__ */ e(v, { onClick: () => y(!1), children: t("Cancel") })
          ] })
        ] }) : /* @__PURE__ */ o(M, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: n.description || t("Not approved yet") }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            $(n.title), A(n.description), h(n.jira_key), y(!0);
          }, children: t("edit") }) })
        ] })
      ] }),
      !n.description || z ? /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Draft") }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: c, onChange: (r) => x(r.target.value), placeholder: t("Write a description or generate a draft") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(v, { onClick: () => void m(() => b.post(`${N}/todos/${n.id}/generate`, {}), t("Draft ready")), disabled: f, children: t("Generate") }),
          /* @__PURE__ */ e(v, { primary: !0, onClick: C, disabled: f || !c.trim(), children: t("Approve description") }),
          z && /* @__PURE__ */ e(v, { onClick: () => L(!1), children: t("Cancel") })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        x(n.description), L(!0);
      }, children: t("New draft (overwrite description)") }) }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Progress notes") }),
        (n.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: t("no notes yet: the session writes them as it goes") }),
        (n.notes ?? []).map((r) => /* @__PURE__ */ o("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ o("span", { className: "muted", children: [
            new Date(r.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: r.text })
        ] }, r.at)),
        /* @__PURE__ */ o("form", { onSubmit: _, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: t("Add a note (Enter)"), value: R, onChange: (r) => J(r.target.value) }),
          /* @__PURE__ */ e(v, { type: "submit", disabled: !R.trim() || f, children: t("Add") })
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: t("Launch") }),
        !n.project && /* @__PURE__ */ e("span", { className: "muted", children: t("Without a project it launches in the home folder.") }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            v,
            {
              primary: !0,
              disabled: f || !U,
              onClick: () => void m(() => b.post(`${N}/todos/${n.id}/launch`, {}), t("Session launched")),
              children: t("Launch in a new session")
            }
          ),
          !n.description && /* @__PURE__ */ e("span", { className: "muted", children: t("approve the description first") })
        ] }),
        /* @__PURE__ */ o("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: t("at time:") }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: B, onChange: (r) => Y(r.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            v,
            {
              disabled: f || !B,
              onClick: () => void m(() => b.post(`${N}/todos/${n.id}/schedule`, { at: B || null }), t("Schedule saved")),
              children: t("Schedule")
            }
          ),
          n.scheduled_at && /* @__PURE__ */ o(M, { children: [
            /* @__PURE__ */ e("span", { children: new Date(n.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void m(() => b.post(`${N}/todos/${n.id}/schedule`, { at: null }), t("Schedule cleared")), children: t("clear") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void m(() => b.del(`${N}/todos/${n.id}`), t("Task deleted")), children: t("Delete task") }) })
    ] })
  ] });
}
export {
  We as default
};
