#!/usr/bin/env bash
# Smoke-перевірка після оновлення KiroCrew. Тільки читання: лише GET, нічого не запускає і не пише.
# Env: KIROCREW_BOUND_PORT|KIROCREW_PORT (за замовч. 5476), KIROCREW_APP_TOKEN (для /api/chat/* і /api/apps/*),
#      TD_TODOS (шлях до todos.json), KIROCREW_PATCH_MARKER (маркер патча обгортки у bin/kirocrew).
# Вихід: 0 якщо немає FAIL, інакше 1. OK/FAIL/WARN/SKIP/INFO у таблиці.
set -uo pipefail

PORT="${KIROCREW_BOUND_PORT:-${KIROCREW_PORT:-5476}}"
BASE="http://127.0.0.1:$PORT"
TOKEN="${KIROCREW_APP_TOKEN:-}"
TODOS="${TD_TODOS:-$HOME/.kiro/crew/apps/task-dashboard/data/todos.json}"
FAILS=0

row() { printf '%-5s %-24s %s\n' "$1" "$2" "$3"; [ "$1" = FAIL ] && FAILS=$((FAILS + 1)); true; }

# get PATH AUTH(0|1): stdout = тіло, останній рядок = HTTP-код ("" якщо шлюз не відповів)
get() {
  local a=(-sS -m 8 -w '\n%{http_code}' -G "$BASE$1")
  [ "$2" = 1 ] && a+=(--data-urlencode "token=$TOKEN")
  curl "${a[@]}" 2>/dev/null || printf '\n'
}
code_of() { printf '%s' "${1##*$'\n'}"; }
body_of() { printf '%s' "${1%$'\n'*}"; }

# 1. Версія: kirocrew --version має містити активну версію (current -> versions/…)
VER="$(timeout 10 kirocrew --version 2>/dev/null | head -1)"
CUR="$(basename "$(readlink "$HOME/dev-tools/kirocrew/current" 2>/dev/null)")"
if [ -n "$VER" ] && [ -n "$CUR" ] && [[ "$VER" == *"$CUR"* ]]; then row OK "kirocrew version" "$VER (current=$CUR)"
else row FAIL "kirocrew version" "'${VER:-немає}' не відповідає current='${CUR:-?}'"; fi

# 2. Шлюз відповідає (health без токена)
out="$(get /api/health 0)"; code="$(code_of "$out")"
if [ "$code" = 200 ]; then row OK "gateway health" "HTTP 200 (127.0.0.1:$PORT)"
else row FAIL "gateway health" "HTTP ${code:-немає відповіді} (127.0.0.1:$PORT)"; fi

# 3-4. Маршрути з токеном
SLOTS_OK=0; KNOWN=""
if [ -z "$TOKEN" ]; then
  row SKIP "chat / TD routes" "KIROCREW_APP_TOKEN не задано: /api/chat/* і /api/apps/* не перевірено"
else
  out="$(get /api/chat/slots 1)"; code="$(code_of "$out")"; SLOTS="$(body_of "$out")"
  if [ "$code" = 200 ] && printf '%s' "$SLOTS" | jq -e 'def r: if type=="array" then . else (.slots // .items // .data // []) end; r | all(has("key") and has("running") and has("pending_approval"))' >/dev/null 2>&1; then
    row OK "GET /api/chat/slots" "JSON, key/running/pending_approval"; SLOTS_OK=1
    KNOWN="$(printf '%s' "$SLOTS" | jq -r 'def r: if type=="array" then . else (.slots // .items // .data // []) end; r[].key')"
  else row FAIL "GET /api/chat/slots" "HTTP ${code:-?} або JSON без очікуваних полів"; fi

  out="$(get /api/chat/folders 1)"; code="$(code_of "$out")"; FOLDERS="$(body_of "$out")"
  if [ "$code" = 200 ] && printf '%s' "$FOLDERS" | jq -e 'def r: if type=="array" then . else (.folders // .items // .data // []) end; r | all(has("key"))' >/dev/null 2>&1; then
    row OK "GET /api/chat/folders" "JSON, поле key"
  else row FAIL "GET /api/chat/folders" "HTTP ${code:-?} або JSON без поля key"; fi

  out="$(get /api/apps/task-dashboard/health 1)"; code="$(code_of "$out")"
  if [ "$code" = 200 ]; then row OK "TD health" "HTTP 200"; else row FAIL "TD health" "HTTP ${code:-немає відповіді}"; fi

  out="$(get /api/apps/task-dashboard/todos 1)"; code="$(code_of "$out")"
  if [ "$code" = 200 ] && body_of "$out" | jq -e . >/dev/null 2>&1; then row OK "TD todos route" "HTTP 200, JSON"
  else row FAIL "TD todos route" "HTTP ${code:-немає відповіді} або не JSON"; fi
fi

# 5. Файл задач читається; статуси і зв'язок з шлюзом (read-only)
if [ -r "$TODOS" ] && jq -e '.todos|type=="object" or type=="array"' "$TODOS" >/dev/null 2>&1; then
  row OK "todos.json" "$(jq -r '.todos|length' "$TODOS") задач читається"
  row INFO "задачі за статусом" "$(jq -r '[.todos[].status] | group_by(.) | map("\(.[0])=\(length)") | join(" ")' "$TODOS")"
  SIDS="$(jq -r '.todos[] | .launched_session_id // empty | select(length>0)' "$TODOS" | sort -u)"
  N_SID="$(printf '%s' "$SIDS" | grep -c . || true)"
  if [ "$SLOTS_OK" = 1 ]; then
    UNK="$(comm -23 <(printf '%s\n' "$SIDS" | grep . | sort -u) <(printf '%s\n' "$KNOWN" | grep . | sort -u) | grep -c . || true)"
    row INFO "launched_session_id" "$N_SID id, не знайдено в /api/chat/slots: $UNK (припущення: key = session id)"
  else row SKIP "launched_session_id" "$N_SID id; зіставлення з шлюзом потребує токена"; fi
else row FAIL "todos.json" "немає читабельного файлу або .todos не масив: $TODOS"; fi

# 6. Патч обгортки: маркер має бути у bin/kirocrew; без маркера - нагадування
BIN="$(readlink -f "$HOME/.local/bin/kirocrew" 2>/dev/null)"
if [ -z "${KIROCREW_PATCH_MARKER:-}" ]; then row WARN "патч обгортки" "маркер не задано: повторити патч обгортки"
elif [ -n "$BIN" ] && rg -qF -- "$KIROCREW_PATCH_MARKER" "$BIN"; then row OK "патч обгортки" "маркер є"
else row WARN "патч обгортки" "маркера немає: повторити патч обгортки"; fi

echo "Підсумок: FAIL=$FAILS"
[ "$FAILS" -eq 0 ]
