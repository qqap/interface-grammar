#!/bin/bash
# Fetch one book from Anna's Archive slow partner with retry-until-complete.
# usage: fetch.sh <id-slug> <md5>
set -u
id="$1"; md5="$2"
out="$(dirname "$0")/../sources/raw/$id.pdf"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
echo "[$id] resolving partner url"
json=$(node "$(dirname "$0")/partner.mjs" "$md5") || { echo "[$id] FAIL resolve"; exit 1; }
url=$(printf '%s' "$json" | python3 -c "import json,sys;print(json.load(sys.stdin)['url'])")
echo "[$id] url len ${#url}"
total=$(curl -sI -A "$UA" -e "https://annas-archive.gl/" "$url" -m 60 | tr -d '\r' | awk -F': ' 'tolower($1)=="content-length"{print $2}')
echo "[$id] total bytes: ${total:-unknown}"
for attempt in $(seq 1 40); do
  curl -sS -A "$UA" -e "https://annas-archive.gl/" -o "$out.part" --connect-timeout 30 "$url" -m 3600 2>&1 | sed "s/^/[$id a$attempt] /"
  got=$(stat -f%z "$out.part" 2>/dev/null || echo 0)
  echo "[$id a$attempt] got $got${total:+/$total}"
  if [ -n "${total:-}" ] && [ "$got" = "$total" ] && head -c 4 "$out.part" | grep -q '%PDF'; then
    mv "$out.part" "$out"; echo "[$id] DONE $(stat -f%z "$out") bytes"; exit 0
  fi
  sleep 2
done
echo "[$id] FAIL incomplete"; exit 1
