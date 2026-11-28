#!/usr/bin/env bash
# Client examples: Global Sanctions Screening API (RapidAPI).
set -euo pipefail

: "${RAPIDAPI_KEY:?set RAPIDAPI_KEY to your RapidAPI application key}"
RAPIDAPI_HOST="${RAPIDAPI_HOST:-global-sanctions-screening-api.p.rapidapi.com}"
BASE="https://${RAPIDAPI_HOST}"

hdr=(-H "X-RapidAPI-Key: ${RAPIDAPI_KEY}" -H "X-RapidAPI-Host: ${RAPIDAPI_HOST}")
json=(-H "Content-Type: application/json")

echo "== snapshot metadata =="
curl -sS "${hdr[@]}" "${BASE}/v1/lists"

echo
echo "== screen one name =="
curl -sS "${hdr[@]}" "${json[@]}" -X POST "${BASE}/v1/screen" \
  -d '{"name":"Viktor Vekselberg","threshold":85,"limit":2}'

echo
echo "== batch detail: two names =="
curl -sS "${hdr[@]}" "${json[@]}" -X POST "${BASE}/v1/screen/batch" \
  -d '{"items":[{"id":"a","name":"Viktor Vekselberg"},{"id":"b","name":"Ivan Petrov"}],"profile":"detail","options":{"max_matches":2}}'

echo
echo "== one entity =="
curl -sS "${hdr[@]}" "${BASE}/v1/entities/ofsi/RUS0867"
echo
