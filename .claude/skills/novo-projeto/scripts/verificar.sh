#!/usr/bin/env bash
# Roda todas as checagens e deixa a previa no ar. Uso: verificar.sh [porta]
# O typecheck vem depois do build porque le os tipos que ele gera em .next-audit.
# A performance roda sozinha para os tempos nao sofrerem com as outras auditorias.
set -u
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)" || exit 1
PORT="${1:-7500}"
URL="http://localhost:$PORT"
LOGS="$(mktemp -d)"
FAILED=0

if ss -ltn | grep -q ":$PORT "; then
  echo "A porta $PORT ja esta em uso. Encerre aquele servidor ou passe outra porta."
  exit 1
fi

run() {
  local name="$1"; shift
  if "$@" > "$LOGS/$name.log" 2>&1; then echo "ok     $name"
  else echo "FALHOU $name"; tail -n 25 "$LOGS/$name.log"; return 1; fi
}
wait_all() { local pid; for pid in "$@"; do wait "$pid" || FAILED=1; done; }

run lint npm run lint & a=$!
run assets npm run check:assets & b=$!
run build npm run audit:build & c=$!
wait_all $a $b $c
run tipos npm run typecheck || FAILED=1
[ "$FAILED" = 0 ] || { echo "Logs: $LOGS"; exit 1; }

NEXT_DIST_DIR=.next-audit setsid node_modules/.bin/next start -p "$PORT" > "$LOGS/server.log" 2>&1 < /dev/null &
curl -sfo /dev/null --retry 20 --retry-connrefused --retry-delay 1 "$URL/projetos" \
  || { echo "O servidor nao subiu."; tail "$LOGS/server.log"; exit 1; }

pids=()
for audit in functional responsive a11y content security; do
  run "$audit" node "scripts/audit-$audit.mjs" "$URL" & pids+=($!)
done
wait_all "${pids[@]}"
run perf node scripts/audit-perf.mjs "$URL" || FAILED=1

echo "Previa: $URL/projetos"
echo "Logs: $LOGS"
exit "$FAILED"
