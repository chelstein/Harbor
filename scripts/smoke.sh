#!/usr/bin/env bash
set -euo pipefail

BASE="${BASE:-http://localhost:8080}"

echo "== health =="
curl -s "$BASE/api/health" | jq . || true

echo
echo "== NOAA active AZ alerts =="
curl -s "$BASE/api/noaa/alerts/active?area=AZ" | jq '.count, .provenance' || true

echo
echo "== FCC entity KSLX =="
curl -s "$BASE/api/fcc/contours/entity?callsign=KSLX&service=FM" | jq '.provenance' || true
