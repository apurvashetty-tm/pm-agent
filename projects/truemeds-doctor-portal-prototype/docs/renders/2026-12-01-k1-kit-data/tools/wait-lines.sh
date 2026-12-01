#!/bin/bash
# Block until final-checks.txt has at least N lines (or 9 minutes pass); print it.
F=docs/renders/2026-12-01-k1-kit-data/logs/final-checks.txt
N="${1:-1}"
for i in $(seq 1 108); do
  [ "$(wc -l < "$F")" -ge "$N" ] && break
  sleep 5
done
cat "$F"
