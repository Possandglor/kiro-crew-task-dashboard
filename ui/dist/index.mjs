import { jsxs as n, jsx as e, Fragment as J } from "react/jsx-runtime";
import { useAppApi as ce, useNotify as Z, useNavigate as pe } from "@kirocrew/app-sdk";
import { PageHeader as he, Btn as y, EmptyState as M } from "@kirocrew/app-sdk/ui";
import { useState as o, useCallback as ee, useEffect as V, useMemo as ue } from "react";
const v = "/api/apps/task-dashboard", j = "", X = ["open", "running", "done", "blocked", "cancelled"], U = {
  open: "Открыта",
  running: "В работе",
  done: "Выполнено",
  blocked: "Заблокирована",
  cancelled: "Отменено"
}, F = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, q = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], G = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], be = `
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
function Q(r) {
  return r instanceof Error ? r.message : String(r);
}
function B(r, t) {
  return r ? t && r === t ? "~" : t && r.startsWith(t + "/") ? "~" + r.slice(t.length) : r : "";
}
function E(r) {
  const t = r.on ? { background: r.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${r.on ? " on" : ""}`, style: t, disabled: r.disabled, onClick: r.onClick, children: [
    r.label,
    r.count !== void 0 ? ` ${r.count}` : ""
  ] });
}
function te({ todos: r }) {
  const t = r.length, d = r.filter((c) => c.status === "done").length, b = t ? Math.round(d / t * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${b}%` } }) }),
    /* @__PURE__ */ n("div", { className: "muted", children: [
      "выполнено ",
      d,
      " из ",
      t
    ] })
  ] });
}
function me({ todos: r }) {
  const t = X.map((d) => ({ s: d, n: r.filter((b) => b.status === d).length })).filter((d) => d.n > 0);
  return t.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: "задач нет" }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: t.map(({ s: d, n: b }) => /* @__PURE__ */ n("span", { style: { color: F[d] }, children: [
    "● ",
    b,
    " ",
    U[d].toLowerCase()
  ] }, d)) });
}
function Ce() {
  const r = ce(), t = Z(), d = pe(), [b, c] = o([]), [p, h] = o([]), [u, x] = o(""), [k, s] = o(null), [f, g] = o(null), [$, W] = o(!1), w = ee(async () => {
    try {
      const m = await r.get(`${v}/todos`);
      c(m.todos), h(m.projects), x(m.home), g(null);
    } catch (m) {
      g(Q(m));
    }
  }, [r]);
  V(() => {
    w();
    const m = setInterval(() => void w(), 5e3);
    return () => clearInterval(m);
  }, [w]);
  const N = async (m, S) => {
    W(!0);
    try {
      await m(), S && t(S, { type: "success" }), await w();
    } catch (P) {
      t(Q(P), { type: "error" });
    } finally {
      W(!1);
    }
  };
  return /* @__PURE__ */ n("div", { className: "tdb", style: { padding: 24, display: "grid", gap: 20, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: be }),
    /* @__PURE__ */ e(he, { title: "Task Dashboard" }),
    f && /* @__PURE__ */ n("div", { className: "danger", children: [
      "Не удалось загрузить данные: ",
      f
    ] }),
    k === null ? /* @__PURE__ */ e(ge, { todos: b, projects: p, home: u, busy: $, run: N, api: r, onOpen: s }) : /* @__PURE__ */ e(
      ye,
      {
        projectKey: k,
        todos: b.filter((m) => m.project === k),
        projects: p,
        home: u,
        busy: $,
        run: N,
        api: r,
        navigate: d,
        onBack: () => s(null)
      },
      k
    ),
    /* @__PURE__ */ e("div", { className: "tdb-credit", children: "© Владислав Симоненко" })
  ] });
}
function fe(r) {
  const { api: t, onPick: d, initial: b } = r, [c, p] = o(null), [h, u] = o(""), x = ee(async (s) => {
    try {
      const f = await t.get(`${v}/dirs${s ? `?path=${encodeURIComponent(s)}` : ""}`);
      p(f), u("");
    } catch (f) {
      u(Q(f));
    }
  }, [t]);
  if (V(() => {
    x(b || void 0);
  }, [x, b]), !c) return /* @__PURE__ */ e("div", { className: "muted", children: h || "Открываю папки…" });
  const k = c.path.replace(c.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void x(c.home), children: "домашняя" }),
      k.map((s, f) => {
        const g = c.home + "/" + k.slice(0, f + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void x(g), children: s })
        ] }, g);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      c.parent && /* @__PURE__ */ e(E, { label: "↑ наверх", onClick: () => void x(c.parent) }),
      c.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "внутри нет папок" }),
      c.dirs.map((s) => /* @__PURE__ */ e(E, { label: `📁 ${s}`, onClick: () => void x(c.path + "/" + s) }, s))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(y, { primary: !0, onClick: () => d(c.path), children: "Выбрать эту папку" }),
      /* @__PURE__ */ e("span", { className: "muted", children: B(c.path, c.home) })
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h })
  ] });
}
function ge(r) {
  const { todos: t, projects: d, home: b, busy: c, run: p, api: h, onOpen: u } = r, [x, k] = o("none"), [s, f] = o(""), [g, $] = o(""), [W, w] = o(!1), [N, m] = o(q[0]), [S, P] = o(G[0]), [T, O] = o(""), [_, z] = o(""), [A, D] = o(""), [I, l] = o(j), R = ue(() => [
    { key: j, name: "Точечные задачи", path: "", color: "", icon: "", todos: t.filter((i) => i.project === j) },
    ...d.map((i) => ({ key: i.path, name: i.name, path: i.path, color: i.color, icon: i.icon, todos: t.filter((L) => L.project === i.path) }))
  ], [t, d]), H = (i) => {
    i.preventDefault(), !(!g || c) && p(async () => {
      await h.post(`${v}/projects`, { name: s, path: g, color: N, icon: S }), f(""), $(""), k("none");
    }, "Проект создан");
  }, K = (i) => {
    i.preventDefault(), !(!T.trim() || c) && p(async () => {
      await h.post(`${v}/todos`, { title: T, description: _, project: I, jira_key: A }), O(""), z(""), D(""), k("none");
    }, "Задача создана");
  };
  return /* @__PURE__ */ n(J, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(y, { primary: !0, onClick: () => {
        w(!1), k(x === "project" ? "none" : "project");
      }, children: "Новый проект" }),
      /* @__PURE__ */ e(y, { onClick: () => k(x === "task" ? "none" : "task"), children: "Новая задача" })
    ] }),
    x === "project" && /* @__PURE__ */ n("form", { onSubmit: H, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Название" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: s, onChange: (i) => f(i.target.value), placeholder: "Например, Payments" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Цвет и иконка" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          q.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => m(i),
              "aria-label": i,
              style: { width: 22, height: 22, borderRadius: 11, background: i, border: N === i ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            i
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          G.map((i) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => P(i),
              style: { fontSize: 18, background: S === i ? "#262a33" : "transparent", border: "1px solid " + (S === i ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: i
            },
            i
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Папка проекта" }),
        g && !W ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: B(g, b) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => w(!0), children: "сменить" })
        ] }) : /* @__PURE__ */ e(fe, { api: h, initial: b, onPick: (i) => {
          $(i), w(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !g || c, children: "Создать проект" }) })
    ] }),
    x === "task" && /* @__PURE__ */ n("form", { onSubmit: K, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: T, onChange: (i) => O(i.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(E, { label: "Точечные задачи", on: I === j, onClick: () => l(j) }),
          d.map((i) => /* @__PURE__ */ e(E, { label: i.name, on: I === i.path, onClick: () => l(i.path) }, i.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: _, onChange: (i) => z(i.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: A, onChange: (i) => D(i.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !T.trim() || c, children: "Создать задачу" }) })
    ] }),
    R.length === 0 && /* @__PURE__ */ e(M, { title: "Проектов пока нет" }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: R.map((i) => /* @__PURE__ */ n(
      "div",
      {
        role: "button",
        tabIndex: 0,
        className: `card${i.key === j ? " dashed" : ""}`,
        style: i.color ? { borderTop: `4px solid ${i.color}` } : void 0,
        onClick: () => u(i.key),
        onKeyDown: (L) => {
          L.key === "Enter" && u(i.key);
        },
        children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: i.color || void 0 }, children: [
              i.icon ? `${i.icon} ` : "",
              i.name
            ] }),
            /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: i.path ? B(i.path, b) : "без папки, запускаются в домашней" })
          ] }),
          /* @__PURE__ */ e(te, { todos: i.todos }),
          /* @__PURE__ */ e(me, { todos: i.todos })
        ]
      },
      i.key || "standalone"
    )) })
  ] });
}
function ye(r) {
  const { projectKey: t, todos: d, projects: b, home: c, busy: p, run: h, api: u, navigate: x, onBack: k } = r, s = b.find((l) => l.path === t), f = t === j ? "Точечные задачи" : (s == null ? void 0 : s.name) ?? t, g = (s == null ? void 0 : s.color) || void 0, [$, W] = o("all"), [w, N] = o(!1), [m, S] = o(""), [P, T] = o(""), [O, _] = o(""), [z, A] = o(null), D = $ === "all" ? d : d.filter((l) => l.status === $), I = (l) => {
    l.preventDefault(), !(!m.trim() || p) && h(async () => {
      await u.post(`${v}/todos`, { title: m, description: P, jira_key: O, project: t }), S(""), T(""), _(""), N(!1);
    }, "Задача создана");
  };
  return /* @__PURE__ */ n(J, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: k, children: "← Все проекты" }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: g }, children: [
        s != null && s.icon ? `${s.icon} ` : "",
        f
      ] }),
      t !== j && /* @__PURE__ */ e("span", { className: "muted", children: B(t, c) }),
      t !== j && d.length === 0 && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link danger",
          style: { marginLeft: "auto" },
          onClick: () => void h(async () => {
            await u.del(`${v}/projects?path=${encodeURIComponent(t)}`), k();
          }, "Проект удалён"),
          children: "Удалить проект"
        }
      )
    ] }),
    /* @__PURE__ */ e(te, { todos: d }),
    s && /* @__PURE__ */ n("div", { className: "panel", style: { display: "grid", gap: 10 }, children: [
      /* @__PURE__ */ e("div", { className: "label", children: "Оформление проекта" }),
      /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
        q.map((l) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": l,
            disabled: p,
            onClick: () => void h(() => u.patch(`${v}/projects?path=${encodeURIComponent(t)}`, { color: l }), "Цвет сохранён"),
            style: { width: 22, height: 22, borderRadius: 11, background: l, border: s.color === l ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
          },
          l
        )),
        /* @__PURE__ */ e("span", { style: { width: 12 } }),
        G.map((l) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: p,
            onClick: () => void h(() => u.patch(`${v}/projects?path=${encodeURIComponent(t)}`, { icon: l }), "Иконка сохранена"),
            style: { fontSize: 18, background: s.icon === l ? "#262a33" : "transparent", border: "1px solid " + (s.icon === l ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
            children: l
          },
          l
        ))
      ] })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(E, { label: "Все", count: d.length, on: $ === "all", color: "#e8e8ea", onClick: () => W("all") }),
      X.map((l) => /* @__PURE__ */ e(
        E,
        {
          label: U[l],
          count: d.filter((R) => R.status === l).length,
          on: $ === l,
          color: F[l],
          onClick: () => W(l)
        },
        l
      )),
      /* @__PURE__ */ e("span", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ e(y, { primary: !0, onClick: () => N(!w), children: w ? "Закрыть" : "Новая задача" }) })
    ] }),
    w && /* @__PURE__ */ n("form", { onSubmit: I, className: "panel", style: { display: "grid", gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: m, onChange: (l) => S(l.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: P, onChange: (l) => T(l.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: O, onChange: (l) => _(l.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !m.trim() || p, children: "Создать задачу" }) })
    ] }),
    D.length === 0 && /* @__PURE__ */ e(M, { title: d.length === 0 ? "Задач пока нет" : "Нет задач с таким статусом" }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 8 }, children: D.map((l) => /* @__PURE__ */ e(
      ve,
      {
        todo: l,
        open: z === l.id,
        onToggle: () => A(z === l.id ? null : l.id),
        projects: b,
        busy: p,
        run: h,
        api: u,
        navigate: x
      },
      l.id
    )) })
  ] });
}
function ve(r) {
  const { todo: t, open: d, onToggle: b, projects: c, busy: p, run: h, api: u, navigate: x } = r, k = Z(), [s, f] = o(!1), [g, $] = o(t.blocked_reason), [W, w] = o(!1), [N, m] = o(t.title), [S, P] = o(t.description), [T, O] = o(t.jira_key), [_, z] = o(t.draft_description || t.description), [A, D] = o(!1), [I, l] = o(""), [R, H] = o(""), [K, i] = o(!1);
  V(() => {
    z(t.draft_description || t.description);
  }, [t.draft_description, t.description]);
  const L = (a, de = {}) => h(() => u.post(`${v}/todos/${t.id}/status`, { version: t.version, status: a, ...de }), "Статус обновлён"), ne = (a) => {
    if (a === "blocked") {
      f(!0);
      return;
    }
    f(!1), L(a);
  }, ie = (a) => {
    a.preventDefault(), g.trim() && (f(!1), L("blocked", { reason: g }));
  }, Y = (a) => {
    i(!1), a !== t.project && h(() => u.patch(`${v}/todos/${t.id}`, { version: t.version, project: a }), "Задача перенесена");
  }, ae = (a) => {
    a.preventDefault(), !(!N.trim() || p) && h(async () => {
      await u.patch(`${v}/todos/${t.id}`, { version: t.version, title: N, description: S, jira_key: T }), w(!1);
    }, "Сохранено");
  }, le = (a) => {
    a.preventDefault(), !(!I.trim() || p) && h(async () => {
      await u.post(`${v}/todos/${t.id}/notes`, { text: I }), l("");
    }, "Заметка добавлена");
  }, re = () => {
    const a = _.trim();
    !a || p || (h(() => u.post(`${v}/todos/${t.id}/approve`, { description: a }), "Описание утверждено"), D(!1));
  }, oe = !!t.description && t.status !== "running", C = c.find((a) => a.path === t.project), se = (C == null ? void 0 : C.name) ?? (t.project ? t.project : "Точечные");
  return /* @__PURE__ */ n("div", { className: "row", children: [
    /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: b,
          style: { color: F[t.status], borderColor: F[t.status], background: "transparent", cursor: "pointer" },
          children: U[t.status]
        }
      ),
      /* @__PURE__ */ e("span", { className: "title", onClick: b, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: t.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: b,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: t.status === "running" ? "В работе в сессии" : t.summary ? `Итог: ${t.summary}` : t.description ? t.description.split(`
`)[0] : "Описание не утверждено"
        }
      ),
      t.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: t.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (C == null ? void 0 : C.color) || "#aab0bb", borderColor: (C == null ? void 0 : C.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        C != null && C.icon ? `${C.icon} ` : "",
        se
      ] }),
      t.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: "Открыть сессию, в которой работает эта задача",
          onClick: () => x(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`),
          children: "Открыть сессию →"
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: b, children: d ? "свернуть" : "подробнее" })
    ] }),
    d && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Статус" }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: X.map((a) => /* @__PURE__ */ e(
          E,
          {
            label: U[a],
            on: t.status === a,
            color: F[a],
            disabled: p,
            onClick: () => ne(a)
          },
          a
        )) }),
        s && /* @__PURE__ */ n("form", { onSubmit: ie, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: "Причина блокировки (Enter — сохранить)",
              value: g,
              onChange: (a) => $(a.target.value)
            }
          ),
          /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !g.trim() || p, children: "Заблокировать" }),
          /* @__PURE__ */ e(y, { onClick: () => f(!1), children: "Отмена" })
        ] }),
        t.blocked_reason && t.status === "blocked" && /* @__PURE__ */ n("div", { className: "danger", children: [
          "Причина: ",
          t.blocked_reason
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(E, { label: "Точечные задачи", on: t.project === j, disabled: p, onClick: () => Y(j) }),
          c.map((a) => /* @__PURE__ */ e(E, { label: a.name, on: t.project === a.path, disabled: p, onClick: () => Y(a.path) }, a.path)),
          !K && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => i(!0), children: "перенести…" })
        ] })
      ] }),
      t.summary && /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Итог сессии" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            readOnly: !0,
            value: t.summary,
            rows: 3,
            className: "resizable",
            onFocus: (a) => a.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { onClick: () => {
          var a;
          (a = navigator.clipboard) == null || a.writeText(t.summary), k("Итог скопирован", { type: "success" });
        }, children: "Копировать итог" }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Описание" }),
        W ? /* @__PURE__ */ n("form", { onSubmit: ae, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: N, onChange: (a) => m(a.target.value), placeholder: "Название" }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: S, onChange: (a) => P(a.target.value) }),
          /* @__PURE__ */ e("input", { value: T, onChange: (a) => O(a.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !N.trim() || p, children: "Сохранить" }),
            /* @__PURE__ */ e(y, { onClick: () => w(!1), children: "Отмена" })
          ] })
        ] }) : /* @__PURE__ */ n(J, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: t.description || "Пока не утверждено" }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            m(t.title), P(t.description), O(t.jira_key), w(!0);
          }, children: "редактировать" }) })
        ] })
      ] }),
      !t.description || A ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Черновик" }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: _, onChange: (a) => z(a.target.value), placeholder: "Напишите описание или сгенерируйте черновик" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(y, { onClick: () => void h(() => u.post(`${v}/todos/${t.id}/generate`, {}), "Черновик готов"), disabled: p, children: "Сгенерировать" }),
          /* @__PURE__ */ e(y, { primary: !0, onClick: re, disabled: p || !_.trim(), children: "Утвердить описание" }),
          A && /* @__PURE__ */ e(y, { onClick: () => D(!1), children: "Отмена" })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        z(t.description), D(!0);
      }, children: "Новый черновик (перезаписать описание)" }) }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заметки о ходе работы" }),
        (t.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "заметок пока нет: сессия пишет их по ходу работы" }),
        (t.notes ?? []).map((a) => /* @__PURE__ */ n("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ n("span", { className: "muted", children: [
            new Date(a.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: a.text })
        ] }, a.at)),
        /* @__PURE__ */ n("form", { onSubmit: le, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: "Добавить заметку (Enter)", value: I, onChange: (a) => l(a.target.value) }),
          /* @__PURE__ */ e(y, { type: "submit", disabled: !I.trim() || p, children: "Добавить" })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Запуск" }),
        !t.project && /* @__PURE__ */ e("span", { className: "muted", children: "Без проекта запускается в домашней папке." }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            y,
            {
              primary: !0,
              disabled: p || !oe,
              onClick: () => void h(() => u.post(`${v}/todos/${t.id}/launch`, {}), "Сессия запущена"),
              children: "Запустить в новой сессии"
            }
          ),
          !t.description && /* @__PURE__ */ e("span", { className: "muted", children: "сначала утвердите описание" })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "по времени:" }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: R, onChange: (a) => H(a.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            y,
            {
              disabled: p || !R,
              onClick: () => void h(() => u.post(`${v}/todos/${t.id}/schedule`, { at: R || null }), "Расписание сохранено"),
              children: "Запланировать"
            }
          ),
          t.scheduled_at && /* @__PURE__ */ n(J, { children: [
            /* @__PURE__ */ e("span", { children: new Date(t.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void h(() => u.post(`${v}/todos/${t.id}/schedule`, { at: null }), "Расписание снято"), children: "снять" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void h(() => u.del(`${v}/todos/${t.id}`), "Задача удалена"), children: "Удалить задачу" }) })
    ] })
  ] });
}
export {
  Ce as default
};
