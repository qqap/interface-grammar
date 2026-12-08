#!/bin/bash
# Fetch from a known partner URL with retry-until-complete.
# usage: fetch-url.sh <id-slug> <url> <expected-bytes>
set -u
id="$1"; url="$2"; total="${3:-}"
out="$(dirname "$0")/../sources/raw/$id.pdf"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
echo "[$id] total bytes: ${total:-unknown}"
for attempt in $(seq 1 40); do
  curl -sS -A "$UA" -e "https://annas-archive.gl/" -o "$out.part" --connect-timeout 30 "$url" -m 3600 2>&1 | sed "s/^/[$id a$attempt] /"
  got=$(stat -f%z "$out.part" 2>/dev/null || echo 0)
  if [ "$got" -lt 200000 ]; then
    echo "[$id a$attempt] tiny response ($got), re-resolving partner url"
    md5guess="$(basename "$(dirname "$url")" | sed 's/~$//')"
    newjson=$(node "$(dirname "$0")/partner.mjs" "$md5guess" 2>/dev/null | tail -1)
    if [ -n "${newjson:-}" ]; then
      url=$(printf '%s' "$newjson" | python3 -c "import json,sys;print(json.load(sys.stdin)['url'])")
      echo "[$id a$attempt] new url len ${#url}"
    fi
  fi
  echo "[$id a$attempt] got $got${total:+/$total}"
  if [ -n "${total:-}" ] && [ "$got" = "$total" ] && head -c 4 "$out.part" | grep -q '%PDF'; then
    mv "$out.part" "$out"; echo "[$id] DONE $(stat -f%z "$out") bytes"; exit 0
  fi
  sleep 2
done
echo "[$id] FAIL incomplete"; exit 1
