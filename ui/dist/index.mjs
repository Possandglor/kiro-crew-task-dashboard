import { jsxs as n, jsx as e, Fragment as X } from "react/jsx-runtime";
import { useAppApi as he, useNotify as oe, useNavigate as ue } from "@kirocrew/app-sdk";
import { PageHeader as me, Btn as y, EmptyState as se } from "@kirocrew/app-sdk/ui";
import { useState as l, useCallback as ne, useEffect as q, useMemo as be } from "react";
const S = "/api/apps/task-dashboard", O = "", re = ["open", "running", "done", "blocked", "cancelled"], Z = {
  open: "Открыта",
  running: "В работе",
  done: "Выполнено",
  blocked: "Заблокирована",
  cancelled: "Отменено"
}, Y = {
  open: "#e0b84f",
  running: "#6c9fff",
  done: "#6fcf97",
  blocked: "#ec6f6f",
  cancelled: "#8b919c"
}, ae = ["#6c9fff", "#6fcf97", "#e0b84f", "#ec6f6f", "#b58cff", "#4fd1c5", "#f08c5a", "#8b919c"], ie = ["📁", "🚀", "🛠", "📊", "🧪", "📦", "🎯", "🌐", "🔒", "📚", "⚙️", "💡"], te = "tdb.lastProject", fe = `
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
function le(r) {
  return r instanceof Error ? r.message : String(r);
}
function G(r, t) {
  return r ? t && r === t ? "~" : t && r.startsWith(t + "/") ? "~" + r.slice(t.length) : r : "";
}
function A(r) {
  const t = r.on ? { background: r.color ?? "#e8e8ea" } : void 0;
  return /* @__PURE__ */ n("button", { type: "button", className: `chip${r.on ? " on" : ""}`, style: t, disabled: r.disabled, onClick: r.onClick, children: [
    r.label,
    r.count !== void 0 ? ` ${r.count}` : ""
  ] });
}
function de({ todos: r }) {
  const t = r.length, o = r.filter((u) => u.status === "done").length, s = t ? Math.round(o / t * 100) : 0;
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 6 }, children: [
    /* @__PURE__ */ e("div", { className: "bar", children: /* @__PURE__ */ e("span", { style: { width: `${s}%` } }) }),
    /* @__PURE__ */ n("div", { className: "muted", children: [
      "выполнено ",
      o,
      " из ",
      t
    ] })
  ] });
}
function ge({ todos: r }) {
  const t = re.map((o) => ({ s: o, n: r.filter((s) => s.status === o).length })).filter((o) => o.n > 0);
  return t.length === 0 ? /* @__PURE__ */ e("span", { className: "muted", children: "задач нет" }) : /* @__PURE__ */ e("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }, children: t.map(({ s: o, n: s }) => /* @__PURE__ */ n("span", { style: { color: Y[o] }, children: [
    "● ",
    s,
    " ",
    Z[o].toLowerCase()
  ] }, o)) });
}
function $e() {
  const r = he(), t = oe(), o = ue(), [s, u] = l([]), [h, p] = l([]), [f, v] = l(""), [g, C] = l(() => {
    try {
      return localStorage.getItem(te);
    } catch {
      return null;
    }
  }), [d, I] = l(!1), k = ne((m) => {
    C(m);
    try {
      m === null ? localStorage.removeItem(te) : localStorage.setItem(te, m);
    } catch {
    }
  }, []);
  q(() => {
    d && g && g !== O && !h.some((m) => m.path === g) && k(null);
  }, [d, g, h, k]);
  const [D, x] = l(null), [$, T] = l(!1), N = ne(async () => {
    try {
      const m = await r.get(`${S}/todos`);
      u(m.todos), p(m.projects), v(m.home), x(null), I(!0);
    } catch (m) {
      x(le(m));
    }
  }, [r]);
  q(() => {
    N();
    const m = setInterval(() => void N(), 5e3);
    return () => clearInterval(m);
  }, [N]);
  const E = async (m, c) => {
    T(!0);
    try {
      await m(), c && t(c, { type: "success" }), await N();
    } catch (P) {
      t(le(P), { type: "error" });
    } finally {
      T(!1);
    }
  };
  return /* @__PURE__ */ n("div", { className: "tdb", style: { padding: 24, display: "grid", gap: 20, width: "100%", boxSizing: "border-box" }, children: [
    /* @__PURE__ */ e("style", { children: fe }),
    /* @__PURE__ */ e(me, { title: "Task Dashboard" }),
    D && /* @__PURE__ */ n("div", { className: "danger", children: [
      "Не удалось загрузить данные: ",
      D
    ] }),
    g === null ? /* @__PURE__ */ e(ye, { todos: s, projects: h, home: f, busy: $, run: E, api: r, onOpen: k }) : /* @__PURE__ */ e(
      xe,
      {
        projectKey: g,
        todos: s.filter((m) => m.project === g),
        projects: h,
        home: f,
        busy: $,
        run: E,
        onPathChange: k,
        api: r,
        navigate: o,
        onBack: () => k(null)
      },
      g
    ),
    /* @__PURE__ */ e("div", { className: "tdb-credit", children: "© Владислав Симоненко" })
  ] });
}
function ce(r) {
  const { api: t, onPick: o, initial: s } = r, [u, h] = l(null), [p, f] = l(""), v = ne(async (C) => {
    try {
      const d = await t.get(`${S}/dirs${C ? `?path=${encodeURIComponent(C)}` : ""}`);
      h(d), f("");
    } catch (d) {
      f(le(d));
    }
  }, [t]);
  if (q(() => {
    v(s || void 0);
  }, [v, s]), !u) return /* @__PURE__ */ e("div", { className: "muted", children: p || "Открываю папки…" });
  const g = u.path.replace(u.home, "").split("/").filter(Boolean);
  return /* @__PURE__ */ n("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v(u.home), children: "домашняя" }),
      g.map((C, d) => {
        const I = u.home + "/" + g.slice(0, d + 1).join("/");
        return /* @__PURE__ */ n("span", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "/" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void v(I), children: C })
        ] }, I);
      })
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", maxHeight: 220, overflow: "auto" }, children: [
      u.parent && /* @__PURE__ */ e(A, { label: "↑ наверх", onClick: () => void v(u.parent) }),
      u.dirs.length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "внутри нет папок" }),
      u.dirs.map((C) => /* @__PURE__ */ e(A, { label: `📁 ${C}`, onClick: () => void v(u.path + "/" + C) }, C))
    ] }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(y, { primary: !0, onClick: () => o(u.path), children: "Выбрать эту папку" }),
      /* @__PURE__ */ e("span", { className: "muted", children: G(u.path, u.home) })
    ] }),
    p && /* @__PURE__ */ e("div", { className: "danger", children: p })
  ] });
}
function ye(r) {
  const { todos: t, projects: o, home: s, busy: u, run: h, api: p, onOpen: f } = r, [v, g] = l(null), [C, d] = l(null), I = (a, L) => {
    const w = o.map((ee) => ee.path), B = w.indexOf(a), j = w.indexOf(L);
    B < 0 || j < 0 || B === j || (w.splice(B, 1), w.splice(j, 0, a), h(() => p.put(`${S}/projects/order`, { paths: w })));
  }, [k, D] = l("none"), [x, $] = l(""), [T, N] = l(""), [E, m] = l(!1), [c, P] = l(ae[0]), [W, K] = l(ie[0]), [_, z] = l(""), [J, R] = l(""), [U, b] = l(""), [F, H] = l(O), Q = be(() => [
    { key: O, name: "Точечные задачи", path: "", color: "", icon: "", todos: t.filter((a) => a.project === O) },
    ...o.map((a) => ({ key: a.path, name: a.name, path: a.path, color: a.color, icon: a.icon, todos: t.filter((L) => L.project === a.path) }))
  ], [t, o]), M = (a) => {
    a.preventDefault(), !(!T || u) && h(async () => {
      await p.post(`${S}/projects`, { name: x, path: T, color: c, icon: W }), $(""), N(""), D("none");
    }, "Проект создан");
  }, V = (a) => {
    a.preventDefault(), !(!_.trim() || u) && h(async () => {
      await p.post(`${S}/todos`, { title: _, description: J, project: F, jira_key: U }), z(""), R(""), b(""), D("none");
    }, "Задача создана");
  };
  return /* @__PURE__ */ n(X, { children: [
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e(y, { primary: !0, onClick: () => {
        m(!1), D(k === "project" ? "none" : "project");
      }, children: "Новый проект" }),
      /* @__PURE__ */ e(y, { onClick: () => D(k === "task" ? "none" : "task"), children: "Новая задача" })
    ] }),
    k === "project" && /* @__PURE__ */ n("form", { onSubmit: M, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Название" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: x, onChange: (a) => $(a.target.value), placeholder: "Например, Payments" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Цвет и иконка" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          ae.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => P(a),
              "aria-label": a,
              style: { width: 22, height: 22, borderRadius: 11, background: a, border: c === a ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
            },
            a
          )),
          /* @__PURE__ */ e("span", { style: { width: 12 } }),
          ie.map((a) => /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => K(a),
              style: { fontSize: 18, background: W === a ? "#262a33" : "transparent", border: "1px solid " + (W === a ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
              children: a
            },
            a
          ))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Папка проекта" }),
        T && !E ? /* @__PURE__ */ n("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { children: G(T, s) }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => m(!0), children: "сменить" })
        ] }) : /* @__PURE__ */ e(ce, { api: p, initial: s, onPick: (a) => {
          N(a), m(!1);
        } })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !T || u, children: "Создать проект" }) })
    ] }),
    k === "task" && /* @__PURE__ */ n("form", { onSubmit: V, className: "panel", style: { display: "grid", gap: 14 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: _, onChange: (a) => z(a.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(A, { label: "Точечные задачи", on: F === O, onClick: () => H(O) }),
          o.map((a) => /* @__PURE__ */ e(A, { label: a.name, on: F === a.path, onClick: () => H(a.path) }, a.path))
        ] })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: J, onChange: (a) => R(a.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: U, onChange: (a) => b(a.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !_.trim() || u, children: "Создать задачу" }) })
    ] }),
    Q.length === 0 && /* @__PURE__ */ e(se, { title: "Проектов пока нет" }),
    o.length > 1 && /* @__PURE__ */ e("div", { className: "muted", children: "Перетащите карточку проекта на другую, чтобы поменять порядок." }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }, children: Q.map((a) => {
      const L = a.key !== O;
      return /* @__PURE__ */ n(
        "div",
        {
          role: "button",
          tabIndex: 0,
          draggable: L,
          className: `card${a.key === O ? " dashed" : ""}${v === a.key ? " dragging" : ""}${C === a.key && v && v !== a.key ? " drop" : ""}`,
          style: a.color ? { borderTop: `4px solid ${a.color}` } : void 0,
          onDragStart: L ? (w) => {
            g(a.key), w.dataTransfer.effectAllowed = "move", w.dataTransfer.setData("text/plain", a.key);
          } : void 0,
          onDragOver: L && v ? (w) => {
            w.preventDefault(), d(a.key);
          } : void 0,
          onDragLeave: () => d((w) => w === a.key ? null : w),
          onDrop: L && v ? (w) => {
            w.preventDefault();
            const B = v;
            g(null), d(null), I(B, a.key);
          } : void 0,
          onDragEnd: () => {
            g(null), d(null);
          },
          onClick: () => f(a.key),
          onKeyDown: (w) => {
            w.key === "Enter" && f(a.key);
          },
          children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { style: { fontSize: 16, fontWeight: 600, color: a.color || void 0 }, children: [
                a.icon ? `${a.icon} ` : "",
                a.name
              ] }),
              /* @__PURE__ */ e("div", { className: "muted", style: { wordBreak: "break-all" }, children: a.path ? G(a.path, s) : "без папки, запускаются в домашней" })
            ] }),
            /* @__PURE__ */ e(de, { todos: a.todos }),
            /* @__PURE__ */ e(ge, { todos: a.todos })
          ]
        },
        a.key || "standalone"
      );
    }) })
  ] });
}
function ve(r) {
  const { api: t, run: o, project: s, home: u, taskCount: h, onClose: p, onMoved: f, onDeleted: v } = r, [g, C] = l(s.name), [d, I] = l(s.color), [k, D] = l(s.icon), [x, $] = l(s.path), [T, N] = l(!1);
  q(() => {
    const c = (P) => {
      P.key === "Escape" && p();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [p]);
  const E = (c) => {
    if (c.preventDefault(), !g.trim()) return;
    const P = { name: g.trim(), color: d, icon: k }, W = x !== s.path;
    W && (P.path = x), o(async () => {
      await t.patch(`${S}/projects?path=${encodeURIComponent(s.path)}`, P), p(), W && f(x);
    }, "Настройки сохранены");
  }, m = () => {
    h > 0 || !window.confirm(`Удалить проект «${s.name}»?`) || o(async () => {
      await t.del(`${S}/projects?path=${encodeURIComponent(s.path)}`), p(), v();
    }, "Проект удалён");
  };
  return /* @__PURE__ */ e("div", { onClick: p, style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }, children: /* @__PURE__ */ n(
    "form",
    {
      onClick: (c) => c.stopPropagation(),
      onSubmit: E,
      className: "panel",
      style: { display: "grid", gap: 14, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", background: "#161920" },
      children: [
        /* @__PURE__ */ n("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ e("span", { style: { fontSize: 16, fontWeight: 600 }, children: "Настройки проекта" }),
          /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: p, children: "Закрыть (Esc)" })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: "Название" }),
          /* @__PURE__ */ e("input", { autoFocus: !0, value: g, onChange: (c) => C(c.target.value) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: "Цвет и иконка" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
            ae.map((c) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => I(c),
                "aria-label": c,
                style: { width: 22, height: 22, borderRadius: 11, background: c, border: d === c ? "2px solid #fff" : "2px solid transparent", cursor: "pointer" }
              },
              c
            )),
            /* @__PURE__ */ e("span", { style: { width: 12 } }),
            ie.map((c) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => D(c),
                style: { fontSize: 18, background: k === c ? "#262a33" : "transparent", border: "1px solid " + (k === c ? "#3d4350" : "transparent"), borderRadius: 8, cursor: "pointer", padding: "2px 5px" },
                children: c
              },
              c
            ))
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("div", { className: "label", children: "Папка проекта" }),
          /* @__PURE__ */ n("div", { className: "muted", style: { wordBreak: "break-all", color: x !== s.path ? "#e0b84f" : void 0 }, children: [
            G(x, u),
            x !== s.path && "  (будет изменена)"
          ] }),
          T ? /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: [
            /* @__PURE__ */ e(ce, { api: t, initial: x || u, onPick: (c) => {
              $(c), N(!1);
            } }),
            /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(y, { onClick: () => N(!1), children: "Отмена выбора" }) })
          ] }) : /* @__PURE__ */ e("div", { style: { marginTop: 6 }, children: /* @__PURE__ */ e(y, { onClick: () => N(!0), children: "Сменить папку" }) }),
          x !== s.path && /* @__PURE__ */ e("div", { className: "muted", style: { marginTop: 6 }, children: "Задачи проекта переедут в новую папку. Уже запущенные сессии останутся в прежней." })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !g.trim(), children: "Сохранить" }),
          /* @__PURE__ */ e(y, { onClick: p, children: "Отмена" }),
          /* @__PURE__ */ e("span", { style: { marginLeft: "auto" } }),
          h === 0 ? /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: m, children: "Удалить проект" }) : /* @__PURE__ */ n("span", { className: "muted", children: [
            "Удалить можно, когда в проекте нет задач (",
            h,
            ")"
          ] })
        ] })
      ]
    }
  ) });
}
function xe(r) {
  const { projectKey: t, todos: o, projects: s, home: u, busy: h, run: p, api: f, navigate: v, onBack: g, onPathChange: C } = r, d = s.find((b) => b.path === t), [I, k] = l(!1), D = t === O ? "Точечные задачи" : (d == null ? void 0 : d.name) ?? t, x = (d == null ? void 0 : d.color) || void 0, [$, T] = l("all"), [N, E] = l(!1), [m, c] = l(""), [P, W] = l(""), [K, _] = l(""), [z, J] = l(null), R = $ === "all" ? o : o.filter((b) => b.status === $), U = (b) => {
    b.preventDefault(), !(!m.trim() || h) && p(async () => {
      await f.post(`${S}/todos`, { title: m, description: P, jira_key: K, project: t }), c(""), W(""), _(""), E(!1);
    }, "Задача создана");
  };
  return /* @__PURE__ */ n(X, { children: [
    I && d && /* @__PURE__ */ e(
      ve,
      {
        api: f,
        run: p,
        project: d,
        home: u,
        taskCount: o.length,
        onClose: () => k(!1),
        onMoved: C,
        onDeleted: g
      }
    ),
    /* @__PURE__ */ n("div", { style: { display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: g, children: "← Все проекты" }),
      /* @__PURE__ */ n("span", { style: { fontSize: 20, fontWeight: 600, color: x }, children: [
        d != null && d.icon ? `${d.icon} ` : "",
        D
      ] }),
      t !== O && /* @__PURE__ */ e("span", { className: "muted", children: G(t, u) }),
      t !== O && d && /* @__PURE__ */ e("button", { type: "button", className: "link", style: { marginLeft: "auto" }, onClick: () => k(!0), children: "Настройки проекта" })
    ] }),
    /* @__PURE__ */ e(de, { todos: o }),
    /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ e(A, { label: "Все", count: o.length, on: $ === "all", color: "#e8e8ea", onClick: () => T("all") }),
      re.map((b) => /* @__PURE__ */ e(
        A,
        {
          label: Z[b],
          count: o.filter((F) => F.status === b).length,
          on: $ === b,
          color: Y[b],
          onClick: () => T(b)
        },
        b
      )),
      /* @__PURE__ */ e("span", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ e(y, { primary: !0, onClick: () => E(!N), children: N ? "Закрыть" : "Новая задача" }) })
    ] }),
    N && /* @__PURE__ */ n("form", { onSubmit: U, className: "panel", style: { display: "grid", gap: 12 }, children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заголовок *" }),
        /* @__PURE__ */ e("input", { autoFocus: !0, value: m, onChange: (b) => c(b.target.value), placeholder: "Что нужно сделать" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Короткий текст (описание можно сгенерировать по нему)" }),
        /* @__PURE__ */ e("textarea", { rows: 3, value: P, onChange: (b) => W(b.target.value) })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Jira" }),
        /* @__PURE__ */ e("input", { value: K, onChange: (b) => _(b.target.value), placeholder: "IDA-1234 (необязательно)" })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !m.trim() || h, children: "Создать задачу" }) })
    ] }),
    R.length === 0 && /* @__PURE__ */ e(se, { title: o.length === 0 ? "Задач пока нет" : "Нет задач с таким статусом" }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gap: 8 }, children: R.map((b) => /* @__PURE__ */ e(
      ke,
      {
        todo: b,
        open: z === b.id,
        onToggle: () => J(z === b.id ? null : b.id),
        projects: s,
        busy: h,
        run: p,
        api: f,
        navigate: v
      },
      b.id
    )) })
  ] });
}
function ke(r) {
  const { todo: t, open: o, onToggle: s, projects: u, busy: h, run: p, api: f, navigate: v } = r, g = oe(), [C, d] = l(!1), [I, k] = l(t.blocked_reason), [D, x] = l(!1), [$, T] = l(t.title), [N, E] = l(t.description), [m, c] = l(t.jira_key), [P, W] = l(t.draft_description || t.description), [K, _] = l(!1), [z, J] = l(""), [R, U] = l(""), [b, F] = l(!1);
  q(() => {
    W(t.draft_description || t.description);
  }, [t.draft_description, t.description]);
  const H = (i, pe = {}) => p(() => f.post(`${S}/todos/${t.id}/status`, { version: t.version, status: i, ...pe }), "Статус обновлён"), Q = (i) => {
    if (i === "blocked") {
      d(!0);
      return;
    }
    d(!1), H(i);
  }, M = (i) => {
    i.preventDefault(), I.trim() && (d(!1), H("blocked", { reason: I }));
  }, V = (i) => {
    F(!1), i !== t.project && p(() => f.patch(`${S}/todos/${t.id}`, { version: t.version, project: i }), "Задача перенесена");
  }, a = (i) => {
    i.preventDefault(), !(!$.trim() || h) && p(async () => {
      await f.patch(`${S}/todos/${t.id}`, { version: t.version, title: $, description: N, jira_key: m }), x(!1);
    }, "Сохранено");
  }, L = (i) => {
    i.preventDefault(), !(!z.trim() || h) && p(async () => {
      await f.post(`${S}/todos/${t.id}/notes`, { text: z }), J("");
    }, "Заметка добавлена");
  }, w = () => {
    const i = P.trim();
    !i || h || (p(() => f.post(`${S}/todos/${t.id}/approve`, { description: i }), "Описание утверждено"), _(!1));
  }, B = !!t.description && t.status !== "running", j = u.find((i) => i.path === t.project), ee = (j == null ? void 0 : j.name) ?? (t.project ? t.project : "Точечные");
  return /* @__PURE__ */ n("div", { className: "row", children: [
    /* @__PURE__ */ n("div", { className: "rowline", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "pill",
          onClick: s,
          style: { color: Y[t.status], borderColor: Y[t.status], background: "transparent", cursor: "pointer" },
          children: Z[t.status]
        }
      ),
      /* @__PURE__ */ e("span", { className: "title", onClick: s, style: { flexShrink: 0, maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: t.title }),
      /* @__PURE__ */ e(
        "span",
        {
          onClick: s,
          className: "muted",
          style: { flex: "1 1 0%", width: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
          children: t.status === "running" ? "В работе в сессии" : t.summary ? `Итог: ${t.summary}` : t.description ? t.description.split(`
`)[0] : "Описание не утверждено"
        }
      ),
      t.jira_key && /* @__PURE__ */ e("span", { className: "muted", children: t.jira_key }),
      /* @__PURE__ */ n("span", { className: "pill", style: { color: (j == null ? void 0 : j.color) || "#aab0bb", borderColor: (j == null ? void 0 : j.color) || "#3a3f4b", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis" }, children: [
        j != null && j.icon ? `${j.icon} ` : "",
        ee
      ] }),
      t.launched_session_id && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "sessbtn",
          title: "Открыть сессию, в которой работает эта задача",
          onClick: () => v(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`),
          children: "Открыть сессию →"
        }
      ),
      /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: s, children: o ? "свернуть" : "подробнее" })
    ] }),
    o && /* @__PURE__ */ n("div", { className: "fold", children: [
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Статус" }),
        /* @__PURE__ */ e("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: re.map((i) => /* @__PURE__ */ e(
          A,
          {
            label: Z[i],
            on: t.status === i,
            color: Y[i],
            disabled: h,
            onClick: () => Q(i)
          },
          i
        )) }),
        C && /* @__PURE__ */ n("form", { onSubmit: M, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e(
            "input",
            {
              autoFocus: !0,
              style: { flex: 1 },
              placeholder: "Причина блокировки (Enter — сохранить)",
              value: I,
              onChange: (i) => k(i.target.value)
            }
          ),
          /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !I.trim() || h, children: "Заблокировать" }),
          /* @__PURE__ */ e(y, { onClick: () => d(!1), children: "Отмена" })
        ] }),
        t.blocked_reason && t.status === "blocked" && /* @__PURE__ */ n("div", { className: "danger", children: [
          "Причина: ",
          t.blocked_reason
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Проект" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ e(A, { label: "Точечные задачи", on: t.project === O, disabled: h, onClick: () => V(O) }),
          u.map((i) => /* @__PURE__ */ e(A, { label: i.name, on: t.project === i.path, disabled: h, onClick: () => V(i.path) }, i.path)),
          !b && /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => F(!0), children: "перенести…" })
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
            onFocus: (i) => i.currentTarget.select()
          }
        ),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(y, { onClick: () => {
          var i;
          (i = navigator.clipboard) == null || i.writeText(t.summary), g("Итог скопирован", { type: "success" });
        }, children: "Копировать итог" }) })
      ] }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Описание" }),
        D ? /* @__PURE__ */ n("form", { onSubmit: a, style: { display: "grid", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { autoFocus: !0, value: $, onChange: (i) => T(i.target.value), placeholder: "Название" }),
          /* @__PURE__ */ e("textarea", { rows: 5, value: N, onChange: (i) => E(i.target.value) }),
          /* @__PURE__ */ e("input", { value: m, onChange: (i) => c(i.target.value), placeholder: "Jira" }),
          /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ e(y, { primary: !0, type: "submit", disabled: !$.trim() || h, children: "Сохранить" }),
            /* @__PURE__ */ e(y, { onClick: () => x(!1), children: "Отмена" })
          ] })
        ] }) : /* @__PURE__ */ n(X, { children: [
          /* @__PURE__ */ e("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.55, overflowWrap: "anywhere" }, children: t.description || "Пока не утверждено" }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
            T(t.title), E(t.description), c(t.jira_key), x(!0);
          }, children: "редактировать" }) })
        ] })
      ] }),
      !t.description || K ? /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Черновик" }),
        /* @__PURE__ */ e("textarea", { className: "resizable", rows: 5, value: P, onChange: (i) => W(i.target.value), placeholder: "Напишите описание или сгенерируйте черновик" }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e(y, { onClick: () => void p(() => f.post(`${S}/todos/${t.id}/generate`, {}), "Черновик готов"), disabled: h, children: "Сгенерировать" }),
          /* @__PURE__ */ e(y, { primary: !0, onClick: w, disabled: h || !P.trim(), children: "Утвердить описание" }),
          K && /* @__PURE__ */ e(y, { onClick: () => _(!1), children: "Отмена" })
        ] })
      ] }) : /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => {
        W(t.description), _(!0);
      }, children: "Новый черновик (перезаписать описание)" }) }),
      /* @__PURE__ */ n("div", { className: "section", children: [
        /* @__PURE__ */ e("div", { className: "label", children: "Заметки о ходе работы" }),
        (t.notes ?? []).length === 0 && /* @__PURE__ */ e("span", { className: "muted", children: "заметок пока нет: сессия пишет их по ходу работы" }),
        (t.notes ?? []).map((i) => /* @__PURE__ */ n("div", { style: { fontSize: 13 }, children: [
          /* @__PURE__ */ n("span", { className: "muted", children: [
            new Date(i.at * 1e3).toLocaleString(),
            " · "
          ] }),
          /* @__PURE__ */ e("span", { style: { overflowWrap: "anywhere" }, children: i.text })
        ] }, i.at)),
        /* @__PURE__ */ n("form", { onSubmit: L, style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ e("input", { style: { flex: 1 }, placeholder: "Добавить заметку (Enter)", value: z, onChange: (i) => J(i.target.value) }),
          /* @__PURE__ */ e(y, { type: "submit", disabled: !z.trim() || h, children: "Добавить" })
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
              disabled: h || !B,
              onClick: () => void p(() => f.post(`${S}/todos/${t.id}/launch`, {}), "Сессия запущена"),
              children: "Запустить в новой сессии"
            }
          ),
          !t.description && /* @__PURE__ */ e("span", { className: "muted", children: "сначала утвердите описание" })
        ] }),
        /* @__PURE__ */ n("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ e("span", { className: "muted", children: "по времени:" }),
          /* @__PURE__ */ e("input", { type: "datetime-local", value: R, onChange: (i) => U(i.target.value), style: { width: "auto" } }),
          /* @__PURE__ */ e(
            y,
            {
              disabled: h || !R,
              onClick: () => void p(() => f.post(`${S}/todos/${t.id}/schedule`, { at: R || null }), "Расписание сохранено"),
              children: "Запланировать"
            }
          ),
          t.scheduled_at && /* @__PURE__ */ n(X, { children: [
            /* @__PURE__ */ e("span", { children: new Date(t.scheduled_at * 1e3).toLocaleString() }),
            /* @__PURE__ */ e("button", { type: "button", className: "link", onClick: () => void p(() => f.post(`${S}/todos/${t.id}/schedule`, { at: null }), "Расписание снято"), children: "снять" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("button", { type: "button", className: "link danger", onClick: () => void p(() => f.del(`${S}/todos/${t.id}`), "Задача удалена"), children: "Удалить задачу" }) })
    ] })
  ] });
}
export {
  $e as default
};
