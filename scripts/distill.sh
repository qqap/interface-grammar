#!/bin/bash
# distill.sh <outfile> <source-file...>
set -u
out="$1"; shift
srcs=()
for s in "$@"; do srcs+=("sources/text/$s"); done
{
echo "You are distilling reading material into an engineering reference for a UI-design skill."
echo "Read these files with your Read tool: ${srcs[*]}"
echo "Produce Markdown ONLY (no preamble, no code fences), with sections:"
echo "## Core claim  (2-3 sentences, the thesis)"
echo "## Mechanism  (how it works / what it predicts, as numbered rules)"
echo "## Vocabulary  (terms with one-line definitions, table)"
echo "## Design moves  (concrete, imperative things to do in a design)"
echo "## Failure modes  (what breaks when this is ignored)"
echo "## Quotes  (2-4 short verbatim lines with locator)"
echo "Keep it dense, grounded, <= 1800 words. No filler."
} > /tmp/prompt.txt
agy --add-dir "$PWD" --dangerously-skip-permissions -p "$(cat /tmp/prompt.txt)" 2>/tmp/distill-err-$(basename "$out").log > "$out"
echo "=== $out $(wc -c < "$out")"
