# Task Dashboard — User Guide (English)

Task Dashboard is a task board inside Kiro Crew. Tasks are grouped by project. Each task has a description that an LLM drafts and you approve. One click starts the task in a new agent session with full context.

Russian version: [README.md](README.md).

---

## 1. Concepts

| Term | Meaning |
|---|---|
| **Project** | A folder on your machine, with a colour and an icon. Agents work inside it. |
| **Standalone task** | A task without a project. It runs in your home folder. |
| **Description** | The approved brief for the agent: goal, context, definition of done, links. Nothing runs without it. |
| **Status** | `open`, `running`, `done`, `blocked`, `cancelled`. |
| **Summary** | A Markdown file the session writes when it finishes. It is saved in the summary folder. |

---

## 2. Requirements

- Kiro Crew 0.15 or newer, and `kiro-cli`.
- `git`.
- **`glab` (GitLab CLI) is required for git work.** Task Dashboard uses it to open merge requests and to read their status. Install `glab`, then sign in to your GitLab once:

  ```bash
  glab auth login
  glab auth status   # check that you are signed in
  ```

- Without `glab`, tasks, descriptions and sessions work as usual. A merge request cannot be opened from the panel, and the merge request status is not checked.

---

## 3. Install and update

```bash
kirocrew app install /path/to/task-dashboard
kirocrew app enable task-dashboard
```

To update after changes, raise `version` in `app.json` and run:

```bash
kirocrew app update task-dashboard
```

---

## 4. Quick start

1. Open **Task Dashboard** in the Kiro Crew sidebar.
2. Click **New project** and pick a folder by clicking through the folder picker. You can't type a path.
3. Open the project and click **New task**. Enter a title and a short text.
4. Click **Generate**. A temporary session drafts the description. The draft is deleted afterwards.
5. Edit the draft if needed, or write your own text, then click **Approve description**.
6. Click **Launch** to start now, or **Schedule** to set a time. The task opens a new session in the project folder.
7. Click **Open session →** on the task to follow the agent.

---

## 5. Working with tasks

- **Statuses.** Filter the list by status, or by live state: *In progress* or *Needs attention*.
- **Notes.** Add notes to a task at any time. The agent can add notes too.
- **Blocked.** The agent sets `blocked` with a reason such as "Waiting for you: …". Answer in the reply box and the task continues.
- **Done.** The agent marks the task `done` with a short summary. Use **Copy summary** to copy it.
- **Jira key (optional).** Enter a key such as `TASK-1234` to link the task to Jira.
- **Chains.** A task can follow a finished task. The new session gets the previous summary as context.
- **Worktree.** A task can run in its own git worktree, so it does not touch your main branch. From the task you can open a merge request for the worktree (needs `glab`, see section 2) or remove the worktree. Removal refuses a worktree with uncommitted changes, and a merge request is opened only from a clean one.
- **Tasks from chat.** In a Kiro Crew chat, write "add to todo" (or "todo") and the agent creates the task. It first looks for a similar task and extends it, so duplicates are avoided.

---

## 6. Side panel: Markdown files

The right-hand side panel shows Markdown files. Open it with the 📄 button in the top bar. The panel remembers whether it was open.

### Summary files

- The panel lists the `.md` files in the **summary folder**, newest first. Click a file to read it.
- **← Back to the list** returns to the list.
- The list refreshes every 10 seconds.
- Files over 512 KB are shown only in part, and the panel says so.

### Markdown links from a chat

When a Kiro Crew chat is embedded in a task, a file path the agent mentions becomes a link. Clicking a **`.md` file** opens it in the side panel, so you don't leave the task.

Limits:
- Only `.md` files open in the panel. Clicking another file type shows an error in the panel.
- Use **absolute paths** (for example `/home/you/project/notes.md`). A relative path such as `notes.md` is refused.
- The panel reads files on your machine only. Nothing is uploaded.

---

## 7. Sticky headers

The top bar, the project header and the task title stay at the top while you scroll. Each header sits under the one above it, so **← All projects** and the task title are always visible.

---

## 8. Settings

Click **⚙** in the top bar.

- **Language:** English, Українська, Русский. The UI and the prompts follow this setting.
- **Summary folder:** where the session summaries are saved. The default is `data/summaries` inside the app folder. The summary list and the side panel read from this folder.
- **Prompts:** edit the prompts used to generate descriptions and to launch sessions, per language.

The folder you pick is stored in `settings.json`. Obsidian is not needed.

---

## 9. Agent commands

Agents use the CLI `cli/todo.py` to report progress:

```bash
python3 cli/todo.py add|list|show|update|note|done|block|similar
```

- `note` adds a progress note.
- `done --summary "…"` finishes the task with a summary.
- `block --reason "Waiting for you: …"` asks you for input.

You rarely need these yourself. They are what the agent runs.

---

## 10. Troubleshooting

| Problem | What to check |
|---|---|
| The description is not generated | Is `kiro-cli` installed? Look at the Kiro Crew gateway log. |
| A merge request cannot be opened, or its status is not shown | Is `glab` installed and signed in? Run `glab auth status`; if you are not signed in, run `glab auth login`. |
| A scheduled task did not start | Scheduled tasks run inside the gateway process. If the gateway was off at the set time, the task starts on the first check after it is back on. |
| The side panel is empty | Check the summary folder in ⚙. The list only shows `.md` files that are directly in that folder. |
| A chat link does not open in the panel | The link must be an absolute path to a `.md` file. |
| The sticky header is not sticky | Some parent element may clip overflow. Please report it with a screenshot. |

---

## 11. Development

```bash
cd ui && npm install && npm run build      # build the UI
cd ui && npm run typecheck                 # type-check
python3 -m pytest -q -p no:cacheprovider   # run the tests
```

Structure:

```
app.json            Kiro Crew app manifest
backend/            gateway hooks and routes: store, launcher, scheduler, prompts
cli/todo.py         CLI for agents: add, list, show, update, note, done, block, similar
skills/todo/        chat skill
ui/                 React (Vite) interface, built to ui/dist
tests/              pytest
```

Data is stored locally in JSON. Writes are locked (`flock`), atomic, and versioned (409 on conflict). The scheduler runs inside the gateway process and checks every 30 seconds. If the gateway was off at the set time, the task starts on the first check after it is back on.

---

© Владислав Симоненко. Idea, design and development.
