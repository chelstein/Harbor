#!/usr/bin/env bash
set -euo pipefail

BASE="${BASE:-http://localhost:8080}"

echo "== FCC registry =="
curl -s "$BASE/api/fcc/registry" | jq 'keys'

echo
echo "== FCC discovery contours only =="
curl -s "$BASE/api/fcc/discovery?connector=contours" | jq '.summary'

echo
echo "== FCC discovery OPIF only =="
curl -s "$BASE/api/fcc/discovery?connector=opif" | jq '.summary'

echo
echo "== FCC discovery all connector families =="
curl -s "$BASE/api/fcc/discovery" | jq '.summary'
