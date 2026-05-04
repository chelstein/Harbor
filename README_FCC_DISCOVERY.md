# Harbor FCC Discovery System

This adds a live FCC discovery/probe layer.

## What it does

- Maintains Harbor's working registry of public FCC connector families.
- Probes route patterns.
- Detects HTML 404s masquerading as useful responses.
- Returns working URLs, failures, latency, content type, hashes, and connector health.

## Install

Copy files into your Harbor repo:

```bash
cp -R harbor-fcc-discovery-system/src/adapters/fcc/* ./src/adapters/fcc/
cp harbor-fcc-discovery-system/scripts/test-fcc-discovery.sh ./scripts/test-fcc-discovery.sh
cp harbor-fcc-discovery-system/src/db/fcc_discovery_schema.sql ./src/db/fcc_discovery_schema.sql
cp harbor-fcc-discovery-system/src/jobs/discoverFccJob.js ./src/jobs/discoverFccJob.js
chmod +x ./scripts/test-fcc-discovery.sh
```

Then edit `src/api/routes/fcc.js`:

```js
import { FCC_DISCOVERY_REGISTRY } from '../../adapters/fcc/discoveryRegistry.js';
import { discoverFcc } from '../../adapters/fcc/discovery.js';
```

Inside `fccRoutes(app)` add:

```js
app.get('/registry', async () => FCC_DISCOVERY_REGISTRY);

app.get('/discovery', async (req) => discoverFcc({
  connector: req.query.connector,
  endpoint: req.query.endpoint,
  includeSamples: String(req.query.includeSamples || '').toLowerCase() === 'true'
}));
```

## Test

```bash
BASE="https://squid-app-3tpoz.ondigitalocean.app"
curl "$BASE/api/fcc/registry"
curl "$BASE/api/fcc/discovery?connector=contours"
curl "$BASE/api/fcc/discovery?connector=opif"
```

## Connector families covered

- FCC Enterprise Contours API
- FCC Census Block API
- FCC OPIF Public Inspection File API
- FCC ECFS Public API
- FCC EDOCS / documents search
- FCC ULS / ASR public access downloads
- FCC licensing/database downloads

## Security note

Do not commit API keys. Put keys in DigitalOcean App Platform env vars marked secret.
