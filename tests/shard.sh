#!/usr/bin/env bash
# Runs one part of the tests, for CI:  tests/shard.sh 3/16
# Part 3 of 16 takes the tests 3, 19, 35, ... of the list. Playwright's own
# --shard cuts the list into blocks: all slow human tests end up together.
set -euo pipefail

part=${1%/*} parts=${1#*/}
playwright=./node_modules/.bin/playwright
list=$(mktemp)
trap 'rm -f "$list"' EXIT

"$playwright" test --list | grep ' › ' | awk -v p="$part" -v n="$parts" 'NR % n == p % n' > "$list"
want=$(wc -l < "$list")

# Playwright only opens the files in the list. The tests in lib/suite.js
# are made by games.spec.js, so it must always be there (no such test).
echo 'games.spec.js › only to open the file' >> "$list"

# No test may get lost.
got=$("$playwright" test --list --test-list "$list" | grep -c ' › ')
if [[ "$want" != "$got" ]]; then
  echo "Part $1 should have $want tests, but Playwright finds $got." >&2
  exit 1
fi

echo "Part $1: $want tests"
if [[ -n "${LIST_ONLY:-}" ]]; then cat "$list"; exit; fi
"$playwright" test --test-list "$list"
