import { jsxs as a, jsx as e, Fragment as Q } from "react/jsx-runtime";
import { useAppApi as pe, useNotify as oe, useNavigate as he } from "@kirocrew/app-sdk";
import { PageHeader as ue, Btn as k, EmptyState as se } from "@kirocrew/app-sdk/ui";
import { useState as l, useCallback as ne, useEffect as V, useMemo as be } from "react";
const x = "/api/apps/task-dashboard", D = "", le = ["open", "running", "done", "blocked", "cancelled"], X = {
  open: "Открыта",
  running: "В работе",
  done: "Выполнено",
  blocked: "Заблокирована",
  cancelled: "Отменено"
}, B = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ae = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], ie = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], te = "tdb.lastProject", me = `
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
function re(o) {
  return o instanceof Error ? o.message : String(o);
}
function Z(o, t) {
  return o ? t && o === t ? "~" : t && o.startsWith(t + "/") ? "~" + o.slice(t.length) : o : "";
}
function L(o) {
  const t = o.on ? { background: o.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ a("button", { type: "button", className: `chip${o.on ? " on" : ""}`, style: t, disabled: o.disabled, onClick: o.onClick, children: [
    o.label,
    o.count !== void 0 ? ` ${o.count}` : ""
  ] });
}
function de({ todos: o }) {
  const t = o.length, s = o.filter((p) => p.status === "done").length, m = t ? Math.round(s / t * 100) : 0;
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${m}%` } }) }),
    /* @__PURE__ */ a("div", { className: "muted", children: [
      "выполнено ",
      s,
      " из ",
      t
    ] })
  ] });
}
function fe({ todos: o }) {
  const t = le.map((s) => ({ s, n: o.filter((m) => m.status === s).length })).filter((s) => s.n > 0);
  return t.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: "задач нет" }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: t.map(({ s, n: m }) => /* @__PURE__ */ a("span", { style: { color: B[s] }, children: [
    "● ",
    m,
    " ",
    X[s].toLowerCase()
  ] }, s)) });
}
function $e() {
  const o = pe(), t = oe(), s = he(), [m, p] = l([]), [d, h] = l([]), [b, y] = l(""), [f, c] = l(() => {
    try {
      return localStorage.getItem(te);
    } catch {
      return null;
    }
  }), [g, $] = l(!1), N = ne((u) => {
    c(u);
    try {
      u === null ? localStorage.removeItem(te) : localStorage.setItem(te, u);
    } catch {
    }
  }, []);
  V(() => {
    g && f && f !== D && !d.some((u) => u.path === f) && N(null);
  }, [g, f, d, N]);
  const [I, S] = l(null), [j, C] = l(!1), T = ne(async () => {
    try {
      const u = await o.get(`${x}/todos`);
      p(u.todos), h(u.projects), y(u.home), S(null), $(!0);
    } catch (u) {
      S(re(u));
    }
  }, [o]);
  V(() => {
    T();
    const u = setInterval(() => void T(), 5e3);
    return () => clearInterval(u);
  }, [T]);
  const _ = async (u, P) => {
    C(!0);
    try {
      await u(), P && t(P, { type: "success" }), await T();
    } catch (O) {
      t(re(O), { type: "error" });
    } finally {
      C(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "tdb", style: { padding: 24, display: "grid", gap: 20, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: me }),
    /* @__PURE__ */ e(ue, { title: "Task Dashboard" }),
    I && /* @__PURE__ */ a("div", { className: "danger", children: [
      "Не удалось загрузить данные: ",
      I
    ] }),
    f === null ? /* @__PURE__ */ e(ye, { todos: m, projects: d, home: b, busy: j, run: _, api: o, onOpen: N }) : /* @__PURE__ */ e(
      ve,
      {
        projectKey: f,
        todos: m.filter((u) => u.project === f),
        projects: d,
        home: b,
        busy: j,
        run: _,
        api: o,
        navigate: s,
        onBack: () => N(null)
      },
      f
    ),
    /* @__PURE__ */ e("div", { className: "tdb-credit", children: "© Владислав Симоненко" })
  ] });
}
function ge(o) {
  const { api: t, onPick: s, initial: m } = o, [p, d] = l(null), [h, b] = l(""), y = ne(async (c) => {
    try {
      const g = await t.get(`${x}/dirs${c ? `?path=${encodeURIComponent(c)}` : ""}`);
      d(g), b("");
    } catch (g) {
      b(re(g));
    }
  }, [t]);
  if (V(() => {
    y(m || void 0);
  }, [y, m]), !p) return /* @__PURE__ */ e("div", { className: "muted", children: h || "Открываю папки…" });
  const f = p.path.replace(p.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ a("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void y(p.home), children: "домашняя" }),
      f.map((c, g) => {
        const $ = p.home + "/" + f.slice(0, g + 1).join("/");
        return /* @__PURE__ */ a("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void y($), children: c })
        ] }, $);
      })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      p.parent && /* @__PURE__ */ e(L, { label: "↑ наверх", onClick: () => void y(p.parent) }),
      p.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "внутри нет папок" }),
      p.dirs.map((c) => /* @__PURE__ */ e(L, { label: `📁 ${c}`, onClick: () => void y(p.path + "/" + c) }, c))
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(k, { primary: !0, onClick: () => s(p.path), children: "Выбрать эту папку" }),
      /* @__PURE__ */ e("span", { className: "muted", children: Z(p.path, p.home) })
    ] }),
    h && /* @__PURE__ */ e("div", { className: "danger", children: h })
  ] });
}
function ye(o) {
  const { todos: t, projects: s, home: m, busy: p, run: d, api: h, onOpen: b } = o, [y, f] = l(null), [c, g] = l(null), $ = (n, E) => {
    const v = s.map((ee) => ee.path), F = v.indexOf(n), w = v.indexOf(E);
    F < 0 || w < 0 || F === w || (v.splice(F, 1), v.splice(w, 0, n), d(() => h.put(`${x}/projects/order`, { paths: v })));
  }, [N, I] = l("none"), [S, j] = l(""), [C, T] = l(""), [_, u] = l(!1), [P, O] = l(ae[0]), [z, K] = l(ie[0]), [W, R] = l(""), [r, A] = l(""), [H, Y] = l(""), [J, U] = l(D), q = be(() => [
    { key: D, name: "Точечные задачи", path: "", color: "", icon: "", todos: t.filter((n) => n.project === D) },
    ...s.map((n) => ({ key: n.path, name: n.name, path: n.path, color: n.color, icon: n.icon, todos: t.filter((E) => E.project === n.path) }))
  ], [t, s]), M = (n) => {
    n.preventDefault(), !(!C || p) && d(async () => {
      await h.post(`${x}/projects`, { name: S, path: C, color: P, icon: z }), j(""), T(""), I("none");
    }, "Проект создан");
  }, G = (n) => {
    n.preventDefault(), !(!W.trim() || p) && d(async () => {
      await h.post(`${x}/todos`, { title: W, description: r, project: J, jira_key: H }), R(""), A(""), Y(""), I("none");
    }, "Задача создана");
  };
  return /* @__PURE__ */ a(Q, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(k, { primary: !0, onClick: () => {
        u(!1), I(N === "project" ? "none" : "project");
      }, children: "Новый проект" }),
      /* @__PURE__ */ e(k, { onClick: () => I(N === "task" ? "none" : "task"), children: "Новая задача" })
    ] }),
    N === "project" && /* @__PURE__ */ a("form", { onSubmit: M, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Название" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: S, onChange: (n) => j(n.target.value), placeholder: "Например, Payments" })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Цвет и иконка" }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          ae.map((n) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => O(n),
              "aria-label": n,
              style: { width: 22, height: 22, borderRadius: 11, background: n, border: P === n ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            n
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          ie.map((n) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => K(n),
              style: { fontSize: 18, background: z === n ? "#262a33" : "transparent", border: "1px solid " + (z === n ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: n
            },
            n
          ))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Папка проекта" }),
        C && !_ ? /* @__PURE__ */ a("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: Z(C, m) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => u(!0), children: "сменить" })
        ] }) : /* @__PURE__ */ e(ge, { api: h, initial: m, onPick: (n) => {
          T(n), u(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(k, { primary: !0, type: "submit", disabled: !C || p, children: "Создать проект" }) })
    ] }),
    N === "task" && /* @__PURE__ */ a("form", { onSubmit: G, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: W, onChange: (n) => R(n.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(L, { label: "Точечные задачи", on: J === D, onClick: () => U(D) }),
          s.map((n) => /* @__PURE__ */ e(L, { label: n.name, on: J === n.path, onClick: () => U(n.path) }, n.path))
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: r, onChange: (n) => A(n.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: H, onChange: (n) => Y(n.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(k, { primary: !0, type: "submit", disabled: !W.trim() || p, children: "Создать задачу" }) })
    ] }),
    q.length === 0 && /* @__PURE__ */ e(se, { title: "Проектов пока нет" }),
    s.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: "Перетащите карточку проекта на другую, чтобы поменять порядок." }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: q.map((n) => {
      const E = n.key !== D;
      return /* @__PURE__ */ a(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: E,
          className: `card${n.key === D ? " dashed" : ""}${y === n.key ? " dragging" : ""}${c === n.key && y && y !== n.key ? " drop" : ""}`,
          style: n.color ? { borderTop: `4px solid ${n.color}` } : void 0,
          onDragStart: E ? (v) => {
            f(n.key), v.dataTransfer.effectAllowed = "move", v.dataTransfer.setData("text/plain", n.key);
          } : void 0,
          onDragOver: E && y ? (v) => {
            v.preventDefault(), g(n.key);
          } : void 0,
          onDragLeave: () => g((v) => v === n.key ? null : v),
          onDrop: E && y ? (v) => {
            v.preventDefault();
            const F = y;
            f(null), g(null), $(F, n.key);
          } : void 0,
          onDragEnd: () => {
            f(null), g(null);
          },
          onClick: () => b(n.key),
          onKeyDown: (v) => {
            v.key === "Enter" && b(n.key);
          },
          children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ a("div", { style: { fontSize: 16, fontWeight: 600, color: n.color || void 0 }, children: [
                n.icon ? `${n.icon} ` : "",
                n.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: n.path ? Z(n.path, m) : "без папки, запускаются в домашней" })
            ] }),
            /* @__PURE__ */ e(de, { todos: n.todos }),
            /* @__PURE__ */ e(fe, { todos: n.todos })
          ]
        },
        n.key || "standalone"
      );
    }) })
  ] });
}
function ve(o) {
  const { projectKey: t, todos: s, projects: m, home: p, busy: d, run: h, api: b, navigate: y, onBack: f } = o, c = m.find((r) => r.path === t), g = t === D ? "Точечные задачи" : (c == null ? void 0 : c.name) ?? t, $ = (c == null ? void 0 : c.color) || void 0, [N, I] = l("all"), [S, j] = l(!1), [C, T] = l(""), [_, u] = l(""), [P, O] = l(""), [z, K] = l(null), W = N === "all" ? s : s.filter((r) => r.status === N), R = (r) => {
    r.preventDefault(), !(!C.trim() || d) && h(async () => {
      await b.post(`${x}/todos`, { title: C, description: _, jira_key: P, project: t }), T(""), u(""), O(""), j(!1);
    }, "Задача создана");
  };
  return /* @__PURE__ */ a(Q, { children: [
    /* @__PURE__ */ a("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: f, children: "← Все проекты" }),
      /* @__PURE__ */ a("span", { style: { fontSize: 20, fontWeight: 600, color: $ }, children: [
        c != null && c.icon ? `${c.icon} ` : "",
        g
      ] }),
      t !== D && /* @__PURE__ */ e("span", { className: "muted", children: Z(t, p) }),
      t !== D && s.length === 0 && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "link danger",
          style: { marginLeft: "auto" },
          onClick: () => void h(async () => {
            await b.del(`${x}/projects?path=${encodeURIComponent(t)}`), f();
          }, "Проект удалён"),
          children: "Удалить проект"
        }
      )
    ] }),
    /* @__PURE__ */ e(de, { todos: s }),
    c && /* @__PURE__ */ a("div", { className: "panel", style: { display: "grid", gap: 10 }, children: [
      /* @__PURE__ */ e("div", { className: "label", children: "Оформление проекта" }),
      /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
        ae.map((r) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": r,
            disabled: d,
            onClick: () => void h(() => b.patch(`${x}/projects?path=${encodeURIComponent(t)}`, { color: r }), "Цвет сохранён"),
            style: { width: 22, height: 22, borderRadius: 11, background: r, border: c.color === r ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
          },
          r
        )),
        /* @__PURE__ */ e("span", { style: { width: 12 } }),
        ie.map((r) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: d,
            onClick: () => void h(() => b.patch(`${x}/projects?path=${encodeURIComponent(t)}`, { icon: r }), "Иконка сохранена"),
            style: { fontSize: 18, background: c.icon === r ? "#262a33" : "transparent", border: "1px solid " + (c.icon === r ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
            children: r
          },
          r
        ))
      ] })
    ] }),
    /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(L, { label: "Все", count: s.length, on: N === "all", color: "#e8e8ea", onClick: () => I("all") }),
      le.map((r) => /* @__PURE__ */ e(
        L,
        {
          label: X[r],
          count: s.filter((A) => A.status === r).length,
          on: N === r,
          color: B[r],
          onClick: () => I(r)
        },
        r
      )),
      /* @__PURE__ */ e("span", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ e(k, { primary: !0, onClick: () => j(!S), children: S ? "Закрыть" : "Новая задача" }) })
    ] }),
    S && /* @__PURE__ */ a("form", { onSubmit: R, className: "panel", style: { display: "grid", gap: 12 }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: C, onChange: (r) => T(r.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: _, onChange: (r) => u(r.target.value) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: P, onChange: (r) => O(r.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(k, { primary: !0, type: "submit", disabled: !C.trim() || d, children: "Создать задачу" }) })
    ] }),
    W.length === 0 && /* @__PURE__ */ e(se, { title: s.length === 0 ? "Задач пока нет" : "Нет задач с таким статусом" }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 8 }, children: W.map((r) => /* @__PURE__ */ e(
      xe,
      {
        todo: r,
        open: z === r.id,
        onToggle: () => K(z === r.id ? null : r.id),
        projects: m,
        busy: d,
        run: h,
        api: b,
        navigate: y
      },
      r.id
    )) })
  ] });
}
function xe(o) {
  const { todo: t, open: s, onToggle: m, projects: p, busy: d, run: h, api: b, navigate: y } = o, f = oe(), [c, g] = l(!1), [$, N] = l(t.blocked_reason), [I, S] = l(!1), [j, C] = l(t.title), [T, _] = l(t.description), [u, P] = l(t.jira_key), [O, z] = l(t.draft_description || t.description), [K, W] = l(!1), [R, r] = l(""), [A, H] = l(""), [Y, J] = l(!1);
  V(() => {
    z(t.draft_description || t.description);
  }, [t.draft_description, t.description]);
  const U = (i, ce = {}) => h(() => b.post(`${x}/todos/${t.id}/status`, { version: t.version, status: i, ...ce }), "Статус обновлён"), q = (i) => {
    if (i === "blocked") {
      g(!0);
      return;
    }
    g(!1), U(i);
  }, M = (i) => {
    i.preventDefault(), $.trim() && (g(!1), U("blocked", { reason: $ }));
  }, G = (i) => {
    J(!1), i !== t.project && h(() => b.patch(`${x}/todos/${t.id}`, { version: t.version, project: i }), "Задача перенесена");
  }, n = (i) => {
    i.preventDefault(), !(!j.trim() || d) && h(async () => {
      await b.patch(`${x}/todos/${t.id}`, { version: t.version, title: j, description: T, jira_key: u }), S(!1);
    }, "Сохранено");
  }, E = (i) => {
    i.preventDefault(), !(!R.trim() || d) && h(async () => {
      await b.post(`${x}/todos/${t.id}/notes`, { text: R }), r("");
    }, "Заметка добавлена");
  }, v = () => {
    const i = O.trim();
    !i || d || (h(() => b.post(`${x}/todos/${t.id}/approve`, { description: i }), "Описание утверждено"), W(!1));
  }, F = !!t.description && t.status !== "running", w = p.find((i) => i.path === t.project), ee = (w == null ? void 0 : w.name) ?? (t.project ? t.project : "Точечные");
  return /* @__PURE__ */ a("div", { className: "row", children: [
    /* @__PURE__ */ a("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: m,
          style: { color: B[t.status], borderColor: B[t.status], background: "transparent", cursor: "pointer" },
          children: X[t.status]
        }
      ),
      /* @__PURE__ */ e("span", { className: "title", onClick: m, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: t.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: m,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: t.status === "running" ? "В работе в сессии" : t.summary ? `Итог: ${t.summary}` : t.description ? t.description.split(`
`)[0] : "Описание не утверждено"
        }
      ),
      t.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: t.jira_key }),
      /* @__PURE__ */ a("span", { className: "pill", style: { color: (w == null ? void 0 : w.color) || "#aab0bb", borderColor: (w == null ? void 0 : w.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        w != null && w.icon ? `${w.icon} ` : "",
        ee
      ] }),
      t.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: "Открыть сессию, в которой работает эта задача",
          onClick: () => y(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`),
          children: "Открыть сессию →"
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: m, children: s ? "свернуть" : "подробнее" })
    ] }),
    s && /* @__PURE__ */ a("div", { className: "fold", children: [
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Статус" }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: le.map((i) => /* @__PURE__ */ e(
          L,
          {
            label: X[i],
            on: t.status === i,
            color: B[i],
            disabled: d,
            onClick: () => q(i)
          },
          i
        )) }),
        c && /* @__PURE__ */ a("form", { onSubmit: M, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: "Причина блокировки (Enter — сохранить)",
              value: $,
              onChange: (i) => N(i.target.value)
            }
          ),
          /* @__PURE__ */ e(k, { primary: !0, type: "submit", disabled: !$.trim() || d, children: "Заблокировать" }),
          /* @__PURE__ */ e(k, { onClick: () => g(!1), children: "Отмена" })
        ] }),
        t.blocked_reason && t.status === "blocked" && /* @__PURE__ */ a("div", { className: "danger", children: [
          "Причина: ",
          t.blocked_reason
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(L, { label: "Точечные задачи", on: t.project === D, disabled: d, onClick: () => G(D) }),
          p.map((i) => /* @__PURE__ */ e(L, { label: i.name, on: t.project === i.path, disabled: d, onClick: () => G(i.path) }, i.path)),
          !Y && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => J(!0), children: "перенести…" })
        ] })
      ] }),
      t.summary && /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Итог сессии" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            readOnly: !0,
            value: t.summary,
            rows: 3,
            className: "resizable",
            onFocus: (i) => i.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(k, { onClick: () => {
          var i;
          (i = navigator.clipboard) == null || i.writeText(t.summary), f("Итог скопирован", { type: "success" });
        }, children: "Копировать итог" }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Описание" }),
        I ? /* @__PURE__ */ a("form", { onSubmit: n, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: j, onChange: (i) => C(i.target.value), placeholder: "Название" }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: T, onChange: (i) => _(i.target.value) }),
          /* @__PURE__ */ e("input", { value: u, onChange: (i) => P(i.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(k, { primary: !0, type: "submit", disabled: !j.trim() || d, children: "Сохранить" }),
            /* @__PURE__ */ e(k, { onClick: () => S(!1), children: "Отмена" })
          ] })
        ] }) : /* @__PURE__ */ a(Q, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: t.description || "Пока не утверждено" }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            C(t.title), _(t.description), P(t.jira_key), S(!0);
          }, children: "редактировать" }) })
        ] })
      ] }),
      !t.description || K ? /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Черновик" }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: O, onChange: (i) => z(i.target.value), placeholder: "Напишите описание или сгенерируйте черновик" }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(k, { onClick: () => void h(() => b.post(`${x}/todos/${t.id}/generate`, {}), "Черновик готов"), disabled: d, children: "Сгенерировать" }),
          /* @__PURE__ */ e(k, { primary: !0, onClick: v, disabled: d || !O.trim(), children: "Утвердить описание" }),
          K && /* @__PURE__ */ e(k, { onClick: () => W(!1), children: "Отмена" })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        z(t.description), W(!0);
      }, children: "Новый черновик (перезаписать описание)" }) }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заметки о ходе работы" }),
        (t.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "заметок пока нет: сессия пишет их по ходу работы" }),
        (t.notes ?? []).map((i) => /* @__PURE__ */ a("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ a("span", { className: "muted", children: [
            new Date(i.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: i.text })
        ] }, i.at)),
        /* @__PURE__ */ a("form", { onSubmit: E, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: "Добавить заметку (Enter)", value: R, onChange: (i) => r(i.target.value) }),
          /* @__PURE__ */ e(k, { type: "submit", disabled: !R.trim() || d, children: "Добавить" })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Запуск" }),
        !t.project && /* @__PURE__ */ e("span", { className: "muted", children: "Без проекта запускается в домашней папке." }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(
            k,
            {
              primary: !0,
              disabled: d || !F,
              onClick: () => void h(() => b.post(`${x}/todos/${t.id}/launch`, {}), "Сессия запущена"),
              children: "Запустить в новой сессии"
            }
          ),
          !t.description && /* @__PURE__ */ e("span", { className: "muted", children: "сначала утвердите описание" })
        ] }),
        /* @__PURE__ */ a("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "по времени:" }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: A, onChange: (i) => H(i.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            k,
            {
              disabled: d || !A,
              onClick: () => void h(() => b.post(`${x}/todos/${t.id}/schedule`, { at: A || null }), "Расписание сохранено"),
              children: "Запланировать"
            }
          ),
          t.scheduled_at && /* @__PURE__ */ a(Q, { children: [
            /* @__PURE__ */ e("span", { children: new Date(t.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void h(() => b.post(`${x}/todos/${t.id}/schedule`, { at: null }), "Расписание снято"), children: "снять" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void h(() => b.del(`${x}/todos/${t.id}`), "Задача удалена"), children: "Удалить задачу" }) })
    ] })
  ] });
}
export {
  $e as default
};
