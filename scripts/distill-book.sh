#!/bin/bash
# Two-phase distillation of a long text: chunk notes, then condense to reference schema.
# usage: distill-book.sh <out.md> <text-file> [label]
set -u
out="$1"; src="sources/text/$2"; label="${3:-this work}"
mkdir -p /tmp/dchunks && rm -f /tmp/dchunks/*
split -b 190000 "$src" /tmp/dchunks/c-
notes=/tmp/dchunks/NOTES.md; : > "$notes"
i=0
for c in /tmp/dchunks/c-*; do
  i=$((i+1))
  { echo "Read /tmp/dchunks/$(basename "$c") with the Read tool. It is part $i of the work: $label."
    echo "Extract raw design knowledge: mechanisms, rules, definitions, failure modes, and <=2 verbatim short quotes with locators."
    echo "Plain Markdown bullets only. Be terse. No preamble."
  } > /tmp/dchunks/prompt.txt
  agy --add-dir "$PWD" --add-dir /tmp/dchunks --dangerously-skip-permissions -p "$(cat /tmp/dchunks/prompt.txt)" 2>/dev/null >> "$notes"
  echo "--- part $i done ($(wc -c < "$notes"))"
done
{ echo "Read $notes and condense it into ONE Markdown reference, no preamble, no fences, sections:"
  echo "## Core claim / ## Mechanism / ## Vocabulary / ## Design moves / ## Failure modes / ## Quotes"
  echo "Dense, <=1800 words, merge duplicates, keep the author's vocabulary."
} > /tmp/dchunks/prompt2.txt
agy --add-dir /tmp/dchunks --dangerously-skip-permissions -p "$(cat /tmp/dchunks/prompt2.txt)" 2>/dev/null > "$out"
echo "=== $out $(wc -c < "$out")"
