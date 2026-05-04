# Harbor Federal Data Broker

Harbor is a neutral federal signal/data broker for FCC, NOAA/NWS, FEMA, and IPAWS-style CAP data.

It does **not** decide truth. It fetches, normalizes, caches, hashes, timestamps, and exposes source-backed evidence.

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

## Smoke test

```bash
npm run smoke
```

## Core endpoints

```txt
GET /api/health
GET /api/fcc/contours/entity?callsign=KSLX&service=FM
GET /api/fcc/contours/coverage?lat=33.3314&lon=-112.0637&freq=100.7&erp=100&haat=561&field=60&curve=F50_50
GET /api/noaa/alerts/active?area=AZ
GET /api/fema/ipaws/archive?$top=5
GET /api/ipaws/cap/parse?url=<CAP_XML_URL>
GET /api/provenance/hash?url=<URL>
```

## Design rule

```txt
Harbor fetches.
Genoa calculates.
ZTR verifies.
RadioGRC audits.
RadioMISP correlates.
```
